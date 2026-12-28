(()=>{var Do={conference:"Conference rooms",kitchen:"Kitchen",gym:"Gym",reception:"Reception"},qu="pipshift.upgrades.v1";function es(n){return Object.fromEntries(Object.keys(Do).map(t=>[t,n?.[t]===!0]))}var Yu=es(Object.fromEntries(Object.keys(Do).map(n=>[n,!0])));function xc(){try{return es(JSON.parse(localStorage.getItem(qu)))}catch{return es()}}function Zu(n){try{return localStorage.setItem(qu,JSON.stringify(es(n))),!0}catch{return!1}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var wm=0,Ju=1,Tm=2;var Da=1,Em=2,di=3,Hi=0,en=1,mi=2,$n=0,tr=1,$u=2,Ku=3,ju=4,Am=5,ls=100,Cm=101,Rm=102,Im=103,Pm=104,Lm=200,Dm=201,Um=202,Nm=203,Zc=204,Jc=205,Om=206,Fm=207,km=208,Bm=209,zm=210,Vm=211,Hm=212,Gm=213,Wm=214,$c=0,Kc=1,jc=2,sr=3,Qc=4,tl=5,el=6,nl=7,sd=0,Xm=1,qm=2,Vi=0,Ym=1,Zm=2,Jm=3,$m=4,Km=5,jm=6,Qm=7;var rd=300,rr=301,or=302,il=303,sl=304,Ua=306,rl=1e3,us=1001,ol=1002,Ve=1003,t0=1004;var Uo=1005;var Yn=1006,_c=1007;var fs=1008;var yi=1009,od=1010,ad=1011,Yr=1012,uh=1013,ds=1014,Zn=1015,no=1016,fh=1017,dh=1018,ar=1020,cd=35902,ld=1021,hd=1022,Ln=1023,ud=1024,fd=1025,er=1026,cr=1027,ph=1028,mh=1029,dd=1030,gh=1031;var xh=1033,oa=33776,aa=33777,ca=33778,la=33779,al=35840,cl=35841,ll=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,yl=37813,vl=37814,Ml=37815,bl=37816,Sl=37817,wl=37818,Tl=37819,El=37820,Al=37821,ha=36492,Cl=36494,Rl=36495,pd=36283,Il=36284,Pl=36285,Ll=36286;var ua=2300,Dl=2301,yc=2302,Qu=2400,tf=2401,ef=2402;var e0=3200,n0=3201;var md=0,i0=1,Bi="",Le="srgb",pr="srgb-linear",Na="linear",fe="srgb";var Us=7680;var nf=519,s0=512,r0=513,o0=514,gd=515,a0=516,c0=517,l0=518,h0=519,Ul=35044;var sf="300 es",gi=2e3,fa=2001,Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rf=1234567,Wr=Math.PI/180,Zr=180/Math.PI;function xi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function $e(n,t,e){return Math.max(t,Math.min(e,n))}function _h(n,t){return(n%t+t)%t}function u0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function f0(n,t,e){return n!==t?(e-n)/(t-n):0}function Xr(n,t,e){return(1-e)*n+e*t}function d0(n,t,e,i){return Xr(n,t,1-Math.exp(-e*i))}function p0(n,t=1){return t-Math.abs(_h(n,t*2)-t)}function m0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function g0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function x0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function _0(n,t){return n+Math.random()*(t-n)}function y0(n){return n*(.5-Math.random())}function v0(n){n!==void 0&&(rf=n);let t=rf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function M0(n){return n*Wr}function b0(n){return n*Zr}function S0(n){return(n&n-1)===0&&n!==0}function w0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function T0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function E0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*f,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*m,o*l);break;case"YXY":n.set(c*m,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ue(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var io={DEG2RAD:Wr,RAD2DEG:Zr,generateUUID:xi,clamp:$e,euclideanModulo:_h,mapLinear:u0,inverseLerp:f0,lerp:Xr,damp:d0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:x0,randFloat:_0,randFloatSpread:y0,seededRandom:v0,degToRad:M0,radToDeg:b0,isPowerOfTwo:S0,ceilPowerOfTwo:w0,floorPowerOfTwo:T0,setQuaternionFromProperEuler:E0,normalize:ue,denormalize:Pn},Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],m=i[5],g=i[8],x=s[0],p=s[3],d=s[6],v=s[1],M=s[4],_=s[7],b=s[2],T=s[5],A=s[8];return r[0]=a*x+o*v+c*b,r[3]=a*p+o*M+c*T,r[6]=a*d+o*_+c*A,r[1]=l*x+h*v+f*b,r[4]=l*p+h*M+f*T,r[7]=l*d+h*_+f*A,r[2]=u*x+m*v+g*b,r[5]=u*p+m*M+g*T,r[8]=u*d+m*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,m=l*r-a*c,g=e*f+i*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vc.makeScale(t,e)),this}rotate(t){return this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new Xt;function xd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function A0(){let n=da("canvas");return n.style.display="block",n}var of={};function Hr(n){n in of||(of[n]=!0,console.warn(n))}function C0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function R0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function I0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(n.r=_i(n.r),n.g=_i(n.g),n.b=_i(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(n.r=nr(n.r),n.g=nr(n.g),n.b=nr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Bi?Na:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var af=[.64,.33,.3,.6,.15,.06],cf=[.2126,.7152,.0722],lf=[.3127,.329],hf=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[pr]:{primaries:af,whitePoint:lf,transfer:Na,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:cf,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:af,whitePoint:lf,transfer:fe,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:cf,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});var Ns,Nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ns===void 0&&(Ns=da("canvas")),Ns.width=t.width,Ns.height=t.height;let i=Ns.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_i(e[i]/255)*255):e[i]=_i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},P0=0,pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mc(s[a].image)):r.push(Mc(s[a]))}else r=Mc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var L0=0,sn=class n extends Gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=us,s=us,r=Yn,a=fs,o=Ln,c=yi,l=n.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=xi(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rl:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rl:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=rd;sn.DEFAULT_ANISOTROPY=1;var Ae=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],g=c[9],x=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(m+1)/2,b=(d+1)/2,T=(h+u)/4,A=(f+x)/4,I=(g+p)/4;return M>_&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=A/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=I/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=A/r,s=I/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends Gi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new pa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ma=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==u||l!==m||h!==g){let p=1-o,d=c*u+l*m+h*g+f*x,v=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let b=Math.sqrt(M),T=Math.atan2(b,d*v);p=Math.sin(p*T)/b,o=Math.sin(o*T)/b}let _=o*v;if(c=c*p+u*_,l=l*p+m*_,h=h*p+g*_,f=f*p+x*_,p===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*f+c*m-l*u,t[e+1]=c*g+h*u+l*f-o*m,t[e+2]=l*g+h*m+o*u-c*f,t[e+3]=h*g-o*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),u=c(i/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"YZX":this._x=u*h*f+l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f-u*m*g;break;case"XZY":this._x=u*h*f-l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ff.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new k,ff=new Wi,Dn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),No.copy(i.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Oo.subVectors(this.max,Dr),Os.subVectors(t.a,Dr),Fs.subVectors(t.b,Dr),ks.subVectors(t.c,Dr),Di.subVectors(Fs,Os),Ui.subVectors(ks,Fs),ns.subVectors(Os,ks);let e=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-ns.z,ns.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,ns.z,0,-ns.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-ns.y,ns.x,0];return!Sc(e,Os,Fs,ks,Oo)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Os,Fs,ks,Oo))?!1:(Fo.crossVectors(Di,Ui),e=[Fo.x,Fo.y,Fo.z],Sc(e,Os,Fs,ks,Oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new k,new k,new k,new k,new k,new k,new k,new k],Cn=new k,No=new Dn,Os=new k,Fs=new k,ks=new k,Di=new k,Ui=new k,ns=new k,Dr=new k,Oo=new k,Fo=new k,is=new k;function Sc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){is.fromArray(n,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=t.dot(is),l=e.dot(is),h=i.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var D0=new Dn,Ur=new k,wc=new k,ps=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):D0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(wc)),this.expandByPoint(Ur.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new k,Tc=new k,ko=new k,Ni=new k,Ec=new k,Bo=new k,Ac=new k,ga=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tc.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ko),o=Ni.dot(this.direction),c=-Ni.dot(ko),l=Ni.lengthSq(),h=Math.abs(1-a*a),f,u,m,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,m=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Tc).addScaledVector(ko,u),m}intersectSphere(t,e){li.subVectors(t.center,this.origin);let i=li.dot(this.direction),s=li.dot(li)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,s,r){Ec.subVectors(e,t),Bo.subVectors(i,t),Ac.crossVectors(Ec,Bo);let a=this.direction.dot(Ac),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,t);let c=o*this.direction.dot(Bo.crossVectors(Ni,Bo));if(c<0)return null;let l=o*this.direction.dot(Ec.cross(Ni));if(l<0||c+l>a)return null;let h=-o*Ni.dot(Ac);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,u,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,u,m,g,x,p)}set(t,e,i,s,r,a,o,c,l,h,f,u,m,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,g=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,g=l*h,x=l*f;e[0]=u+x*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,g=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,m=a*f,g=o*h,x=o*f;e[0]=c*h,e[4]=g*l-m,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=g*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*c,m=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,N0)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Oi.crossVectors(i,dn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Oi.crossVectors(i,dn)),Oi.normalize(),zo.crossVectors(dn,Oi),s[0]=Oi.x,s[4]=zo.x,s[8]=dn.x,s[1]=Oi.y,s[5]=zo.y,s[9]=dn.y,s[2]=Oi.z,s[6]=zo.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],v=i[3],M=i[7],_=i[11],b=i[15],T=s[0],A=s[4],I=s[8],S=s[12],y=s[1],C=s[5],L=s[9],U=s[13],V=s[2],B=s[6],H=s[10],W=s[14],z=s[3],et=s[7],rt=s[11],gt=s[15];return r[0]=a*T+o*y+c*V+l*z,r[4]=a*A+o*C+c*B+l*et,r[8]=a*I+o*L+c*H+l*rt,r[12]=a*S+o*U+c*W+l*gt,r[1]=h*T+f*y+u*V+m*z,r[5]=h*A+f*C+u*B+m*et,r[9]=h*I+f*L+u*H+m*rt,r[13]=h*S+f*U+u*W+m*gt,r[2]=g*T+x*y+p*V+d*z,r[6]=g*A+x*C+p*B+d*et,r[10]=g*I+x*L+p*H+d*rt,r[14]=g*S+x*U+p*W+d*gt,r[3]=v*T+M*y+_*V+b*z,r[7]=v*A+M*C+_*B+b*et,r[11]=v*I+M*L+_*H+b*rt,r[15]=v*S+M*U+_*W+b*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],g=t[3],x=t[7],p=t[11],d=t[15];return g*(+r*c*f-s*l*f-r*o*u+i*l*u+s*o*m-i*c*m)+x*(+e*c*m-e*l*u+r*a*u-s*a*m+s*l*h-r*c*h)+p*(+e*l*f-e*o*m-r*a*f+i*a*m+r*o*h-i*l*h)+d*(-s*o*h-e*c*f+e*o*u+s*a*f-i*a*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],g=t[12],x=t[13],p=t[14],d=t[15],v=f*p*l-x*u*l+x*c*m-o*p*m-f*c*d+o*u*d,M=g*u*l-h*p*l-g*c*m+a*p*m+h*c*d-a*u*d,_=h*x*l-g*f*l+g*o*m-a*x*m-h*o*d+a*f*d,b=g*f*c-h*x*c-g*o*u+a*x*u+h*o*p-a*f*p,T=e*v+i*M+s*_+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=v*A,t[1]=(x*u*r-f*p*r-x*s*m+i*p*m+f*s*d-i*u*d)*A,t[2]=(o*p*r-x*c*r+x*s*l-i*p*l-o*s*d+i*c*d)*A,t[3]=(f*c*r-o*u*r-f*s*l+i*u*l+o*s*m-i*c*m)*A,t[4]=M*A,t[5]=(h*p*r-g*u*r+g*s*m-e*p*m-h*s*d+e*u*d)*A,t[6]=(g*c*r-a*p*r-g*s*l+e*p*l+a*s*d-e*c*d)*A,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*m+e*c*m)*A,t[8]=_*A,t[9]=(g*f*r-h*x*r-g*i*m+e*x*m+h*i*d-e*f*d)*A,t[10]=(a*x*r-g*o*r+g*i*l-e*x*l-a*i*d+e*o*d)*A,t[11]=(h*o*r-a*f*r-h*i*l+e*f*l+a*i*m-e*o*m)*A,t[12]=b*A,t[13]=(h*x*s-g*f*s+g*i*u-e*x*u-h*i*p+e*f*p)*A,t[14]=(g*o*s-a*x*s-g*i*c+e*x*c+a*i*p-e*o*p)*A,t[15]=(a*f*s-h*o*s+h*i*c-e*f*c-a*i*u+e*o*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,m=r*h,g=r*f,x=a*h,p=a*f,d=o*f,v=c*l,M=c*h,_=c*f,b=i.x,T=i.y,A=i.z;return s[0]=(1-(x+d))*b,s[1]=(m+_)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(m-_)*T,s[5]=(1-(u+d))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+M)*A,s[9]=(p-v)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let l=1/r,h=1/a,f=1/o;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,e.setFromRotationMatrix(Rn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=gi){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),m,g;if(o===gi)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===fa)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=gi){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(a-r),u=(e+t)*l,m=(i+s)*h,g,x;if(o===gi)g=(a+r)*f,x=-2*f;else if(o===fa)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Bs=new k,Rn=new _e,U0=new k(0,0,0),N0=new k(1,1,1),Oi=new k,zo=new k,dn=new k,df=new _e,pf=new Wi,Kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(df,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pf.setFromEuler(this),this.setFromQuaternion(pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O0=0,mf=new k,zs=new Wi,hi=new _e,Vo=new k,Nr=new k,F0=new k,k0=new Wi,gf=new k(1,0,0),xf=new k(0,1,0),_f=new k(0,0,1),yf={type:"added"},B0={type:"removed"},Vs={type:"childadded",child:null},Cc={type:"childremoved",child:null},Ye=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Kn,i=new Wi,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Xt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(gf,t)}rotateY(t){return this.rotateOnAxis(xf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return mf.copy(t).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gf,t)}translateY(t){return this.translateOnAxis(xf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vo.copy(t):Vo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Nr,Vo,this.up):hi.lookAt(Vo,Nr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(hi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B0),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,F0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,k0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new k(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new k,ui=new k,Rc=new k,fi=new k,Hs=new k,Gs=new k,vf=new k,Ic=new k,Pc=new k,Lc=new k,Dc=new Ae,Uc=new Ae,Nc=new Ae,zi=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){In.subVectors(s,e),ui.subVectors(i,e),Rc.subVectors(t,e);let a=In.dot(In),o=In.dot(ui),c=In.dot(Rc),l=ui.dot(ui),h=ui.dot(Rc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(a,fi.y),c.addScaledVector(o,fi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Dc.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),Dc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,i),Nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(t,e,i,s){return In.subVectors(i,e),ui.subVectors(t,e),In.cross(ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),In.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,i),Gs.subVectors(r,i),Ic.subVectors(t,i);let c=Hs.dot(Ic),l=Gs.dot(Ic);if(c<=0&&l<=0)return e.copy(i);Pc.subVectors(t,s);let h=Hs.dot(Pc),f=Gs.dot(Pc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Hs,a);Lc.subVectors(t,r);let m=Hs.dot(Lc),g=Gs.dot(Lc);if(g>=0&&m<=g)return e.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(Gs,o);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return vf.subVectors(r,s),o=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(vf,o);let d=1/(p+x+u);return a=x*d,o=u*d,e.copy(i).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function Oc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=_h(t,1),e=$e(e,0,1),i=$e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Oc(a,r,t+1/3),this.g=Oc(a,r,t),this.b=Oc(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let i=_d[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ne.fromWorkingColorSpace(qe.copy(this),t),Math.round($e(qe.r*255,0,255))*65536+Math.round($e(qe.g*255,0,255))*256+Math.round($e(qe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Le){ne.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Ho);let i=Xr(Fi.h,Ho.h,e),s=Xr(Fi.s,Ho.s,e),r=Xr(Fi.l,Ho.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new $t;$t.NAMES=_d;var z0=0,Xi=class extends Gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=xi(),this.name="",this.blending=tr,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zc&&(i.blendSrc=this.blendSrc),this.blendDst!==Jc&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rn=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new k,Go=new Jt,nn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ul,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Pn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}};var xa=class extends nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _a=class extends nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Fe=class extends nn{constructor(t,e,i){super(new Float32Array(t),e,i)}},V0=0,xn=new _e,Fc=new Ye,Ws=new k,pn=new Dn,Or=new Dn,Oe=new k,Un=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?_a:xa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(pn.min,Or.min),pn.expandByPoint(Oe),Oe.addVectors(pn.max,Or.max),pn.expandByPoint(Oe)):(pn.expandByPoint(Or.min),pn.expandByPoint(Or.max))}pn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Oe.fromBufferAttribute(o,l),c&&(Ws.fromBufferAttribute(t,l),Oe.add(Ws)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<i.count;I++)o[I]=new k,c[I]=new k;let l=new k,h=new k,f=new k,u=new Jt,m=new Jt,g=new Jt,x=new k,p=new k;function d(I,S,y){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,y),u.fromBufferAttribute(r,I),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),f.sub(l),m.sub(u),g.sub(u);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(C),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(C),o[I].add(x),o[S].add(x),o[y].add(x),c[I].add(p),c[S].add(p),c[y].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,S=v.length;I<S;++I){let y=v[I],C=y.start,L=y.count;for(let U=C,V=C+L;U<V;U+=3)d(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new k,_=new k,b=new k,T=new k;function A(I){b.fromBufferAttribute(s,I),T.copy(b);let S=o[I];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(T,S);let C=_.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,C)}for(let I=0,S=v.length;I<S;++I){let y=v[I],C=y.start,L=y.count;for(let U=C,V=C+L;U<V;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,f=new k;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let d=0;d<h;d++)u[g++]=l[m++]}return new nn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mf=new _e,ss=new ga,Wo=new ps,bf=new k,Xo=new k,qo=new k,Yo=new k,kc=new k,Zo=new k,Sf=new k,Jo=new k,ze=class extends Ye{constructor(t=new Un,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Zo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(kc.fromBufferAttribute(f,t),a?Zo.addScaledVector(kc,h):Zo.addScaledVector(kc.sub(e),h))}e.add(Zo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Wo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Wo,bf)===null||ss.origin.distanceToSquared(bf)>(t.far-t.near)**2))&&(Mf.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Mf),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=a[p.materialIndex],v=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let _=v,b=M;_<b;_+=3){let T=o.getX(_),A=o.getX(_+1),I=o.getX(_+2);s=$o(this,d,t,i,l,h,f,T,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);s=$o(this,a,t,i,l,h,f,v,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=a[p.materialIndex],v=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=v,b=M;_<b;_+=3){let T=_,A=_+1,I=_+2;s=$o(this,d,t,i,l,h,f,T,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=p,M=p+1,_=p+2;s=$o(this,a,t,i,l,h,f,v,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function H0(n,t,e,i,s,r,a,o){let c;if(t.side===en?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Hi,o),c===null)return null;Jo.copy(o),Jo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Jo);return l<e.near||l>e.far?null:{distance:l,point:Jo.clone(),object:n}}function $o(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Xo),n.getVertexPosition(c,qo),n.getVertexPosition(l,Yo);let h=H0(n,t,e,i,Xo,qo,Yo,Sf);if(h){let f=new k;zi.getBarycoord(Sf,Xo,qo,Yo,f),s&&(h.uv=zi.getInterpolatedAttribute(s,o,c,l,f,new Jt)),r&&(h.uv1=zi.getInterpolatedAttribute(r,o,c,l,f,new Jt)),a&&(h.normal=zi.getInterpolatedAttribute(a,o,c,l,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new k,materialIndex:0};zi.getNormal(Xo,qo,Yo,u.normal),h.face=u,h.barycoord=f}return h}var Mi=class n extends Un{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(f,2));function g(x,p,d,v,M,_,b,T,A,I,S){let y=_/A,C=b/I,L=_/2,U=b/2,V=T/2,B=A+1,H=I+1,W=0,z=0,et=new k;for(let rt=0;rt<H;rt++){let gt=rt*C-U;for(let Pt=0;Pt<B;Pt++){let Ht=Pt*y-L;et[x]=Ht*v,et[p]=gt*M,et[d]=V,l.push(et.x,et.y,et.z),et[x]=0,et[p]=0,et[d]=T>0?1:-1,h.push(et.x,et.y,et.z),f.push(Pt/A),f.push(1-rt/I),W+=1}}for(let rt=0;rt<I;rt++)for(let gt=0;gt<A;gt++){let Pt=u+gt+B*rt,Ht=u+gt+B*(rt+1),q=u+(gt+1)+B*(rt+1),j=u+(gt+1)+B*rt;c.push(Pt,Ht,j),c.push(Ht,q,j),z+=6}o.addGroup(m,z,S),m+=z,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Je(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function G0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var W0={clone:lr,merge:Je},X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=G0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ya=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new k,wf=new Jt,Tf=new Jt,mn=class extends ya{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,wf,Tf),e.subVectors(Tf,wf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xs=-90,qs=1,kl=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Xs,qs,t,e);s.layers=this.layers,this.add(s);let r=new mn(Xs,qs,t,e);r.layers=this.layers,this.add(r);let a=new mn(Xs,qs,t,e);a.layers=this.layers,this.add(a);let o=new mn(Xs,qs,t,e);o.layers=this.layers,this.add(o);let c=new mn(Xs,qs,t,e);c.layers=this.layers,this.add(c);let l=new mn(Xs,qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},va=class extends sn{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:rr,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new va(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:$n});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=Yn),new kl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Bc=new k,Y0=new k,Z0=new Xt,pi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bc.subVectors(i,e).cross(Y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Z0.getNormalMatrix(t),s=this.coplanarPoint(Bc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new ps,Ko=new k,$r=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],m=s[8],g=s[9],x=s[10],p=s[11],d=s[12],v=s[13],M=s[14],_=s[15];if(i[0].setComponents(c-r,u-l,p-m,_-d).normalize(),i[1].setComponents(c+r,u+l,p+m,_+d).normalize(),i[2].setComponents(c+a,u+h,p+g,_+v).normalize(),i[3].setComponents(c-a,u-h,p-g,_-v).normalize(),i[4].setComponents(c-o,u-f,p-x,_-M).normalize(),e===gi)i[5].setComponents(c+o,u+f,p+x,_+M).normalize();else if(e===fa)i[5].setComponents(o,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function J0(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<f.length;m++){let g=f[u],x=f[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let m=0,g=f.length;m<g;m++){let x=f[m];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var qi=class n extends Un{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,m=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let v=d*u-a;for(let M=0;M<l;M++){let _=M*f-r;g.push(_,-v,0),x.push(0,0,1),p.push(M/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<o;v++){let M=v+l*d,_=v+l*(d+1),b=v+1+l*(d+1),T=v+1+l*d;m.push(M,_,T),m.push(_,b,T)}this.setIndex(m),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},$0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,j0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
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
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,Zg=`struct PhysicalMaterial {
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
}`,Jg=`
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`#include <common>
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
}`,n_=`#if DEPTH_PACKING == 3200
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
}`,i_=`#define DISTANCE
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
}`,s_=`#define DISTANCE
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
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
}`,c_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#define LAMBERT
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
}`,f_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,p_=`#define MATCAP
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
}`,m_=`#define NORMAL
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
}`,g_=`#define NORMAL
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
}`,x_=`#define PHONG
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
}`,__=`#define PHONG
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
}`,y_=`#define STANDARD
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
}`,v_=`#define STANDARD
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
}`,M_=`#define TOON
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
}`,b_=`#define TOON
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
}`,S_=`uniform float size;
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,E_=`uniform vec3 color;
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
}`,A_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:$0,alphahash_pars_fragment:K0,alphamap_fragment:j0,alphamap_pars_fragment:Q0,alphatest_fragment:tg,alphatest_pars_fragment:eg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:og,beginnormal_vertex:ag,bsdfs:cg,iridescence_fragment:lg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:_g,common:yg,cube_uv_reflection_fragment:vg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:bg,displacementmap_vertex:Sg,emissivemap_fragment:wg,emissivemap_pars_fragment:Tg,colorspace_fragment:Eg,colorspace_pars_fragment:Ag,envmap_fragment:Cg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Ig,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Hg,envmap_vertex:Lg,fog_vertex:Dg,fog_pars_vertex:Ug,fog_fragment:Ng,fog_pars_fragment:Og,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:kg,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:zg,lights_pars_begin:Vg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:Yg,lights_physical_pars_fragment:Zg,lights_fragment_begin:Jg,lights_fragment_maps:$g,lights_fragment_end:Kg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:ex,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:ax,morphinstance_vertex:cx,morphcolor_vertex:lx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:bx,opaque_fragment:Sx,packing:wx,premultiplied_alpha_fragment:Tx,project_vertex:Ex,dithering_fragment:Ax,dithering_pars_fragment:Cx,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ux,skinbase_vertex:Nx,skinning_pars_vertex:Ox,skinning_vertex:Fx,skinnormal_vertex:kx,specularmap_fragment:Bx,specularmap_pars_fragment:zx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Hx,transmission_fragment:Gx,transmission_pars_fragment:Wx,uv_pars_fragment:Xx,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:Jx,background_frag:$x,backgroundCube_vert:Kx,backgroundCube_frag:jx,cube_vert:Qx,cube_frag:t_,depth_vert:e_,depth_frag:n_,distanceRGBA_vert:i_,distanceRGBA_frag:s_,equirect_vert:r_,equirect_frag:o_,linedashed_vert:a_,linedashed_frag:c_,meshbasic_vert:l_,meshbasic_frag:h_,meshlambert_vert:u_,meshlambert_frag:f_,meshmatcap_vert:d_,meshmatcap_frag:p_,meshnormal_vert:m_,meshnormal_frag:g_,meshphong_vert:x_,meshphong_frag:__,meshphysical_vert:y_,meshphysical_frag:v_,meshtoon_vert:M_,meshtoon_frag:b_,points_vert:S_,points_frag:w_,shadow_vert:T_,shadow_frag:E_,sprite_vert:A_,sprite_frag:C_},at={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},qn={basic:{uniforms:Je([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Je([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new $t(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Je([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Je([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Je([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new $t(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Je([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Je([at.points,at.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Je([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Je([at.common,at.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Je([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Je([at.sprite,at.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Je([at.common,at.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Je([at.lights,at.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};qn.physical={uniforms:Je([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var jo={r:0,b:0,g:0},os=new Kn,R_=new _e;function I_(n,t,e,i,s,r,a){let o=new $t(0),c=r===!0?0:1,l,h,f=null,u=0,m=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1,_=g(v);_===null?d(o,c):_&&_.isColor&&(d(_,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===Ua)?(h===void 0&&(h=new ze(new Mi(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:lr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),os.copy(M.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R_.makeRotationFromEuler(os)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==fe,(f!==_||u!==_.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,m=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ze(new qi(2,2),new jn({name:"BackgroundMaterial",uniforms:lr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ne.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,f=_,u=_.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,M){v.getRGB(jo,yd(n)),i.buffers.color.setClear(jo.r,jo.g,jo.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),c=M,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(o,c)},render:x,addToRenderList:p}}function P_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(y,C,L,U,V){let B=!1,H=f(U,L,C);r!==H&&(r=H,l(r.object)),B=m(y,U,L,V),B&&g(y,U,L,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(y,C,L,U),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function f(y,C,L){let U=L.wireframe===!0,V=i[y.id];V===void 0&&(V={},i[y.id]=V);let B=V[C.id];B===void 0&&(B={},V[C.id]=B);let H=B[U];return H===void 0&&(H=u(c()),B[U]=H),H}function u(y){let C=[],L=[],U=[];for(let V=0;V<e;V++)C[V]=0,L[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:y,attributes:{},index:null}}function m(y,C,L,U){let V=r.attributes,B=C.attributes,H=0,W=L.getAttributes();for(let z in W)if(W[z].location>=0){let rt=V[z],gt=B[z];if(gt===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),rt===void 0||rt.attribute!==gt||gt&&rt.data!==gt.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(y,C,L,U){let V={},B=C.attributes,H=0,W=L.getAttributes();for(let z in W)if(W[z].location>=0){let rt=B[z];rt===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor));let gt={};gt.attribute=rt,rt&&rt.data&&(gt.data=rt.data),V[z]=gt,H++}r.attributes=V,r.attributesNum=H,r.index=U}function x(){let y=r.newAttributes;for(let C=0,L=y.length;C<L;C++)y[C]=0}function p(y){d(y,0)}function d(y,C){let L=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;L[y]=1,U[y]===0&&(n.enableVertexAttribArray(y),U[y]=1),V[y]!==C&&(n.vertexAttribDivisor(y,C),V[y]=C)}function v(){let y=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==y[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function M(y,C,L,U,V,B,H){H===!0?n.vertexAttribIPointer(y,C,L,V,B):n.vertexAttribPointer(y,C,L,U,V,B)}function _(y,C,L,U){x();let V=U.attributes,B=L.getAttributes(),H=C.defaultAttributeValues;for(let W in B){let z=B[W];if(z.location>=0){let et=V[W];if(et===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){let rt=et.normalized,gt=et.itemSize,Pt=t.get(et);if(Pt===void 0)continue;let Ht=Pt.buffer,q=Pt.type,j=Pt.bytesPerElement,ot=q===n.INT||q===n.UNSIGNED_INT||et.gpuType===uh;if(et.isInterleavedBufferAttribute){let nt=et.data,Ct=nt.stride,Dt=et.offset;if(nt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<z.locationSize;Ut++)d(z.location+Ut,nt.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ut=0;Ut<z.locationSize;Ut++)p(z.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,Ht);for(let Ut=0;Ut<z.locationSize;Ut++)M(z.location+Ut,gt/z.locationSize,q,rt,Ct*j,(Dt+gt/z.locationSize*Ut)*j,ot)}else{if(et.isInstancedBufferAttribute){for(let nt=0;nt<z.locationSize;nt++)d(z.location+nt,et.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let nt=0;nt<z.locationSize;nt++)p(z.location+nt);n.bindBuffer(n.ARRAY_BUFFER,Ht);for(let nt=0;nt<z.locationSize;nt++)M(z.location+nt,gt/z.locationSize,q,rt,gt*j,gt/z.locationSize*nt*j,ot)}}else if(H!==void 0){let rt=H[W];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(z.location,rt);break;case 3:n.vertexAttrib3fv(z.location,rt);break;case 4:n.vertexAttrib4fv(z.location,rt);break;default:n.vertexAttrib1fv(z.location,rt)}}}}v()}function b(){I();for(let y in i){let C=i[y];for(let L in C){let U=C[L];for(let V in U)h(U[V].object),delete U[V];delete C[L]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;let C=i[y.id];for(let L in C){let U=C[L];for(let V in U)h(U[V].object),delete U[V];delete C[L]}delete i[y.id]}function A(y){for(let C in i){let L=i[C];if(L[y.id]===void 0)continue;let U=L[y.id];for(let V in U)h(U[V].object),delete U[V];delete L[y.id]}}function I(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function L_(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g];e.update(m,i,1)}function c(l,h,f,u){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function D_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Ln&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===no&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==yi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Zn&&!I)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:b,maxSamples:T}}function U_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pi,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:i,M=v*4,_=d.clippingState||null;c.value=_,_=h(g,u,M,m);for(let b=0;b!==M;++b)_[b]=e[b];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let d=m+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,_=m;M!==x;++M,_+=4)a.copy(f[M]).applyMatrix4(v,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function N_(n){let t=new WeakMap;function e(a,o){return o===il?a.mapping=rr:o===sl&&(a.mapping=or),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===il||o===sl)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Bl(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ms=class extends ya{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qs=4,Ef=[.125,.215,.35,.446,.526,.582],hs=20,zc=new ms,Af=new $t,Vc=null,Hc=0,Gc=0,Wc=!1,cs=(1+Math.sqrt(5))/2,Ys=1/cs,Cf=[new k(-cs,Ys,0),new k(cs,Ys,0),new k(-Ys,0,cs),new k(Ys,0,cs),new k(0,cs,-Ys),new k(0,cs,Ys),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Vc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vc,Hc,Gc),this._renderer.xr.enabled=Wc,t.scissorTest=!1,Qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:no,format:Ln,colorSpace:pr,depthBuffer:!1},s=Rf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O_(r)),this._blurMaterial=F_(r,t,e)}return s}_compileMaterial(t){let e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,zc)}_sceneToCubeUV(t,e,i,s){let o=new mn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Af),h.toneMapping=Vi,h.autoClear=!1;let m=new rn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new ze(new Mi,m),x=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(Af),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):v===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let M=this._cubeSize;Qo(s,v*M,d>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Qo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,zc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cf[(s-r-1)%Cf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ze(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*hs-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):hs;p>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hs}`);let d=[],v=0;for(let A=0;A<hs;++A){let I=A/x,S=Math.exp(-I*I/2);d.push(S),A===0?v+=S:A<p&&(v+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/v;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;let _=this._sizeLods[s],b=3*_*(s>M-Qs?s-M+Qs:0),T=4*(this._cubeSize-_);Qo(e,b,T,3*_,2*_),c.setRenderTarget(e),c.render(f,zc)}};function O_(n){let t=[],e=[],i=[],s=n,r=n-Qs+1+Ef.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Qs?c=Ef[a-n+Qs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,x=3,p=2,d=1,v=new Float32Array(x*g*m),M=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let T=0;T<m;T++){let A=T%3*2/3-1,I=T>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];v.set(S,x*g*T),M.set(u,p*g*T);let y=[T,T,T,T,T,T];_.set(y,d*g*T)}let b=new Un;b.setAttribute("position",new nn(v,x)),b.setAttribute("uv",new nn(M,p)),b.setAttribute("faceIndex",new nn(_,d)),t.push(b),s>Qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Rf(n,t,e){let i=new vi(n,t,e);return i.texture.mapping=Ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function F_(n,t,e){let i=new Float32Array(hs),s=new k(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yh(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function If(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Pf(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function k_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===il||c===sl,h=c===rr||c===or;if(l||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ma(n)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Ma(n)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function B_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function z_(n,t,e,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let p=0,d=x.length;p<d;p++)t.remove(x[p])}u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let m=f.morphAttributes;for(let g in m){let x=m[g];for(let p=0,d=x.length;p<d;p++)t.update(x[p],n.ARRAY_BUFFER)}}function l(f){let u=[],m=f.index,g=f.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let M=0,_=v.length;M<_;M+=3){let b=v[M+0],T=v[M+1],A=v[M+2];u.push(b,T,T,A,A,b)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let b=M+0,T=M+1,A=M+2;u.push(b,T,T,A,A,b)}}else return;let p=new(xd(u)?_a:xa)(u,1);p.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,p)}function h(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function V_(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,m){n.drawElements(i,m,r,u*a),e.update(m,i,1)}function l(u,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,u*a,g),e.update(m,i,g))}function h(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,i,1)}function f(u,m,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)l(u[d]/a,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=m[v]*x[v];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function H_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function G_(n,t,e){let i=new WeakMap,s=new Ae;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*b*4*f),A=new ma(T,_,b,f);A.type=Zn,A.needsUpdate=!0;let I=M*4;for(let y=0;y<f;y++){let C=p[y],L=d[y],U=v[y],V=_*b*4*y;for(let B=0;B<C.count;B++){let H=B*I;m===!0&&(s.fromBufferAttribute(C,B),T[V+H+0]=s.x,T[V+H+1]=s.y,T[V+H+2]=s.z,T[V+H+3]=0),g===!0&&(s.fromBufferAttribute(L,B),T[V+H+4]=s.x,T[V+H+5]=s.y,T[V+H+6]=s.z,T[V+H+7]=0),x===!0&&(s.fromBufferAttribute(U,B),T[V+H+8]=s.x,T[V+H+9]=s.y,T[V+H+10]=s.z,T[V+H+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Jt(_,b)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function W_(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ba=class extends sn{constructor(t,e,i,s,r,a,o,c,l,h=er){if(h!==er&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===er&&(i=ds),i===void 0&&h===cr&&(i=ar),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ve,this.minFilter=c!==void 0?c:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Md=new sn,Lf=new ba(1,1),bd=new ma,Sd=new Fl,wd=new va,Df=[],Uf=[],Nf=new Float32Array(16),Of=new Float32Array(9),Ff=new Float32Array(4);function mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function De(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Oa(n,t){let e=Uf[t];e===void 0&&(e=new Int32Array(t),Uf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function X_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function J_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,!1,Ff),Ue(e,i)}}function $_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;Of.set(i),n.uniformMatrix3fv(this.addr,!1,Of),Ue(e,i)}}function K_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,!1,Nf),Ue(e,i)}}function j_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function ny(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function oy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Lf.compareFunction=gd,r=Lf):r=Md,e.setTexture2D(t||r,s)}function ay(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sd,s)}function cy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||wd,s)}function ly(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bd,s)}function hy(n){switch(n){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return Z_;case 35674:return J_;case 35675:return $_;case 35676:return K_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return ty;case 35669:case 35673:return ey;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return ly}}function uy(n,t){n.uniform1fv(this.addr,t)}function fy(n,t){let e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function dy(n,t){let e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function py(n,t){let e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function my(n,t){let e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function gy(n,t){let e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function xy(n,t){let e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _y(n,t){n.uniform1iv(this.addr,t)}function yy(n,t){n.uniform2iv(this.addr,t)}function vy(n,t){n.uniform3iv(this.addr,t)}function My(n,t){n.uniform4iv(this.addr,t)}function by(n,t){n.uniform1uiv(this.addr,t)}function Sy(n,t){n.uniform2uiv(this.addr,t)}function wy(n,t){n.uniform3uiv(this.addr,t)}function Ty(n,t){n.uniform4uiv(this.addr,t)}function Ey(n,t,e){let i=this.cache,s=t.length,r=Oa(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Md,r[a])}function Ay(n,t,e){let i=this.cache,s=t.length,r=Oa(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sd,r[a])}function Cy(n,t,e){let i=this.cache,s=t.length,r=Oa(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||wd,r[a])}function Ry(n,t,e){let i=this.cache,s=t.length,r=Oa(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bd,r[a])}function Iy(n){switch(n){case 5126:return uy;case 35664:return fy;case 35665:return dy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return _y;case 35667:case 35671:return yy;case 35668:case 35672:return vy;case 35669:case 35673:return My;case 5125:return by;case 36294:return Sy;case 36295:return wy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Ry}}var zl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hy(e.type)}},Vl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Iy(e.type)}},Hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function kf(n,t){n.seq.push(t),n.map[t.id]=t}function Py(n,t,e){let i=n.name,s=i.length;for(Xc.lastIndex=0;;){let r=Xc.exec(i),a=Xc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){kf(e,l===void 0?new zl(o,n,t):new Vl(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Hl(o),kf(e,f)),e=f}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Py(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Bf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ly=37297,Dy=0;function Uy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var zf=new Xt;function Ny(n){ne._getMatrix(zf,ne.workingColorSpace,n);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case Na:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Uy(n.getShaderSource(t),a)}else return s}function Oy(n,t){let e=Ny(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fy(n,t){let e;switch(t){case Ym:e="Linear";break;case Zm:e="Reinhard";break;case Jm:e="Cineon";break;case $m:e="ACESFilmic";break;case jm:e="AgX";break;case Qm:e="Neutral";break;case Km:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ta=new k;function ky(){ne.getLuminanceCoefficients(ta);let n=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function zy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Gr(n){return n!==""}function Hf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(n){return n.replace(Hy,Wy)}var Gy=new Map;function Wy(n,t){let e=Zt[t];if(e===void 0){let i=Gy.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gl(e)}var Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(n){return n.replace(Xy,qy)}function qy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Yy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Da?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Em?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Zy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case or:t="ENVMAP_MODE_REFRACTION";break}return t}function $y(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sd:t="ENVMAP_BLENDING_MULTIPLY";break;case Xm:t="ENVMAP_BLENDING_MIX";break;case qm:t="ENVMAP_BLENDING_ADD";break}return t}function Ky(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function jy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Yy(e),l=Zy(e),h=Jy(e),f=$y(e),u=Ky(e),m=By(e),g=zy(r),x=s.createProgram(),p,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),d.length>0&&(d+=`
`)):(p=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),d=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Oy("linearToOutputTexel",e.outputColorSpace),ky(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),a=Gl(a),a=Hf(a,e),a=Gf(a,e),o=Gl(o),o=Hf(o,e),o=Gf(o,e),a=Wf(a),o=Wf(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=v+p+a,_=v+d+o,b=Bf(s,s.VERTEX_SHADER,M),T=Bf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(b).trim(),V=s.getShaderInfoLog(T).trim(),B=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,T);else{let W=Vf(s,b,"vertex"),z=Vf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+W+`
`+z)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||V==="")&&(H=!1);H&&(C.diagnostics={runnable:B,programLog:L,vertexShader:{log:U,prefix:p},fragmentShader:{log:V,prefix:d}})}s.deleteShader(b),s.deleteShader(T),I=new ir(s,x),S=Vy(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Ly)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var Qy=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xl(t),e.set(t,i)),i}},Xl=class{constructor(t){this.id=Qy++,this.code=t,this.usedTimes=0}};function tv(n,t,e,i,s,r,a){let o=new Jr,c=new Wl,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,y,C,L,U){let V=L.fog,B=U.geometry,H=S.isMeshStandardMaterial?L.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),z=W&&W.mapping===Ua?W.image.height:null,et=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let rt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,gt=rt!==void 0?rt.length:0,Pt=0;B.morphAttributes.position!==void 0&&(Pt=1),B.morphAttributes.normal!==void 0&&(Pt=2),B.morphAttributes.color!==void 0&&(Pt=3);let Ht,q,j,ot;if(et){let he=qn[et];Ht=he.vertexShader,q=he.fragmentShader}else Ht=S.vertexShader,q=S.fragmentShader,c.update(S),j=c.getVertexShaderID(S),ot=c.getFragmentShaderID(S);let nt=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),Dt=U.isInstancedMesh===!0,Ut=U.isBatchedMesh===!0,pe=!!S.map,qt=!!S.matcap,Se=!!W,O=!!S.aoMap,Ne=!!S.lightMap,Nt=!!S.bumpMap,Ft=!!S.normalMap,Et=!!S.displacementMap,le=!!S.emissiveMap,It=!!S.metalnessMap,R=!!S.roughnessMap,w=S.anisotropy>0,G=S.clearcoat>0,Z=S.dispersion>0,$=S.iridescence>0,K=S.sheen>0,Mt=S.transmission>0,ut=w&&!!S.anisotropyMap,_t=G&&!!S.clearcoatMap,ee=G&&!!S.clearcoatNormalMap,it=G&&!!S.clearcoatRoughnessMap,yt=$&&!!S.iridescenceMap,Lt=$&&!!S.iridescenceThicknessMap,kt=K&&!!S.sheenColorMap,vt=K&&!!S.sheenRoughnessMap,jt=!!S.specularMap,Yt=!!S.specularColorMap,ge=!!S.specularIntensityMap,D=Mt&&!!S.transmissionMap,lt=Mt&&!!S.thicknessMap,J=!!S.gradientMap,Q=!!S.alphaMap,mt=S.alphaTest>0,ft=!!S.alphaHash,Gt=!!S.extensions,Ee=Vi;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ee=n.toneMapping);let We={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Ht,fragmentShader:q,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Ut,batchingColor:Ut&&U._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&U.instanceColor!==null,instancingMorph:Dt&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:pr,alphaToCoverage:!!S.alphaToCoverage,map:pe,matcap:qt,envMap:Se,envMapMode:Se&&W.mapping,envMapCubeUVHeight:z,aoMap:O,lightMap:Ne,bumpMap:Nt,normalMap:Ft,displacementMap:u&&Et,emissiveMap:le,normalMapObjectSpace:Ft&&S.normalMapType===i0,normalMapTangentSpace:Ft&&S.normalMapType===md,metalnessMap:It,roughnessMap:R,anisotropy:w,anisotropyMap:ut,clearcoat:G,clearcoatMap:_t,clearcoatNormalMap:ee,clearcoatRoughnessMap:it,dispersion:Z,iridescence:$,iridescenceMap:yt,iridescenceThicknessMap:Lt,sheen:K,sheenColorMap:kt,sheenRoughnessMap:vt,specularMap:jt,specularColorMap:Yt,specularIntensityMap:ge,transmission:Mt,transmissionMap:D,thicknessMap:lt,gradientMap:J,opaque:S.transparent===!1&&S.blending===tr&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:ft,combine:S.combine,mapUv:pe&&x(S.map.channel),aoMapUv:O&&x(S.aoMap.channel),lightMapUv:Ne&&x(S.lightMap.channel),bumpMapUv:Nt&&x(S.bumpMap.channel),normalMapUv:Ft&&x(S.normalMap.channel),displacementMapUv:Et&&x(S.displacementMap.channel),emissiveMapUv:le&&x(S.emissiveMap.channel),metalnessMapUv:It&&x(S.metalnessMap.channel),roughnessMapUv:R&&x(S.roughnessMap.channel),anisotropyMapUv:ut&&x(S.anisotropyMap.channel),clearcoatMapUv:_t&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(S.sheenRoughnessMap.channel),specularMapUv:jt&&x(S.specularMap.channel),specularColorMapUv:Yt&&x(S.specularColorMap.channel),specularIntensityMapUv:ge&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:lt&&x(S.thicknessMap.channel),alphaMapUv:Q&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ft||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(pe||Q),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ct,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Pt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ee,decodeVideoTexture:pe&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===fe,decodeVideoTextureEmissive:le&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mi,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Gt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&S.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function d(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let y=g[S.type],C;if(y){let L=qn[y];C=W0.clone(L.uniforms)}else C=S.uniforms;return C}function b(S,y){let C;for(let L=0,U=h.length;L<U;L++){let V=h[L];if(V.cacheKey===y){C=V,++C.usedTimes;break}}return C===void 0&&(C=new jy(n,y,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function ev(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function nv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function qf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,u,m,g,x,p){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=p),t++,d}function o(f,u,m,g,x,p){let d=a(f,u,m,g,x,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(f,u,m,g,x,p){let d=a(f,u,m,g,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||nv),i.length>1&&i.sort(u||qf),s.length>1&&s.sort(u||qf)}function h(){for(let f=t,u=n.length;f<u;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function iv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Yf,n.set(i,[a])):s>=r.length?(a=new Yf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function sv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new $t};break;case"SpotLight":e={position:new k,direction:new k,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function rv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ov=0;function av(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function cv(n){let t=new sv,e=rv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new _e,a=new _e;function o(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,v=0,M=0,_=0,b=0,T=0,A=0;l.sort(av);for(let S=0,y=l.length;S<y;S++){let C=l[S],L=C.color,U=C.intensity,V=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*U,f+=L.g*U,u+=L.b*U;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],U);A++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,z=e.get(C);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=C.shadow.matrix,v++}i.directional[m]=H,m++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(L).multiplyScalar(U),H.distance=V,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[x]=H;let W=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,W.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[x]=W.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=B,_++}x++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(L).multiplyScalar(U),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=H,p++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let W=C.shadow,z=e.get(C);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=C.shadow.matrix,M++}i.point[g]=H,g++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(U),H.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[d]=H,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==d||I.numDirectionalShadows!==v||I.numPointShadows!==M||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=d,I.numDirectionalShadows=v,I.numPointShadows=M,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=A,i.version=ov++)}function c(l,h){let f=0,u=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let M=l[d];if(M.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(M.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:i}}function Zf(n){let t=new cv(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function lv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zf(n),t.set(s,[o])):r>=a.length?(o=new Zf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ql=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=e0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`;function fv(n,t,e){let i=new $r,s=new Jt,r=new Jt,a=new Ae,o=new ql({depthPacking:n0}),c=new Yl,l={},h=e.maxTextureSize,f={[Hi]:en,[en]:Hi,[mi]:mi},u=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Un;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let d=this.type;this.render=function(T,A,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let S=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending($n),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=d!==di&&this.type===di,V=d===di&&this.type!==di;for(let B=0,H=T.length;B<H;B++){let W=T[B],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let et=z.getFrameExtents();if(s.multiply(et),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,z.mapSize.y=r.y)),z.map===null||U===!0||V===!0){let gt=this.type!==di?{minFilter:Ve,magFilter:Ve}:{};z.map!==null&&z.map.dispose(),z.map=new vi(s.x,s.y,gt),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let rt=z.getViewportCount();for(let gt=0;gt<rt;gt++){let Pt=z.getViewport(gt);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),L.viewport(a),z.updateMatrices(W,gt),i=z.getFrustum(),_(A,I,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===di&&v(z,I),z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(S,y,C)};function v(T,A){let I=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new vi(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,I,u,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,I,m,x,null)}function M(T,A,I,S){let y=null,C=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)y=C;else if(y=I.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let L=y.uuid,U=A.uuid,V=l[L];V===void 0&&(V={},l[L]=V);let B=V[U];B===void 0&&(B=y.clone(),V[U]=B,A.addEventListener("dispose",b)),y=B}if(y.visible=A.visible,y.wireframe=A.wireframe,S===di?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:f[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=n.properties.get(y);L.light=I}return y}function _(T,A,I,S,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===di)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let U=t.update(T),V=T.material;if(Array.isArray(V)){let B=U.groups;for(let H=0,W=B.length;H<W;H++){let z=B[H],et=V[z.materialIndex];if(et&&et.visible){let rt=M(T,et,S,y);T.onBeforeShadow(n,T,A,I,U,rt,z),n.renderBufferDirect(I,null,U,rt,T,z),T.onAfterShadow(n,T,A,I,U,rt,z)}}}else if(V.visible){let B=M(T,V,S,y);T.onBeforeShadow(n,T,A,I,U,B,null),n.renderBufferDirect(I,null,U,B,T,null),T.onAfterShadow(n,T,A,I,U,B,null)}}let L=T.children;for(let U=0,V=L.length;U<V;U++)_(L[U],A,I,S,y)}function b(T){T.target.removeEventListener("dispose",b);for(let I in l){let S=l[I],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var dv={[$c]:Kc,[jc]:el,[Qc]:nl,[sr]:tl,[Kc]:$c,[el]:jc,[nl]:Qc,[tl]:sr};function pv(n,t){function e(){let D=!1,lt=new Ae,J=null,Q=new Ae(0,0,0,0);return{setMask:function(mt){J!==mt&&!D&&(n.colorMask(mt,mt,mt,mt),J=mt)},setLocked:function(mt){D=mt},setClear:function(mt,ft,Gt,Ee,We){We===!0&&(mt*=Ee,ft*=Ee,Gt*=Ee),lt.set(mt,ft,Gt,Ee),Q.equals(lt)===!1&&(n.clearColor(mt,ft,Gt,Ee),Q.copy(lt))},reset:function(){D=!1,J=null,Q.set(-1,0,0,0)}}}function i(){let D=!1,lt=!1,J=null,Q=null,mt=null;return{setReversed:function(ft){if(lt!==ft){let Gt=t.get("EXT_clip_control");lt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let Ee=mt;mt=null,this.setClear(Ee)}lt=ft},getReversed:function(){return lt},setTest:function(ft){ft?nt(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(ft){J!==ft&&!D&&(n.depthMask(ft),J=ft)},setFunc:function(ft){if(lt&&(ft=dv[ft]),Q!==ft){switch(ft){case $c:n.depthFunc(n.NEVER);break;case Kc:n.depthFunc(n.ALWAYS);break;case jc:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case Qc:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case el:n.depthFunc(n.GREATER);break;case nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=ft}},setLocked:function(ft){D=ft},setClear:function(ft){mt!==ft&&(lt&&(ft=1-ft),n.clearDepth(ft),mt=ft)},reset:function(){D=!1,J=null,Q=null,mt=null,lt=!1}}}function s(){let D=!1,lt=null,J=null,Q=null,mt=null,ft=null,Gt=null,Ee=null,We=null;return{setTest:function(he){D||(he?nt(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(he){lt!==he&&!D&&(n.stencilMask(he),lt=he)},setFunc:function(he,En,oi){(J!==he||Q!==En||mt!==oi)&&(n.stencilFunc(he,En,oi),J=he,Q=En,mt=oi)},setOp:function(he,En,oi){(ft!==he||Gt!==En||Ee!==oi)&&(n.stencilOp(he,En,oi),ft=he,Gt=En,Ee=oi)},setLocked:function(he){D=he},setClear:function(he){We!==he&&(n.clearStencil(he),We=he)},reset:function(){D=!1,lt=null,J=null,Q=null,mt=null,ft=null,Gt=null,Ee=null,We=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,m=[],g=null,x=!1,p=null,d=null,v=null,M=null,_=null,b=null,T=null,A=new $t(0,0,0),I=0,S=!1,y=null,C=null,L=null,U=null,V=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,W=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=W>=2);let et=null,rt={},gt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),Ht=new Ae().fromArray(gt),q=new Ae().fromArray(Pt);function j(D,lt,J,Q){let mt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(D,ft),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<J;Gt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(lt+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return ft}let ot={};ot[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(n.DEPTH_TEST),a.setFunc(sr),Nt(!1),Ft(Ju),nt(n.CULL_FACE),O($n);function nt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Ct(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Dt(D,lt){return f[D]!==lt?(n.bindFramebuffer(D,lt),f[D]=lt,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ut(D,lt){let J=m,Q=!1;if(D){J=u.get(lt),J===void 0&&(J=[],u.set(lt,J));let mt=D.textures;if(J.length!==mt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Gt=mt.length;ft<Gt;ft++)J[ft]=n.COLOR_ATTACHMENT0+ft;J.length=mt.length,Q=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,Q=!0);Q&&n.drawBuffers(J)}function pe(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let qt={[ls]:n.FUNC_ADD,[Cm]:n.FUNC_SUBTRACT,[Rm]:n.FUNC_REVERSE_SUBTRACT};qt[Im]=n.MIN,qt[Pm]=n.MAX;let Se={[Lm]:n.ZERO,[Dm]:n.ONE,[Um]:n.SRC_COLOR,[Zc]:n.SRC_ALPHA,[zm]:n.SRC_ALPHA_SATURATE,[km]:n.DST_COLOR,[Om]:n.DST_ALPHA,[Nm]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[Bm]:n.ONE_MINUS_DST_COLOR,[Fm]:n.ONE_MINUS_DST_ALPHA,[Vm]:n.CONSTANT_COLOR,[Hm]:n.ONE_MINUS_CONSTANT_COLOR,[Gm]:n.CONSTANT_ALPHA,[Wm]:n.ONE_MINUS_CONSTANT_ALPHA};function O(D,lt,J,Q,mt,ft,Gt,Ee,We,he){if(D===$n){x===!0&&(Ct(n.BLEND),x=!1);return}if(x===!1&&(nt(n.BLEND),x=!0),D!==Am){if(D!==p||he!==S){if((d!==ls||_!==ls)&&(n.blendEquation(n.FUNC_ADD),d=ls,_=ls),he)switch(D){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $u:n.blendFunc(n.ONE,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $u:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ju:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,M=null,b=null,T=null,A.set(0,0,0),I=0,p=D,S=he}return}mt=mt||lt,ft=ft||J,Gt=Gt||Q,(lt!==d||mt!==_)&&(n.blendEquationSeparate(qt[lt],qt[mt]),d=lt,_=mt),(J!==v||Q!==M||ft!==b||Gt!==T)&&(n.blendFuncSeparate(Se[J],Se[Q],Se[ft],Se[Gt]),v=J,M=Q,b=ft,T=Gt),(Ee.equals(A)===!1||We!==I)&&(n.blendColor(Ee.r,Ee.g,Ee.b,We),A.copy(Ee),I=We),p=D,S=!1}function Ne(D,lt){D.side===mi?Ct(n.CULL_FACE):nt(n.CULL_FACE);let J=D.side===en;lt&&(J=!J),Nt(J),D.blending===tr&&D.transparent===!1?O($n):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Q=D.stencilWrite;o.setTest(Q),Q&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function Ft(D){D!==wm?(nt(n.CULL_FACE),D!==C&&(D===Ju?n.cullFace(n.BACK):D===Tm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),C=D}function Et(D){D!==L&&(H&&n.lineWidth(D),L=D)}function le(D,lt,J){D?(nt(n.POLYGON_OFFSET_FILL),(U!==lt||V!==J)&&(n.polygonOffset(lt,J),U=lt,V=J)):Ct(n.POLYGON_OFFSET_FILL)}function It(D){D?nt(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function R(D){D===void 0&&(D=n.TEXTURE0+B-1),et!==D&&(n.activeTexture(D),et=D)}function w(D,lt,J){J===void 0&&(et===null?J=n.TEXTURE0+B-1:J=et);let Q=rt[J];Q===void 0&&(Q={type:void 0,texture:void 0},rt[J]=Q),(Q.type!==D||Q.texture!==lt)&&(et!==J&&(n.activeTexture(J),et=J),n.bindTexture(D,lt||ot[D]),Q.type=D,Q.texture=lt)}function G(){let D=rt[et];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(D){Ht.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ht.copy(D))}function vt(D){q.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function jt(D,lt){let J=l.get(lt);J===void 0&&(J=new WeakMap,l.set(lt,J));let Q=J.get(D);Q===void 0&&(Q=n.getUniformBlockIndex(lt,D.name),J.set(D,Q))}function Yt(D,lt){let Q=l.get(lt).get(D);c.get(lt)!==Q&&(n.uniformBlockBinding(lt,Q,D.__bindingPointIndex),c.set(lt,Q))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},et=null,rt={},f={},u=new WeakMap,m=[],g=null,x=!1,p=null,d=null,v=null,M=null,_=null,b=null,T=null,A=new $t(0,0,0),I=0,S=!1,y=null,C=null,L=null,U=null,V=null,Ht.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:Ct,bindFramebuffer:Dt,drawBuffers:Ut,useProgram:pe,setBlending:O,setMaterial:Ne,setFlipSided:Nt,setCullFace:Ft,setLineWidth:Et,setPolygonOffset:le,setScissorTest:It,activeTexture:R,bindTexture:w,unbindTexture:G,compressedTexImage2D:Z,compressedTexImage3D:$,texImage2D:yt,texImage3D:Lt,updateUBOMapping:jt,uniformBlockBinding:Yt,texStorage2D:ee,texStorage3D:it,texSubImage2D:K,texSubImage3D:Mt,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:kt,viewport:vt,reset:ge}}function Jf(n,t,e,i){let s=mv(i);switch(e){case ld:return n*t;case ud:return n*t;case fd:return n*t*2;case ph:return n*t/s.components*s.byteLength;case mh:return n*t/s.components*s.byteLength;case dd:return n*t*2/s.components*s.byteLength;case gh:return n*t*2/s.components*s.byteLength;case hd:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case xh:return n*t*4/s.components*s.byteLength;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ca:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:case hl:return Math.max(n,16)*Math.max(t,8)/4;case al:case ll:return Math.max(n,8)*Math.max(t,8)/2;case ul:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ha:case Cl:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pd:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pl:case Ll:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mv(n){switch(n){case yi:case od:return{byteLength:1,components:1};case Yr:case ad:case no:return{byteLength:2,components:1};case fh:case dh:return{byteLength:2,components:4};case ds:case uh:case Zn:return{byteLength:4,components:1};case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function gv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,h=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):da("canvas")}function x(R,w,G){let Z=1,$=It(R);if(($.width>G||$.height>G)&&(Z=G/Math.max($.width,$.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(Z*$.width),Mt=Math.floor(Z*$.height);f===void 0&&(f=g(K,Mt));let ut=w?g(K,Mt):f;return ut.width=K,ut.height=Mt,ut.getContext("2d").drawImage(R,0,0,K,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+K+"x"+Mt+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,w,G,Z,$=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=w;if(w===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),w===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),w===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),w===n.RGBA){let Mt=$?Na:ne.getTransfer(Z);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Mt===fe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(R,w){let G;return R?w===null||w===ds||w===ar?G=n.DEPTH24_STENCIL8:w===Zn?G=n.DEPTH32F_STENCIL8:w===Yr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ds||w===ar?G=n.DEPTH_COMPONENT24:w===Zn?G=n.DEPTH_COMPONENT32F:w===Yr&&(G=n.DEPTH_COMPONENT16),G}function b(R,w){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ve&&R.minFilter!==Yn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function T(R){let w=R.target;w.removeEventListener("dispose",T),I(w),w.isVideoTexture&&h.delete(w)}function A(R){let w=R.target;w.removeEventListener("dispose",A),y(w)}function I(R){let w=i.get(R);if(w.__webglInit===void 0)return;let G=R.source,Z=u.get(G);if(Z){let $=Z[w.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(R),Object.keys(Z).length===0&&u.delete(G)}i.remove(R)}function S(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let G=R.source,Z=u.get(G);delete Z[w.__cacheKey],a.memory.textures--}function y(R){let w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let $=0;$<w.__webglFramebuffer[Z].length;$++)n.deleteFramebuffer(w.__webglFramebuffer[Z][$]);else n.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[Z]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=R.textures;for(let Z=0,$=G.length;Z<$;Z++){let K=i.get(G[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(G[Z])}i.remove(R)}let C=0;function L(){C=0}function U(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function V(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function B(R,w){let G=i.get(R);if(R.isVideoTexture&&Et(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,R,w);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function H(R,w){let G=i.get(R);if(R.version>0&&G.__version!==R.version){q(G,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function W(R,w){let G=i.get(R);if(R.version>0&&G.__version!==R.version){q(G,R,w);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function z(R,w){let G=i.get(R);if(R.version>0&&G.__version!==R.version){j(G,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}let et={[rl]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[ol]:n.MIRRORED_REPEAT},rt={[Ve]:n.NEAREST,[t0]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[_c]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},gt={[s0]:n.NEVER,[h0]:n.ALWAYS,[r0]:n.LESS,[gd]:n.LEQUAL,[o0]:n.EQUAL,[l0]:n.GEQUAL,[a0]:n.GREATER,[c0]:n.NOTEQUAL};function Pt(R,w){if(w.type===Zn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Yn||w.magFilter===_c||w.magFilter===Uo||w.magFilter===fs||w.minFilter===Yn||w.minFilter===_c||w.minFilter===Uo||w.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,et[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,et[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,et[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,rt[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ve||w.minFilter!==Uo&&w.minFilter!==fs||w.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ht(R,w){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));let Z=w.source,$=u.get(Z);$===void 0&&($={},u.set(Z,$));let K=V(w);if(K!==R.__cacheKey){$[K]===void 0&&($[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),$[K].usedTimes++;let Mt=$[R.__cacheKey];Mt!==void 0&&($[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(w)),R.__cacheKey=K,R.__webglTexture=$[K].texture}return G}function q(R,w,G){let Z=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=n.TEXTURE_3D);let $=Ht(R,w),K=w.source;e.bindTexture(Z,R.__webglTexture,n.TEXTURE0+G);let Mt=i.get(K);if(K.version!==Mt.__version||$===!0){e.activeTexture(n.TEXTURE0+G);let ut=ne.getPrimaries(ne.workingColorSpace),_t=w.colorSpace===Bi?null:ne.getPrimaries(w.colorSpace),ee=w.colorSpace===Bi||ut===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let it=x(w.image,!1,s.maxTextureSize);it=le(w,it);let yt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),kt=M(w.internalFormat,yt,Lt,w.colorSpace,w.isVideoTexture);Pt(Z,w);let vt,jt=w.mipmaps,Yt=w.isVideoTexture!==!0,ge=Mt.__version===void 0||$===!0,D=K.dataReady,lt=b(w,it);if(w.isDepthTexture)kt=_(w.format===cr,w.type),ge&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,kt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,kt,it.width,it.height,0,yt,Lt,null));else if(w.isDataTexture)if(jt.length>0){Yt&&ge&&e.texStorage2D(n.TEXTURE_2D,lt,kt,jt[0].width,jt[0].height);for(let J=0,Q=jt.length;J<Q;J++)vt=jt[J],Yt?D&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,vt.width,vt.height,yt,Lt,vt.data):e.texImage2D(n.TEXTURE_2D,J,kt,vt.width,vt.height,0,yt,Lt,vt.data);w.generateMipmaps=!1}else Yt?(ge&&e.texStorage2D(n.TEXTURE_2D,lt,kt,it.width,it.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,yt,Lt,it.data)):e.texImage2D(n.TEXTURE_2D,0,kt,it.width,it.height,0,yt,Lt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Yt&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,kt,jt[0].width,jt[0].height,it.depth);for(let J=0,Q=jt.length;J<Q;J++)if(vt=jt[J],w.format!==Ln)if(yt!==null)if(Yt){if(D)if(w.layerUpdates.size>0){let mt=Jf(vt.width,vt.height,w.format,w.type);for(let ft of w.layerUpdates){let Gt=vt.data.subarray(ft*mt/vt.data.BYTES_PER_ELEMENT,(ft+1)*mt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,ft,vt.width,vt.height,1,yt,Gt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,vt.width,vt.height,it.depth,yt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,kt,vt.width,vt.height,it.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,vt.width,vt.height,it.depth,yt,Lt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,kt,vt.width,vt.height,it.depth,0,yt,Lt,vt.data)}else{Yt&&ge&&e.texStorage2D(n.TEXTURE_2D,lt,kt,jt[0].width,jt[0].height);for(let J=0,Q=jt.length;J<Q;J++)vt=jt[J],w.format!==Ln?yt!==null?Yt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,vt.width,vt.height,yt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,J,kt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?D&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,vt.width,vt.height,yt,Lt,vt.data):e.texImage2D(n.TEXTURE_2D,J,kt,vt.width,vt.height,0,yt,Lt,vt.data)}else if(w.isDataArrayTexture)if(Yt){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,kt,it.width,it.height,it.depth),D)if(w.layerUpdates.size>0){let J=Jf(it.width,it.height,w.format,w.type);for(let Q of w.layerUpdates){let mt=it.data.subarray(Q*J/it.data.BYTES_PER_ELEMENT,(Q+1)*J/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,yt,Lt,mt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,Lt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,it.width,it.height,it.depth,0,yt,Lt,it.data);else if(w.isData3DTexture)Yt?(ge&&e.texStorage3D(n.TEXTURE_3D,lt,kt,it.width,it.height,it.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,Lt,it.data)):e.texImage3D(n.TEXTURE_3D,0,kt,it.width,it.height,it.depth,0,yt,Lt,it.data);else if(w.isFramebufferTexture){if(ge)if(Yt)e.texStorage2D(n.TEXTURE_2D,lt,kt,it.width,it.height);else{let J=it.width,Q=it.height;for(let mt=0;mt<lt;mt++)e.texImage2D(n.TEXTURE_2D,mt,kt,J,Q,0,yt,Lt,null),J>>=1,Q>>=1}}else if(jt.length>0){if(Yt&&ge){let J=It(jt[0]);e.texStorage2D(n.TEXTURE_2D,lt,kt,J.width,J.height)}for(let J=0,Q=jt.length;J<Q;J++)vt=jt[J],Yt?D&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,yt,Lt,vt):e.texImage2D(n.TEXTURE_2D,J,kt,yt,Lt,vt);w.generateMipmaps=!1}else if(Yt){if(ge){let J=It(it);e.texStorage2D(n.TEXTURE_2D,lt,kt,J.width,J.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Lt,it)}else e.texImage2D(n.TEXTURE_2D,0,kt,yt,Lt,it);p(w)&&d(Z),Mt.__version=K.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function j(R,w,G){if(w.image.length!==6)return;let Z=Ht(R,w),$=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let K=i.get($);if($.version!==K.__version||Z===!0){e.activeTexture(n.TEXTURE0+G);let Mt=ne.getPrimaries(ne.workingColorSpace),ut=w.colorSpace===Bi?null:ne.getPrimaries(w.colorSpace),_t=w.colorSpace===Bi||Mt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let ee=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,yt=[];for(let Q=0;Q<6;Q++)!ee&&!it?yt[Q]=x(w.image[Q],!0,s.maxCubemapSize):yt[Q]=it?w.image[Q].image:w.image[Q],yt[Q]=le(w,yt[Q]);let Lt=yt[0],kt=r.convert(w.format,w.colorSpace),vt=r.convert(w.type),jt=M(w.internalFormat,kt,vt,w.colorSpace),Yt=w.isVideoTexture!==!0,ge=K.__version===void 0||Z===!0,D=$.dataReady,lt=b(w,Lt);Pt(n.TEXTURE_CUBE_MAP,w);let J;if(ee){Yt&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,jt,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){J=yt[Q].mipmaps;for(let mt=0;mt<J.length;mt++){let ft=J[mt];w.format!==Ln?kt!==null?Yt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,kt,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,jt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,kt,vt,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,jt,ft.width,ft.height,0,kt,vt,ft.data)}}}else{if(J=w.mipmaps,Yt&&ge){J.length>0&&lt++;let Q=It(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Yt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,yt[Q].width,yt[Q].height,kt,vt,yt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,yt[Q].width,yt[Q].height,0,kt,vt,yt[Q].data);for(let mt=0;mt<J.length;mt++){let Gt=J[mt].image[Q].image;Yt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Gt.width,Gt.height,kt,vt,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,jt,Gt.width,Gt.height,0,kt,vt,Gt.data)}}else{Yt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,kt,vt,yt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,kt,vt,yt[Q]);for(let mt=0;mt<J.length;mt++){let ft=J[mt];Yt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,kt,vt,ft.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,jt,kt,vt,ft.image[Q])}}}p(w)&&d(n.TEXTURE_CUBE_MAP),K.__version=$.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ot(R,w,G,Z,$,K){let Mt=r.convert(G.format,G.colorSpace),ut=r.convert(G.type),_t=M(G.internalFormat,Mt,ut,G.colorSpace),ee=i.get(w),it=i.get(G);if(it.__renderTarget=w,!ee.__hasExternalTextures){let yt=Math.max(1,w.width>>K),Lt=Math.max(1,w.height>>K);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,K,_t,yt,Lt,w.depth,0,Mt,ut,null):e.texImage2D($,K,_t,yt,Lt,0,Mt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Ft(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,$,it.__webglTexture,0,Nt(w)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,$,it.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(R,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let Z=w.depthTexture,$=Z&&Z.isDepthTexture?Z.type:null,K=_(w.stencilBuffer,$),Mt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=Nt(w);Ft(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,K,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,R)}else{let Z=w.textures;for(let $=0;$<Z.length;$++){let K=Z[$],Mt=r.convert(K.format,K.colorSpace),ut=r.convert(K.type),_t=M(K.internalFormat,Mt,ut,K.colorSpace),ee=Nt(w);G&&Ft(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,_t,w.width,w.height):Ft(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,_t,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,_t,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let $=Z.__webglTexture,K=Nt(w);if(w.depthTexture.format===er)Ft(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(w.depthTexture.format===cr)Ft(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Dt(R){let w=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){let $=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",$)};Z.addEventListener("dispose",$),w.__depthDisposeCallback=$}w.__boundDepthTexture=Z}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ct(w.__webglFramebuffer,R)}else if(G){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=n.createRenderbuffer(),nt(w.__webglDepthbuffer[Z],R,!1);else{let $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),nt(w.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,$)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(R,w,G){let Z=i.get(R);w!==void 0&&ot(Z.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Dt(R)}function pe(R){let w=R.texture,G=i.get(R),Z=i.get(w);R.addEventListener("dispose",A);let $=R.textures,K=R.isWebGLCubeRenderTarget===!0,Mt=$.length>1;if(Mt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=w.version,a.memory.textures++),K){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let _t=0;_t<w.mipmaps.length;_t++)G.__webglFramebuffer[ut][_t]=n.createFramebuffer()}else G.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)G.__webglFramebuffer[ut]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let ut=0,_t=$.length;ut<_t;ut++){let ee=i.get($[ut]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Ft(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ut=0;ut<$.length;ut++){let _t=$[ut];G.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ut]);let ee=r.convert(_t.format,_t.colorSpace),it=r.convert(_t.type),yt=M(_t.internalFormat,ee,it,_t.colorSpace,R.isXRRenderTarget===!0),Lt=Nt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,yt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,G.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Pt(n.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)ot(G.__webglFramebuffer[ut][_t],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else ot(G.__webglFramebuffer[ut],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);p(w)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ut=0,_t=$.length;ut<_t;ut++){let ee=$[ut],it=i.get(ee);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Pt(n.TEXTURE_2D,ee),ot(G.__webglFramebuffer,R,ee,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,0),p(ee)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,Z.__webglTexture),Pt(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)ot(G.__webglFramebuffer[_t],R,w,n.COLOR_ATTACHMENT0,ut,_t);else ot(G.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,ut,0);p(w)&&d(ut),e.unbindTexture()}R.depthBuffer&&Dt(R)}function qt(R){let w=R.textures;for(let G=0,Z=w.length;G<Z;G++){let $=w[G];if(p($)){let K=v(R),Mt=i.get($).__webglTexture;e.bindTexture(K,Mt),d(K),e.unbindTexture()}}}let Se=[],O=[];function Ne(R){if(R.samples>0){if(Ft(R)===!1){let w=R.textures,G=R.width,Z=R.height,$=n.COLOR_BUFFER_BIT,K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(R),ut=w.length>1;if(ut)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let ee=i.get(w[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,$,n.NEAREST),c===!0&&(Se.length=0,O.length=0,Se.push(n.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Se.push(K),O.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let ee=i.get(w[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Nt(R){return Math.min(s.maxSamples,R.samples)}function Ft(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Et(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function le(R,w){let G=R.colorSpace,Z=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==pr&&G!==Bi&&(ne.getTransfer(G)===fe?(Z!==Ln||$!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function It(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=Ut,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Ft}function xv(n,t){function e(i,s=Bi){let r,a=ne.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===fh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===od)return n.BYTE;if(i===ad)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===uh)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===no)return n.HALF_FLOAT;if(i===ld)return n.ALPHA;if(i===hd)return n.RGB;if(i===Ln)return n.RGBA;if(i===ud)return n.LUMINANCE;if(i===fd)return n.LUMINANCE_ALPHA;if(i===er)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===ph)return n.RED;if(i===mh)return n.RED_INTEGER;if(i===dd)return n.RG;if(i===gh)return n.RG_INTEGER;if(i===xh)return n.RGBA_INTEGER;if(i===oa||i===aa||i===ca||i===la)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===al||i===cl||i===ll||i===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ul||i===fl||i===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ul||i===fl)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===Ml||i===bl||i===Sl||i===wl||i===Tl||i===El||i===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ha||i===Cl||i===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ha)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pd||i===Il||i===Pl||i===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Zl=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Jn=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},_v={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&u>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_v)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new jn({vertexShader:yv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends Gi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,g=null,x=new Jl,p=e.getContextAttributes(),d=null,v=null,M=[],_=[],b=new Jt,T=null,A=new mn;A.viewport=new Ae;let I=new mn;I.viewport=new Ae;let S=[A,I],y=new Zl,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=M[q];return j===void 0&&(j=new qr,M[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=M[q];return j===void 0&&(j=new qr,M[q]=j),j.getGripSpace()},this.getHand=function(q){let j=M[q];return j===void 0&&(j=new qr,M[q]=j),j.getHandSpace()};function U(q){let j=_.indexOf(q.inputSource);if(j===-1)return;let ot=M[j];ot!==void 0&&(ot.update(q.inputSource,q.frame,l||a),ot.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",B);for(let q=0;q<M.length;q++){let j=_[q];j!==null&&(_[q]=null,M[q].disconnect(j))}C=null,L=null,x.reset(),t.setRenderTarget(d),m=null,u=null,f=null,s=null,v=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",V),s.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){let j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new vi(m.framebufferWidth,m.framebufferHeight,{format:Ln,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,ot=null,nt=null;p.depth&&(nt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=p.stencil?cr:er,ot=p.stencil?ar:ds);let Ct={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new vi(u.textureWidth,u.textureHeight,{format:Ln,type:yi,depthTexture:new ba(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(q){for(let j=0;j<q.removed.length;j++){let ot=q.removed[j],nt=_.indexOf(ot);nt>=0&&(_[nt]=null,M[nt].disconnect(ot))}for(let j=0;j<q.added.length;j++){let ot=q.added[j],nt=_.indexOf(ot);if(nt===-1){for(let Dt=0;Dt<M.length;Dt++)if(Dt>=_.length){_.push(ot),nt=Dt;break}else if(_[Dt]===null){_[Dt]=ot,nt=Dt;break}if(nt===-1)break}let Ct=M[nt];Ct&&Ct.connect(ot)}}let H=new k,W=new k;function z(q,j,ot){H.setFromMatrixPosition(j.matrixWorld),W.setFromMatrixPosition(ot.matrixWorld);let nt=H.distanceTo(W),Ct=j.projectionMatrix.elements,Dt=ot.projectionMatrix.elements,Ut=Ct[14]/(Ct[10]-1),pe=Ct[14]/(Ct[10]+1),qt=(Ct[9]+1)/Ct[5],Se=(Ct[9]-1)/Ct[5],O=(Ct[8]-1)/Ct[0],Ne=(Dt[8]+1)/Dt[0],Nt=Ut*O,Ft=Ut*Ne,Et=nt/(-O+Ne),le=Et*-O;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(le),q.translateZ(Et),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ct[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let It=Ut+Et,R=pe+Et,w=Nt-le,G=Ft+(nt-le),Z=qt*pe/R*It,$=Se*pe/R*It;q.projectionMatrix.makePerspective(w,G,Z,$,It,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function et(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,ot=q.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),y.near=I.near=A.near=j,y.far=I.far=A.far=ot,(C!==y.near||L!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,L=y.far),A.layers.mask=q.layers.mask|2,I.layers.mask=q.layers.mask|4,y.layers.mask=A.layers.mask|I.layers.mask;let nt=q.parent,Ct=y.cameras;et(y,nt);for(let Dt=0;Dt<Ct.length;Dt++)et(Ct[Dt],nt);Ct.length===2?z(y,A,I):y.projectionMatrix.copy(A.projectionMatrix),rt(q,y,nt)};function rt(q,j,ot){ot===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(ot.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Zr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let gt=null;function Pt(q,j){if(h=j.getViewerPose(l||a),g=j,h!==null){let ot=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let nt=!1;ot.length!==y.cameras.length&&(y.cameras.length=0,nt=!0);for(let Dt=0;Dt<ot.length;Dt++){let Ut=ot[Dt],pe=null;if(m!==null)pe=m.getViewport(Ut);else{let Se=f.getViewSubImage(u,Ut);pe=Se.viewport,Dt===0&&(t.setRenderTargetTextures(v,Se.colorTexture,u.ignoreDepthValues?void 0:Se.depthStencilTexture),t.setRenderTarget(v))}let qt=S[Dt];qt===void 0&&(qt=new mn,qt.layers.enable(Dt),qt.viewport=new Ae,S[Dt]=qt),qt.matrix.fromArray(Ut.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Ut.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(pe.x,pe.y,pe.width,pe.height),Dt===0&&(y.matrix.copy(qt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),nt===!0&&y.cameras.push(qt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Dt=f.getDepthInformation(ot[0]);Dt&&Dt.isValid&&Dt.texture&&x.init(t,Dt,s.renderState)}}for(let ot=0;ot<M.length;ot++){let nt=_[ot],Ct=M[ot];nt!==null&&Ct!==void 0&&Ct.update(nt,j,l||a)}gt&&gt(q,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Ht=new vd;Ht.setAnimationLoop(Pt),this.setAnimationLoop=function(q){gt=q},this.dispose=function(){}}},as=new Kn,Mv=new _e;function bv(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,yd(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,M,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,v,M):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===en&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===en&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=t.get(d),M=v.envMap,_=v.envMapRotation;M&&(p.envMap.value=M,as.copy(_),as.x*=-1,as.y*=-1,as.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),p.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(as)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,v,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=M*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let v=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sv(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let _=M.program;i.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",p));let b=M.program;i.updateUBOMapping(v,b);let T=t.render.frame;r[v.id]!==T&&(u(v),r[v.id]=T)}function h(v){let M=f();v.__bindingPointIndex=M;let _=n.createBuffer(),b=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let M=s[v.id],_=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,A=_.length;T<A;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,y=I.length;S<y;S++){let C=I[S];if(m(C,T,S,b)===!0){let L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],V=0;for(let B=0;B<U.length;B++){let H=U[B],W=x(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,L+V,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,V),V+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,M,_,b){let T=v.value,A=M+"_"+_;if(b[A]===void 0)return typeof T=="number"||typeof T=="boolean"?b[A]=T:b[A]=T.clone(),!0;{let I=b[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return b[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(v){let M=v.uniforms,_=0,b=16;for(let A=0,I=M.length;A<I;A++){let S=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,C=S.length;y<C;y++){let L=S[y],U=Array.isArray(L.value)?L.value:[L.value];for(let V=0,B=U.length;V<B;V++){let H=U[V],W=x(H),z=_%b,et=z%W.boundary,rt=z+et;_+=et,rt!==0&&b-rt<W.storage&&(_+=b-rt),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=W.storage}}}let T=_%b;return T>0&&(_+=b-T),v.__size=_,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function p(v){let M=v.target;M.removeEventListener("dispose",p);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Sa=class{constructor(t={}){let{canvas:e=A0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=Vi,this.toneMappingExposure=1;let _=this,b=!1,T=0,A=0,I=null,S=-1,y=null,C=new Ae,L=new Ae,U=null,V=new $t(0),B=0,H=e.width,W=e.height,z=1,et=null,rt=null,gt=new Ae(0,0,H,W),Pt=new Ae(0,0,H,W),Ht=!1,q=new $r,j=!1,ot=!1,nt=new _e,Ct=new _e,Dt=new k,Ut=new Ae,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Se(){return I===null?z:1}let O=i;function Ne(E,N){return e.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),O===null){let N="webgl2";if(O=Ne(N,E),O===null)throw Ne(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Nt,Ft,Et,le,It,R,w,G,Z,$,K,Mt,ut,_t,ee,it,yt,Lt,kt,vt,jt,Yt,ge,D;function lt(){Nt=new B_(O),Nt.init(),Yt=new xv(O,Nt),Ft=new D_(O,Nt,t,Yt),Et=new pv(O,Nt),Ft.reverseDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),le=new H_(O),It=new ev,R=new gv(O,Nt,Et,It,Ft,Yt,le),w=new N_(_),G=new k_(_),Z=new J0(O),ge=new P_(O,Z),$=new z_(O,Z,le,ge),K=new W_(O,$,Z,le),kt=new G_(O,Ft,R),it=new U_(It),Mt=new tv(_,w,G,Nt,Ft,ge,it),ut=new bv(_,It),_t=new iv,ee=new lv(Nt),Lt=new I_(_,w,G,Et,K,m,c),yt=new fv(_,K,Ft),D=new Sv(O,le,Ft,Et),vt=new L_(O,Nt,le),jt=new V_(O,Nt,le),le.programs=Mt.programs,_.capabilities=Ft,_.extensions=Nt,_.properties=It,_.renderLists=_t,_.shadowMap=yt,_.state=Et,_.info=le}lt();let J=new $l(_,O);this.xr=J,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(H,W,!1))},this.getSize=function(E){return E.set(H,W)},this.setSize=function(E,N,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,W=N,e.width=Math.floor(E*z),e.height=Math.floor(N*z),X===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(H*z,W*z).floor()},this.setDrawingBufferSize=function(E,N,X){H=E,W=N,z=X,e.width=Math.floor(E*X),e.height=Math.floor(N*X),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(gt)},this.setViewport=function(E,N,X,Y){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,N,X,Y),Et.viewport(C.copy(gt).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(Pt)},this.setScissor=function(E,N,X,Y){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,N,X,Y),Et.scissor(L.copy(Pt).multiplyScalar(z).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(E){Et.setScissorTest(Ht=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(E=!0,N=!0,X=!0){let Y=0;if(E){let F=!1;if(I!==null){let st=I.texture.format;F=st===xh||st===gh||st===mh}if(F){let st=I.texture.type,dt=st===yi||st===ds||st===Yr||st===ar||st===fh||st===dh,bt=Lt.getClearColor(),St=Lt.getClearAlpha(),Vt=bt.r,Wt=bt.g,wt=bt.b;dt?(g[0]=Vt,g[1]=Wt,g[2]=wt,g[3]=St,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Vt,x[1]=Wt,x[2]=wt,x[3]=St,O.clearBufferiv(O.COLOR,0,x))}else Y|=O.COLOR_BUFFER_BIT}N&&(Y|=O.DEPTH_BUFFER_BIT),X&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),ee.dispose(),It.dispose(),w.dispose(),G.dispose(),K.dispose(),ge.dispose(),D.dispose(),Mt.dispose(),J.dispose(),J.removeEventListener("sessionstart",ku),J.removeEventListener("sessionend",Bu),ts.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=le.autoReset,N=yt.enabled,X=yt.autoUpdate,Y=yt.needsUpdate,F=yt.type;lt(),le.autoReset=E,yt.enabled=N,yt.autoUpdate=X,yt.needsUpdate=Y,yt.type=F}function ft(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Gt(E){let N=E.target;N.removeEventListener("dispose",Gt),Ee(N)}function Ee(E){We(E),It.remove(E)}function We(E){let N=It.get(E).programs;N!==void 0&&(N.forEach(function(X){Mt.releaseProgram(X)}),E.isShaderMaterial&&Mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,X,Y,F,st){N===null&&(N=pe);let dt=F.isMesh&&F.matrixWorld.determinant()<0,bt=Mm(E,N,X,Y,F);Et.setMaterial(Y,dt);let St=X.index,Vt=1;if(Y.wireframe===!0){if(St=$.getWireframeAttribute(X),St===void 0)return;Vt=2}let Wt=X.drawRange,wt=X.attributes.position,re=Wt.start*Vt,xe=(Wt.start+Wt.count)*Vt;st!==null&&(re=Math.max(re,st.start*Vt),xe=Math.min(xe,(st.start+st.count)*Vt)),St!==null?(re=Math.max(re,0),xe=Math.min(xe,St.count)):wt!=null&&(re=Math.max(re,0),xe=Math.min(xe,wt.count));let ve=xe-re;if(ve<0||ve===1/0)return;ge.setup(F,Y,bt,X,St);let tn,oe=vt;if(St!==null&&(tn=Z.get(St),oe=jt,oe.setIndex(tn)),F.isMesh)Y.wireframe===!0?(Et.setLineWidth(Y.wireframeLinewidth*Se()),oe.setMode(O.LINES)):oe.setMode(O.TRIANGLES);else if(F.isLine){let Tt=Y.linewidth;Tt===void 0&&(Tt=1),Et.setLineWidth(Tt*Se()),F.isLineSegments?oe.setMode(O.LINES):F.isLineLoop?oe.setMode(O.LINE_LOOP):oe.setMode(O.LINE_STRIP)}else F.isPoints?oe.setMode(O.POINTS):F.isSprite&&oe.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)oe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))oe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Tt=F._multiDrawStarts,ai=F._multiDrawCounts,ae=F._multiDrawCount,An=St?Z.get(St).bytesPerElement:1,Ds=It.get(Y).currentProgram.getUniforms();for(let fn=0;fn<ae;fn++)Ds.setValue(O,"_gl_DrawID",fn),oe.render(Tt[fn]/An,ai[fn])}else if(F.isInstancedMesh)oe.renderInstances(re,ve,F.count);else if(X.isInstancedBufferGeometry){let Tt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ai=Math.min(X.instanceCount,Tt);oe.renderInstances(re,ve,ai)}else oe.render(re,ve)};function he(E,N,X){E.transparent===!0&&E.side===mi&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Lo(E,N,X),E.side=Hi,E.needsUpdate=!0,Lo(E,N,X),E.side=mi):Lo(E,N,X)}this.compile=function(E,N,X=null){X===null&&(X=E),d=ee.get(X),d.init(N),M.push(d),X.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),E!==X&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let Y=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let st=F.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){let bt=st[dt];he(bt,X,F),Y.add(bt)}else he(st,X,F),Y.add(st)}),M.pop(),d=null,Y},this.compileAsync=function(E,N,X=null){let Y=this.compile(E,N,X);return new Promise(F=>{function st(){if(Y.forEach(function(dt){It.get(dt).currentProgram.isReady()&&Y.delete(dt)}),Y.size===0){F(E);return}setTimeout(st,10)}Nt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let En=null;function oi(E){En&&En(E)}function ku(){ts.stop()}function Bu(){ts.start()}let ts=new vd;ts.setAnimationLoop(oi),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(E){En=E,J.setAnimationLoop(E),E===null?ts.stop():ts.start()},J.addEventListener("sessionstart",ku),J.addEventListener("sessionend",Bu),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(N),N=J.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,N,I),d=ee.get(E,M.length),d.init(N),M.push(d),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(Ct),ot=this.localClippingEnabled,j=it.init(this.clippingPlanes,ot),p=_t.get(E,v.length),p.init(),v.push(p),J.enabled===!0&&J.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&gc(st,N,-1/0,_.sortObjects)}gc(E,N,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(et,rt),qt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,qt&&Lt.addToRenderList(p,E),this.info.render.frame++,j===!0&&it.beginShadows();let X=d.state.shadowsArray;yt.render(X,E,N),j===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,F=p.transmissive;if(d.setupLights(),N.isArrayCamera){let st=N.cameras;if(F.length>0)for(let dt=0,bt=st.length;dt<bt;dt++){let St=st[dt];Vu(Y,F,E,St)}qt&&Lt.render(E);for(let dt=0,bt=st.length;dt<bt;dt++){let St=st[dt];zu(p,E,St,St.viewport)}}else F.length>0&&Vu(Y,F,E,N),qt&&Lt.render(E),zu(p,E,N);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(_,E,N),ge.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(d=M[M.length-1],j===!0&&it.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function gc(E,N,X,Y){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){Y&&Ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);let dt=K.update(E),bt=E.material;bt.visible&&p.push(E,dt,bt,X,Ut.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){let dt=K.update(E),bt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ut.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ut.copy(dt.boundingSphere.center)),Ut.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(bt)){let St=dt.groups;for(let Vt=0,Wt=St.length;Vt<Wt;Vt++){let wt=St[Vt],re=bt[wt.materialIndex];re&&re.visible&&p.push(E,dt,re,X,Ut.z,wt)}}else bt.visible&&p.push(E,dt,bt,X,Ut.z,null)}}let st=E.children;for(let dt=0,bt=st.length;dt<bt;dt++)gc(st[dt],N,X,Y)}function zu(E,N,X,Y){let F=E.opaque,st=E.transmissive,dt=E.transparent;d.setupLightsView(X),j===!0&&it.setGlobalState(_.clippingPlanes,X),Y&&Et.viewport(C.copy(Y)),F.length>0&&Po(F,N,X),st.length>0&&Po(st,N,X),dt.length>0&&Po(dt,N,X),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Vu(E,N,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new vi(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?no:yi,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let st=d.state.transmissionRenderTarget[Y.id],dt=Y.viewport||C;st.setSize(dt.z,dt.w);let bt=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(V),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),qt&&Lt.render(X);let St=_.toneMapping;_.toneMapping=Vi;let Vt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),j===!0&&it.setGlobalState(_.clippingPlanes,Y),Po(E,X,Y),R.updateMultisampleRenderTarget(st),R.updateRenderTargetMipmap(st),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let wt=0,re=N.length;wt<re;wt++){let xe=N[wt],ve=xe.object,tn=xe.geometry,oe=xe.material,Tt=xe.group;if(oe.side===mi&&ve.layers.test(Y.layers)){let ai=oe.side;oe.side=en,oe.needsUpdate=!0,Hu(ve,X,Y,tn,oe,Tt),oe.side=ai,oe.needsUpdate=!0,Wt=!0}}Wt===!0&&(R.updateMultisampleRenderTarget(st),R.updateRenderTargetMipmap(st))}_.setRenderTarget(bt),_.setClearColor(V,B),Vt!==void 0&&(Y.viewport=Vt),_.toneMapping=St}function Po(E,N,X){let Y=N.isScene===!0?N.overrideMaterial:null;for(let F=0,st=E.length;F<st;F++){let dt=E[F],bt=dt.object,St=dt.geometry,Vt=Y===null?dt.material:Y,Wt=dt.group;bt.layers.test(X.layers)&&Hu(bt,N,X,St,Vt,Wt)}}function Hu(E,N,X,Y,F,st){E.onBeforeRender(_,N,X,Y,F,st),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,N,X,Y,E,st),F.transparent===!0&&F.side===mi&&F.forceSinglePass===!1?(F.side=en,F.needsUpdate=!0,_.renderBufferDirect(X,N,Y,F,E,st),F.side=Hi,F.needsUpdate=!0,_.renderBufferDirect(X,N,Y,F,E,st),F.side=mi):_.renderBufferDirect(X,N,Y,F,E,st),E.onAfterRender(_,N,X,Y,F,st)}function Lo(E,N,X){N.isScene!==!0&&(N=pe);let Y=It.get(E),F=d.state.lights,st=d.state.shadowsArray,dt=F.state.version,bt=Mt.getParameters(E,F.state,st,N,X),St=Mt.getProgramCacheKey(bt),Vt=Y.programs;Y.environment=E.isMeshStandardMaterial?N.environment:null,Y.fog=N.fog,Y.envMap=(E.isMeshStandardMaterial?G:w).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",Gt),Vt=new Map,Y.programs=Vt);let Wt=Vt.get(St);if(Wt!==void 0){if(Y.currentProgram===Wt&&Y.lightsStateVersion===dt)return Wu(E,bt),Wt}else bt.uniforms=Mt.getUniforms(E),E.onBeforeCompile(bt,_),Wt=Mt.acquireProgram(bt,St),Vt.set(St,Wt),Y.uniforms=bt.uniforms;let wt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(wt.clippingPlanes=it.uniform),Wu(E,bt),Y.needsLights=Sm(E),Y.lightsStateVersion=dt,Y.needsLights&&(wt.ambientLightColor.value=F.state.ambient,wt.lightProbe.value=F.state.probe,wt.directionalLights.value=F.state.directional,wt.directionalLightShadows.value=F.state.directionalShadow,wt.spotLights.value=F.state.spot,wt.spotLightShadows.value=F.state.spotShadow,wt.rectAreaLights.value=F.state.rectArea,wt.ltc_1.value=F.state.rectAreaLTC1,wt.ltc_2.value=F.state.rectAreaLTC2,wt.pointLights.value=F.state.point,wt.pointLightShadows.value=F.state.pointShadow,wt.hemisphereLights.value=F.state.hemi,wt.directionalShadowMap.value=F.state.directionalShadowMap,wt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,wt.spotShadowMap.value=F.state.spotShadowMap,wt.spotLightMatrix.value=F.state.spotLightMatrix,wt.spotLightMap.value=F.state.spotLightMap,wt.pointShadowMap.value=F.state.pointShadowMap,wt.pointShadowMatrix.value=F.state.pointShadowMatrix),Y.currentProgram=Wt,Y.uniformsList=null,Wt}function Gu(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=ir.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Wu(E,N){let X=It.get(E);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Mm(E,N,X,Y,F){N.isScene!==!0&&(N=pe),R.resetTextureUnits();let st=N.fog,dt=Y.isMeshStandardMaterial?N.environment:null,bt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:pr,St=(Y.isMeshStandardMaterial?G:w).get(Y.envMap||dt),Vt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Wt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),wt=!!X.morphAttributes.position,re=!!X.morphAttributes.normal,xe=!!X.morphAttributes.color,ve=Vi;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ve=_.toneMapping);let tn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,oe=tn!==void 0?tn.length:0,Tt=It.get(Y),ai=d.state.lights;if(j===!0&&(ot===!0||E!==y)){let gn=E===y&&Y.id===S;it.setState(Y,E,gn)}let ae=!1;Y.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ai.state.version||Tt.outputColorSpace!==bt||F.isBatchedMesh&&Tt.batching===!1||!F.isBatchedMesh&&Tt.batching===!0||F.isBatchedMesh&&Tt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Tt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Tt.instancing===!1||!F.isInstancedMesh&&Tt.instancing===!0||F.isSkinnedMesh&&Tt.skinning===!1||!F.isSkinnedMesh&&Tt.skinning===!0||F.isInstancedMesh&&Tt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Tt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Tt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Tt.instancingMorph===!1&&F.morphTexture!==null||Tt.envMap!==St||Y.fog===!0&&Tt.fog!==st||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==it.numPlanes||Tt.numIntersection!==it.numIntersection)||Tt.vertexAlphas!==Vt||Tt.vertexTangents!==Wt||Tt.morphTargets!==wt||Tt.morphNormals!==re||Tt.morphColors!==xe||Tt.toneMapping!==ve||Tt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Tt.__version=Y.version);let An=Tt.currentProgram;ae===!0&&(An=Lo(Y,N,F));let Ds=!1,fn=!1,Pr=!1,Me=An.getUniforms(),Xn=Tt.uniforms;if(Et.useProgram(An.program)&&(Ds=!0,fn=!0,Pr=!0),Y.id!==S&&(S=Y.id,fn=!0),Ds||y!==E){Et.buffers.depth.getReversed()?(nt.copy(E.projectionMatrix),R0(nt),I0(nt),Me.setValue(O,"projectionMatrix",nt)):Me.setValue(O,"projectionMatrix",E.projectionMatrix),Me.setValue(O,"viewMatrix",E.matrixWorldInverse);let Pi=Me.map.cameraPosition;Pi!==void 0&&Pi.setValue(O,Dt.setFromMatrixPosition(E.matrixWorld)),Ft.logarithmicDepthBuffer&&Me.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Me.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,fn=!0,Pr=!0)}if(F.isSkinnedMesh){Me.setOptional(O,F,"bindMatrix"),Me.setOptional(O,F,"bindMatrixInverse");let gn=F.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Me.setValue(O,"boneTexture",gn.boneTexture,R))}F.isBatchedMesh&&(Me.setOptional(O,F,"batchingTexture"),Me.setValue(O,"batchingTexture",F._matricesTexture,R),Me.setOptional(O,F,"batchingIdTexture"),Me.setValue(O,"batchingIdTexture",F._indirectTexture,R),Me.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&Me.setValue(O,"batchingColorTexture",F._colorsTexture,R));let Lr=X.morphAttributes;if((Lr.position!==void 0||Lr.normal!==void 0||Lr.color!==void 0)&&kt.update(F,X,An),(fn||Tt.receiveShadow!==F.receiveShadow)&&(Tt.receiveShadow=F.receiveShadow,Me.setValue(O,"receiveShadow",F.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Xn.envMap.value=St,Xn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&N.environment!==null&&(Xn.envMapIntensity.value=N.environmentIntensity),fn&&(Me.setValue(O,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&bm(Xn,Pr),st&&Y.fog===!0&&ut.refreshFogUniforms(Xn,st),ut.refreshMaterialUniforms(Xn,Y,z,W,d.state.transmissionRenderTarget[E.id]),ir.upload(O,Gu(Tt),Xn,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ir.upload(O,Gu(Tt),Xn,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Me.setValue(O,"center",F.center),Me.setValue(O,"modelViewMatrix",F.modelViewMatrix),Me.setValue(O,"normalMatrix",F.normalMatrix),Me.setValue(O,"modelMatrix",F.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let gn=Y.uniformsGroups;for(let Pi=0,Li=gn.length;Pi<Li;Pi++){let Xu=gn[Pi];D.update(Xu,An),D.bind(Xu,An)}}return An}function bm(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Sm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,N,X){It.get(E.texture).__webglTexture=N,It.get(E.depthTexture).__webglTexture=X;let Y=It.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let X=It.get(E);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,X=0){I=E,T=N,A=X;let Y=!0,F=null,st=!1,dt=!1;if(E){let St=It.get(E);if(St.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(St.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(St.__hasExternalTextures)R.rebindTextures(E,It.get(E.texture).__webglTexture,It.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let wt=E.depthTexture;if(St.__boundDepthTexture!==wt){if(wt!==null&&It.has(wt)&&(E.width!==wt.image.width||E.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(dt=!0);let Wt=It.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[N])?F=Wt[N][X]:F=Wt[N],st=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?F=It.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?F=Wt[X]:F=Wt,C.copy(E.viewport),L.copy(E.scissor),U=E.scissorTest}else C.copy(gt).multiplyScalar(z).floor(),L.copy(Pt).multiplyScalar(z).floor(),U=Ht;if(Et.bindFramebuffer(O.FRAMEBUFFER,F)&&Y&&Et.drawBuffers(E,F),Et.viewport(C),Et.scissor(L),Et.setScissorTest(U),st){let St=It.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,St.__webglTexture,X)}else if(dt){let St=It.get(E.texture),Vt=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.__webglTexture,X||0,Vt)}S=-1},this.readRenderTargetPixels=function(E,N,X,Y,F,st,dt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){Et.bindFramebuffer(O.FRAMEBUFFER,bt);try{let St=E.texture,Vt=St.format,Wt=St.type;if(!Ft.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-Y&&X>=0&&X<=E.height-F&&O.readPixels(N,X,Y,F,Yt.convert(Vt),Yt.convert(Wt),st)}finally{let St=I!==null?It.get(I).__webglFramebuffer:null;Et.bindFramebuffer(O.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(E,N,X,Y,F,st,dt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){let St=E.texture,Vt=St.format,Wt=St.type;if(!Ft.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-Y&&X>=0&&X<=E.height-F){Et.bindFramebuffer(O.FRAMEBUFFER,bt);let wt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.bufferData(O.PIXEL_PACK_BUFFER,st.byteLength,O.STREAM_READ),O.readPixels(N,X,Y,F,Yt.convert(Vt),Yt.convert(Wt),0);let re=I!==null?It.get(I).__webglFramebuffer:null;Et.bindFramebuffer(O.FRAMEBUFFER,re);let xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await C0(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,st),O.deleteBuffer(wt),O.deleteSync(xe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,X=0){E.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let Y=Math.pow(2,-X),F=Math.floor(E.image.width*Y),st=Math.floor(E.image.height*Y),dt=N!==null?N.x:0,bt=N!==null?N.y:0;R.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,dt,bt,F,st),Et.unbindTexture()},this.copyTextureToTexture=function(E,N,X=null,Y=null,F=0){E.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],N=arguments[2],F=arguments[3]||0,X=null);let st,dt,bt,St,Vt,Wt,wt,re,xe,ve=E.isCompressedTexture?E.mipmaps[F]:E.image;X!==null?(st=X.max.x-X.min.x,dt=X.max.y-X.min.y,bt=X.isBox3?X.max.z-X.min.z:1,St=X.min.x,Vt=X.min.y,Wt=X.isBox3?X.min.z:0):(st=ve.width,dt=ve.height,bt=ve.depth||1,St=0,Vt=0,Wt=0),Y!==null?(wt=Y.x,re=Y.y,xe=Y.z):(wt=0,re=0,xe=0);let tn=Yt.convert(N.format),oe=Yt.convert(N.type),Tt;N.isData3DTexture?(R.setTexture3D(N,0),Tt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Tt=O.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Tt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let ai=O.getParameter(O.UNPACK_ROW_LENGTH),ae=O.getParameter(O.UNPACK_IMAGE_HEIGHT),An=O.getParameter(O.UNPACK_SKIP_PIXELS),Ds=O.getParameter(O.UNPACK_SKIP_ROWS),fn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ve.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ve.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,St),O.pixelStorei(O.UNPACK_SKIP_ROWS,Vt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Wt);let Pr=E.isDataArrayTexture||E.isData3DTexture,Me=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Xn=It.get(E),Lr=It.get(N),gn=It.get(Xn.__renderTarget),Pi=It.get(Lr.__renderTarget);Et.bindFramebuffer(O.READ_FRAMEBUFFER,gn.__webglFramebuffer),Et.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Li=0;Li<bt;Li++)Pr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(E).__webglTexture,F,Wt+Li),E.isDepthTexture?(Me&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(N).__webglTexture,F,xe+Li),O.blitFramebuffer(St,Vt,st,dt,wt,re,st,dt,O.DEPTH_BUFFER_BIT,O.NEAREST)):Me?O.copyTexSubImage3D(Tt,F,wt,re,xe+Li,St,Vt,st,dt):O.copyTexSubImage2D(Tt,F,wt,re,xe+Li,St,Vt,st,dt);Et.bindFramebuffer(O.READ_FRAMEBUFFER,null),Et.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Me?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Tt,F,wt,re,xe,st,dt,bt,tn,oe,ve.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Tt,F,wt,re,xe,st,dt,bt,tn,ve.data):O.texSubImage3D(Tt,F,wt,re,xe,st,dt,bt,tn,oe,ve):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,wt,re,st,dt,tn,oe,ve.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,wt,re,ve.width,ve.height,tn,ve.data):O.texSubImage2D(O.TEXTURE_2D,F,wt,re,st,dt,tn,oe,ve);O.pixelStorei(O.UNPACK_ROW_LENGTH,ai),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae),O.pixelStorei(O.UNPACK_SKIP_PIXELS,An),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ds),O.pixelStorei(O.UNPACK_SKIP_IMAGES,fn),F===0&&N.generateMipmaps&&O.generateMipmap(Tt),Et.unbindTexture()},this.copyTextureToTexture3D=function(E,N,X=null,Y=null,F=0){return E.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],N=arguments[3],F=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,X,Y,F)},this.initRenderTarget=function(E){It.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Et.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,Et.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Kr=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ul,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ze=new k,wa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Pn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jr=class extends Xi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,Fr=new k,Js=new k,$s=new k,Ks=new Jt,kr=new Jt,Td=new _e,ea=new k,Br=new k,na=new k,$f=new Jt,qc=new Jt,Kf=new Jt,Ta=class extends Ye{constructor(t=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Kl(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new wa(i,3,0,!1)),Zs.setAttribute("uv",new wa(i,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new Jt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-$s.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ia(ea.set(-.5,-.5,0),$s,a,Js,s,r),ia(Br.set(.5,-.5,0),$s,a,Js,s,r),ia(na.set(.5,.5,0),$s,a,Js,s,r),$f.set(0,0),qc.set(1,0),Kf.set(1,1);let o=t.ray.intersectTriangle(ea,Br,na,!1,Fr);if(o===null&&(ia(Br.set(-.5,.5,0),$s,a,Js,s,r),qc.set(0,1),o=t.ray.intersectTriangle(ea,na,Br,!1,Fr),o===null))return;let c=t.ray.origin.distanceTo(Fr);c<t.near||c>t.far||e.push({distance:c,point:Fr.clone(),uv:zi.getInterpolation(Fr,ea,Br,na,$f,qc,Kf,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ia(n,t,e,i,s,r){Ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(kr.x=r*Ks.x-s*Ks.y,kr.y=s*Ks.x+r*Ks.y):kr.copy(Ks),n.copy(t),n.x+=kr.x,n.y+=kr.y,n.applyMatrix4(Td)}var Qr=class extends sn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ve,h=Ve,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ea=class extends nn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new _e,jf=new _e,sa=[],Qf=new Dn,wv=new _e,zr=new ze,Vr=new ps,Aa=class extends ze{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ea(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Qf.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Vr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(i),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),jf.multiplyMatrices(i,js),zr.matrixWorld=jf,zr.raycast(t,sa);for(let a=0,o=sa.length;a<o;a++){let c=sa[a];c.instanceId=r,c.object=this,e.push(c)}sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,ph,Zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var hr=class extends sn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class n extends Un{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],g=0,x=[],p=i/2,d=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Fe(f,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(m,2));function v(){let _=new k,b=new k,T=0,A=(e-t)/i;for(let I=0;I<=r;I++){let S=[],y=I/r,C=y*(e-t)+t;for(let L=0;L<=s;L++){let U=L/s,V=U*c+o,B=Math.sin(V),H=Math.cos(V);b.x=C*B,b.y=-y*i+p,b.z=C*H,f.push(b.x,b.y,b.z),_.set(B,A,H).normalize(),u.push(_.x,_.y,_.z),m.push(U,1-y),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let y=x[S][I],C=x[S+1][I],L=x[S+1][I+1],U=x[S][I+1];(t>0||S!==0)&&(h.push(y,C,U),T+=3),(e>0||S!==r-1)&&(h.push(C,L,U),T+=3)}l.addGroup(d,T,0),d+=T}function M(_){let b=g,T=new Jt,A=new k,I=0,S=_===!0?t:e,y=_===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,p*y,0),u.push(0,y,0),m.push(.5,.5),g++;let C=g;for(let L=0;L<=s;L++){let V=L/s*c+o,B=Math.cos(V),H=Math.sin(V);A.x=S*H,A.y=p*y,A.z=S*B,f.push(A.x,A.y,A.z),u.push(0,y,0),T.x=B*.5+.5,T.y=H*.5*y+.5,m.push(T.x,T.y),g++}for(let L=0;L<s;L++){let U=b+L,V=C+L;_===!0?h.push(V,V+1,U):h.push(V+1,V,U),I+=3}l.addGroup(d,I,_===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ur=class n extends gs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ca=class n extends Un{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new k,u=new k,m=[],g=[],x=[],p=[];for(let d=0;d<=i;d++){let v=[],M=d/i,_=0;d===0&&a===0?_=.5/e:d===i&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let T=b/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(T+_,1-M),v.push(l++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let M=h[d][v+1],_=h[d][v],b=h[d+1][v],T=h[d+1][v+1];(d!==0||a>0)&&m.push(M,_,T),(d!==i-1||c<Math.PI)&&m.push(_,b,T)}this.setIndex(m),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ra=class n extends Un{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new k,f=new k,u=new k;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){let x=g/s*r,p=m/i*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,v=(s+1)*m+g;a.push(x,p,v),a.push(p,d,v)}this.setIndex(a),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fr=class extends Xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=md,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ra(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Tv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var dr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jl=class extends dr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tf:r=t,o=2*e-i;break;case ef:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tf:a=t,c=2*i-e;break;case ef:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,d=-u*p+2*u*x-u*g,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-m)*p+(1.5+m)*x+.5*g,_=m*p-m*x;for(let b=0;b!==o;++b)r[b]=d*a[h+b]+v*a[l+b]+M*a[c+b]+_*a[f+b];return r}},Ql=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},th=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case yc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Tv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,u=f-i,m=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[m+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Dl;var xs=class extends Nn{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ua;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Nn{};eh.prototype.ValueTypeName="color";var nh=class extends Nn{};nh.prototype.ValueTypeName="number";var ih=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Wi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ia=class extends Nn{InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Nn{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ua;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends Nn{};sh.prototype.ValueTypeName="vector";var rh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Ev=new rh,oh=class{constructor(t){this.manager=t!==void 0?t:Ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},to=class extends Pa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yc=new _e,td=new k,ed=new k,ah=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;td.setFromMatrixPosition(t.matrixWorld),e.position.copy(td),ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ed),e.updateMatrixWorld(),Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ch=class extends ah{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new ch}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var vh="\\[\\]\\.:\\/",Av=new RegExp("["+vh+"]","g"),Mh="[^"+vh+"]",Cv="[^"+vh.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",Mh),Iv=/(WCOD+)?/.source.replace("WCOD",Cv),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),Dv=new RegExp("^"+Rv+Iv+Pv+Lv+"$"),Uv=["material","materials","bones","map"],lh=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Av,"")}static parseTrackName(t){let e=Dv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Uv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=lh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L1=new Float32Array(1);var nd=new _e,La=class{constructor(t,e,i=0,s=1/0){this.ray=new ga(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nd),this}intersectObject(t,e=!0,i=[]){return hh(t,this,i,e),i.sort(id),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)hh(t[s],this,i,e);return i.sort(id),i}};function id(n,t){return n.distance-t.distance}function hh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)hh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var gr={y:.78,z:-.17,width:1.28,height:.31,depth:1.1},Ad={y:1.1,z:-.75,width:1.05,height:.78,depth:.16},Ed=gr.y+gr.height/2,Nv=gr.z+gr.depth/2,{smoothstep:Sh,lerp:wh}=io;function Fa(n){return n.scale!==1?1/0:Math.min(n.staged?1/0:n.position.distanceTo(n.home),n.from?n.position.distanceTo(n.from):1/0)}function Ov(n){let t=Sh(n,1.13,1.85),e=Sh(n,0,.58);return{standing:t,turn:Sh(n,.72,1.82),bodyY:Ed-.785+.01+.24*e,shoeY:Ed-.04+.27*e,shoeZ:Math.max(.08,Nv+.285-.87*n)}}function Cd(n,t,e=n.home){let i=Fa(t);if(i>=1.85)return;let{standing:s,turn:r,bodyY:a,shoeY:o,shoeZ:c}=Ov(i),{p:l,body:h,feet:f}=n;if(t.angle!=null?l.rotation.y=t.angle*r:i===0&&(t.leg||t.exiting||!t.home.equals(e))&&(l.rotation.y=t.seatYaw??0),i===0&&(t.seatYaw=Math.atan2(Math.sin(l.rotation.y),Math.cos(l.rotation.y))),i===0&&t.angle==null){let u=Math.max(0,h.position.y+.57);h.position.y=a+.57*Math.abs(h.rotation.z)+u}else h.rotation.z*=s,h.position.y=wh(a,h.position.y,s);for(let u of f)u.position.y=wh(o,u.position.y,s),u.position.z=wh(c,u.position.z,s)}var Ke=8.65,Eh=[-3.67,3.67],Ah=1.05,Ch=.62,On=n=>-3.35+n*Ke,on=n=>On(n)+4.96,_n=on(1)+2.03,ie=(n,t)=>new k(n,0,t),Qn=n=>Math.floor((n.z-On(0)+1.7)/Ke);function Dd(n,t){return ie(n[0]+(t?-.76:-1.95),n[1]+2.14)}function Rh(n,t,e){if(e!=="desk"){let s=on(Qn(n)),r=[n,ie(n.x,s)];if(e==="neighbor"){let o=n.x<0?3.25:-4.2;return[...r,ie(o,s),ie(o,s+.6)]}let a=n.x<0?.95:-.95;return[...r,ie(a,s),ie(a,s-1.1)]}let i=n.z+1.44;return[n,ie(n.x,i),ie(n.x+(t?.28:-.4),i)]}function Ud(n){return[n,ie(n.x,n.z+2.12)]}function Rd(n,t=!0){let e=Qn(n);return!t||e>1?Yi(n,e,7.55):[...Yi(n,1,10.05),ie(10.05,_n)]}var xr=n=>n<26?String.fromCharCode(97+n):"r"+(n+1),ys=n=>/^[a-z]$/.test(n)?n.charCodeAt(0)-97:/^r[0-9]+$/.test(n)?Number(n.slice(1))-1:-1;function Nd(n,t,e,i){let s=ys(t),r=[0,3,1,2][e],a=i===3&&e===2?17.15:13.7+r*2.3,o=on(s)-(e<2?4.45:2.26);return[...Yi(n,s,a),ie(a,o)]}function Od(n){return ie(17.15,on(ys(n))-4.45)}function Yi(n,t,e){let i=Qn(n),s=[n,ie(n.x,on(i))];return i!==t&&s.push(ie(0,on(i)),ie(0,on(t))),s.push(ie(e,on(t))),s}function Fd(n,t,e,i){if(t.length>4)return ka(n,i);let s=on(i);if(t.length===2){let l=s+(e===t[0]?-1.12:1.12);return[...Yi(n,i,-2.62),ie(-2.62,l),ie(-5.38,l)]}let r=[i*2,i*2+1];if(Qn(n)===i)return ka(n,i);let o=[-1,1,...r.flatMap((l,h)=>t.includes(l)?[]:[h?2:-2])][t.filter(l=>!r.includes(l)).indexOf(e)],c=s+(Math.abs(o)===1?.98:-1.16);return[n,ie(n.x,on(Qn(n))),ie(0,on(Qn(n))),ie(0,c),ie(Math.sign(o)*2.23,c)]}var ro=-10.7,Ba=-1.15;function kd(n){let t=ro+.68;return[...Yi(n,0,t),ie(t,Ba-.42)]}function Bd(n,t){let e=t?10.07:8.57;return[...Yi(n,0,e),ie(e,.28)]}function zd(n,t){return[...Yi(n,Qn(t),t.x),ie(t.x,t.z+2.18)]}function ka(n,t=1/0){let e=Qn(n),i=Math.sign(n.x)*2.23;if(e%2===1||e===t){let r=On(e)+3.8;return[n,ie(n.x,r),ie(i,r)]}let s=On(e+1)+5.94;return[n,ie(n.x,on(e)),ie(0,on(e)),ie(0,s),ie(i,s)]}function Id(n,t,e,i){return Math.max(0,Math.min(n,t)-Math.max(e,i),Math.min(e,i)-Math.max(n,t))}function Pd(n,t,e){for(let i=0;i<Math.max(1,n.length-1);i++){let s=n[i],r=n[i+1]??s;for(let a=0;a<Math.max(1,t.length-1);a++){let o=t[a],c=t[a+1]??o,l=Id(s.x,r.x,o.x,c.x),h=Id(s.z,r.z,o.z,c.z);if(l*l+h*h<e*e)return!0}}return!1}var Th=class{claims=new Map;park(t,e,i=1){this.claims.set(t,{path:[e],radius:1.03*i})}canStart(t,e,i=1){let s=1.03*i;for(let[r,a]of this.claims)if(r!==t&&(Pd(e,r.visit?.reserveReturn?r.visit.path:a.path,s+a.radius)||r.visit&&Pd(e,[r.home],s+a.radius)))return!1;return!0}start(t,e,i=1){return this.canStart(t,e,i)?(this.claims.set(t,{path:[...e],radius:1.03*i}),!0):!1}advance(t,e,i){let{path:s}=this.claims.get(t);if(s.length===1)return null;let r=s[1].clone().sub(e),a=r.length();return a<=i?(e.copy(s[1]),s.shift()):e.addScaledVector(r,i/a),s[0]=e,Math.atan2(r.x,r.z)}moving(t){return this.claims.get(t)?.path.length>1}remove(t){this.claims.delete(t)}};function Fn(n){let t=n.filter(l=>l.parentId==null),e=new Map,i=new Map;for(let[l,h]of n.entries())h.parentId!=null&&(i.has(h.parentId)||i.set(h.parentId,[]),i.get(h.parentId).push(h),e.set(h.id,{index:l}));let s=new Map,r=[],a=[];for(let[l,h]of t.entries()){let f=h.project||"",u=h.projectId||"",m=JSON.stringify([u,f]);s.has(m)||s.set(m,{key:m,name:f,id:u,members:[],people:[]});let g=s.get(m);g.members.push(l),g.people.push(h,...i.get(h.id)||[])}let o=0,c=new Map;for(let l of s.values()){o+=o%2,l.start=o/2;let h=(c.get(l.name||"General")||0)+1;c.set(l.name||"General",h),l.label=(l.name||"General")+(h>1?" \xB7 "+h:"");for(let f of l.members)r[f]=o++;for(let f of l.members){let u=r[f],m=0;for(let g of i.get(t[f].id)??[])m===2&&(u=o++,m=0),Object.assign(e.get(g.id),{bay:u,slot:m++})}for(l.end=Math.ceil(o/2);a.length<l.end;)a.push(l)}return{managers:t,slots:e,desks:o,crews:i,bays:r,sections:a,groups:s}}function Ld(n,t){return[...Yi(n,Qn(t),t.x),t]}var so=class{traffic=new Th;actors=new Map;add(t,e,i,s){let r={home:e,scale:i,position:e.clone(),visible:!1};return this.actors.set(t,r),!s&&this.traffic.start(r,[e],i)&&(r.visible=!0),r}depart(t){let e=this.actors.get(t);return this.actors.delete(t),e?.visible?(e.exiting=!0,e):null}update(t,e,i,s,r=!1){let a=this.traffic;if(t.angle=null,r){if(t.exiting){a.remove(t),t.visible=!1;return}t.leg=null,t.visit=i,t.home=e,t.visible=!0,t.position.copy(i?i.path.at(-1):e),a.park(t,t.position,t.scale);return}if(!t.leg){let c,l;if(!t.visible)t.home=e,c=Rd(e,this.reception).reverse(),l="in";else if(t.visit){if(!t.exiting&&t.home.equals(e)&&t.visit.key===i?.key)return;c=[...t.visit.path].reverse(),l="return"}else if(t.exiting)c=Rd(t.home,this.reception),l="out";else if(!t.home.equals(e))c=Ld(t.home,e),l="move";else if(i)c=i.path,l="visit";else return;let h=t.staged;if(a.start(t,c,t.scale))l==="move"&&(t.staged=!1);else{if(l!=="move"||t.staged||(t.wait=(t.wait??0)+s,t.wait<1.5))return;let f=on(Qn(t.home)),u=t.scale===1?ie(-5.96,f):ie(6.5,f-1.36);if(c=Ld(t.home,u),!a.start(t,c,t.scale))return;e=u,t.staged=!0}t.wait=0,t.leg=l,t.visible=!0,t.position.copy(c[0]),l==="visit"&&(t.visit=i),l==="move"&&(t.from=h?null:t.home,t.home=e)}if(t.seatYaw&&Fa(t)===0){let c=Math.abs(t.seatYaw);t.seatYaw=c<=9*s?0:t.seatYaw-Math.sign(t.seatYaw)*9*s;return}let o=Fa(t)<1.85?3.3:t.exiting||t.leg==="in"?8.1:t.leg==="visit"?t.visit.speed??5.35:5.35;t.angle=a.advance(t,t.position,s*o),a.moving(t)||(t.leg==="out"&&(a.remove(t),t.visible=!1),t.leg==="return"&&(t.visit=null),t.from=null,t.leg=null)}};function Vd(n){return Array.isArray(n)?n.slice(0,30).filter(t=>typeof t?.id=="string"&&t.id&&t.id.length<=128&&typeof t.author=="string"&&t.author.trim()&&t.author.length<=256&&typeof t.text=="string"&&t.text.trim()&&Array.from(t.text).length<=600&&Number.isSafeInteger(t.created)&&t.created>0&&t.created<=864e13):[]}var Fv=0;function oo(n,t,e=0){return{id:"demo-"+ ++Fv,author:n.name,agentId:n.id,text:t,created:Date.now()-e}}var kv=new Set(["active","working","thinking","help","done","idle"]),vs=n=>typeof n=="string"&&n.length>0,ao=n=>n==null||typeof n=="string";function Hd(n){return typeof n?.prompt=="string"&&ao(n.answer)}function Bv(n){return typeof n=="object"&&!Array.isArray(n)&&ao(n.input)&&ao(n.output)&&(n.exitCode==null||Number.isInteger(n.exitCode))}function zv(n){return!(!n||!vs(n.id)||!vs(n.name)||!vs(n.task)||!kv.has(n.state)||n.state==="help"&&(!vs(n.question)||!vs(n.requestId))||n.progress!==null&&(!Number.isFinite(n.progress)||n.progress<0||n.progress>100)||![n.output,n.summary,n.question,n.project,n.projectId].every(ao)||n.outing!=null&&(!["water","snack","gym"].includes(n.outing.kind)||!vs(n.outing.id))||n.desk!=null&&![n.desk.color,n.desk.item,n.desk.mug].every(ao)||n.terminal!=null&&!Bv(n.terminal)||n.conversation!=null&&(!Array.isArray(n.conversation)||!n.conversation.every(t=>Hd(t)&&vs(t.messageId)))||n.managed&&(!Array.isArray(n.history)||!n.history.every(Hd)))}function Vv(n){let t=()=>new Error("Unexpected bridge response.");if(!Array.isArray(n?.agents))throw t();let e=new Set,i=[],s=[];for(let a of n.agents){if(!zv(a)||e.has(a.id))throw t();e.add(a.id),a.parentId==null?i.push(a):s.push(a)}let r=new Set(i.map(a=>a.id));if(s.some(a=>!r.has(a.parentId)))throw t();return{roster:i.concat(s),notes:Vd(n.notes),...n.upgrades?{upgrades:n.upgrades}:{}}}function Gd(n){let t=new URL(n),e=["127.0.0.1","localhost","[::1]"].includes(t.hostname);if(t.search||t.hash||t.username||t.password||!(t.protocol==="https:"||t.protocol==="http:"&&e))throw Error("Use HTTPS or a loopback URL.");return t.href.replace(/\/+$/,"")}async function Ie(n,t,e){let i=await fetch(n.url+"/"+t,{method:e?"POST":"GET",cache:"no-store",credentials:"omit",redirect:"error",headers:{...n.local?{"X-Pipshift":"local"}:{Authorization:"Bearer "+n.token},"Content-Type":"application/json"},body:e?JSON.stringify(e):void 0,signal:AbortSignal.timeout(t==="handoff"?4e4:7e3)});if(!i.ok&&n.local&&e&&t!=="reply"){let r=await i.json().catch(()=>({}));throw Error(r.error||"Local bridge unavailable.")}if(!i.ok)throw Error(i.status===401?"Check your token.":i.status===409?"This request has changed.":"Bridge error "+i.status);let s=await i.json();return e?s:Vv(s)}function Wd(n,t){let e=new Map;return(i,s)=>{let{groups:r}=Fn(i);for(let[o,c]of e)r.has(o)||(c.remove(),e.delete(o));let a=[];for(let o of r.values()){if(r.size>1||o.name){let c=e.get(o.key);c||(c=document.createElement("button"),c.className="project-heading",c.innerHTML="<span></span><small></small>",e.set(o.key,c));let l=Array.from({length:o.end-o.start},(h,f)=>xr(o.start+f).toUpperCase());c.onclick=()=>t(o),c.querySelector("span").textContent=o.label,c.querySelector("small").textContent=l.join(" \xB7 ")+"  \u203A",c.title="Focus on "+o.label,a.push(c)}for(let c of o.people)a.push(s.get(c.id))}for(let o of e.values())a.includes(o)||o.remove();for(let[o,c]of a.entries())n.children[o]!==c&&n.insertBefore(c,n.children[o]||null)}}function Xd({agent:n,agents:t,link:e,section:i,append:s,action:r,done:a}){s("p","Move this agent and its subagents together. This changes their seats only.");let o=s("p","");o.role="alert";async function c(u="",m=""){try{e?await Ie(e,"actions",{action:"project",id:n.id,project:u,projectId:m}):(n.originalProject??=n.project||"",n.project=u||n.originalProject),await a()}catch(g){o.textContent=g.message}}r(i,"Automatic",()=>c(),"row");for(let u of Fn(t).groups.values())u.name&&r(i,u.label,()=>c(u.name,u.id),"row");let l=s("form",""),h=s("label","New project name",l),f=s("input","",h);f.maxLength=64,f.required=!0,s("button","Move to project",l).className="primary",l.onsubmit=u=>{u.preventDefault(),f.value.trim()&&c(f.value.trim())}}var qd="0.10.0";var Yd="https://github.com/gabecodez/pipshift/releases/latest",Gv="https://api.github.com/repos/gabecodez/pipshift/releases/latest",Zd="pipshift.updates.v1";function Jd(n){if(typeof n!="string"||!/^v?(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/.test(n))throw Error("Invalid release");return n.replace(/^v/,"").split(".").map(Number)}function Wv(n,t){let e=Jd(n),i=Jd(t),s=e.findIndex((r,a)=>r!==i[a]);return s>=0&&e[s]>i[s]}async function Xv(){let n=await fetch(Gv,{credentials:"omit",cache:"no-store",referrerPolicy:"no-referrer",redirect:"error",signal:AbortSignal.timeout(9e3)});if(!n.ok)throw Error("Release unavailable");let t=await n.json();if(t.draft||t.prerelease)throw Error("Unpublished");return t.tag_name}function qv(n,t,e=Xv,i=Date.now){let s={},r,a=0,o="";try{s=JSON.parse(localStorage.getItem(Zd))||{}}catch{}(typeof s!="object"||Array.isArray(s))&&(s={});function c(){try{localStorage.setItem(Zd,JSON.stringify(s))}catch{}}let l=()=>s.auto!==!1;function h(m){o=m,t(m)}async function f(m=!1){if(!m&&(!l()||i()<a))return;a=i()+864e5;let g=r??=e();try{let x=await g,p=Wv(x,n)?x.replace(/^v/,""):"";return s.later===p&&s.until>i()&&(a=Math.min(a,s.until)),(m||l()&&(!p||s.skip!==p&&!(s.later===p&&s.until>i())))&&h(p),p}catch{if(m)throw Error("Couldn\u2019t reach GitHub. Try again later.")}finally{g===r&&(r=null)}}function u(m){m?s.skip=o:(s.later=o,s.until=i()+864e5,a=s.until,s.skip===o&&delete s.skip),c(),h("")}return{check:f,enabled:l,dismiss:u,get available(){return o},setEnabled(m){s.auto=m,c(),m?(a=0,f()):h("")}}}function $d({version:n,mobile:t,append:e,action:i}){let s=!t&&location.origin==="http://127.0.0.1:8765"&&navigator.userAgent.includes(" PipshiftDesktop/1"),r=!t&&location.origin==="https://gabecodez.github.io",a=e("div","",document.body);a.id="releaseNotice",a.hidden=!0,a.setAttribute("role","status");let o=qv(n,f=>{a.hidden=!f,c(a);let u=document.getElementById("releaseActions");u&&c(u)});function c(f){if(f.replaceChildren(),!o.available)return;e("b","Pipshift "+o.available+" is available",f);let u="https://github.com/gabecodez/pipshift/actions/workflows/mobile.yml";e("p",s?"Pipshift will verify the download, install it and restart. Finish any active tasks first.":r?"Reload the web office to use the latest deployment. Reconnect any remote bridge afterward.":t?"Open the mobile preview builds on GitHub.":"Download the new release from GitHub. Finish active tasks before replacing your copy.",f);let m=e("div","",f);if(m.className="item-actions",r)i(m,"Update now",()=>location.reload(),"primary");else{let g=e("a","Update now",m);g.href=s?Yd+"#install-"+o.available:t?u:Yd,g.target="_blank",g.rel="noopener noreferrer"}i(m,"Remind me later",()=>o.dismiss(!1)),i(m,"Skip this version",()=>o.dismiss(!0))}function l(f){let u=e("div","",f);u.className="releaseSettings";let m=e("label","",u),g=e("input","",m);g.type="checkbox",g.checked=o.enabled(),m.append("Check for updates automatically"),e("small","Pipshift "+n+" \xB7 Checks GitHub on startup and daily.",u);let x=i(u,"Check for updates",async()=>{x.disabled=!0,p.textContent="Checking\u2026";try{p.textContent=await o.check(!0)?"":"You\u2019re up to date."}catch(v){p.textContent=v.message}finally{x.disabled=!1}}),p=e("div","",u);p.setAttribute("role","status"),g.onchange=()=>{p.textContent="",o.setEnabled(g.checked)};let d=e("div","",u);return d.id="releaseActions",c(d),u}let h=()=>{document.hidden||o.check()};return setInterval(h,6e4),document.addEventListener("visibilitychange",h),h(),l}var Ih=class{constructor(){this.turns=new Map,this.cheer=null}clear(){this.turns.clear(),this.cheer=null}update(t){let e=new Set;for(let i of t){if(i.state!=="done"||i.question)continue;e.add(i.id);let s=i.completionId??JSON.stringify([i.task,i.output]);this.turns.get(i.id)?.key!==s&&this.turns.set(i.id,{key:s,ack:!1,started:null})}for(let i of this.turns.keys())e.has(i)||this.turns.delete(i)}pending(t){let e=this.turns.get(t.id);return!!e&&!e.ack}acknowledge(t){let e=this.turns.get(t.id);e&&(e.ack=!0)}wave(t,e){let i=this.turns.get(t.id);return!i||i.ack?null:(i.started==null&&(i.started=e,this.cheer={id:t.id,started:e}),e-i.started)}retain(t,e){let i=new Set(e.map(a=>a.id)),s=new Map(t.map(a=>[a.id,a])),r=e.map(a=>a.state!=="idle"||!this.pending(a)?a:{...s.get(a.id),closed:!1});for(let a of t){if(i.has(a.id)||!this.pending(a))continue;let o={...a,closed:!0};o.parentId!=null&&!i.has(o.parentId)&&delete o.parentId,r.push(o),i.add(a.id)}return r.sort((a,o)=>+(a.parentId!=null)-+(o.parentId!=null))}},de=new Ih;function jd(n,t){let e=new Map(n.map(l=>[l.id,l])),i=new Set(t.map(l=>l.id)),s=new Set(t.filter(l=>l.detected).map(l=>l.harness)),r=new Set,a=[],o=[],c=[];for(let[l,h]of n.entries())h.presenceOnly&&(r.add(h.harness),s.has(h.harness))||i.has(h.id)||a.push({i:l,agent:h,mini:h.parentId!=null});for(let l of t){let h=e.get(l.id);if(l.parentId==null&&!h&&!r.has(l.harness)&&o.push(l),Kd(h)!==Kd(l)){let f=!!l.question&&l.requestId!==h?.requestId;c.push({agent:l,question:f})}}return{departures:a,arrivals:o,updates:c}}function Kd(n){return JSON.stringify({...n,terminal:void 0})}var ep={hall:"Cubicle hall",a:"Conference A",b:"Conference B"};function Qd(n){let{sections:t}=Fn(n),e={...ep};return t.forEach((i,s)=>{let r=xr(s);e[r]="Conference "+r.toUpperCase()+(i.name?" \xB7 "+i.label:"")}),e}function Yv(n){let t=new Set(n.map(e=>e.talkingTo));return n.filter(e=>e.parentId==null&&!e.meeting&&!e.outing&&!e.question&&e.talkingTo==null&&!t.has(e.id)&&["working","thinking","active"].includes(e.state))}function tp(n,t){return n.filter(e=>e.meeting&&(e.venue||"hall")===t)}function Zv(n){let t=a=>n.filter(a).length,e=t(a=>a.parentId!=null),i=t(a=>a.question),s=t(a=>de.pending(a)),r=[];return i&&r.push(i+" waiting for help"),s&&r.push(s+" ready for review"),[r.join(" \xB7 ")||"Your inbox is clear.",n.length-e+" "+(n.length-e===1?"manager":"managers")+" \xB7 "+e+" "+(e===1?"subagent":"subagents"),["working","thinking","active","idle","done"].filter(a=>n.some(o=>o.state===a)).map(a=>t(o=>o.state===a)+" "+a).join(" \xB7 ")].join(`
`)}function np({panel:n,append:t,action:e,section:i,watch:s,roster:r,connection:a,poll:o,close:c,list:l,bulletin:h,clock:f,resume:u,upgrades:m}){function g(){n("Lobby \xB7 Secretary");let p=t("p","");p.className="briefing",p.setAttribute("aria-live","polite");let d=t("div","");d.className="item-actions",e(d,"Inbox",()=>l(!0)),e(d,"Agents",()=>l(!1)),e(d,"Bulletin board",h),t("h3","Meeting spaces");let v=t("div",""),M,_;s(()=>{let b=r(),T=a(),A=(T?.status==="Offline"?`Offline \xB7 Last known status
`:T?"":`Demo office
`)+Zv(b);p.textContent!==A&&(p.textContent=A);let I=m.conference?Qd(b):{hall:ep.hall},S=JSON.stringify(I);S!==_&&(_=S,v.replaceChildren(),M=Object.entries(I).map(([y,C])=>{let L=e(v,C,()=>x(y),"row");return{key:y,status:t("small","",L)}}));for(let{key:y,status:C}of M){let L=tp(b,y);C.textContent=L.length?L.map(U=>U.name).join(", "):y==="hall"?"Free \xB7 By the cubicles":"Free \xB7 Up to 4"}})}function x(p){n(Qd(r())[p]),m.reception&&e(i,"\u2039 Secretary",g);let d=t("div",""),v,M=!1;s(()=>{let _=r(),b=tp(_,p),T=Fn(_).sections[ys(p)],A=new Set(T?.people),I=Yv(_).sort((B,H)=>Number(A.has(H))-Number(A.has(B))),S=JSON.stringify([b.map(B=>[B.id,B.meeting]),I.map(B=>[B.id,B.name,B.project])]);if(v===S||M)return;v=S;let y=new Set(Array.from(d.querySelectorAll("input:checked"),B=>B.value));d.replaceChildren();let C=a(),L=t("p","",d);L.setAttribute("role","alert");async function U(B){M=!0;try{if(C)await Ie(C,"actions",B),a()===C&&await o(C);else if(B.action==="meet"){let H="booking-"+f();for(let W of[B.id,...B.invite].map(z=>_.find(et=>et.id===z)))Object.assign(W,{meeting:H,venue:p,host:B.id,bookedUntil:f()+B.seconds});u()}else for(let H of b)ip(H);d.isConnected&&c()}catch(H){L.textContent=H.message,M=!1}}if(b.length){t("p","Meeting in progress \xB7 "+b.map(H=>H.name).join(", "),d);let B=b.find(H=>H.host===H.id);B&&(C||B.bookedUntil)&&e(d,"End meeting",()=>{M||U({action:"return",id:B.id,meeting:B.meeting})});return}if(t("p","Invite "+(p==="hall"?"two or more":"two to four")+" available agents for a 45-second meeting. This moves their avatars without sending prompts.",d),I.length<2){t("p","Waiting for at least two available agents.",d);return}let V=I.map((B,H)=>{let W=t("label","",d);W.className="invite";let z=t("input","",W);return z.type="checkbox",z.value=String(B.id),z.checked=y.size?y.has(z.value):H<2,W.append(B.name+(B.project?" \xB7 "+B.project:"")),z});e(d,"Start meeting",()=>{if(M)return;let B=I.filter((H,W)=>V[W].checked).map(H=>H.id);if(B.length<2||p!=="hall"&&B.length>4){L.textContent=p==="hall"?"Choose at least two agents.":"Choose two to four agents.";return}U({action:"meet",id:B[0],invite:B.slice(1),venue:p,seconds:45})},"primary")})}return{lobby:g,book:x}}function ip(n){delete n.meeting,delete n.host,delete n.venue,delete n.bookedUntil}function sp(n,t){for(let e of n)e.bookedUntil&&(e.bookedUntil<=t||e.question||e.state==="done"||!n.some(i=>i!==e&&i.meeting===e.meeting))&&ip(e)}var za={Orca:["#333751","#83eaff","fin",[]],OpenCode:["#eee7dc","#c5b5ff","square",["opencode"]],Pi:["#f09aca","#fff0bc","pi",["pi"]],"Claude Code":["#ff8554","#ffdb90","sun",["claude"]],Codex:["#469cfa","#bbf6ff","terminal",["codex"]],"GitHub Copilot":["#7062bf","#9afbea","goggles",["copilot"]],"Gemini CLI":["#6e97fa","#fed7ff","star",["gemini"]],Cursor:["#c6c7d4","#ffffff","square",["cursor-agent"]],OpenClaw:["#ef5659","#ffd0bd","ears",["openclaw"]],Aider:["#5fc786","#dbff99","terminal",["aider"]],Goose:["#fff3cc","#ffba50","fin",["goose"]],"Qwen Code":["#8672ec","#e1daff","star",["qwen"]],"Kimi Code":["#618efe","#e7f3ff","ears",["kimi","kimi-code"]],"Hermes Agent":["#eaaf57","#fff8ad","goggles",["hermes","hermes-acp"]],Amp:["#ff7139","#fff099","terminal",["amp"]],Crush:["#ff5dcc","#ffe877","star",["crush"]],Cline:["#91a2bc","#efffff","goggles",["cline"]],"Roo Code":["#b5b1c6","#deffff","ears",["roo"]],"Kilo Code":["#ffcf34","#fff9dc","square",["kilo","kilocode"]],OpenHands:["#629beb","#f4ed9f","sun",["openhands"]],Continue:["#b7d166","#e5ffaf","terminal",["cn"]],Droid:["#fa8142","#ffc89b","square",["droid"]],Windsurf:["#69d6ca","#e7fffa","fin",[]],"Mistral Vibe":["#ec8a30","#ffe94e","ears",["vibe","vibe-acp"]],Grok:["#9994ab","#ffffff","star",["grok"]],"Amazon Q":["#ae7af8","#ffdfcd","square",["qchat"]],Kiro:["#a777ff","#e4dbff","ears",["kiro-cli","kiro-cli-chat"]],Antigravity:["#7ebffa","#ffe49a","star",["agy"]],Junie:["#aafa69","#faffbc","sun",["junie"]],Auggie:["#ffcf34","#fff9dc","square",["auggie"]],Autohand:["#629beb","#f4ed9f","sun",["autohand"]],"IBM Bob":["#b7d166","#e5ffaf","terminal",["bob"]],CodeBuddy:["#fa8142","#ffc89b","square",["codebuddy"]],"Cortex Code":["#69d6ca","#e7fffa","fin",["cortex"]],"Deep Agents":["#ec8a30","#ffe94e","ears",["deepagents-acp"]],Devin:["#9994ab","#ffffff","star",["devin"]],DimCode:["#ae7af8","#ffdfcd","square",["dimcode"]],FastAgent:["#a777ff","#e4dbff","ears",["fast-agent-acp"]],"GitLab Duo":["#7ebffa","#ffe49a","star",["duo"]],GLM:["#aafa69","#faffbc","sun",["glm-acp-agent"]],Harn:["#333751","#83eaff","fin",["harn"]],Kimchi:["#eee7dc","#c5b5ff","square",["kimchi"]],"Minion Code":["#f09aca","#fff0bc","pi",["minion-code"]],"Muse Code":["#ff8554","#ffdb90","sun",["muse"]],Qoder:["#469cfa","#bbf6ff","terminal",["qodercli"]],Stakpak:["#7062bf","#9afbea","goggles",["stakpak"]],"VT Code":["#6e97fa","#fed7ff","star",["vtcode"]]};var co=n=>n==="Grok"?"Grok Build":n;function Ph(n){return n==="chat"?"Chat only. Pipshift requests that the CLI disable tools.":n==="acp"?"ACP chat. Permission requests are declined. Tools already allowed by the harness can still run.":"CLI chat. Follow-ups include recent messages. This tool can use its configured permissions."}function rp({select:n,form:t,input:e,submit:i,note:s,error:r,link:a,append:o,setReady:c}){let l=o("label","Orca provider",t),h=o("select","",l);h.name="provider",l.hidden=!0,n.parentElement.after(l);let f,u=0,m=Object.keys(za);function g({tools:x,modes:p={},warning:d}){if(!t.isConnected)return;let v=m.filter(_=>!x.includes(_)),M=a?[["Chat in Pipshift",x.filter(_=>p[_]!=="app")],["Open in another app",x.filter(_=>p[_]==="app")],["Not found on this computer",v]]:[["Demo agents",x]];for(let[_,b]of M){if(!b.length)continue;let T=o("optgroup","",n);T.label=_,T.disabled=b===v;for(let A of b)T.append(new Option(co(A),A))}if(a){let _=o("details","",t);o("summary",v.length?"Missing a harness?":"Connect another harness",_),o("p","Install and sign in to the CLI, then reopen Create. For another ACP agent or a custom path, add a local profile.",_);let b=o("a","Launch commands and setup \u2197",_);b.href="https://gabecodez.github.io/pipshift/guide.html#launch-profiles",b.target="_blank",b.rel="noopener",d&&o("p",d,_)}if(!x.length){r.textContent="No installed harnesses found. Check the setup instructions below.";return}n.disabled=!1,n.value=x[0],n.onchange=async()=>{let _=++u,b=n.value;f=p[b];let T=f==="app",A=T&&b==="Orca";l.hidden=!A,h.replaceChildren();for(let I of t.querySelectorAll(".context-choice"))I.hidden=T;if(r.textContent="",c(!A),!!a){if(i.textContent=A?"Start in Orca \u2197":T?"Open in Windsurf \u2197":"Start harness",e.placeholder=T?"Optional \xB7 Describe your task":"Optional \xB7 Leave blank for a short hello",!T){s.textContent=Ph(f||"chat")+" A blank prompt requests a greeting. Usage may cost money.";return}if(!A){s.textContent="Opens a temporary Task.txt in Windsurf. Send it to Cascade there. No prompt is submitted automatically.";return}s.textContent="Starts an agent in Orca\u2019s active workspace with that workspace\u2019s permissions. The prompt is passed as a CLI argument. Continue in Orca. Usage may cost money.",h.disabled=!0;try{let{providers:I}=await Ie(a,"providers",{harness:b});if(_!==u||!t.isConnected)return;for(let[S,y]of Object.entries(I))h.add(new Option(y,S));if(!h.options.length)throw Error("No installed providers reported by Orca.");h.disabled=!1,c(!0)}catch(I){_===u&&(r.textContent=I.message)}}},n.onchange()}return a?Ie(a,"tools",{}).then(g).catch(()=>{r.textContent="Open the local office with python3 bridge.py serve --launch to enable creation."}):g({tools:m}),{get app(){return f==="app"},open:()=>Ie(a,"handoff",{harness:n.value,prompt:e.value.trim(),...l.hidden?{}:{provider:h.value}})}}var op="pipshift.onboarding.v1";function ap(){try{return localStorage.getItem(op)!=="done"}catch{return!0}}function Lh(){try{localStorage.setItem(op,"done")}catch{}}function cp({panel:n,append:t,action:e,section:i,link:s,roomChoices:r}){let a=s?.local,o=!1,c=i.closest("dialog");function l(f){Lh(),f?document.getElementById(f).click():c.close()}function h(f){n(["Welcome to Pipshift","Choose your office","Meet your agents"][f]),c.classList.add("setup-tour");let u=t("div","");u.className="tour-header";let m=t("img","",u);m.src="logo.svg",m.alt="";let g=t("div","",u);t("strong","Step "+(f+1)+" of 3",g);let x=t("div","",g);x.className="tour-track";for(let v=0;v<3;v++)t("span","",x).classList.toggle("filled",v<=f);if(f)if(f===1){t("p","Pick a design. Use the paint roller later to add a kitchen, gym, reception or conference rooms."),r(M=>{v.textContent=M?"Saved on this device.":"Applied for this visit."});let v=t("small","")}else t("p","Select a robot or open Agents. Use Chat for messages, Terminal for console commands and Details for progress, outfits and finished work."),t("p","Open Inbox to answer questions. A waving agent has a result for you.").className="tour-note",s||e(i,"Connect my office",()=>l("connect"),"row"),!o&&(!s||a)&&e(i,a?"Start a harness":"Create a sample agent",()=>l("create"),"row"),t("small","Replay this guide anytime in Settings.");else if(t("p",a?"Your local office finds supported sessions on this computer. Open a harness and start a task to see its agent walk in.":s?"Your office is connected. Each desk shows the activity reported by your bridge.":o?"Explore the sample team or connect to your own office with a trusted HTTPS bridge and a Pipshift token.":"Start with the sample team. Their replies are scripted, so you can explore without an account."),a){let v=t("p","Checking for installed chat tools\u2026");v.className="tour-note",v.role="status",Ie(s,"tools",{}).then(({tools:M})=>{v.textContent=M.length?"Found on this computer \xB7 "+M.map(co).join(", ")+". Sign in through the CLI before sending a prompt.":"Install and sign in to a supported harness, then open Create to check again."}).catch(M=>{v.textContent=M.message})}else if(!s){t("p",o?"Start real agents on your computer. This app can read updates and message connected inboxes.":"To see local agents, open the desktop app or run the bridge on your computer. You can also connect with a bridge URL and token.").className="tour-note";let v=t("a","Setup instructions \u2197");v.href="https://gabecodez.github.io/pipshift/manual.html",v.target="_blank",v.rel="noopener"}let p=t("div","");p.className="tour-actions",e(p,f?"Back":"Skip",()=>f?h(f-1):l()),e(p,f===2?"Enter office":"Next",()=>f===2?l():h(f+1),"primary").focus({preventScroll:!0})}h(0)}function Ms(n){if(!n||typeof n!="object")return"";let t=[];return typeof n.input=="string"&&n.input&&t.push("$ "+n.input.slice(0,64)),typeof n.output=="string"&&n.output&&t.push(...n.output.split(`
`).slice(-3).map(e=>e.slice(0,64))),Number.isInteger(n.exitCode)&&t.push("exit "+n.exitCode),t.join(`
`)}function lp(n){let t=[],i=o=>o.length>16?o.slice(0,15)+"\u2026":o;if(n.input){let o="$ "+n.input;t.push([o.slice(0,16),"#fff4a2"]),o.length>16&&t.push([i(o.slice(16)),"#fff4a2"])}let s=Number.isInteger(n.exitCode),r=5-t.length-Number(s),a=(n.output||"").split(`
`).filter(Boolean).slice(-r);for(let o of a)a.length===1&&r>1&&o.length>16?t.push([o.slice(0,16),"#ffffff"],[i(o.slice(16)),"#ffffff"]):t.push([i(o),"#ffffff"]);return s&&t.push(["exit "+n.exitCode,n.exitCode===0?"#86ffe2":"#ff998f"]),t}function hp(n,t,e,i,s=[]){let r=new Map;function a(o,c){c.terminal&&(r.has(o)||r.set(o,[]),r.get(o).push(c.terminal))}t.forEach((o,c)=>a(s[c]??c,o));for(let o of n)e.has(o.id)&&a(e.get(o.id).bay,o);for(let[o,c]of r)r.set(o,c[Math.floor(i/4)%c.length]);return r}function up({section:n,append:t,action:e,current:i,conversation:s,writable:r,busy:a,deliver:o,link:c}){let l=i(),h=t("pre","");h.className="agent-console",h.role="log",h.tabIndex=0,h.setAttribute("aria-label","Agent console");let f=A=>{let I=h.scrollHeight-h.scrollTop<=h.clientHeight+16;for(t("span",String(A).slice(-16e3)+`
`,h);h.childElementCount>80;)h.firstChild.remove();I&&(h.scrollTop=h.scrollHeight)},u=t("form","");u.className="chat-form";let m=t("input","",u);m.setAttribute("aria-label","Console command"),m.maxLength=4004,m.placeholder="help",m.spellcheck=!1,m.autocomplete="off";let g=t("button","Run",u);g.className="primary";let x=t("small",""),p=[],d=0,v="",M,_,b=A=>[A.state,A.task,A.question].filter(Boolean).join(" \xB7 ");function T(){let A=i();if(!A||!h.isConnected)return;let I=Ms(A.terminal);I&&I!==M&&f(I),M=I;let S=s(A).at(-1),y=A.failure||S?.answer||A.output,C=JSON.stringify([S?.messageId,S?.prompt,y]);y&&C!==_&&f(A.name+"> "+y),_=C,x.textContent=r(A)?c?"Use ask to send a prompt. Provider charges may apply.":"Demo console \xB7 ask sends a simulated message.":"Read-only session. Try status, output or history."}if(f(l.name+` \xB7 Agent console
`+b(l)),f("help  status  output  history  clear"+(r(l)?`
ask <message>`:"")),T(),m.onkeydown=A=>{A.isComposing||!["ArrowUp","ArrowDown"].includes(A.key)||(A.preventDefault(),d===p.length&&(v=m.value),d=Math.max(0,Math.min(p.length,d+(A.key==="ArrowUp"?-1:1))),m.value=p[d]??v)},u.onsubmit=async A=>{A.preventDefault();let I=i(),S=m.value.trim();if(!(!S||!I||g.disabled))if(m.value=v="",p.push(S),p.length>50&&p.shift(),d=p.length,f("> "+S),S==="clear")h.replaceChildren();else if(S==="help")f(`status \xB7 current task
output \xB7 latest result and terminal excerpt
history \xB7 recent chat
clear \xB7 clear this view
ask <message> \xB7 message a writable agent
\u2191 \u2193 \xB7 previous commands`);else if(S==="status")f(b(I));else if(S==="output")f([Ms(I.terminal),I.failure||I.output||s(I).at(-1)?.answer].filter(Boolean).join(`
`)||"No output yet.");else if(S==="history")f(s(I).map(y=>"You> "+y.prompt+`
`+I.name+"> "+(y.answer||"\u2026")).join(`
`)||"No messages yet.");else if(/^ask\s+/.test(S)){if(!r(I))return f("Read-only session.");if(a(I))return f("Wait for the current reply.");g.disabled=!0;try{await o(I,c,S.slice(4).trim()),T()}catch(y){f(y.message)}finally{g.disabled=!1}}else f("Unknown console command. Type help for commands.")},c?.local&&l.managed&&!l.closed){let A=e(n,"Open system terminal \u2197",async()=>{if(!(!i()||i().closed)){A.disabled=!0;try{await Ie(c,"terminal",{id:l.id})}catch(I){f(I.message)}finally{A.disabled=!1}}},"row");t("small","Opens a separate shell with your user permissions. This desk\u2019s temporary folder is deleted when the desk closes.")}return m.focus({preventScroll:!0}),T}function yn(n){return["active","thinking","working"].includes(n?.state)}function Dh(n,t=!1){return t||n.question||n.meeting||n.outing||n.talkingTo!=null?"neutral":n.state==="working"?"typing":n.state==="thinking"?"thinking":"neutral"}var lo={Berry:15292805,Sky:4621788,Honey:16759607,Mint:4180382,Grape:9655753,Ink:4011872},Va={outfit:["Original","Hoodie","Overalls","Sailor","Cardigan"],color:Object.keys(lo),hat:["None","Beanie","Kitty ears","Crown","Headphones","Ribbon"],accessory:["None","Glasses","Bow tie","Scarf"]};function ho(n){return Object.fromEntries(Object.entries(Va).map(([t,e])=>[t,e.includes(n?.[t])?n[t]:e[0]]))}var Uh="",Nh=new Map;function fp(n){Uh!==n&&(Uh=n,Nh.clear())}function Oh(n){return"pipshift.look."+JSON.stringify([Uh,n.id,n.harness||n.name])}function Fh(n){let t=Nh.get(n.id),e=n.harness||n.name;if(!t||t.identity!==e){let i;try{i=JSON.parse(localStorage.getItem(Oh(n)))}catch{}t={identity:e,manual:i?ho(i):null},Nh.set(n.id,t)}return t}function Ha(n){return!Fh(n).manual}function uo(n){let t=Fh(n);return t.manual?t.manual:((!t.auto||t.source!==n.look)&&(t.source=n.look,t.auto=ho(n.look)),t.auto)}function kh(n,t){let e=t===null?null:ho(t);Fh(n).manual=e;try{return e?localStorage.setItem(Oh(n),JSON.stringify(e)):localStorage.removeItem(Oh(n)),!0}catch{return!1}}var Zi={studio:{name:"Studio",wall:16770743,panel:15701383,seam:13990773,post:14254456,trim:13069675,cap:16756376,sill:16764561,blind:16755585,frame:16774873,wood:12679256,top:16764561,counter:16760455,base:8866669,edge:14645649,lip:16758187,tile:16772558,check:10872021,cabinet:6802356,accent:16754087},tea:{name:"Tea room",wall:15198907,panel:10005883,seam:8165221,post:9198406,trim:7488313,cap:7509107,sill:10709830,blind:8540218,frame:10052678,wood:7947571,top:14852453,counter:12946258,base:5258561,edge:9462856,lip:8891522,tile:16047267,check:11849353,cabinet:9745776,accent:16760458},arcade:{name:"Arcade",wall:4669568,panel:3683171,seam:5391507,post:2630742,trim:2367560,cap:11171839,sill:3332076,blind:16212919,frame:6706619,wood:4601973,top:9865444,counter:6574516,base:2302027,edge:6574516,lip:5762298,tile:7758525,check:5458076,cabinet:5621210,accent:16152534},seaside:{name:"Seaside",wall:12315382,panel:4959955,seam:3837383,post:16317172,trim:3630235,cap:6409442,sill:16774873,blind:16776436,frame:16776436,wood:5670318,top:16770230,counter:8441056,base:3098489,edge:5215684,lip:16318456,tile:16776436,check:9552623,cabinet:8636411,accent:16747376}},dp="pipshift.design";function pp(){try{let n=localStorage.getItem(dp);if(Object.hasOwn(Zi,n))return n}catch{}return"studio"}function mp(n){try{return localStorage.setItem(dp,n),!0}catch{return!1}}function gp({mat:n,group:t,box:e,cyl:i,batch:s}){let r="studio",a={};for(let[m,g]of Object.entries(Zi[r]))m!=="name"&&(a[m]=n(g).clone());let o=[];function c(m,g){let x=new Map;function p(d){if(d!=="studio"&&!x.has(d)){let v=t(m);g(v,d),s(v),x.set(d,v)}for(let[v,M]of x)M.visible=d===v}o.push(p),p(r)}function l(m){if(!(!Object.hasOwn(Zi,m)||m===r)){r=m;for(let[g,x]of Object.entries(a))x.color.set(Zi[m][g]);for(let g of o)g(m)}}function h(m,g,x,p){c(m,(d,v)=>{let M=(_,b,T,A,I)=>e(d,_,b,.003,g+T,A,.005,I);if(v==="tea"){M(6456938,0,0,15.3,x);for(let _=0;_<p*3;_++)for(let b=0;b<4;b++)M((b+_)%2?13752213:14606242,(b-1.5)*3.825,(_+.5)*x/(p*3)-x/2,3.71,x/(p*3)-.045).position.y+=.002}else if(v==="arcade"){for(let _=0;_<p*6;_++)for(let b=0;b<16;b++)M((b+_)%2?4208500:5326724,(b-7.5)*15.3/16,(_+.5)*x/(p*6)-x/2,15.3/16,x/(p*6));for(let _ of[-1,1])M(16738506,_*.94,0,.075,x).position.y+=.002}else{for(let _=0;_<p*9;_++)M(_%2?14873326:13295075,0,(_+.5)*x/(p*9)-x/2,15.3,x/(p*9)-.018);for(let[_,b]of[[2.14,5218e3],[1.86,16776159],[1.69,6735840]])M(b,0,0,_,x).position.y+=(2.3-_)*.006}})}function f(m,g){c(m,(x,p)=>{if(p==="tea"){for(let v of[-1,1])e(x,a.frame,v*g/4,0,.2,.07,2.55,.1),e(x,a.frame,0,v*.67,.2,g,.07,.1);let d=t(x,-g*.37,.66,.62);i(d,5518138,0,.39,0,.024,.84),i(d,16541525,0,0,0,.285,.64);for(let v of[-1,1])i(d,5781048,0,v*.36,0,.21,.095),i(d,16755558,0,v*.21,0,.29,.044);i(d,14763832,0,-.49,0,.06,.23)}else if(p==="arcade"){for(let d of[-1,1])e(x,5501951,d*g/2,0,.29,.07,2.53,.07),e(x,16740566,0,d*1.25,.43,g+.15,.085,.07);for(let d=-2;d<=2;d++){let v=d*g/5,M=d%2?.41:.78;e(x,4274536,v,(1+M)/2,.4,.033,1-M,.03);let _=d%2?3269631:16738503;e(x,_,v,M,.42,.12,.42,.09),e(x,_,v,M,.42,.35,.15,.1)}}else for(let d=0;d<9;d++){let v=(d-4)*(g+.26)/9,M=d%2?3771598:16775657;e(x,M,v,1.13,.56,(g+.26)/9,.13,.93).rotation.x=.48,e(x,M,v,.82,.94,(g+.26)/9,.29,.12),e(x,M,v,.64,.94,(g+.26)/9-.12,.09,.12)}})}function u(m){c(m,(g,x)=>{let p=(d,v,M,_,b,T=.24)=>e(g,d,v,M,T,_,b,.025);if(x==="tea"){p(16768944,0,0,2.78,1.69),i(g,16081486,.58,.32,.28,.36,.04).rotation.x=Math.PI/2;for(let d=0;d<8;d++)p(d<2?16775920:6718358,-.22,.34-d*.15,.31+d*.28,.16,.32);p(4686707,0,-.73,2.77,.22,.36)}else if(x==="arcade"){p(2168643,0,0,2.78,1.69);for(let d of[-.86,0,.86]){let v=d===0?5371647:16736692;for(let[M,_]of[.76,.76,.57,.38,.19].entries())p(v,d,.22-M*.16,_,.17,.28);for(let M of[-1,1])p(v,d+M*.19,.38,.24,.16,.28)}}else{p(16775390,0,0,2.78,1.69);for(let d of[-1,1])p(3702192,d*.97,0,.15,1.67,.28);for(let d=0;d<16;d++){let v=d*Math.PI/8;p(d%4<2?16736327:16777215,.54*Math.sin(v),.54*Math.cos(v),.28,.34,.32).rotation.z=-v}}})}return{finishes:a,floor:h,windowTrim:f,artwork:u,select:l,get current(){return r}}}var fo=new k;function vn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;fo.copy(t),fo[i]=0,fo.normalize();let l=.5*a/(a+o),h=1-fo.angleTo(n)/c;return Math.sign(fo[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Ga=class extends Mi{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new k,c=new k,l=new k(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,g=new k,x=.5/s;for(let p=0,d=0;p<h.length;p+=3,d+=2)switch(o.fromArray(h,p),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[p+0]=l.x*Math.sign(o.x)+c.x*r,h[p+1]=l.y*Math.sign(o.y)+c.y*r,h[p+2]=l.z*Math.sign(o.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),u[d+0]=vn(g,c,"z","y",r,i),u[d+1]=1-vn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[d+0]=1-vn(g,c,"z","y",r,i),u[d+1]=1-vn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[d+0]=1-vn(g,c,"x","z",r,t),u[d+1]=vn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),u[d+0]=1-vn(g,c,"x","z",r,t),u[d+1]=1-vn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),u[d+0]=1-vn(g,c,"x","y",r,t),u[d+1]=1-vn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[d+0]=vn(g,c,"x","y",r,t),u[d+1]=1-vn(g,c,"y","x",r,e);break}}};var Ot=4533836,pt=16774873,Qt=16289431,te=16762445,Bh=new Map,$v=new Mi,Kv=new gs(1,1,1,12),jv=new Ca(1,10,7);function Ji(n){return typeof n=="object"?n:(Bh.has(n)||Bh.set(n,new fr({color:n,roughness:1,flatShading:!0})),Bh.get(n))}function xp(n,t,e,i,s){return n.add(t),t.position.set(e,i,s),t}function ht(n,t=0,e=0,i=0){return xp(n,new Jn,t,e,i)}function kn(n,t,e,i,s,r,a,o,c){let l=xp(n,new ze(t,Ji(e)),i,s,r);return l.scale.set(a,o,c),l.receiveShadow=!0,l.castShadow=!0,l}var P=(n,t,e,i,s,r,a,o)=>kn(n,$v,t,e,i,s,r,a,o),At=(n,t,e,i,s,r,a)=>kn(n,Kv,t,e,i,s,r,a,r),be=(n,t,e,i,s,r,a,o=r)=>kn(n,jv,t,e,i,s,r,a,o),bi=n=>new rn({color:n});function _r(n,t,e,i,s=i){for(let r=1;r<=3;r++){let a=At(n,new rn({color:7287882,transparent:!0,opacity:.085,depthWrite:!1}),t,.009+r*.002,e,i*(.55+r*.18),.004);a.scale.z*=s/i,a.castShadow=!1}}function ce(n,t,e,i,s,r,a,o,c=.12){return kn(n,new Ga(r,a,o,1,c),t,e,i,s,1,1,1)}function zh(n){n.updateWorldMatrix(!0,!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(i=>{if(!i.isMesh||i.material.transparent||i.userData.personal)return;let s=i.geometry.uuid+i.material.uuid;e.has(s)||e.set(s,[]),e.get(s).push(i)});for(let i of e.values()){if(i.length<2)continue;let s=new Aa(i[0].geometry,i[0].material,i.length);i.forEach((r,a)=>{s.setMatrixAt(a,r.matrixWorld.clone().premultiply(t)),r.removeFromParent()}),s.castShadow=s.receiveShadow=!0,n.add(s)}}function Vh(n,t){let e=ht(n);At(e,pt,0,0,0,.1,.8).rotation.z=Math.PI/2;for(let i of[-1,1])At(e,Ot,.36*i,0,0,.27,.18).rotation.z=Math.PI/2,At(e,t,.46*i,0,0,.22,.11).rotation.z=Math.PI/2;return e}function _p({room:n,wall:t,windowPane:e,finish:i,target:s,scene:r}){let a=ht(n,ro,0,-1.15);P(a,i.base,0,-.56,0,6.4,.28,9.4),P(a,i.edge,0,-.34,0,6.55,.38,9.5),P(a,i.lip,0,-.14,0,6.6,.19,9.55);for(let l=0;l<13;l++)P(a,l%2?i.tile:i.frame,0,-.05,(l-6)*.72,6.4,.1,.71);t(ro,-5.68,6.45,0),e(t(ro-3.09,-1.15,9.4,Math.PI/2),0,4.25);for(let[l,h,f]of[[.01,Ot,4.35],[.035,pt,4.18],[.06,7920069,4.02]])P(a,h,0,l,Ba+1.15,f,.025,f+.26);for(let l of[-1,1])for(let h=-1;h<=1;h++)P(a,pt,h*.39,.08,Ba+1.15+l*1.8,.24,.02,.08);let o=ht(a,-.45,0,-3.42);for(let l of[-1,1])P(o,Ot,l*1.97,.7,0,.16,1.4,.82);for(let[l,h]of[.22,1].entries()){P(o,i.wood,0,h,0,4.1,.16,.76);for(let f=-1;f<=1;f++){let u=Vh(o,[7391743,Qt,te][f+1]);u.position.set(f*1.18,h+.35,0),u.scale.setScalar(l?.9:1)}}P(a,i.frame,-.45,2.96,-4.18,4.85,1.99,.16),P(a,Ot,-.45,2.96,-4.07,4.63,1.8,.09);for(let[l,h]of["0110110","1111111","1111111","0111110","0011100","0001000"].entries())for(let[f,u]of[...h].entries())u==="1"&&P(a,l===1&&f===1?pt:Qt,-.45+(f-3)*.22,3.52-l*.22,-3.98,.225,.225,.1);for(let l of[-1,1])for(let h=0;h<3;h++)P(a,te,-.45+l*(1.2+.35*h),2.96,-3.98,.22,.42+h*.22,.12);be(a,11835898,2.21,.77,-3.36,.76,.76);for(let l=0;l<3;l++)At(a,[Qt,8308991,te][l],-2.3+l*.58,.53,3.8,.262,1.06);s(a,"Gym",0,.7,0,5.8,1.5,8.7);let c=[Vh(r,Qt),Vh(r,Qt)];for(let l of c)l.visible=!1;return{weights:c}}function yp(n,t,e,i){let{body:s,head:r,hands:a,eyes:o}=n,c=i?.93:.5-.5*Math.cos(e*Math.PI*1.4);s.position.y=-.58+.21*c,r.rotation.x=.18-.41*c,r.rotation.z=0,a.forEach((l,h)=>{let f=h?1:-1;l.position.set(f*(.88+.16*c),1.3+1.51*c,.48),!i&&c>.9&&(o[h].scale.y=.15);let u=t[h];u.visible=!0,l.getWorldPosition(u.position),u.rotation.set(0,n.p.rotation.y,f*(c-.5)*.32,"YXZ")})}function Hh(){let n=55,t=0;return(e,i,s,r=!1)=>{if(!r&&i<n)return-1;for(let a=0;a<e.length;a++){let o=(t+a)%e.length,c=e[o];if(yn(c)&&!c.outing&&!c.question&&!c.meeting&&c.talkingTo==null&&s(o))return n=i+75+15*(o%3),t=o+1,o}return-1}}function Qv(n,t,e){let i=Ji(pt).clone(),s=new Map,r,a;function o(c){let l=ht(["Beanie","Kitty ears","Crown","Ribbon","Headphones","Glasses"].includes(c)?t:n);if(["Hoodie","Overalls","Sailor","Cardigan"].includes(c)){ce(l,c==="Overalls"?pt:i,0,1.205,0,1.12,.84,.99,.13),P(l,pt,0,.89,0,1.12,.085,.97);for(let h of[-1,1])ce(l,i,h*.52,1.32,0,.22,.39,.7)}if(c==="Hoodie"){ce(l,i,0,1.55,-.43,1.25,.57,.4,.15),ce(l,pt,0,1.04,.51,.64,.21,.055,.03);for(let h of[-1,1])P(l,pt,h*.14,1.4,.52,.055,.3,.04)}else if(c==="Overalls"){P(l,i,0,1,0,1.13,.4,1.02),P(l,i,0,1.24,.5,.73,.29,.05);for(let h of[-1,1])P(l,i,h*.28,1.44,0,.16,.42,1.05),P(l,te,h*.28,1.35,.55,.105,.105,.06);P(l,pt,0,1.1,.54,.31,.12,.055)}else if(c==="Cardigan"){P(l,pt,0,1.29,.51,.25,.66,.04);for(let h of[1.03,1.22,1.41])P(l,Ot,0,h,.55,.09,.09,.06);for(let h of[-1,1])P(l,pt,h*.32,1.1,.51,.22,.085,.06)}else if(c==="Sailor"){for(let h of[-1,1])P(l,pt,h*.19,1.43,.51,.54,.16,.08).rotation.z=h*.67;P(l,Qt,0,1.22,.59,.19,.31,.1),P(l,pt,0,1.01,.5,1.01,.063,.035)}else if(c==="Beanie")ce(l,i,0,.81,0,1.67,.57,1.36,.2),ce(l,pt,0,.61,0,1.76,.21,1.43,.07),be(l,i,0,1.22,0,.24,.24);else if(c==="Kitty ears")for(let h of[-1,1]){for(let f=0;f<4;f++)P(l,i,h*(.56+f*.045),.68+f*.14,0,.6-f*.135,.16,.34);P(l,16760526,h*.58,.78,.18,.24,.18,.04)}else if(c==="Crown"){At(l,te,0,.78,0,.68,.32);for(let h=0;h<6;h++){let f=h*Math.PI/3;P(l,te,.55*Math.sin(f),1,.55*Math.cos(f),.22,.3,.22)}P(l,16139897,0,.81,.68,.23,.23,.08).rotation.z=Math.PI/4}else if(c==="Ribbon"){for(let h of[-1,1])ce(l,i,.42+.25*h,.7,.49,.42,.4,.26,.08).rotation.z=h*.3;be(l,te,.42,.7,.68,.15,.15)}else if(c==="Headphones"){P(l,Ot,0,.76,0,1.96,.14,.24);for(let h of[-1,1])P(l,Ot,h*.91,.41,0,.14,.76,.24),ce(l,i,h,0,0,.36,.8,.86,.14),P(l,pt,h*1.19,0,0,.04,.36,.38)}else if(c==="Glasses"){for(let h of[-1,1])for(let f of[-1,1])P(l,te,h*.34,f*.227,.81,.58,.068,.08),P(l,te,h*.34+f*.262,0,.81,.068,.48,.08);P(l,te,0,.06,.81,.17,.08,.08)}else if(c==="Bow tie"){for(let h of[-1,1])P(l,te,h*.16,1.43,.59,.26,.22,.12).rotation.z=h*.32;P(l,14369871,0,1.43,.65,.15,.15,.12)}else c==="Scarf"&&(ce(l,15552353,0,1.52,0,1.34,.23,1.22,.1),P(l,15552353,.29,1.23,.6,.26,.56,.12),P(l,pt,.29,1.06,.67,.26,.09,.05));return l.traverse(h=>h.castShadow=!1),l}return(c,l)=>{if(!(c===r&&l===a)){r=c,a=l,i.color.set(lo[c.color]);for(let h of s.values())h.visible=!1;for(let h of[c.hat,c.outfit,c.accessory])h==="Original"||h==="None"||(s.has(h)||s.set(h,o(h)),s.get(h).visible=!0);for(let h in e)e[h].visible=h===l&&["None","Ribbon"].includes(c.hat)}}}function Wa(n,t,e,i){let s=ht(n,t,0,e),r=ht(s),a=ht(r,0,2.06,0);a.scale.setScalar(.8);let o=Ji(16777215).clone(),c=new rn({color:16777215}),l=[],h=[],f=[],u={};_r(s,0,0,.78,.68),ce(r,o,0,1.23,0,1.02,.87,.86,.2),P(r,Ot,0,1.25,.435,.48,.29,.05),P(r,c,0,1.26,.467,.28,.065,.02),ce(a,o,0,0,0,1.61,1.31,1.31,.23);for(let _=-1;_<=1;_++)P(a,Ot,.18*_,0,-.655,.085,.32,.039);ce(a,2499132,0,-.06,.62,1.42,.93,.23,.15);let m=ht(a,0,-.25,.755);P(m,c,0,0,0,.2,.055,.02);for(let _ of[-1,1]){P(a,o,.83*_,0,0,.21,.56,.62),P(a,c,.95*_,0,0,.055,.28,.34);let b=ht(a,_*.33,.022,.758);P(b,c,0,0,0,.155,.3,.04),P(a,16745617,_*.49,-.18,.748,.145,.058,.02),l.push(b),h.push(ce(r,o,_*.47,1.23,.49,.38,.38,.38,.1)),f.push(ce(s,o,_*.267,.69,.31,.43,.39,.51,.12))}for(let _ of new Set(Object.values(i).map(b=>b[2]))){let b=u[_]=ht(a,0,.65,0);if(_==="fin"){kn(b,new ur(.35,.63,4),o,0,.2,0,.72,1,1).rotation.x=-.3;for(let T of[-1,1])be(b,pt,T*.53,-.165,.495,.21,.105,.16)}else if(_==="ears")for(let T of[-1,1])P(b,o,T*.48,.12,0,.27,.42,.34).rotation.z=-.32*T;else if(_==="square")P(b,Ot,0,.18,0,.65,.51,.24),P(b,pt,0,.18,.13,.34,.26,.03);else if(_==="pi"){P(b,Ot,0,.39,0,.89,.17,.18);for(let T of[-1,1])P(b,Ot,T*.205,.16,0,.14,.41,.18)}else if(_==="terminal"){for(let T of[-1,1])P(b,pt,-.12,.22+T*.09,0,.32,.105,.13).rotation.z=-T*.65;P(b,pt,.25,.07,0,.31,.1,.14)}else if(_==="goggles")for(let T of[-1,1])ce(b,Ot,T*.29,.16,0,.51,.42,.29,.1);else if(_==="star")P(b,c,0,.22,0,.21,.68,.18),P(b,c,0,.22,0,.63,.19,.18);else for(let T=0;T<5;T++)P(b,o,0,.22,0,.72,.12,.16).rotation.z=T*.628}let g=ht(r,.32,1.55,.64),x=ht(r,.32,1.55,.64);At(g,7850751,0,0,0,.17,.38),At(x,15378769,0,0,0,.23,.11).rotation.x=Math.PI/2;for(let _ of[-.09,.09])P(x,Ot,_,_,.06,.058,.058,.025);g.visible=x.visible=!1;let p=Qv(r,a,u),d,v;function M(_,b=uo(_)){let T=_.harness||_.name;if(T===d)return p(b,v);d=T;let[A,I,S]=Object.hasOwn(i,T)?i[T]:["#8dded7","#fef0bc","terminal"];o.color.set(A),c.color.set(I),v=S,p(b,v)}return{cup:g,cookie:x,p:s,body:r,head:a,eyes:l,hands:h,feet:f,mouth:m,dress:M,home:s.position.clone()}}function vp({room:n,office:t,lobby:e,passage:i,corridor:s,finish:r,target:a,wall:o,started:c}){let l=new fr({color:10412026,transparent:!0,opacity:.3,depthWrite:!1});function h(d,v,M,_=n,b=_n){let T=b-v,A=(v+b)/2;for(let[S,y,C,L]of[[-.56,.28,0,r.base],[-.34,.38,.09,r.edge],[-.14,.19,.12,r.lip]])P(_,L,d,S,A,M+C,y,T+C*2);let I=Math.round(T/.72);for(let S=0;S<I;S++)P(_,S%2?r.tile:r.frame,d,-.05,v+(S+.5)*T/I,M,.1,T/I-.012)}h(10.05,5.845,4.8,i),h(10.05,-5.85,4.8,s,5.845),o(10.05,-5.68,4.8,0,s),h(17.15,-5.85,9.4),o(17.15,-5.68,9.4,0,n);function f(d,v,M,_=0,b=1.85,T=n){let A=ht(T,d,0,v);A.rotation.y=_,P(A,r.trim,0,.21,0,M,.42,.18),P(A,l,0,b/2,0,M,b,.1),P(A,r.sill,0,b,0,M,.12,.2);for(let I of[-1,0,1])P(A,r.post,I*(M/2-.06),b/2,0,.12,b,.16)}f(17.15,3.52,9.4,0,2.36),f(17.15,12.17,9.4,0,.78);let u=[];function m(d,v=n,M=t){let _=xr(d),{x:b,z:T}=Od(_),A=_==="a",I=[5555638,11834859,16750723,8960508,16762195][d%5],S=[2984852,7689118,12342633,4746161,12945216][d%5],y="Conference "+_.toUpperCase();f(12.45,T-.03,4.98,Math.PI/2,1.85,v),f(21.76,T+1.85,8.46,Math.PI/2,.76,v);let C=ht(v,b,0,T);P(C,S,0,.007,.8,8.58,.014,5.54),P(C,pt,0,.018,.8,8.4,.012,5.36),P(C,I,0,.03,.8,8.26,.014,5.22);for(let q of[-1,1])P(C,r.wood,q*1.29,.65,0,.33,1.3,1.28),P(C,Ot,q*1.29,.12,0,.45,.14,1.44);ce(C,r.wood,0,1.24,0,4.18,.32,1.93),ce(C,r.top,0,1.39,0,4.24,.18,1.97,.08);for(let q of[-1,1]){let j=ht(C,q*1.26,1.48,.12*q);j.rotation.y=q*.19,P(j,S,0,.03,0,.71,.06,.85),P(j,pt,0,.07,0,.6,.03,.76);for(let ot=-1;ot<=1;ot++)P(j,11122380,0,.09,.14*ot,.42,.015,.05);P(j,Qt,.38,.07,.21,.08,.08,.51)}At(C,Ot,0,1.56,0,.32,.14);let L=bi(7339937);At(C,L,0,1.65,0,.18,.06);let U=ht(C,0,A?2.72:1.87,-2.25);P(U,r.frame,0,0,0,5.16,2.43,.18),P(U,Ot,0,0,.11,4.96,2.23,.1),(A?["010","101","111","101","101"]:["110","101","110","101","110"]).forEach((q,j)=>[...q].forEach((ot,nt)=>{ot==="1"&&P(U,I,-1.95+nt*.32,.64-j*.32,.18,.32,.32,.06)})),(A?[2,4,3,6,7]:[6,3,5,4,7]).forEach((q,j)=>{P(U,j===4?te:I,-.45+j*.56,q*.11-.78,.18,.37,q*.22,.06)}),a(C,y,0,1,0,4.6,2,2.2,v),a(U,y,0,0,0,5.16,2.43,.4,v);let B=ht(M,0,0,On(d)-1.57);for(let q of[-1,1]){let j=q*4.43;P(B,r.panel,j,1.23,0,6,2.46,.15),P(B,l,j,2.97,0,6,1.02,.12);for(let ot of[.18,2.46,3.53])P(B,ot===3.53?I:S,j,ot,0,6.06,.16,.23);for(let ot of[-2.94,0,2.94])P(B,r.post,j+ot,1.76,0,.14,3.53,.22)}B.traverse(q=>q.userData.personal=!0);let H=document.createElement("canvas");H.width=288,H.height=60;let W=new hr(H);W.colorSpace=Le,W.magFilter=Ve;let z=new rn({map:W}),et=new ze(new qi(4.9,1.02),z);et.userData.personal=!0,et.position.set(0,.03,.28),U.add(et);let rt=et.clone();et.position.z=.32;let gt=P(U,Ot,0,0,.255,4.96,2.23,.04);gt.userData.personal=!0,rt.position.set(-4.43,3.1,On(d)-1.41),rt.rotation.y=0,M.add(rt);let Pt;function Ht(q,j,ot){if(B.visible=!!(d&&q?.start===d),rt.visible=q?.start===d&&(!!q.name||q.start>0||ot>q.end)&&!j,gt.visible=et.visible=!j&&!!q||d>=2,!et.visible||Pt===(q?.label||"General"))return;Pt=q?.label||"General";let nt=H.getContext("2d");nt.fillStyle="#352d52",nt.fillRect(0,0,288,60),nt.fillStyle="#"+I.toString(16).padStart(6,"0"),nt.fillRect(4,4,52,52),nt.fillStyle="#352d52",nt.font="bold 36px monospace",nt.textAlign="center",nt.fillText(_.toUpperCase(),30,43,48),nt.fillStyle="#fff8e9",nt.font="bold 29px monospace",nt.fillText(Pt.length>15?Pt.slice(0,14)+"\u2026":Pt,171,40,214),W.needsUpdate=!0}u.push({venue:_,lamp:L,update:Ht})}m(0),m(1);let g=ht(e,10.05,0,8.24);ce(g,r.wood,0,.72,0,4.04,1.44,1.03),P(g,r.cabinet,0,.77,.52,3.78,1.12,.06),ce(g,r.top,0,1.51,0,4.22,.2,1.21),P(g,pt,0,.74,.58,1.16,.77,.06);for(let d of[.57,.87])P(g,Qt,0,d,.63,d>.7?.48:.78,.12,.06);At(g,Ot,1.46,1.68,0,.32,.11),At(g,te,1.46,1.83,0,.26,.23),At(g,Ot,1.46,2,0,.08,.12);for(let d=0;d<4;d++)P(g,d%2?pt:Qt,-1.38,1.66+d*.09,0,.77,.09,.62).rotation.y=d*.11;for(let[d,v,M,_]of[[r.trim,3.8,1.58,.01],[r.sill,3.57,1.37,.03]])P(e,d,10.05,_,11.42,v,.02,M);for(let d of[-1,1])P(e,pt,10.05+d*.27,.06,11.42,.8,.03,.16).rotation.y=-d*.6;let x=Wa(e,10.05,7.08,{Reception:["#ff94ab","#ffed9c","terminal"]});x.dress({name:"Reception"},{outfit:"Cardigan",color:"Honey",hat:"Headphones",accessory:"Bow tie"}),x.p.rotation.y=.3,x.p.position.y=.32,P(x.head,Ot,.81,-.3,.73,.1,.11,.63),P(x.head,Ot,.59,-.3,1,.48,.11,.12),a(e,"Reception",10.05,1.65,7.61,4.23,3.34,2.55);function p(d,v,M,_,b){for(let[I,{venue:S,lamp:y,update:C}]of u.entries())C(_[I],b,_.length),y.color.set(d.some(L=>L.meeting&&L.venue===S)?Qt:7339937);if(!e.visible)return;let T=M?0:v,A=!M&&(performance.now()-c.get("Reception")<2e3||T%6<1.8&&d.some(I=>I.question||de.pending(I)));x.head.rotation.y=.26*Math.sin(T*1.7),x.head.rotation.z=A?.12*Math.sin(T*7):0,x.body.position.y=.04*Math.sin(T*3);for(let I of x.eyes)I.scale.y=T%4>3.85?.1:1;x.hands[0].position.set(-.52,1.52,.7),x.hands[1].position.set(A?1.04+.2*Math.sin(T*13):.51,A?2.12:1.53,.66)}return p.expand=(d,v)=>{let M=ht(v),_=_n+(d-2)*Ke;h(14.75,_,14.2,M,_+Ke),f(17.15,_+Ke-.12,9.4,0,.78,M),P(M,r.trim,9.4,.015,_+Ke-2.03,3.32,.03,2.55),P(M,r.sill,9.4,.04,_+Ke-2.03,3.1,.02,2.35);for(let b of[-1,1])P(M,pt,9.4+b*.23,.065,_+Ke-2.03,.66,.02,.17).rotation.y=-b*.6;return m(d,M,v),M},p}function t1(n,t,e,i){if(t.x>=n.left&&t.x<=n.right&&t.y>=n.top&&t.y<=n.bottom)return null;let s=(b,T,A)=>Math.max(T,Math.min(A,b)),r=t.y>n.bottom||t.y<n.top,a=Math.min(e?28:14,(r?n.right-n.left:n.bottom-n.top)/3),o=r?s(t.x,n.left+a,n.right-a):t.x<n.left?n.left:n.right,c=r?t.y<n.top?n.top:n.bottom:s(t.y,n.top+a,n.bottom-a),l=t.x-o,h=t.y-c,f=Math.hypot(l,h);if(f<5)return null;let u=Math.min(f*.72,e?i?26:42:i?17:25),m=b=>[Math.round(o+l*u*b/f),Math.round(c+h*u*b/f)],[g,x]=m(1),p=i?6:9,d=r?p:0,v=r?0:p;function M(b,T){let[A,I]=m(b),S=Math.max(1,Math.round(T*.55));return`M${A-S} ${I-T}H${A+S}V${I-S}H${A+T}V${I+S}H${A+S}V${I+T}H${A-S}V${I+S}H${A-T}V${I-S}H${A-S}Z`}let _=e?M(.17,i?4:6)+M(.63,i?3:4)+M(1,2):`M${o-d} ${c-v} L${g} ${x} L${o+d} ${c+v} Z`;return{x:o,y:c,tx:g,ty:x,path:_}}function Mp(n){let t=s=>document.createElementNS("http://www.w3.org/2000/svg",s),e=t("svg");e.setAttribute("aria-hidden","true"),e.classList.add("bubble-tails"),n.before(e);let i=0;return{add(s,r,a,o,c){let l=t1(s,r,a,o);if(!l)return;let h=e.children[i++]||e.appendChild(t("path"));h.setAttribute("d",l.path),h.setAttribute("fill",a?"#f1e7ff":c),h.setAttribute("stroke-width",a||o?"2":"3")},finish(){for(;e.childElementCount>i;)e.lastChild.remove();i=0}}}function Gh(n,t,e){return t?.visible&&yn(n)&&!e.has(n.id)&&!n.question&&!n.meeting&&!n.outing&&n.talkingTo==null}function Xa(n){return!n.leg&&!n.visit&&n.position.equals(n.home)}function e1(n,t,e,i,s,r){let{actors:a,traffic:o}=i,c=Ud(n.home);if(!o.canStart(n,c))return;let l=new Map;for(let m of t){let g=a.get(m.id);if(!Gh(m,g,s)||!Xa(g))continue;let{bay:x,slot:p}=e.get(m.id);l.has(x)||l.set(x,[]),l.get(x).push({id:m.id,actor:g,slot:p,bay:x})}if(!l.size)return;let h=[...l.values()][r%l.size],f=Math.floor(r/l.size);f%2&&h.reverse();let u=[];for(let m of h){let{actor:g,slot:x}=m,p=u.length?"desk":["aisle","neighbor","desk"][f%3],d=Rh(g.home,x,p);p!=="desk"&&!o.canStart(g,d,g.scale)&&(d=Rh(g.home,x,"desk")),o.canStart(g,d,g.scale)&&u.push({...m,delay:u.length*.36,request:{key:"wander",path:d,speed:3.75,reserveReturn:!0}})}if(u.length)return{kids:u,fetchAfter:f%3===1?3.25:2.2,request:{key:"roundup",path:c,reserveReturn:!0}}}function bp(n,t,e,i,s,r,a=!1){let o=new Map,{managers:c,crews:l,slots:h}=t,{actors:f}=e;for(let[u,m]of c.entries()){let g=f.get(m.id);if(!g)continue;let x=l.get(m.id);if(s||!x){delete g.play;continue}let p=g.play??={next:i+1.1+u%7*2.3,round:0};if(!Gh(m,g,r)||g.visit&&g.visit.key!=="roundup"||g.leg&&!g.visit){p.trip=null,p.next=Math.max(p.next,i+1.2);continue}if(!p.trip&&i>=p.next&&Xa(g)){if(p.trip=e1(g,x,h,e,r,p.round),!p.trip){p.next=i+1.3;continue}p.trip.started=i,p.round++,p.next=i+(a?40:21+Math.random()*13)}let d=p.trip;if(!d)continue;let v=i-d.started;if(d.kids=d.kids.filter(({id:b,actor:T,bay:A,slot:I})=>{let S=h.get(b);return S?.bay===A&&S.slot===I&&f.get(b)===T&&(!T.leg||T.visit)&&n[S.index].parentId===m.id&&Gh(n[S.index],T,r)}),!d.kids.length||v>9){p.trip=null;continue}let M=g.visit===d.request&&!g.leg;M&&(d.called??=i);let _=M?i-d.called:-1;if(_>=1&&d.kids.every(({actor:b})=>Xa(b))&&(d.settled??=i,i-d.settled>.55)){p.trip=null;continue}if(M||v>d.fetchAfter&&d.kids.some(({actor:b})=>b.visit)){let b=d.kids.find(({actor:T})=>T.visit)??d.kids[0];o.set(m.id,{request:d.request,target:b.actor.position,sinceCall:_})}for(let b of d.kids){if(v<b.delay)continue;let T=_>=.55+b.delay;o.set(b.id,{request:T?null:b.request,target:g.position,sinceCall:_,settled:T&&Xa(b.actor)})}}return o}function Sp(n,t,e){if(!n.rays){let s=n.rays=ht(n.p),r=bi(e?16770900:16750923),a=bi(6764892);for(let o of[-1,0,1]){let c=ht(s,o*.46,o?.2:.36,0);c.rotation.z=-o*.65,P(c,a,0,0,0,.205,.53,.08),P(c,r,0,0,.055,.115,.39,.05)}s.traverse(o=>o.castShadow=!1)}let i=n.rays;i.visible=t>.05,i.rotation.y=.64-n.p.rotation.y,i.position.y=n.body.position.y+3.5+.15*t,i.scale.setScalar((e?1.35:.85)*t)}function wp(n,t){let{body:e,head:i,mouth:s,hands:r,eyes:a}=n,o=Math.sin(t*9),c=.5+.5*o;e.position.y+=.09*c,i.rotation.x=.24+.09*o,i.rotation.z=.13*Math.sin(t*4),s.scale.y=1.4+c,r.forEach((l,h)=>{l.position.set((h?1:-1)*(.75-.39*c),1.36+.47*c,.94-.18*c),a[h].scale.y=c>.94?.16:1}),Sp(n,Math.min(1,t*8)*(.75+.25*o),!1)}function Tp(n,t,e,i){let{body:s,head:r,mouth:a,feet:o,hands:c,eyes:l}=n,h=t.leg==="return",f=Math.sin(i*(h?19:13)),u=t.angle!=null,m=e.sinceCall>=0,g=m&&e.sinceCall<.5?Math.sin(Math.PI*e.sinceCall*2):0,x=!m&&!u?Math.max(0,Math.sin(i*5)):0,p=.55*g+(u?.18*Math.abs(f):0);s.position.y=-.56+p+.09*x,s.rotation.z=u?.105*f:0,r.rotation.z=u?-.09*f:.23*Math.sin(i*4),r.rotation.x=e.settled?.23*Math.sin(i*11):m?-.22:-.08+.12*Math.cos(i*5),a.scale.y=1+2.3*g;for(let[d,v]of c.entries()){let M=d?1:-1,_=u?f*M:0;o[d].position.y=.2+p+Math.max(0,_)*.16,o[d].position.z=u?_*.36:.24,u?v.position.set(M*.69,1.32+.27*_,.43-.3*_):e.settled?v.position.set(M*.19,1.28,.62):v.position.set(M*(.51+.35*g-.24*x),1.39+.86*g+.62*x,.69),l[d].scale.y=x>.8||e.settled?.13:1+g*.35}g&&Sp(n,g,!0)}function Wh({body:n,head:t,hands:e,eyes:i},s,r){let a=s*1.48,o=r?-.58:Math.tanh(2.1*Math.sin(a)),c=r?0:Math.cos(2*a),l=r?0:Math.abs(o)*Math.sin(a*7);n.rotation.z=.085*o,n.position.y+=.06*(1+c),t.rotation.z=.34*o,t.rotation.y=-.18*o,t.rotation.x=-.24-.13*c,e[0].position.set(-.18,1.22,.68),e[1].position.set(.16+.13*o,1.58+.09*l,.77),!r&&c<-.84&&(i[o>0?1:0].scale.y*=.42)}function Xh(n,t){return n.talkingTo===t.id||t.talkingTo===n.id||!!(n.meeting&&n.meeting===t.meeting)}function Ep(n){let t=new Map(n.map((a,o)=>[a.id,o])),e=new Map,i=n.map(()=>[]);function s(a,o){o==null||a===o||n[o].state==="done"||(i[a].push(o),i[o].push(a))}for(let[a,o]of n.entries())o.state!=="done"&&(s(a,t.get(o.talkingTo)),o.meeting&&(e.has(o.meeting)?s(a,e.get(o.meeting)):e.set(o.meeting,a)));let r=[];for(let a of i.keys()){if(r[a])continue;let o=[a];r[a]=o;for(let c of o)for(let l of i[c])r[l]||(r[l]=o,o.push(l));o.sort((c,l)=>c-l)}return r}function Ap(n,t,e){if(t.length!==2)return t.length>2;let i=t[0]===e?t[1]:t[0],s=n[e].talkingTo===n[i].id,r=n[i].talkingTo===n[e].id;return s===r?e<i:s}function n1(){let n=["01111111110","13333333331","12222222221","01111122210","00001222100","00012221000","00122210000","01222111110","13222222221","12222222221","01111111110"],t=[[0,0,0,0],[31,71,165,255],[64,168,255,255],[166,231,255,255]],e=Array.from(n.reverse().join("")).flatMap(s=>t[s]),i=new Qr(new Uint8Array(e),n[0].length,n.length);return i.colorSpace=Le,i.needsUpdate=!0,i}var i1=n1();function s1(n){let t=new Jn;n.add(t);for(let e=0;e<3;e++){let i=new Ta(new jr({map:i1,depthWrite:!1}));i.renderOrder=2,i.raycast=()=>{},t.add(i)}return t}function qh(n,t,e,i){if(!t||n.hearts?.visible){n.snores&&(n.snores.visible=!1);return}let s=n.snores??=s1(n.p);s.visible=!0,s.rotation.y=.64-n.p.rotation.y,s.position.y=n.body.position.y+2.12;let r=i?1.55:e%3.5,a=Math.sin(r*Math.PI*2/3.5);n.head.rotation.x=.33+.1*a,n.mouth.scale.y=1+1.45*Math.max(0,a),s.children.forEach((o,c)=>{let l=(r-c*.55)/2.4;o.visible=l>0&&l<1,o.visible&&(o.position.set(.49+1.38*l+.07*Math.sin(l*6),3.1*l,.78),o.scale.setScalar(.31+.38*l),o.material.opacity=Math.min(1,l*9,(1-l)*2.3))})}var yr={mint:6999474,coral:16025236,lilac:11639277,sky:7518702,lemon:16764245,peach:16755574},Ya=["plant","lamp","flowers","rocket","aquarium","cat","planet","arcade","none"],bs=Object.keys(yr);function Za(n){if(!n)return{color:"mint",mug:"sky",item:"none"};let t=Array.from(String(n.harness||n.name)+":"+n.id).reduce((i,s)=>Math.imul(i,31)+s.charCodeAt(0)>>>0,0),e=n.desk||{};return{color:Object.hasOwn(yr,e.color)?e.color:bs[t%bs.length],mug:Object.hasOwn(yr,e.mug)?e.mug:bs[(t+2)%bs.length],item:Ya.includes(e.item)?e.item:Ya[t%5]}}var qa=[{outfit:"Hoodie",color:"Sky",hat:"Headphones",accessory:"None"},{outfit:"Cardigan",color:"Grape",hat:"Ribbon",accessory:"None"},{outfit:"Overalls",color:"Mint",hat:"Kitty ears",accessory:"None"},{outfit:"Sailor",color:"Ink",hat:"None",accessory:"Bow tie"},{outfit:"Hoodie",color:"Honey",hat:"Beanie",accessory:"Scarf"},{outfit:"Cardigan",color:"Berry",hat:"None",accessory:"Glasses"}];function Cp(n,t=Math.random){let e=i=>i[Math.floor(t()*i.length)];n.look=e(qa.filter(i=>i!==n.look)),n.parentId==null&&(n.desk={color:e(bs),mug:e(bs),item:e(Ya.filter(i=>i!=="none"&&i!==n.desk?.item))})}function Rp(n,t,e=Math.random,i={conference:!0,kitchen:!0}){let s=n.filter(x=>x.parentId==null),r=[["mint","coral","arcade"],["lilac","lemon","flowers"],["coral","lilac","cat"],["sky","mint","planet"]];n.forEach((x,p)=>{x.look=qa[p%qa.length]});let a=12,o=s.map((x,p)=>{let[d,v,M]=r[p%r.length];return x.desk={color:d,mug:v,item:M},{agent:x,reviewAt:x.progress+2+Math.floor(e()*5),breakAt:19+e()*24,nextChat:5+e()*14,thirst:e()>.5}}),c=0,l=null,h=-10,f=-15,u=-10;function m(x){return!x.question&&!x.outing&&!x.meeting&&x.talkingTo==null&&(x.state==="thinking"||x.state==="working")}function g(x){for(let p of l.members)delete p.meeting,delete p.venue,delete p.host,delete p.talkingTo;h=x,l=null}return function(p){for(let d of s)d.outing&&(!i.kitchen||p>=d.outing.end||d.question)&&delete d.outing;if(l){let{members:d,start:v}=l,M=p-v;if(!i.conference&&d.some(_=>_.venue&&_.venue!=="hall")||M>=(d.length>2?22:11)||d.some(_=>_.question))g(p);else{let _=(M-(d.length>2?13:4))/2;if(Number.isInteger(_)&&d[_]){let b=d[_],T=_===0?d.length===2?"Ready to review?":"Team check-in?":["Header is ready!","Artwork is ready!","Updating the roadmap.","Tests look good!"][b.id];b.output=T,t(b.name+" \xB7 "+T)}}}if(p>=a){let d=n.filter(v=>!v.managed&&m(v)&&!l?.members.includes(v));if(d.length){let v=d[Math.floor(e()*d.length)],M=_=>_[Math.floor(e()*_.length)];v.parentId!=null||e()<.5?(v.look=M(qa.filter(_=>_!==v.look)),t(v.name+" picked a new outfit.")):(v.desk={...v.desk,item:M(Ya.filter(_=>_!==v.desk.item&&_!=="none")),mug:M(bs)},t(v.name+" changed their desk decoration to "+v.desk.item+".")),a=p+35+Math.floor(45*e())}}for(let d of o){let v=d.agent;if(!m(v)||l?.members.includes(v))continue;let M=s.filter(b=>b!==v&&m(b)),_=v.progress>=d.reviewAt&&p-u>=25&&M.length>=2;if(!l&&p-h>=5&&M.length&&(_||p>=d.nextChat)){let b=[v,..._?M:[M[Math.floor(e()*M.length)]]];if(l={members:b,start:p},_){let T=i.conference?["a","b","hall"]:["hall"],A=c++%T.length,I=T.slice(A).concat(T.slice(0,A)).find(S=>!n.some(y=>y.venue===S));if(!I){l=null;break}for(let S of b)S.venue=I,S.meeting="review-"+p,S.host=v.id;u=p,d.reviewAt=v.progress+12}else v.talkingTo=b[1].id;d.nextChat=p+40+e()*25,t(_?v.name+" called a group review.":v.name+" went to chat with "+b[1].name+".");break}i.kitchen&&p>=d.breakAt&&p-f>=15&&v.state==="working"&&(v.outing={id:"break-"+p,kind:d.thirst?"water":"snack",end:p+12},f=p,d.breakAt=p+45+e()*30,d.thirst=!d.thirst)}}}var Ip=typeof Intl.Segmenter=="function"?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function Yh(n,t,e,i,s){let a=s?.type===e&&t.startsWith(s.text)?Pp(s,i):0,o=t.slice(a),c=Ip?Ip.segment(o):o,l=[],h=i,f=a;for(let u of c){let m=u.segment??u;if(f+=m.length,l.push({at:h,end:f}),l.length===128)break;h+=(e==="thinking"?.058:.044)*(l.length<=2?1:Math.min(1,65/Math.min(128,t.length))),/[.!?…。！？]/u.test(m)?h+=.15:/[,;:，]/u.test(m)&&(h+=.08)}return{...n,text:t,type:e,steps:l,until:e==="help"?1/0:Math.max(i+4,h+2.5)}}function Pp(n,t,e=!1){let{steps:i,text:s}=n;if(e||t>=i[i.length-1].at)return s.length;let r=0;for(let a of i){if(a.at>t)break;r=a.end}return r}function Lp(n,t,e,i){let s=Pp(t,e,i),r=n.firstChild;r.firstChild.length!==s&&(r.firstChild.data=t.text.slice(0,s),r.lastChild.textContent=t.text.slice(s))}function Dp(n,t,e){let i=t.conversation?.at(-1),s=i?.answer?i.messageId:n?.replyId,r=r1(n,t,e);return!t.question&&i?.answer&&n?.replyId!==s?Yh({output:r.output,summary:r.summary,replyId:s,direct:!0},i.answer,"speech",e):n?.direct&&!t.question&&e<n.until&&n.output===r.output&&n.summary===r.summary?n:s?{...r,replyId:s}:r}function r1(n,t,e){let i=t.output?.trim()||"",s=t.summary?.trim()||"",r=t.question?.trim()||"",a={output:i,summary:s};if(r)return n?.type==="help"&&n.text===r?{...n,...a}:Yh(a,r,"help",e,n);if(t.state==="idle")return a;let o=t.state==null||t.state==="thinking",c=o&&s&&s!==n?.summary,l=i&&i!==n?.output;if(c||l){let f=c&&(!l||t.state==="thinking");return Yh(a,f?s:i,f?"thinking":"speech",e,n)}return n?.type==="help"||!n?.text||n.type==="thinking"&&!o?a:(n.type==="thinking"?s:i)===n.text?{...n,...a}:a}function Zh(n,t,e){return n?.type==="help"||!e&&t<n?.until}var Bn=document.querySelector("#world"),Up=Mp(document.querySelector("#labels")),Te=window.parent!==window&&location.search==="?preview",Sn=new Sa({canvas:Bn,alpha:!0,antialias:!1});Sn.shadowMap.enabled=!0;Sn.shadowMap.type=Da;Sn.outputColorSpace=Le;var Ge=new Kr,bn=new ms(-10,10,8,-8,.1,100);Ge.add(new to(16774911,16767214,1.95));var Ai=new eo(16773327,2);Ai.target.position.set(7,0,3);Ge.add(Ai.target);Ai.position.set(13,22,12);Ai.castShadow=!0;Object.assign(Ai.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:.5,far:55});var Np=Te?1024:2048;Ai.shadow.mapSize.set(Np,Np);Ai.shadow.normalBias=.018;Ai.shadow.bias=-25e-5;Ge.add(Ai);var Fp=12679256,Ts=6802356,Sr=7257320,ic=5281876,sc=7488086,Jh=23;function Mr(){return Jh=Jh*16807%2147483647,Jh/2147483647}function xo(n,t,e,i,s=1,r=pt){let a=ht(n,t,e,i);a.scale.setScalar(s),At(a,r,0,.23,0,.29,.46),At(a,r,0,.46,0,.34,.13),At(a,sc,0,.53,0,.28,.02);for(let o=0;o<11;o++){let c=ht(a,0,.5,0);c.rotation.y=o*2.4;let l=.42+Mr()*.46;be(c,[ic,9686616,3512432,11984484][o%4],.19,l*.7,0,.13,l*.69,.17).rotation.z=-.25-o*.075}}var wn=ht(Ge),se=es(Te?Yu:{}),br=ht(Ge),nu=ht(Ge),rc=ht(Ge),iu=ht(Ge),kp=ht(Ge),su=ht(Ge),ru=ht(Ge),Bp=[],As=gp({mat:Ji,group:ht,box:P,cyl:At,batch:zh}),Bt=As.finishes;function _o(){return As.current}function yo(n){As.select(n),qp(),Sn.shadowMap.needsUpdate=!0}var Es=_n+5.85,wr=(_n-5.85)/2;P(wn,Bt.base,0,-.56,wr,15.25,.28,Es-.05);P(wn,Bt.edge,0,-.34,wr,15.48,.38,Es+.18);P(wn,Bt.lip,0,-.14,wr,15.55,.19,Es+.24);P(wn,Fp,0,-.05,wr,15.3,.08,Es);for(let n=0;n<26;n++){let t=-7.65;for(;t<7.649;){let e=Math.min(7.65-t,2.5+Mr()*2.6);P(wn,[16237199,16764056,16039048,16499856][Math.floor(Mr()*4)],t+e/2,-.04,-5.85+(n+.5)*Es/26,e-.018,.08,Es/26-.02),t+=e}}As.floor(wn,wr,Es,2);function Cs(n,t,e,i,s=wn){let r=ht(s,n,0,t);r.rotation.y=i,P(r,Bt.wall,0,2.2,0,e,4.4,.28),P(r,Bt.panel,0,.66,.15,e,1.32,.1);for(let a=-e/2;a<e/2;a+=.49)P(r,Bt.seam,a,.65,.21,.023,1.26,.03);for(let a of[.12,1.32,4.36])P(r,a===1.32?Bt.sill:Bt.trim,0,a,0,e+.1,.19,.51);P(r,Bt.cap,0,4.49,0,e+.14,.1,.53);for(let a of[-1,1])P(r,Bt.post,a*(e/2-.1),2.2,0,.24,4.4,.43);return r}var ws=Cs(0,-5.68,15.3,0),o1=Cs(-7.49,(_n+3.45)/2,_n-3.45,Math.PI/2);function vo(n,t,e){let i=ht(n,t,2.84,.18);P(i,Bt.wood,0,0,0,e+.28,2.68,.12);let s=new rn({color:0,transparent:!0,opacity:0,blending:$n}),r=P(i,s,0,0,.093,e,2.48,.056);r.renderOrder=1,r.castShadow=!1;for(let a of[-1,0,1])P(i,Bt.frame,a*e/2,0,.2,.12,2.6,.14);for(let a of[-1,1])P(i,Bt.frame,0,a*1.25,.2,e+.2,.13,.15);P(i,Bt.frame,0,.18,.19,e,.075,.12),P(i,Bt.sill,0,-1.34,.22,e+.43,.14,.56);for(let a=0;a<3;a++)P(i,Bt.blind,0,1.27-a*.135,.31,e+.24,.093,.2);As.windowTrim(i,e),n===ws&&xo(i,e*.33,-1.25,.38,.52,Qt)}for(let n of[-2.07,2.07])vo(o1,n,3.38);vo(Cs(-7.49,-1.2,9.3,Math.PI/2,nu),0,4.2);P(br,Bt.trim,-7.49,.39,-2.94,.18,.78,5.5);P(br,Bt.sill,-7.49,.8,-2.94,.22,.09,5.5);vo(ws,-4.35,4.1);function zp(n,t,e,i,s){for(let r=0;r<s;r++){let a=.47+Mr()*.35,o=[Ts,Qt,te,pt,Sr][r%5];P(n,o,t+r*.18,e+a/2,i,.16,a,.4),P(n,pt,t+r*.18,e+a*.78,i+.21,.125,.05,.02)}}for(let n of[1.62,2.8])P(ws,Bt.wood,5.37,n,.49,3.27,.14,.7),zp(ws,n===2.8?4.1:5.55,n+.08,.52,6),n===2.8&&xo(ws,n===2.8?6.3:4.62,n+.07,.52,.83,n===2.8?pt:te);var Mo=ht(ws,1.82,2.69,.22);P(Mo,Bt.wood,0,0,0,2.95,1.88,.16);P(Mo,15180908,0,0,.09,2.76,1.68,.05);var Ki=[];for(let n=0;n<6;n++){let t=ht(Mo);Ki.push(t),t.rotation.z=Mr()*.38-.19,P(t,[pt,te,Ts,Qt,pt,Sr][n],0,0,0,.59,.54,.02);for(let e=0;e<3;e++)P(t,11303282,-.05,-.12+e*.09,.02,.24+Mr()*.15,.024,.02);be(t,12799832,0,.24,.03,.055,.055)}var tu=ht(Mo);As.artwork(tu);var bo=ht(ws,-1,3.06,.23);for(let n=0;n<2;n++)At(bo,n?pt:Qt,0,0,n*.09,.73-n*.105,.16).rotation.x=Math.PI/2;for(let n=0;n<12;n++)P(bo,Ot,.52*Math.sin(n*Math.PI/6),.52*Math.cos(n*Math.PI/6),.19,.05,.07,.04);var ou=ht(bo),au=ht(bo);P(ou,Ot,0,.185,.22,.058,.45,.05);P(au,Ot,0,.12,.21,.082,.34,.05);function oc(n,t,e,i,s){At(n,s,t,e+.17,i,.145,.34),At(n,sc,t,e+.345,i,.118,.006),kn(n,new Ra(.1,.034,5,10),s,t+.15,e+.18,i,1,1,1)}var me=ht(rc,7.65,0,0),a1=5618090,cu=10598857;for(let[n,t,e,i]of[[-.56,4.8,11.65,Bt.base],[-.34,4.93,11.88,Bt.edge],[-.14,4.98,11.94,Bt.lip]])P(me,i,t/2,n,0,t,.26,e);for(let n=0;n<6;n++)for(let t=0;t<14;t++)P(me,(n+t)%2?Bt.tile:Bt.check,n*.8+.4,-.05,(t-6.5)*.835,.795,.1,.83);var Vp=Cs(10.05,-5.68,4.8,0,rc);for(let n=0;n<4;n++){let t=.54+n*1.08;P(me,a1,t,.64,-4.63,1.05,1.25,1.36),P(me,Bt.cabinet,t,.65,-3.94,.95,1.08,.07),P(me,Ot,t,.99,-3.86,.36,.07,.07)}P(me,pt,2.16,1.32,-4.59,4.5,.17,1.58);P(me,cu,1.74,1.42,-4.48,1.11,.06,.85);P(me,5470089,1.74,1.46,-4.48,.93,.03,.66);At(me,cu,1.74,1.82,-5,.06,.8);P(me,cu,1.74,2.21,-4.81,.13,.13,.47);for(let n=0;n<3;n++)At(me,pt,2.73,1.45+n*.08,-4.54,.37,.065);P(Vp,Bt.wood,-.97,2.8,.5,2.45,.14,.72);for(let n=0;n<3;n++)oc(Vp,-1.86+n*.72,2.88,.51,[Qt,pt,Sr][n]);var cn=ht(me,3.73,0,-4.45);P(cn,Qt,0,1.78,-.21,1.48,3.55,1.18);P(cn,pt,0,1.18,.4,1.36,2.16,.04);for(let n of[-1,1])P(cn,Qt,n*.7,1.17,.59,.08,2.26,.42);P(cn,Qt,0,2.92,.58,1.48,1.26,.44);for(let[n,t]of[.14,.85,1.56].entries()){P(cn,pt,0,t,.61,1.35,.07,.4);for(let e of[-.39,0,.39])At(cn,[Ts,te,Qt][n],e,t+.24,.6,.14,.41),At(cn,Ot,e,t+.47,.6,.095,.075),At(cn,pt,e,t+.25,.6,.145,.14)}var Tr=ht(cn,.71,0,.9);P(Tr,Bt.accent,-.71,1.18,0,1.43,2.19,.21);P(Tr,pt,-1.21,1.18,.15,.1,.65,.12);P(Tr,pt,-.58,1.79,.12,.61,.68,.05).rotation.z=.16;be(Tr,te,-.59,2.03,.17,.1,.1,.05);P(cn,Bt.accent,0,2.93,.88,1.43,1.16,.23);P(cn,pt,-.5,2.93,1.05,.1,.65,.12);for(let n of[-1,1])P(cn,Ot,n*.21,2.98,1.01,.09,.16,.06);P(cn,Ot,0,2.84,1.01,.16,.055,.05);P(me,Bt.wood,2.38,.57,-1.55,4.15,1.14,1.2);P(me,Bt.top,2.38,1.18,-1.55,4.32,.16,1.32);for(let n=0;n<10;n++)P(me,Bt.counter,.48+n*.42,.56,-.94,.34,1.05,.05);var Rs=ht(me,.92,1.27,-1.54);P(Rs,pt,0,.58,0,1,1.16,.92);P(Rs,Sr,0,.56,.47,.78,.61,.07);At(Rs,7915771,0,1.69,0,.43,1.08);for(let n of[1.28,2.04])At(Rs,11725567,0,n,0,.47,.09);for(let n of[-1,1])P(Rs,n===1?Qt:pt,n*.18,.81,.57,.17,.13,.2);var lu=[],hu=ht(me,2.42,1.26,-1.44);At(hu,pt,0,.05,0,.6,.09);for(let[n,t]of[[-.25,-.15],[.24,-.13],[0,.23]]){let e=ht(hu,n,.16,t);lu.push(e),At(e,15308866,0,0,0,.234,.135);for(let i of[-.08,.08])P(e,sc,i,.072,i,.065,.02,.065)}P(me,Ot,3.8,1.79,-1.56,1.02,1.05,.77);P(me,Qt,3.8,2.14,-1.46,1.09,.46,.9);P(me,pt,3.8,1.34,-1.22,1,.12,.71);oc(me,3.8,1.42,-1.04,pt);var c1=Array.from({length:3},()=>be(Ge,16774875,0,0,0,.075,.1));function l1(n){c1.forEach((t,e)=>{let i=(n*.7+e/3)%1;t.position.set(11.45+.12*Math.sin(i*6+e),1.84+i*1.08,-.82),t.scale.setScalar(.085*Math.sin(i*Math.PI))})}for(let n=0;n<7;n++)P(me,n%2?16755589:16768144,4.12,.04,-.33+n*.22,1.23,.025,.22);var uu=[],Ti=ht(me,2.37,0,4.18);_r(Ti,0,0,1.7);At(Ti,Bt.wood,0,.67,0,.21,1.3);At(Ti,Bt.top,0,1.33,0,1.18,.2);At(Ti,pt,0,1.45,0,.48,.09);for(let n of[-1,1]){let t=n*1.46;At(Ti,Bt.wood,t,.41,.27,.16,.82),At(Ti,Qt,t,.88,.27,.48,.23),oc(Ti,n*.76,1.43,.1,n===1?Ts:Sr);let e=ht(Ti,.2*n,1.68,0);uu.push(e),be(e,n===1?16743779:te,0,0,0,.2,.2),P(e,ic,.03*n,.21,0,.13,.07,.07)}var fu=[];function ni(n,t,e,i,s,r,a,o,c){n.updateWorldMatrix(!0,!1);let l=new Dn().setFromCenterAndSize(new k(e,i,s),new k(r,a,o));fu.push({name:t,owner:c||n,bounds:l.applyMatrix4(n.matrixWorld)})}function h1(n){return n.traverse(t=>{t.userData.personal=!0,t.castShadow=!1}),n}ni(Mo,"Bulletin board",0,0,.18,3.1,2,.39);ni(cn,"Fridge",0,1.78,.13,1.52,3.6,1.9);ni(me,"Sink",1.74,1.83,-4.57,1.6,1,1.24);ni(Rs,"Water cooler",0,1.18,.05,1.12,2.44,1.15);ni(hu,"Cookies",0,.23,0,1.35,.68,1.33);ni(me,"Coffee machine",3.8,1.87,-1.45,1.17,1.34,1.18);ni(Ti,"Fruit bowl",0,.99,0,3.63,2,2.3);ni(bo,"Clock",0,0,.08,1.5,1.5,.42);var Op=_p({room:br,scene:Ge,finish:Bt,wall:(...n)=>Cs(...n,br),windowPane:vo,target:ni}),Hp=Hh(),Qa=!1,vr=new Map,Gp=vp({room:iu,office:wn,lobby:kp,passage:su,corridor:ru,finish:Bt,target:ni,wall:Cs,started:vr});function du(n){n==="Gym"&&(Qa=!0),vr.set(n,performance.now())}var tc=[];function Wp({owner:n}){for(let t=n;t;t=t.parent)if(!t.visible)return!1;return!0}function pu(){br.visible=se.gym,nu.visible=!se.gym,rc.visible=se.kitchen,kp.visible=se.reception,su.visible=se.reception||se.conference,ru.visible=se.conference&&!se.kitchen,iu.visible=se.conference;for(let n of Bp)n.visible=se.conference;tc.splice(0,tc.length,...new Set(fu.slice(1).filter(Wp).map(n=>n.name))),Sn.shadowMap.needsUpdate=!0}function Er(n){let t=es(n);if(Object.keys(t).every(i=>se[i]===t[i]))return;let e=Object.keys(t).some(i=>se[i]&&!t[i]);Object.assign(se,t),e&&hc(),pu(),Tn(0)}var Mn=Ki[0].clone();Ge.add(Mn);Mn.visible=!1;var eu=new k,Xp=new k,ec=0;function qp(){let n=ec>0&&_o()!=="studio";tu.scale.set(n?.49:1,n?.59:1,1),tu.position.x=n?.66:0,Ki.forEach((t,e)=>{t.position.set(n?-1.05+e%2*.58:(e%3-1)*.82,n?.51-Math.floor(e/2)*.51:.35-Math.floor(e/3)*.71,.14),t.scale.setScalar(n?.72:1),t.visible=e<ec}),Ki[0].getWorldPosition(Xp)}function Yp(n,t,e){if(ec=n,qp(),vr.delete("Bulletin board"),Mn.visible=!1,!t)return;let i=wi.find(s=>s.index===e&&s.p.visible)||Kt[e];i?.p.visible&&(i.p.getWorldPosition(eu),eu.y+=i.p.scale.y*1.9,Mn.visible=!0),du("Bulletin board")}function u1(n,t){if(Mn.visible)if(!n||t||n>=.73)Mn.visible=!1;else{let i=n/.73,s=Math.sin(Math.PI*i);Mn.position.lerpVectors(eu,Xp,i),Mn.position.y+=s*2.45,Mn.rotation.set(0,.62*s,Math.sin(3*Math.PI*i)*.38),Mn.scale.setScalar(1+.58*s)}Ki[0].visible=ec>0&&!Mn.visible;let e=Math.max(0,(n-.73)/.27);Ki[0].scale.setScalar(Ki[1].scale.x*(1+.4*Math.sin(e*Math.PI)))}var So=ht(Rs,0,0,.61);At(So,pt,-.18,.33,0,.145,.26);At(So,6078197,-.18,.57,0,.04,.23);var f1=Array.from({length:5},()=>be(So,14811135,0,0,0,.072,.072)),ac=ht(me,1.74,1.51,-4.62);At(ac,8643839,0,.33,0,.05,.65);var d1=Array.from({length:7},()=>be(ac,8118271,0,0,0,.06,.075)),cc=ht(me,3.8,1.86,-1.03);At(cc,9584421,0,0,0,.04,.24);var nc=ht(cc);for(let[n,t]of[.58,.58,.39,.19].entries())P(nc,16732798,0,.12-n*.11,0,t,.12,.1);for(let n of[-1,1])P(nc,16732798,n*.16,.22,0,.18,.1,.1);for(let n of[ou,au,Mn,Tr,So,ac,cc,...lu,...uu,...Ki])h1(n);function p1(n){let t=performance.now();function e(u,m=2400){if(!vr.has(u))return 0;let g=(t-vr.get(u))/m;return g>=1?(vr.delete(u),0):n?.5:Math.max(1e-5,g)}u1(e("Bulletin board",1700),n);let i=e("Clock",1450),s=n?0:i*i*(3-2*i),r=new Date;ou.rotation.z=-2*Math.PI*(r.getMinutes()/60+s*2),au.rotation.z=-2*Math.PI*((r.getHours()+r.getMinutes()/60)/12+s);let a=e("Fridge",3200);Tr.rotation.y=1.68*Math.sin(Math.min(1,a*5,(1-a)*5)*Math.PI/2);let o=e("Cookies",1550);lu.forEach((u,m)=>{let g=io.clamp((o-m*.16)/.66,0,1);u.position.y=.16+3.6*g*(1-g),u.rotation.x=2*Math.PI*g});let c=e("Fruit bowl",2150);uu.forEach((u,m)=>{let g=io.clamp((c-m*.18)/.82,0,1);u.position.y=1.68+Math.abs(Math.sin(2*Math.PI*g))*(1.15-g*.58),u.rotation.z=2*Math.PI*g*(m?1:-1)});let l=e("Water cooler");So.visible=!!l,f1.forEach((u,m)=>{let g=(l*1.6+m/5)%1;u.position.set(.24*Math.sin(m*4+l*7),1.24+.91*g,-.21),u.scale.setScalar(.096*Math.sin(g*Math.PI))});let h=e("Sink");ac.visible=!!h,d1.forEach((u,m)=>{let g=(h*5+m/7)%1;u.position.set(.45*g*Math.cos(m*3),1.28*g*(1-g),.34*g*Math.sin(m*3))});let f=e("Coffee machine");cc.visible=!!f,nc.position.set(0,.72+f,.16),nc.scale.setScalar(Math.sin(Math.PI*f))}for(let[n,t,e]of[[-6.62,-4.55,1.6],[-6.67,On(1)+1,1.35]])_r(wn,n,t,.75),xo(wn,n,0,t,e);var zn=[0,1].flatMap(n=>Eh.map(t=>[t,On(n)])),m1=[16750707,13214201,16027570,7591079],$a=[],mu=[];function g1(n,t){let e=document.createElement("canvas");e.width=152,e.height=108;let i=e.getContext("2d"),s=new hr(e);s.colorSpace=Le,s.magFilter=s.minFilter=Ve,s.generateMipmaps=!1;let r=["#233753","#372758","#1e4156","#163d43"][t%4],a=new rn({map:s}),o=kn(n,new qi(1.025,.72),a,0,.78,.615,1,1,1);o.castShadow=!1;let c=["npm build","draw sky","git diff","npm test","fmt src","run lint"],l;$a[t]=(h,f,u,m)=>{let g=h?Math.floor(f*6)+t*27:-1,x=u||(m?"demo":"live")+g;if(l===x)return;if(l=x,Ms(u)){i.setTransform(1,0,0,1,0,0),i.fillStyle=r,i.fillRect(0,0,e.width,e.height),i.font="bold 15px monospace";let d=lp(u);d.forEach(([v,M],_)=>{i.fillStyle=M,i.fillText(v,5,18+_*20,142)}),d.length<5&&!Number.isInteger(u.exitCode)&&(i.fillStyle="#86ffe2",i.fillRect(5,8+d.length*20,8,11)),s.needsUpdate=!0;return}i.setTransform(2,0,0,2,0,0),i.fillStyle=r,i.fillRect(0,0,76,54),i.font="bold 10px monospace";let p=(d,v,M="#86ffe2")=>{i.fillStyle=M,i.fillText(v,4,d)};if(p(11,"> pipshift","#fff4a2"),h&&!m)p(26,"working\u2026"),i.fillRect(4,36,5+g%16*4,5);else if(h){let d=c[Math.floor(g/30)%c.length],v=g%30;p(23,"$ "+d.slice(0,v)+(v<d.length?"_":"")),v>d.length&&(p(35,v>=25?"OK!":"running...","#fff"),i.fillRect(4,40,Math.min(66,(v-d.length)*4),6))}else p(26,"ready"),p(40,"$ _","#fff");s.needsUpdate=!0}}var Zp=[];function x1(n,t,e,i){let s=ht(n,1.59,1.2,-.95),r={};function a(h){let f=ht(s);if(h==="plant"&&xo(f,0,0,0,1.05,i),h==="flowers"){At(f,i,0,.21,0,.25,.42);for(let u of[-1,0,1]){let m=u===0?1.15:.89;At(f,ic,u*.19,.54,0,.035,.74);for(let g=0;g<6;g++){let x=g*Math.PI/3;be(f,u===0?Qt:pt,u*.26+.15*Math.sin(x),m+.15*Math.cos(x),0,.105,.11)}be(f,te,u*.26,m,.08,.12,.12)}}if(h==="lamp"&&(At(f,i,0,.06,0,.34,.12),At(f,Fp,0,.55,0,.055,1),be(f,bi(16774835),0,.82,0,.26,.24),kn(f,new gs(.23,.47,.5,8),16759894,0,1.11,0,1,1,1),At(f,pt,0,.88,0,.47,.07)),h==="rocket"){At(f,pt,0,.72,0,.26,.92),kn(f,new ur(.27,.46,8),Qt,0,1.39,0,1,1,1);for(let u of[-1,1])P(f,Qt,u*.28,.26,0,.17,.49,.23).rotation.z=u*.29;be(f,Ot,.08,.85,.22,.155,.16,.09),be(f,Sr,.09,.86,.26,.11,.11,.08)}if(h==="cat"){f.rotation.y=.32,ce(f,pt,0,.32,0,.78,.64,.62,.13),ce(f,pt,0,.83,.06,.91,.65,.69,.12);for(let u of[-1,1])P(f,u===-1?te:Ot,u*.29,1.19,.08,.25,.28,.32),P(f,Qt,u*.29,1.21,.25,.13,.13,.04),P(f,Ot,u*.21,.85,.41,.08,.14,.03),P(f,Qt,u*.33,.74,.41,.12,.06,.03),ce(f,pt,u*.24,.11,.31,.22,.21,.22,.05);P(f,sc,0,.75,.42,.09,.06,.03),P(f,i,0,.5,0,.81,.12,.65),P(f,te,0,.44,.36,.14,.14,.06),P(f,te,.45,.34,-.1,.14,.51,.14).rotation.z=-.25,P(f,Ot,.51,.62,-.1,.14,.16,.14)}if(h==="planet"){At(f,i,0,.07,0,.35,.14),At(f,te,0,.4,0,.05,.66);let u=ht(f,0,.92,0);u.rotation.z=.42,be(u,9860077,0,0,0,.44,.42),At(u,16369549,0,0,0,.66,.066),At(u,16749766,0,.17,0,.41,.08),be(u,pt,-.19,.27,.25,.07,.07)}if(h==="arcade"){f.rotation.y=.36,P(f,Ot,0,.68,0,.86,1.36,.55),P(f,i,0,1.29,.09,.96,.22,.79),P(f,te,0,1.29,.5,.58,.077,.04),P(f,2630213,0,.88,.28,.71,.46,.05),P(f,Ts,0,.89,.32,.37,.17,.03);for(let u of[-1,1])P(f,Ts,u*.2,.77,.32,.09,.1,.03),P(f,Ot,u*.09,.9,.34,.056,.06,.02);P(f,i,0,.5,.19,.96,.18,.93),At(f,pt,-.24,.68,.5,.035,.18),be(f,Qt,-.24,.78,.5,.094,.094);for(let u of[.12,.3])At(f,te,u,.62,.51,.065,.07)}if(h==="aquarium"){P(f,6868958,0,.56,0,1.11,.95,.62);for(let u of[.07,1.02])P(f,Ot,0,u,0,1.2,.13,.7);be(f,16745270,.05,.56,.33,.25,.15,.08),P(f,te,-.26,.55,.34,.18,.18,.05).rotation.z=.78,P(f,Ot,.19,.6,.41,.05,.05,.04);for(let u=0;u<3;u++)be(f,pt,.34+u*.053,.69+u*.09,.35,.038,.04)}return f.traverse(u=>{u.userData.personal=!0,u.castShadow=!1}),f}let o,c,l;Zp[t]=(h,f,u)=>{let{item:m,mug:g,color:x}=Za(h);if(e.color.set(yr[x]),i.color.set(yr[g]),h&&c===h.id&&m!==o&&(l=f),(c!==h?.id||u)&&(l=void 0),c=h?.id,l!=null){let p=Math.min(1,(f-l)/.48);s.scale.setScalar(1-.55*(1-p)*Math.cos(p*Math.PI*2)),p===1&&(l=void 0)}else s.scale.setScalar(1);m!==o&&(r[o]&&(r[o].visible=!1),m!=="none"&&(r[m]??=a(m),r[m].visible=!0),o=m)}}function Jp(n,t,e,i=wn){let s=ht(i,n,0,t),r=m1[e%4];s.scale.x=.95,_r(s,0,0,2.72,1.63);let a=Ji(pt).clone(),o=Ji(pt).clone();for(let[u,m,g,x]of[[0,-1.45,4.64,.17],[-2.26,-.03,.17,2.98],[2.26,-.65,.17,1.63]])P(s,a,u,.98,m,g,1.95,x),P(s,Bt.frame,u,1.97,m,g+.05,.09,x+.05),P(s,9531268,u,.1,m,g+.03,.16,x+.03);for(let u=0;u<3;u++)P(s,[te,pt,Qt][u],-.35+u*.47,1.61,-1.34,.33,.32,.04).rotation.z=u*.14-.13;P(s,Bt.wood,-1.04,.57,.02,1.97,1.09,1.64);for(let u=0;u<2;u++)P(s,Bt.top,-1.04,.33+u*.48,.86,1.89,.425,.04),P(s,Bt.wood,-1.04,.37+u*.48,.9,.41,.073,.07);P(s,Bt.top,-1.05,1.14,0,2.18,.19,2.2),P(s,16769967,0,1.1,-.94,4.35,.16,.73),x1(s,e,a,o),zp(s,.42,1.18,-1,3);let c=ht(s,-1.22,1.25,-.16);c.rotation.y=.98,P(c,pt,0,.09,0,1.21,.18,.86),ce(c,15390396,0,.71,-.12,1.24,1.12,1),ce(c,pt,0,.72,.32,1.4,1.21,.42),ce(c,Ot,0,.78,.54,1.17,.86,.085,.06),ce(c,bi([5478575,7824545,5475744,4689542][e%4]),0,.78,.59,1.03,.73,.034,.04),g1(c,e),P(c,ic,.46,.23,.55,.09,.045,.03);for(let u=0;u<5;u++)P(c,9861249,-.627,.76,-.39+u*.105,.01,.38,.046);let l=ht(s,-.27,1.27,.47);l.rotation.y=1.28,P(l,pt,0,0,0,1.03,.1,.47);for(let u=0;u<3;u++)for(let m=0;m<7;m++)P(l,u===2?14858662:13213330,m*.13-.39,.07,u*.128-.13,.106,.042,.097);oc(s,-1.68,1.25,.8,o);let h=ht(i,n+Ah,0,t+Ch);for(let u=0;u<5;u++){let m=ht(h);m.rotation.y=u*1.26,P(m,Ot,0,.21,.32,.08,.09,.61),be(m,Ot,0,.12,.57,.12,.12)}At(h,Ot,0,.45,0,.12,.57);let f=ht(h);mu[e]=f,f.rotation.y=.52;for(let{y:u,z:m,width:g,height:x,depth:p}of[gr,Ad])ce(f,r,0,u,m,g,x,p,Math.min(.12,p/2));f.traverse(u=>{u.userData.personal=!0,u.castShadow=!1})}var Ei=new Map;function gu(n){Ei.set(n.id,performance.now())}function $p(n,t,e){let{head:i,eyes:s,p:r}=n;if(n.hearts&&(n.hearts.visible=!1),!Ei.has(t.id))return;let a=(performance.now()-Ei.get(t.id))/1600;if(a>=1){Ei.delete(t.id);return}if(!n.hearts){let c=n.hearts=ht(r);for(let l=0;l<3;l++){let h=ht(c),f=bi(l===1?16728442:16745376);for(let u of[-1,1])P(h,f,u*.123,.13,0,.19,.13,.08);for(let u=0;u<3;u++)P(h,f,0,.03-.097*u,0,.52-.17*u,.105,.08);P(h,pt,-.135,.115,.05,.08,.08,.025)}c.traverse(l=>l.castShadow=!1)}let o=n.hearts;o.visible=!0,o.rotation.y=.64-r.rotation.y,o.children.forEach((c,l)=>{let h=e?.5:Math.min(1,Math.max(0,(a-l*.11)*1.29));c.position.set((l-1)*(.6+.49*h),n.body.position.y+3.12+h*1.28+l%2*.37,.24),c.scale.setScalar((l===1?1.45:1)*Math.sin(h*Math.PI))}),e||(i.rotation.z=.24*Math.sin(a*16),i.rotation.x=.2*Math.sin(a*19),i.rotation.y=Math.sin(Math.PI*a)*Math.atan2(Math.sin(.64-r.rotation.y),Math.cos(.64-r.rotation.y)));for(let c of s)c.scale.y=.16}function wo(n){let[t,e]=zn[n];return Wa(Ge,t+Ah,e+Ch,za)}zn.forEach(([n,t],e)=>Jp(n,t,e));var Ka,$h;function xu(n,t,e,i=.3){Ka=n?{canvas:n,agent:t,data:{...e},angle:i}:null}function _1(){if(!Ka)return;let{canvas:n,agent:t,data:e,angle:i}=Ka;if(Ka=null,!n.isConnected)return;_u(t,e,i);let s=Math.min(Bn.width,Bn.height);n.getContext("2d").clearRect(0,0,n.width,n.height),n.getContext("2d").drawImage(Bn,0,Bn.height-s,s,s,0,0,n.width,n.height),Sn.setViewport(0,0,Bn.width,Bn.height)}function _u(n,t,e){if(!$h){let o=new Kr,c=wo(0);o.add(c.p,new to(16775935,16768748,2.35));let l=new eo(16775149,1.95);l.position.set(3,7,4),o.add(l),c.p.position.set(0,0,0),c.body.position.y=-.58,c.feet.forEach(f=>f.position.y=.2),c.hands.forEach((f,u)=>f.position.set(u?.67:-.67,1.16,.23));let h=new ms(-2,2,2,-2,.1,40);h.position.set(0,3.25,9),h.lookAt(0,1.39,0),$h={studio:o,model:c,lens:h}}let{studio:i,model:s,lens:r}=$h;s.dress(n,t),s.p.rotation.y=e;let a=Math.min(Bn.width,Bn.height);Sn.setViewport(0,0,a,a),Sn.render(i,r)}var Kt=zn.map((n,t)=>wo(t)),wi=[],Ss=[],go=[],ti=0;function y1(n){let t=Math.ceil(Math.max(0,n-4)/2);if(t!==ti&&!(t<ti&&go.some(e=>e.active))){for(;Ss.length<t;){let e=Ke,i=On(Ss.length+2),s=_n+(Ss.length+.5)*e,r=ht(Ge);Bp.push(Gp.expand(Ss.length+2,r)),Ss.push(r);let a=Cs(-7.49,s,e,Math.PI/2,r);vo(a,0,3.8),As.floor(r,s,e,1),P(r,Bt.base,0,-.56,s,15.25,.28,e),P(r,Bt.edge,0,-.34,s,15.48,.38,e),P(r,Bt.lip,0,-.14,s,15.55,.19,e);for(let o=0;o<13;o++)P(r,o%2?16764056:16237199,0,-.045,s+(o-6)*e/13,15.3,.09,e/13-.012);for(let o of Eh){let c=zn.length;zn.push([o,i]),Jp(o,i,c,r);let l=wo(c);l.p.traverse(h=>h.castShadow=!1),Kt.push(l)}Ss.length%2===0&&xo(r,-6.64,0,i+1,1.13)}Ss.forEach((e,i)=>e.visible=i<t),ti=t,pu(),Tn()}}var ke=new so,ei=new Map;function yu(n){for(let t of n)ei.set(t.id,!0)}function vu(n,t,e,i){n.p.visible=t.visible,n.p.position.copy(t.position),t.angle!=null&&$i(n.p,t.angle,e,i)}function Kp(n,t,e){if(Cd(n,t,Kt[e]?.home),t.scale!==1)return;let i=t.from??t.home;if(!t.position.equals(i))return;let s=Kt[e]?.home===i?e:Kt.findIndex(r=>r.home===i);s>=0&&(mu[s].rotation.y=n.p.rotation.y)}function jp(n,t,e,i,s=!1){let{p:r,body:a,head:o,hands:c,feet:l,eyes:h}=n;if(n.stars&&(n.stars.visible=!1),n.clapMarks&&(n.clapMarks.visible=!1),t==null&&!e)return;let f=t!=null,u=Math.sin(i*9),m=Math.abs(Math.sin(i*10));if(f){let g=s?.32:.39,x=Math.sin(Math.min(t*5,1)*Math.PI)*.25,p=g+x+.065*Math.max(0,u);if(a.position.y=(s?-.58:0)+p,l.forEach(d=>{d.position.y=(s?.2:.76)+p,d.position.z=.11}),o.rotation.z=.12*u,o.rotation.x=-.09,n.mouth.scale.y=1.8,!n.stars){let d=n.stars=ht(r);for(let v=0;v<6;v++){let M=ht(d),_=[te,Qt,Ts][v%3];P(M,_,0,0,0,.1,.31,.06),P(M,_,0,0,0,.28,.1,.06)}}n.stars.visible=!0,n.stars.children.forEach((d,v)=>{let M=(t*.83+v/6)%1;d.position.set((v%2?1:-1)*(.84+M*.67),2+M*1.33,0),d.scale.setScalar(.12+.85*Math.sin(M*Math.PI)),d.rotation.z=M*2+v})}else{if(o.rotation.x=.12*m,a.position.y+=.09*m,!n.clapMarks){let g=n.clapMarks=ht(a,0,1.56,1.06);for(let x of[-1,1])P(g,te,x*.31,.06,0,.11,.31,.1).rotation.z=-x*.82}n.clapMarks.visible=m<.54,n.clapMarks.scale.setScalar(1.2-m)}c.forEach((g,x)=>{let p=x?1:-1;f?g.position.set(p*1.08+u*.16,2.48+.32*p*u,.32):g.position.set(p*(.18+.44*m),1.5+.09*m,.78),h[x].scale.y=.86})}function mo(n,t){let e=de.cheer;return e&&e.id!==n.id&&t-e.started<2.55&&n.state!=="idle"&&n.state!=="done"}function Qp(n){for(let t of n){ei.delete(t.agent.id);let e=ke.depart(t.agent.id);if(!e)continue;let i=go.find(s=>!s.active);i||(i=wo(0),go.push(i)),i.active=!0,i.dress(t.agent),i.p.visible=!0,i.actor=e,i.p.scale.setScalar(e.scale),i.p.position.copy(e.position)}}function v1(n,t,e){for(let i of go){if(!i.active)continue;let s=i.actor;if(ke.update(s,s.home,null,t,e),vu(i,s,t,e),i.active=s.visible,!i.active)continue;let r=s.angle==null?0:Math.sin(n*14);i.body.position.y=-.57+.12*Math.abs(r);let a=s.leg==="out"&&s.position.x>(s.home.z<0?9.4:4.95);i.head.rotation.y=a?-.9:0,i.hands[0].position.set(-.93,a?2.34+.28*Math.sin(13*n):1.25,.34),a||(i.hands[0].position.x=-.46),i.feet.forEach((o,c)=>{o.position.y=.2,o.position.z=.26*r*(c?1:-1)}),Kp(i,s)}}var Ce=null,ja=new Map;function M1(n,t,e,i,s){if(Ce){let{i:o,id:c,uid:l,arrival:h}=Ce,f=n[o];(!f||f.id!==l||(Ce.automatic?f.outing||n.some(u=>u.outing?.id&&ja.get(u.id)!==u.outing.id):f.outing?.id!==c)||!Kt[i[o]].home.equals(Ce.path[0])||f.question||f.meeting||f.talkingTo!=null||t[o].length>1||h!=null&&e>=h+4||f.state==="idle"||f.state==="done")&&(Ce=null)}if(Ce)return;let r=n.findIndex((o,c)=>o.outing?.id&&(o.outing.kind==="gym"?se.gym:se.kitchen)&&ja.get(o.id)!==o.outing.id&&!o.question&&!o.meeting&&o.talkingTo==null&&t[c].length===1&&!Si.has(c)&&!ei.has(o.id)&&yn(o)),a=r<0;if(a&&se.gym&&!Te&&(r=Hp(n,e,o=>t[o].length===1&&!Si.has(o)&&!ei.has(n[o].id)&&!s.has(n[o].id)&&!Ei.has(n[o].id),Qa),r>=0&&(Qa=!1)),r>=0){let{id:o,kind:c}=n[r].outing??{kind:"gym"};a||ja.set(n[r].id,o);let l=c==="snack",h=c==="gym"?kd(Kt[i[r]].home):Bd(Kt[i[r]].home,l);Ce={i:r,id:o,uid:n[r].id,path:h,automatic:a,gym:c==="gym",snack:l}}}function b1(n,{managers:t,slots:e,crews:i},s,r,a,o){let c=0,l=Kt.slice(0,t.length);for(let u of t){let m=i.get(u.id);if(!m)continue;let g=[u,...m];m.forEach(x=>{if(!wi[c]){let V=wo([3,1,2,0][c%4]);V.p.scale.setScalar(.52),V.p.traverse(B=>B.castShadow=!1),wi.push(V)}let p=wi[c++],{index:d,bay:v,slot:M}=e.get(x.id);p.index=d,l[d]=p,p.dress(x);let _=Dd(zn[v],M),b=ke.actors.get(x.id)??ke.add(x.id,_,.52,ei.has(u.id)),T=s.get(x.id);(b.visible||!ei.has(u.id))&&ke.update(b,_,T?.request,a,o),vu(p,b,a,o);let A=o?0:r+c*1.2,I=g.some(V=>V!==x&&Xh(x,V)),S=new k(zn[v][0]-1.18,0,zn[v][1]-.16),y=p.p.visible&&!b.leg&&!b.visit?de.wave(x,r):null,C=p.p.visible&&!b.leg&&y==null&&!I&&(x.state==="idle"||x.state==="done"),L=Dh(x,I||Ei.has(x.id)||b.leg||b.visit),U=T&&(b.visit||T.settled);if(!b.leg){let V=U&&T.sinceCall>=0?T.target:L==="typing"?S:null,B=V?Math.atan2(V.x-p.p.position.x,V.z-p.p.position.z):.52+(U?.42*Math.sin(A*3):0);$i(p.p,B,a,o)}p.body.rotation.z=0,p.rays&&(p.rays.visible=!1),p.body.position.y=-.58+(C?.045*Math.sin(A*1.8):.08*Math.sin(A*5)),p.head.rotation.y=0,p.head.rotation.z=.04*Math.sin(A*2),p.feet.forEach((V,B)=>{V.position.y=.2,V.position.z=b.leg?.26*Math.sin(A*14+B*Math.PI):.31}),p.head.rotation.x=0,p.mouth.scale.y=1,p.hands.forEach((V,B)=>V.position.set(B?.47:-.47,1.3+(L==="typing"?.21*Math.sin(A*10+B*3):.04),.49)),p.eyes.forEach(V=>V.scale.y=C||A%3.8>3.66?.1:1),L==="thinking"&&!U&&y==null&&!mo(x,r)&&Wh(p,A,o),U&&Tp(p,b,T,A),y!=null&&(p.p.rotation.y=.62),jp(p,o&&y!=null?1:y,!o&&mo(x,r),A,!0),$p(p,x,o),qh(p,C,A,o)})}for(let u=c;u<wi.length;u++)wi[u].p.visible=!1;let h=new Map;if(!c)return h;let f=l[n.findIndex(u=>u.id===de.cheer?.id)];for(let[u,m]of n.entries()){if(m.state==="done"||!l[u].p.visible||ke.actors.get(m.id)?.leg)continue;if(m.parentId!=null&&!o&&f&&mo(m,r)){let p=f.p.position.clone().sub(l[u].p.position);l[u].p.rotation.y=Math.atan2(p.x,p.z);continue}let g=n.map((p,d)=>d).filter(p=>{let d=n[p];return u!==p&&d.state!=="done"&&(m.parentId!=null||d.parentId!=null)&&Xh(m,d)});if(!g.length)continue;let x=g.reduce((p,d)=>p.add(l[d].p.position),new k).multiplyScalar(1/g.length);m.parentId!=null?(x.sub(l[u].p.position),l[u].p.rotation.y=Math.atan2(x.x,x.z)):h.set(u,x)}return h}for(let{p:n}of Kt)n.traverse(t=>t.castShadow=!1);for(let n of[wn,br,nu,rc,iu,su,ru])zh(n);pu();Te||yo(pp());Sn.shadowMap.autoUpdate=!1;Sn.shadowMap.needsUpdate=!0;var je;function Mu(n){Tn(0),je=n,n&&Tn(1)}var po=1,Kh=0,jh=0,He,an;function Tn(n=1,t=0,e=0){n===0&&(je=null);let i=je?Math.max(0,je.end-je.start-2):ti;po=n===0?1:Math.min(2.7+ti,Math.max(.78,po*n)),He=innerWidth,an=innerHeight;let s=(x,p)=>Math.min(p,Math.max(-p,x));Kh=n===0?0:s(Kh+t,He*.42*po),jh=n===0?0:s(jh+e,an*.42*po);let r=se.gym?-14.1:-7.65,a=se.conference?21.85:se.kitchen||se.reception?12.45:7.65,o=35.95-(a-r),c=Te?Math.max(41.4/He,24.6/an):Math.max(((je?21:41.4-o*.8)+i*Ke*.6)/He,((je?14:24.6-o*.31)+i*Ke*.42)/(an-(He<650?144:128)))/po,l=wr+(je?je.start+je.end-2:ti)*Ke/2,h=1.45+ti*.4;bn.far=100*h;let f=je?0:(a+r)/2;bn.position.set(f+12*h,12.3*h,l+16*h),bn.lookAt(f,0,l);let u=-Kh*c,m=Te?2.1:1.85+jh*c;Object.assign(bn,{left:u-He*c/2,right:u+He*c/2,bottom:m-an*c/2,top:m+an*c/2}),bn.updateProjectionMatrix(),bn.updateMatrixWorld();let g=Math.min(.93,715/He,610/an);(Bn.width!==Math.round(He*g)||Bn.height!==Math.round(an*g))&&Sn.setSize(Math.round(He*g),Math.round(an*g),!1)}Tn();window.addEventListener("resize",()=>Tn());var Ja=new La;function lc(n,t){Ja.setFromCamera(new Jt(2*n/He-1,1-2*t/an),bn);let e=[...wi,...Kt].filter(c=>c.p.visible),i=Ja.intersectObjects(e.map(c=>c.p)).find(c=>{for(let l=c.object;l;l=l.parent)if(!l.visible)return!1;return!0})?.object,s=wi.find(c=>i&&c.p.getObjectById(i.id));if(s)return s.index;if(i)return Kt.findIndex(c=>c.p.getObjectById(i.id));let r=1/0,a=-1,o=new k;for(let{name:c,bounds:l,owner:h}of fu){if(!Wp({owner:h})||!Ja.ray.intersectBox(l,o))continue;let f=o.distanceToSquared(Ja.ray.origin);f<r&&(r=f,a=c)}return a}function Qh(n,t,e,i=0){let s=t.clone();s.y+=e,s.project(bn),n.style.left=Math.round((s.x+1)*He/2)+"px",n.style.top=Math.round((1-s.y)*an/2-i)+"px",n.style.zIndex=Math.round(20+s.y*-8)}var Si=new Map;function hc(){Ei.clear(),ei.clear(),Si.clear(),Ce=null,ja.clear(),Hp=Hh(),Qa=!1,ke=new so;for(let n of go)n.active=n.p.visible=!1}function $i(n,t,e,i){let s=t-n.rotation.y;n.rotation.y+=Math.atan2(Math.sin(s),Math.cos(s))*(i?1:1-Math.exp(-10*e))}function tm(n,t,e,i,s,r){l1(s?0:t),p1(s);let a=Fn(n),{managers:o,slots:c,desks:l,bays:h,sections:f}=a,u=l,m=new Set(n.map(y=>y.id));for(let[y,C]of ke.actors){if(!m.has(y)||C.scale!==(c.has(y)?.52:1)){ke.traffic.remove(C),ke.actors.delete(y);continue}let L=Math.max(C.position.z,C.home.z,C.from?.z??0,...C.visit?.path.map(U=>U.z)??[]);L>_n&&(u=Math.max(u,4+2*Math.ceil((L-_n)/Ke)))}if(y1(u),je){let y=a.groups.get(je.key);(!y||je.start!==y.start||je.end!==y.end)&&Mu(y)}for(let y of mu)y.rotation.y=0;ke.reception=se.reception,v1(t,e,s);let g=new Set;Si.clear();for(let[y,C]of o.entries()){let L=Kt[h[y]].home,U=ke.actors.get(C.id)??ke.add(C.id,L,1,ei.has(C.id));!U.visible||U.leg==="in"||U.leg==="move"||!U.home.equals(L)?(g.add(y),ei.set(C.id,!0)):ei.delete(C.id),U.visit&&Si.set(y,U.visit)}let x=new Set(Ei.keys());for(let y of n)y.talkingTo!=null&&x.add(y.talkingTo),mo(y,t)&&x.add(y.id);let p=bp(n,a,ke,t,s,x,Te),d=b1(n,a,p,t,e,s),v=hp(n,o,c,s?0:t,h),M=new Map(h.map((y,C)=>[y,o[C]]));$a.forEach((y,C)=>{M.has(C)||y(!1,0,v.get(C),r)}),Zp.forEach((y,C)=>y(M.get(C),t,s));let _=Ep(o);Gp(n,t,s,f,Te),M1(o,_,t,h,p);for(let y of Op.weights)y.visible=!1;for(let[y,C]of _.entries()){let L=ke.actors.get(o[y].id),U=C.find(Ht=>Ht!==y),V=C.length>1&&C.map(Ht=>o[Ht].venue).find(Boolean),B=se.conference&&C.length<=4&&ys(V)>=0&&ys(V)<2+ti,H=C.length>2||!!V,W=H||Ap(o,C,y),z=Ce?.i===y,et=Kt[h[y]].home,rt=p.get(o[y].id)?.request,gt=rt?rt.key:z?"break":W?(V||"")+JSON.stringify(C.map(Ht=>[Ht,o[Ht].id])):"",Pt=null;gt&&!g.has(y)&&(Pt=rt??{key:gt,speed:B||z&&Ce.gym?6.5:void 0,path:z?Ce.path:B?Nd(et,V,C.indexOf(y),C.length):V?Fd(et,C.map(Ht=>h[Ht]),h[y],1+ti):H?ka(et,1+ti):zd(et,Kt[h[U]].home)}),ke.update(L,et,Pt,e,s),vu(Kt[y],L,e,s),L.visit?Si.set(y,L.visit):Si.delete(y),L.ready=L.visible&&!L.leg&&(L.visit?.key??"")===gt&&!g.has(y),!L.visit&&!g.has(y)&&de.wave(o[y],t)}for(let[y,C]of _.entries())if(!(C[0]!==y||C.length<2)&&C.every(L=>ke.actors.get(o[L].id).ready)){let L=new k;for(let U of C)L.add(Kt[U].p.position);L.multiplyScalar(1/C.length);for(let U of C)d.set(U,L)}let b=n.findIndex(y=>y.id===de.cheer?.id),T=b>=0&&n[b].parentId!=null?wi.find(y=>y.index===b)?.p:Kt[b]?.p;Kt.forEach(({p:y,body:C,head:L,hands:U,feet:V,eyes:B,mouth:H},W)=>{let z=o[W];if(!z){y.visible=!1;return}let et=ke.actors.get(z.id),rt=i[W].plate;if(!Te){let Z=zn[h[W]],$=z.question?"help":et.visit?.key==="break"?Ce?.gym?"gym":"break":z.meeting||z.talkingTo!=null||d.has(W)?"meeting":z.state;rt.dataset.state!==$&&(rt.dataset.state=$,rt.firstChild.dataset.activity={help:"Help",active:"Active",working:"Working",thinking:"Thinking",idle:"Sleeping",done:"Done",meeting:"Meeting",gym:"Gym",break:"Break"}[$]);let K=He/(bn.right-bn.left),Mt=Math.min(178,Math.floor(5.85*K));rt.style.maxWidth=Math.max(46,Mt)+"px",rt.classList.toggle("compact",Mt<112),rt.classList.toggle("tiny",Mt<77),Qh(rt,new k(Z[0]+.84,0,Z[1]+3.58),.08),rt.style.zIndex="1"}if(i[W].tag.hidden=!et.visible,!et.visible){i[W].bubble.hidden=!0,$a[h[W]](!1,0);return}Kt[W].dress(z);let gt=Ce?.i===W&&et.ready&&et.visit?.key==="break";gt&&(Ce.arrival??=t);let Pt=gt?t-Ce.arrival:0,Ht=gt&&Ce.gym,q=gt&&!Ht&&(s||Pt>.45);Kt[W].cup.visible=q&&!Ce.snack,Kt[W].cookie.visible=q&&Ce.snack;let j=Si.has(W)||g.has(W),ot=j?null:de.wave(z,t),nt=!j&&!s&&T&&mo(z,t),Ct=p.get(z.id),Dt=Ct&&Ct.sinceCall>=0&&et.ready;Kt[W].rays&&(Kt[W].rays.visible=!1);let Ut=d.get(W),pe=!j&&Ut===void 0&&ot==null&&(z.state==="idle"||z.state==="done"),qt=et.angle!=null,Se=Dh(z,j||nt||ot!=null||Ut!==void 0||Ei.has(z.id)||i[W].message?.direct&&Zh(i[W].message,t,!1)),O=Se==="thinking",Ne=Se==="typing",Nt=s?0:t+W*2,Ft=Math.sin(Nt*13);if($a[h[W]](Ne,s?3:t,v.get(h[W]),r),ot!=null)$i(y,.62+.11*Math.sin(Nt*5),e,s);else if(nt)$i(y,Math.atan2(T.position.x-y.position.x,T.position.z-y.position.z),e,!1);else if(Dt)$i(y,Math.atan2(Ct.target.x-y.position.x,Ct.target.z-y.position.z),e,s);else if(Ut!==void 0&&!g.has(W)){let Z=Ut.clone().sub(y.position);$i(y,Math.atan2(Z.x,Z.z),e,s)}else if(gt)$i(y,q||Ht?.52:Math.PI,e,s);else if(!qt){let Z=new k(zn[h[W]][0]-1.18,0,zn[h[W]][1]-.16),$=Math.atan2(Z.x-y.position.x,Z.z-y.position.z);$i(y,Ne?$:.52+(O?.13*Math.sin(Nt*1.6):0),e,s)}C.position.y=-.57+(qt?Math.abs(Ft)*.16:.046*Math.sin(Nt*3)),L.rotation.y=0,L.rotation.z=.043*Math.sin(Nt*3),L.rotation.x=Ut!==void 0?.15*Math.sin(Nt*10):Ne?.058*Ft:0,H.scale.y=Ut!==void 0?1.6+Ft:1;for(let Z=0;Z<2;Z++){let $=2*Z-1;B[Z].scale.y=pe||Nt%4.1>3.95?.08:1,V[Z].position.set($*.26,.206+(qt?Math.max(0,$*Ft)*.15:0),qt?$*Ft*.25:.3),U[Z].position.set($*.37,1.28+(qt?.22*$*Ft:Ut!==void 0?.18*$*Ft:Ne?$*.124*Ft:0),Ne?.89:.56)}if(gt&&!Ht){let Z=Ce.snack?Kt[W].cookie:Kt[W].cup,$=s?0:Math.max(0,Math.sin((Pt-1)*4));U[1].position.set(.29-.22*$,1.49+.3*$,q?.63:.92),Z.position.copy(U[1].position),Z.position.y+=.16,Z.position.z+=.12,Z.rotation.x=Ce.snack?0:-.78*$,Z.scale.setScalar(Ce.snack&&!s?Math.max(.46,1-.26*Math.floor(Pt/1.5)):1),$>.72&&B.forEach(K=>K.scale.y=.14),L.rotation.x=.1*$}qt?(C.rotation.z=.085*Ft,U.forEach((Z,$)=>Z.position.z=.32+.37*Ft*($?1:-1))):C.rotation.z=pe?.075*Math.sin(Nt*2):0,O&&!Dt&&Wh(Kt[W],Nt,s),Kp(Kt[W],et,h[W]),Dt&&wp(Kt[W],Ct.sinceCall),jp(Kt[W],s&&ot!=null?1:ot,nt,Nt),$p(Kt[W],z,s),Ht&&yp(Kt[W],Op.weights,Pt,s),qh(Kt[W],pe,Nt,s),i[W].bubble.classList.toggle("travelling",j);let{bubble:Et,message:le,tag:It}=i[W],R=Si.get(W)?.key==="break",w=Zh(le,t,R);!w&&!Et.hidden&&Et.matches(":hover")&&It.classList.remove("reveal"),w&&Lp(Et,le,t,s),Et.hidden=!w,Qh(i[W].tag,y.position,j?-.18:.04);let G=le.type==="thinking"?He<=740||an<=575?16:25:0;Qh(Et,y.position,(ot!=null?3.85:3.14-(j?.57:0))+(Kt[W].hearts?.visible?1.53:0),G),i[W].bubble.dataset.chat=Ut!==void 0?"yes":"no"});let A=i.slice(0,o.length).map(({bubble:y},C)=>({b:y,i:C})).filter(({b:y})=>!y.hidden);for(let{b:y}of A)y.style.translate="";let I=A.map(({b:y,i:C})=>({b:y,i:C,r:y.getBoundingClientRect(),color:getComputedStyle(y).backgroundColor})).filter(y=>y.r.width).sort((y,C)=>C.r.bottom-y.r.bottom),S=[];for(let{b:y,i:C,r:L,color:U}of I){let V=Math.max(8-L.left,Math.min(0,He-8-L.right)),B=0;for(let z of S)L.left+V<z.right+7&&L.right+V>z.left-7&&L.bottom-B>z.top-12&&L.top-B<z.bottom+9&&(B=L.bottom-z.top+12);B=Math.min(B,L.top-7),(B||V)&&(y.style.translate=Math.round(V)+"px "+Math.round(-B)+"px");let H=Kt[C].head.getWorldPosition(new k).project(bn),W={left:L.left+V,right:L.right+V,top:L.top-B,bottom:L.bottom-B};S.push(W),Up.add(W,{x:(H.x+1)*He/2,y:(1-H.y)*an/2},y.dataset.type==="thinking",He<=740||an<=575,U)}Up.finish(),_1(),Sn.render(Ge,bn)}var uc=class{constructor(t){this.browser=t,this.Recognition=t.SpeechRecognition||t.webkitSpeechRecognition,this.synth=t.speechSynthesis,this.epoch=0}get available(){return!!this.Recognition}get duplex(){return this.available&&!!this.synth&&!!this.browser.SpeechSynthesisUtterance}stop(t=""){++this.epoch;let{mic:e,speaker:i,finish:s}=this;this.mic=this.speaker=this.finish=null,clearTimeout(this.timeout),e?.abort(),i&&this.synth.cancel(),s?.(t)}start({status:t,finish:e,submit:i,active:s}){this.stop();let r=this.epoch;this.finish=e;let a=()=>r===this.epoch&&s(),o=l=>{r===this.epoch&&this.stop(l)},c=()=>{if(a())try{let l=this.mic=new this.Recognition;l.lang=this.browser.navigator.language,l.continuous=!1,l.interimResults=!0;let h="",f=()=>a()&&l===this.mic;l.onresult=u=>{if(!f())return;let m=Array.from(u.results);h=m.filter(g=>g.isFinal).map(g=>g[0].transcript).join(" ").trim(),t("Listening",m.map(g=>g[0].transcript).join(" "))},l.onerror=u=>{f()&&o({"no-speech":"No speech heard. Try again.","audio-capture":"No microphone available.","not-allowed":"Microphone blocked. Check browser permissions.","service-not-allowed":"Speech recognition is blocked in this browser.",network:"Speech service unavailable. Check your connection or type instead."}[u.error]||"Unable to hear you. Try again or type.")},l.onend=async()=>{if(f()){if(this.mic=null,clearTimeout(this.timeout),!h)return o("No speech heard. Try again.");if(!i)return this.stop(),t("Draft",h);t("Waiting",h);try{let u=await i(h);if(!a())return;if(!u)return o("No spoken reply was returned.");t("Speaking");let m=u.match(/.{1,155}(?:\s+|$)|.{1,155}/gsu)||[],g=()=>{if(!a())return;if(!m.length){this.timeout=setTimeout(c,350);return}let x=this.speaker=new this.browser.SpeechSynthesisUtterance(m.shift());x.lang=this.browser.navigator.language,x.onend=()=>{!a()||this.speaker!==x||(clearTimeout(this.timeout),this.speaker=null,g())},x.onerror=()=>{this.speaker===x&&o("Could not play the reply. It\u2019s in the chat.")},this.timeout=setTimeout(()=>o("Voice timed out. Read the reply in chat."),45e3),this.synth.speak(x)};g()}catch(u){o(u.message)}}},t("Listening"),this.timeout=setTimeout(()=>o("Mic timed out. Try again."),6e4),l.start()}catch{o("Speech recognition unavailable. Try another browser or type.")}};c()}};function em(n,t){let[e,i,s,r]=n,a=t%40;for(let o of[e,i,s,r])o.state="working",o.output=o.summary=o.question="",delete o.talkingTo,delete o.meeting,delete o.venue,delete o.outing;if(a<4&&(s.state="thinking",s.summary="What ships first?",i.state="help",i.question="Sunrise or starry sky?"),a>=1&&a<9&&(r.talkingTo=s.id,a>=4&&a<6&&(r.output="Ready to ship?"),a>=6&&(s.output="One last test!")),a>=5&&a<15&&(i.outing={kind:"snack",id:"snack-"+Math.floor(t/40)}),a>=10&&a<14&&(r.state="thinking",r.summary="Try mobile too\u2026"),a>=14&&a<18&&(r.state="done",r.output="Tests passed!"),a>=18&&a<32){for(let o of[e,s,r])o.meeting="review",o.venue=["a","b","hall"][Math.floor(t/40)%3];a>=27&&a<30&&(s.output="All set?"),a>=30&&(r.output="Let's ship!")}a>=24&&a<35&&(i.outing={kind:Math.floor(t/40)%2?"water":"gym",id:"visit-"+Math.floor(t/40)}),a>=37&&a<40&&(e.output="It's live!")}var Ar={kitty:{outfit:"Overalls",color:"Sky",hat:"Kitty ears",accessory:"Glasses"},winter:{outfit:"Hoodie",color:"Mint",hat:"Beanie",accessory:"Scarf"},studio:{outfit:"Cardigan",color:"Grape",hat:"Headphones",accessory:"Bow tie"},royal:{outfit:"Sailor",color:"Ink",hat:"Crown",accessory:"None"}};var xt=n=>document.querySelector(n),Wn=xt("#world"),zt=xt("dialog"),Be=xt("section"),om={reception:"M3 17v-2a9 9 0 0 1 18 0v2z M2 20h20M12 6V3M9 3h6",talk:"M9 3H15V14H9ZM5 10V15H7V17H17V15H19V10M12 17V21M8 21H16",agents:"M3 7h3V4h3v3h5V4h3v3h3v12H3z M7 12v2m8-2v2m-5 2h2",inbox:"M2 5h19v14H2z M2 6l9.5 7L21 6",activity:"M3 3h17v18H3z M7 8h9m-9 4h9m-9 4h5",settings:"M10 2h4v3l2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1v3h-4v-3l-2-1-3 1-2-4 2-2v-2L3 9l2-4 3 1 2-1z M9 10h6v5H9z",sound:"M3 9h4l5-5v16l-5-5H3z M16 10l5 5m0-5-5 5",on:"M3 9h4l5-5v16l-5-5H3z M16 9q3 3 0 6m3-9q6 6 0 12",board:"M3 5H21V21H3ZM10 2H14V8H10ZM7 12H17M7 16H14",design:"M3 3H17V10H3ZM17 6H21V13H12V16M10 16H14V22H10Z",studio:"M2 10H5V7H8V4H16V7H19V10H22V12H20V21H4V12H2ZM10 21V14H14V21",tea:"M4 9H18V16H16V19H6V16H4ZM18 10H22V15H18M2 21H20M8 6V2M13 6V2",arcade:"M3 5H21V14H19V17H15V20H9V17H5V14H3ZM8 9V13M16 9V13M6 11H10",seaside:"M2 16H22V18H19V21H5V18H2ZM12 2V13H4V11H6V8H8V5H10V2ZM16 7V13H21V11H19V9H17",fit:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"};function Co(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+om[n]+'" fill="'+({reception:"#ffbf58",board:"#ffdd76",design:"#ff9cae",studio:"#ffac8b",tea:"#9ade9b",arcade:"#d09aff",seaside:"#76d7ff",agents:"#9ce0cc",inbox:"#ff9cae",activity:"#c4affb"}[n]||"none")+'" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/></svg>'}for(let n of Object.keys(om))xt("#"+n)&&xt("#"+n).insertAdjacentHTML("afterbegin",Co(n));var S1=[["Orca","Build the landing page",68,"working"],["OpenCode","Choose a launch illustration",42,"help","Sunrise or starry sky?"],["Pi","Plan the next release",24,"thinking"],["Claude Code","Run the browser tests",94,"working"]],ct=[],Qi=[],Rt=null,wu=0,ii=0,To=matchMedia("(prefers-reduced-motion: reduce)").matches,ln=!1,Is=[],Ls=new Map;function w1(n){let t=document.createElement("button"),e=document.createElement("button");t.className="tag",e.hidden=!0,t.innerHTML="<i></i><span></span>",e.onpointerenter=()=>t.classList.add("reveal"),e.onpointerleave=()=>t.classList.remove("reveal"),t.onclick=()=>Nu(n),e.onclick=()=>{let s=ct[n];s&&Ls.get(s.id)?.direct&&Gn(s)?Ri(s.id):Rr(n)};let i=document.createElement("span");return i.className="desk-status",i.innerHTML="<b></b><span></span>",xt("#labels").append(i,t,e),{tag:t,bubble:e,plate:i}}var am=[["Header is ready!","Links are wired up.","Mobile layout fits!"],["Drawing the sky\u2026","Colors are in!","Artwork exported."],["What ships first?","Sorting the wishlist\u2026","Drafted a roadmap!"],["12 tests passed!","Checking Firefox\u2026","No broken links!"]];function T1(n){return n.question?n.question:n.state==="thinking"&&n.summary?n.summary:n.output||n.summary||n.task}var Iu=n=>n.progress==null?"":n.progress+"%";function un(){fp(Rt?.url||(Te?"showcase":"demo")),de.update(ct);let n=ct.filter(r=>r.parentId==null).length;for(;Is.length<n;)Is.push(w1(Is.length));let t=new Set(ct.map(r=>r.id));for(let r of Ls.keys())t.has(r)||Ls.delete(r);xt("#reception").hidden=!se.reception;let{sections:e,bays:i}=Fn(ct);Is.forEach(({tag:r,bubble:a,plate:o},c)=>{let l=ct[c]?.parentId==null?ct[c]:null;if(o.hidden=Te||!l,r.hidden=!l,!l){a.hidden=!0;return}let h=e[Math.floor(i[c]/2)];o.firstChild.textContent=h.label,o.lastChild.textContent=l.detected&&(l.hostHarness||l.task===l.harness+" session")?"":l.task.replace(/\s+/g," ").trim().slice(0,80);let f=ct.filter(g=>g.parentId===l.id);r.querySelector("span").textContent=l.name+(f.length?" +"+f.length:""),r.querySelector("i").dataset.state=l.state,r.setAttribute("aria-label",[l.name,l.state,Iu(l)].filter(Boolean).join(" \xB7 "));let u=Dp(Ls.get(l.id),l,ii);Ls.set(l.id,u),Is[c].message=u;let m=u.text||"";if((a.title!==m||a.dataset.type!==(u.type||""))&&(a.className="bubble "+(u.type||""),a.dataset.type=u.type||"",a.title=m,a.replaceChildren(),m)){let g=tt("span",m,a);g.setAttribute("aria-hidden","true"),tt("em","",g)}a.setAttribute("aria-label",(l.question?"Answer ":"Inspect ")+l.name+" \xB7 "+m)}),xt("#empty").hidden=!Rt||ct.length>0,xt("#agents strong").textContent=ct.length;let s=xt("#inbox strong");s.textContent=ct.filter(r=>r.question||de.pending(r)).length,s.hidden=s.textContent==="0",xt("#connect span").textContent=Rt?Rt.status:"Demo office",xt("#connect i").dataset.state=Rt?.status==="Offline"?"offline":"working"}var Vn=[];function Ro(n,t=!0){if(JSON.stringify(Vn)===JSON.stringify(n))return;let e=t&&n.length&&n[0].id!==Vn[0]?.id;Vn=n;let i=e?ct.findIndex(r=>r.id===Vn[0].agentId):-1;Yp(Vn.length,e&&!To,i);let s=xt("#board");s.title="Bulletin board \xB7 "+Vn.length,e?(s.classList.add("unread"),Ci(Vn[0].author+" pinned a note.")):(!t||!Vn.length)&&s.classList.remove("unread"),zt.open&&zt.classList.contains("bulletin")&&cm()}function Tu(n,t){Ro([oo(n,t),...Vn.slice(0,29)])}function cm(){xt("#board").classList.remove("unread");let n=xt(".pinboard"),t=zt.scrollTop,e=zt.scrollHeight;n.replaceChildren(),Vn.length||(tt("p","No notes yet. Use \u201CPin reply\u201D in a local chat or ask a connected agent to post a note.",n).className="blank-board");for(let i of Vn){let s=tt("article","",n);i.text.length>150&&(s.className="wide"),tt("h3",i.author,s),tt("p",i.text,s).dir="auto";let r=tt("time",new Date(i.created).toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),s);r.dateTime=new Date(i.created).toISOString()}t>0&&(zt.scrollTop=t+zt.scrollHeight-e)}function pc(){Qe("Bulletin board",'<div class="pinboard"></div>'),zt.classList.add("bulletin"),cm()}xt("#board").onclick=pc;function lm(n){let t=tt("label","",n);t.className="context-choice pin-choice";let e=tt("input","",t);return e.type="checkbox",t.append("Pin reply to bulletin board"),e}var hm;function um(){Rt=null,Te||Er(xc()),hc(),Ls.clear(),de.clear(),ii=0,wu=0,ln=!1,ct=S1.map(([n,t,e,i,s],r)=>({id:r,name:n,task:t,progress:e,state:i,question:s,project:r<2?"Website":"Release tools",summary:i==="thinking"?am[r][0]:void 0})),Qi=[],ct.push({id:4,parentId:0,name:"Orca \xB7 1",harness:"Orca",task:"Check the mobile layout",progress:61,state:"working",output:"The buttons fit on a phone!"},{id:5,parentId:0,name:"Orca \xB7 2",harness:"Orca",task:"Review colors",progress:35,state:"thinking",summary:"Comparing two shades of plum."}),Ro([oo(ct[2],"Release plan is on the desk. I saved the first review slot for the new artwork.",12e4),oo(ct[4],"The buttons fit on a phone! I\u2019ll check the landscape layout next.",36e4),oo(ct[0],"The header is in place. OpenCode, could you send over the sky illustration?",54e4)],!1),hm=Rp(ct,Ci,Math.random,se),ct.forEach(n=>Ci(n.name+" \xB7 "+(n.question||n.task))),un()}function Ci(n){Qi.unshift({msg:n,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}),Qi.length=Math.min(Qi.length,80)}um();function E1(){let n=Math.floor(ii);if(n!==wu){if(wu=n,Te){em(ct,n),un();return}sp(ct,n),hm(n);for(let t of ct)t.managed&&t.due<=ii&&(t.state="done",t.output=t.environment?"Demo \xB7 "+ct.filter(e=>e.parentId==null).length+" occupied cubicles."+(se.kitchen?" Snacks and water are on the right.":""):"Demo reply \xB7 "+t.harness+" received prompt "+(t.history.length+1)+".",t.personalize&&(!t.look||Math.random()<.35)&&Cp(t),t.pin&&Tu(t,t.output),t.history.push({prompt:t.task,answer:t.output}),delete t.due,Ci(t.name+" \xB7 "+t.output));if(n%6===0&&ct.forEach((t,e)=>{if(!(de.pending(t)||t.managed||t.parentId!=null||t.meeting||t.question||t.outing||t.talkingTo!=null||ct.some(i=>i.talkingTo===e))){if(Math.floor(n/6)%4===e){let i=t.state==="thinking"?"summary":"output";t[i]=am[e][Math.floor(n/24)%3]}t.state==="done"?(t.state="thinking",t.progress=0):t.state==="thinking"&&(e!==2||n%24===0)?t.state="working":t.state==="working"&&(t.progress=Math.min(100,t.progress+3),t.progress===100&&(t.state="done",t.output="All done!",Ci(t.name+" finished "+t.task),Tu(t,["The landing page is ready for review. All the links are wired up.","The launch illustration is ready. Look for the new sky in the header!","The release roadmap is ready for review.","All 12 browser tests passed. I checked the links on mobile too."][e])))}}),n%55===0&&!ct.some(t=>t.question)){let t=ct.find(e=>e.parentId==null&&!e.managed&&!de.pending(e)&&!e.outing&&!e.meeting&&e.talkingTo==null&&!ct.some(i=>i.talkingTo===e.id));if(!t){un(),Pe?.();return}t.question="Which browser should I check next?",t.state="help",Ci(t.name+" \xB7 "+t.question),Ir()}un(),Pe?.()}}var bu=0,fc=!1,Eo=Te&&location.hash==="#wardrobe",Su=Te&&location.hash==="#rooms",Eu="kitty";function dc(n){Eo?_u(ct[2],Ar[Eu],.3+ii*Math.PI/4):tm(ct,ii,n,Is,To,!Rt)}function fm(n){parent.postMessage(n,location.origin==="null"?"*":location.origin)}Te&&(ct[2].look=Ar.kitty,document.body.classList.add("preview"),Eo&&(document.body.style.background="transparent"),(Su||Eo)&&(xt("#labels").hidden=!0),Su&&yo("arcade"),window.addEventListener("message",n=>{if(n.source!==parent||typeof n.data?.playOffice!="boolean")return;ln=!n.data.playOffice;let{room:t,outfit:e}=n.data;Su&&Object.hasOwn(Zi,t)&&_o()!==t&&(yo(t),ln&&dc(0)),Eo&&Object.hasOwn(Ar,e)&&Eu!==e&&(Eu=e,ii=0,ln&&dc(0)),document.body.classList.toggle("still",ln)}),window.addEventListener("resize",()=>{ln&&dc(0)}),Wn.addEventListener("webglcontextlost",()=>fm("office-lost")),Wn.addEventListener("webglcontextrestored",()=>{fc=!1}));function dm(n){if(requestAnimationFrame(dm),Te&&fc&&ln||n-bu<(Te?49:33))return;let t=Math.min(.1,(n-bu)/1e3);bu=n,ln||(ii+=t,!Rt&&!Eo&&E1()),dc(ln?0:t),Te&&!fc&&(fc=!0,fm("office-ready"))}requestAnimationFrame(dm);var hn=null,Ao;function Pu(n){du(n),n==="Reception"&&Ru.lobby();let t=/^Conference ([A-Z]|R[0-9]+)$/.exec(n)?.[1].toLowerCase();t&&Ru.book(t),n==="Clock"&&si(new Date().toLocaleString([],{weekday:"long",hour:"numeric",minute:"2-digit"})),Ir()}function pm(n){gu(n),Ir()}Wn.oncontextmenu=n=>n.preventDefault();Wn.onpointerdown=n=>{hn={x:n.clientX,y:n.clientY,moved:!1},Wn.setPointerCapture(n.pointerId),clearTimeout(Ao);let t=ct[lc(n.clientX,n.clientY)];t&&(Ao=setTimeout(()=>{!hn||hn.moved||zt.open||(hn.petted=!0,pm(t))},450))};var Ps=tt("div","",document.body);Ps.id="miniTip";Ps.hidden=!0;function Lu(n,t){Is.forEach(({tag:s},r)=>s.classList.toggle("reveal",r===n));let e=ct[n],i=typeof n=="string";Ps.hidden=!i&&e?.parentId==null,Ps.hidden||(Ps.textContent=n==="Clock"?new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}):i?n:e.name,Ps.style.left=Math.max(95,Math.min(innerWidth-95,t.clientX))+"px",Ps.style.top=t.clientY-18+"px")}Wn.onpointerleave=()=>Lu(-1);Wn.onpointermove=n=>{if(!hn){let i=lc(n.clientX,n.clientY),s=ct[i];Lu(i,n),Wn.style.cursor=s||typeof i=="string"?"pointer":"grab";return}let t=n.clientX-hn.x,e=n.clientY-hn.y;!hn.moved&&Math.hypot(t,e)<4||(clearTimeout(Ao),hn={x:n.clientX,y:n.clientY,moved:!0},Tn(1,t,e))};Wn.onpointercancel=()=>{clearTimeout(Ao),hn=null};Wn.onpointerup=n=>{if(clearTimeout(Ao),hn&&!hn.moved&&!hn.petted){let t=lc(n.clientX,n.clientY);typeof t=="string"?(Lu(-1),t==="Bulletin board"?pc():Pu(t)):t>=0&&ct[t]&&Nu(t)}hn=null};Wn.onwheel=n=>{n.preventDefault(),Tn(n.deltaY>0?.92:1.09)};xt("#plus").onclick=()=>Tn(1.2);xt("#minus").onclick=()=>Tn(.83333);xt("#fit").onclick=()=>Tn(0);var ji,Cr=!1;function Ir(){if(!Cr)return;let n=ji.createOscillator(),t=ji.createGain();n.type="sine",n.frequency.value=640,n.frequency.exponentialRampToValueAtTime(960,ji.currentTime+.075),t.gain.value=.065,t.gain.exponentialRampToValueAtTime(1e-4,ji.currentTime+.17),n.connect(t).connect(ji.destination),n.start(),n.stop(ji.currentTime+.18)}xt("#sound").onclick=()=>{ji??=new AudioContext,ji.resume(),Cr=!Cr,xt("#sound").innerHTML=Co(Cr?"on":"sound"),xt("#sound").title=Cr?"Mute sounds":"Enable sounds",xt("#sound").setAttribute("aria-label",xt("#sound").title),Ir()};var nm,Pe;function si(n){clearTimeout(nm),xt("#toast").textContent=n,nm=setTimeout(()=>xt("#toast").textContent="",3600)}function Qe(n,t=""){zt.classList.remove("design-picker","bulletin","setup-tour","inspector"),Pe=null,Io(),Be.innerHTML="<h2></h2>"+t,xt("h2").textContent=n,zt.setAttribute("aria-label",n),zt.open||zt.showModal(),zt.scrollTop=0}xt("#close").onclick=()=>zt.close();zt.onclick=n=>{if(n.target!==zt)return;let t=zt.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&zt.close()};zt.onclose=()=>{zt.open||(zt.classList.contains("setup-tour")&&Lh(),zt.classList.remove("design-picker","bulletin","setup-tour","inspector"),Pe=null,Io(),Be.replaceChildren())};function tt(n,t,e=Be){let i=document.createElement(n);return i.textContent=t,e.append(i),i}var Hn=new uc(window),Au;function Io(){Hn.stop(),Au?.()}document.addEventListener("visibilitychange",()=>{document.hidden&&Io()});window.addEventListener("pagehide",Io);zt.addEventListener("cancel",Io);function ye(n,t,e,i=""){let s=tt("button",t,n);return s.type="button",s.className=i,s.onclick=e,s}function Du(n,t,e){let i=tt("div","",t);i.className="mic-bar";let s=tt("small","",t);s.className="voice-status",s.role="status";let r=()=>zt.open&&n.isConnected&&!document.hidden,a=ye(i,"Dictate",()=>h(!1),"mic");a.insertAdjacentHTML("afterbegin",Co("talk"));let o=e&&ye(i,"Voice mode",()=>h(!0),"voice-mode"),c=tt("small","",t);c.className="mic-note",c.textContent=Hn.available?(o&&!Hn.duplex?"Spoken replies unavailable. ":"")+"Your browser may process speech online."+(o&&Hn.duplex?" Voice mode sends each utterance and reads replies aloud.":""):"Speech input unavailable here. Type or use a browser with speech recognition.";function l(f=!1){a.disabled=f||!Hn.available,o&&(o.disabled=f||!Hn.duplex)}function h(f){if(Hn.finish){Hn.stop();return}if(n.readOnly)return;if(f&&n.value.trim()){s.textContent="Send or clear your draft first.";return}let u=f?o:a,m=u.innerHTML;n.readOnly=!0,o&&Pe?.(),l(!0),u.disabled=!1,u.classList.add("recording"),u.textContent=f?"End voice":"Cancel mic",Hn.start({active:r,submit:f?e:null,status(g,x){if(g==="Draft"){let p=[n.value.trim(),x].filter(Boolean).join(" ");if(p.length>n.maxLength){s.textContent="Draft too long. Try a shorter phrase.";return}n.value=p,n.focus()}else s.textContent=g+"\u2026"+(x?" "+x:"")},finish(g){u.innerHTML=m,u.classList.remove("recording"),n.readOnly=!1,s.textContent=g,l(),Pe?.()}})}return l(),f=>{n.readOnly||l(f)}}function Gn(n){return n&&!n.closed&&(!Rt||Rt.local&&n.managed||n.messages===!0)}function Uu(n){if(!n.managed)return n.conversation||[];let t=n.history||[];return yn(n)?[...t,{prompt:n.task}]:t}function Cu(n){return n.managed?yn(n):!!n.conversation?.length&&!n.conversation.at(-1).answer}var A1=0;function C1(n,t,e){let i="chat-"+ ++A1;return n.managed?(gm(n.id,null,t,!1,e),n.completionId=i):(n.conversation=[...(n.conversation||[]).slice(-7),{messageId:i,prompt:t}],setTimeout(()=>{if(Rt||!ct.includes(n))return;let s=n.conversation.at(-1);s.messageId===i&&(s.answer=/^(hi|hey|hello)\b/i.test(t)?"Hello! I\u2019m "+n.name+". How can I help?":"I\u2019m "+n.name+". My task is to "+n.task.replace(/^./,r=>r.toLowerCase())+".",e&&Tu(n,s.answer),un(),Pe?.())},850)),{messageId:i}}function Nu(n){let t=ct[n];if(!t||t.question||de.pending(t))return Rr(n);Ri(t.id)}function Ou(n,t){zt.classList.add("inspector");let e=tt("div","");e.className="inspector-tabs",e.role="group",e.setAttribute("aria-label","Agent views"),xt("h2").after(e);for(let[i,s]of[["Chat",()=>Ri(n.id)],["Terminal",()=>R1(n.id)],["Details",()=>Rr(ct.findIndex(r=>r.id===n.id))]]){let r=ye(e,i,s);r.setAttribute("aria-pressed",String(i===t)),i===t&&(r.onclick=null)}}async function mm(n,t,e,i=!1){if(Rt!==t||!Gn(n))throw Error("This agent is unavailable.");if(!t)return C1(n,e,i);let s=await Ie(t,n.managed?"prompt":"message",{id:n.id,prompt:e,...i?{pin:!0}:{}});return t===Rt&&await Ii(t),s}function R1(n){let t=Rt,e=()=>Rt===t&&ct.find(r=>r.id===n),i=e();if(!i)return ri(!1);Qe(i.name),Ou(i,"Terminal");let s=up({section:Be,append:tt,action:ye,current:e,conversation:Uu,writable:Gn,busy:Cu,deliver:mm,link:t});Pe=()=>e()?s():ri(!1)}function im(n,t){let e=Uu(t);n.replaceChildren(),e.length||(tt("p",t.task,n),t.summary&&tt("p",t.summary,n),t.output&&tt("p",t.output,n));for(let i of e)tt("p",i.prompt,n).className="mine",tt("p",i.answer||"Waiting for "+t.name+"\u2026",n);t.failure&&tt("p",t.failure,n),n.scrollTop=n.scrollHeight}function Ri(n){let t=Rt,e=ct.filter(Gn),i=n==null?e[0]:ct.find(b=>b.id===n);if(!i&&n!=null)return ri(!1);if(Qe(i?.name||"Talk to an agent"),!i){tt("p","No agents can receive messages here yet. Detected sessions are read only."),tt("p","Start a chat with an installed harness or connect an agent with a message inbox."),ye(Be,"Start a harness",()=>xt("#create").click(),"primary"),Pe=()=>{ct.some(Gn)&&Ri()};return}if(Ou(i,"Chat"),!Gn(i)){let b=tt("div","");b.className="chat-log",b.role="log",tt("p","Read-only session. This agent has no connected inbox."),t?.local&&ye(Be,"Start a harness",()=>xt("#create").click(),"primary"),Pe=()=>{let T=ct.find(A=>A.id===n);if(!T||Rt!==t)return ri(!1);if(Gn(T))return Ri(n);im(b,T)},Pe();return}let s=tt("select","");s.setAttribute("aria-label","Message recipient");function r(){let b=ct.filter(Gn),T=b.findIndex(A=>A.id===i.id);s.replaceChildren(...b.map(A=>new Option(A.name+(A.parentId!=null?" \xB7 mini":""),String(A.id)))),s.selectedIndex=T,s.onchange=()=>Ri(b[s.selectedIndex].id)}r();let a=tt("div","");a.className="chat-log",a.role="log";let o=tt("form","");o.className="chat-form";let c=tt("textarea","",o);c.rows=2,c.maxLength=4e3,c.placeholder="Message "+i.name+"\u2026",c.setAttribute("aria-label","Message");let l=tt("button","Send",o);l.className="primary";let h=!t||i.managed?lm(Be):null,f=tt("small","");f.role="alert";let u=!1,m,g,x=()=>ct.find(b=>b.id===i.id),p=()=>zt.open&&c.isConnected&&Rt===t&&Gn(x());function d(b,T){let A=m;A&&(clearTimeout(A.timer),Au=m=null,b?A.reject(new Error(b)):A.resolve(T))}async function v(b,T){if(!p()||u||Cu(x()))throw Error("Wait for this agent to reply.");if(!b||b.length>4e3)throw Error("Send a message of up to 4,000 characters.");let A=Hn.epoch;u=!0,_(),f.textContent="";try{let I=await mm(x(),t,b,h?.checked);if(h&&(h.checked=!1),!p())return;if(T||(c.value=""),T&&A===Hn.epoch){if(typeof I.messageId!="string")throw Error("Sent. This bridge cannot match voice replies.");return new Promise((S,y)=>{m={id:I.messageId,resolve:S,reject:y,timer:setTimeout(()=>d("Still waiting. Check this chat later."),19e4)},Au=()=>d("Stopped")})}}finally{u=!1,p()&&_()}}let M=Du(c,Be,b=>v(b,!0));tt("small",t?i.managed?"Uses the configured provider. Usage may cost money.":"Messages go to the connected agent\u2019s inbox.":"Demo \xB7 simulated replies.");function _(){let b=x();if(!p()){c.isConnected&&zt.open&&T(!1);return}let T=ct.filter(Gn);(s.options.length!==T.length||Array.from(s.options).some((y,C)=>y.value!==String(T[C]?.id)))&&r();let A=Uu(b),I=JSON.stringify([A,b.failure,b.output,b.summary,b.task]);g!==I&&(g=I,im(a,b));let S=u||Cu(b);if(h&&(h.disabled=S),M(S),l.disabled=S||c.readOnly,!!m)if(b.managed)b.completionId===m.id&&!yn(b)&&d(b.failure,b.output);else{let y=A.find(C=>C.messageId===m.id)?.answer;y&&d(null,y)}}o.onsubmit=async b=>{if(b.preventDefault(),!(c.readOnly||l.disabled||!c.value.trim()))try{await v(c.value.trim(),!1)}catch(T){f.textContent=T.message}},c.onkeydown=b=>{b.key==="Enter"&&!b.shiftKey&&!b.isComposing&&(b.preventDefault(),o.requestSubmit())},Pe=_,_()}xt("#talk").onclick=()=>Ri();var sm=0;function gm(n,t,e,i,s,r,a){let o=ct.find(c=>c.id===n);o||(o={project:a,id:"sample-"+ ++sm,name:co(t)+" "+sm,harness:t,managed:!0,history:[],progress:null},ct.splice(ct.filter(c=>c.parentId==null).length,0,o),yu([o])),o.personalize=r??o.personalize??!0,o.pin=s,o.environment=i,o.task=e,o.state="thinking",o.output="",o.due=ii+(n==null?5:2),ln=!1,un()}function xm(n){let t=tt("form","");t.className="composer";let e=Rt,i,s,r;if(!n){let b=tt("label","Harness",t);i=tt("select","",b),i.name="harness";let T=tt("label","Project room (optional)",t);T.className="context-choice",s=tt("input","",T),s.placeholder="General",s.maxLength=64,s.name="project",s.title="Groups desks without changing the working folder.";let A=tt("datalist","",T);A.id="project-rooms",s.setAttribute("list",A.id),r=Array.from(Fn(ct).groups.values()).filter(I=>I.name);for(let I of r)A.append(new Option(I.label,I.label));i.disabled=!0}let a=tt("label",n?"Follow-up prompt":"First prompt",t),o=tt("textarea","",a);o.placeholder=n?"Ask another question\u2026":"Suggest three names for a tiny moon base.",o.rows=3,o.required=!0,o.maxLength=4e3,Du(o,t);let c=tt("small",e?Ph(n?.launchMode||"chat")+" Provider fees may apply.":"Simulated replies only.",t),l=tt("label","",t);l.className="context-choice";let h=tt("input","",l);h.type="checkbox",l.append("Include office layout, desk and team counts");let f=tt("label","",t);f.className="context-choice";let u=tt("input","",f);u.type="checkbox",u.name="personalize",u.checked=n?.personalize??!0,f.append("Let agent choose clothes and desk decor");let m=lm(t);if(!e){let b=tt("a","Run real agents locally \u2197",c);b.href="https://github.com/gabecodez/pipshift#start-your-office",b.target="_blank",b.rel="noopener"}let g=tt("p","",t);g.role="alert";let x=tt("button",n?"Send prompt":e?"Create agent":"Create demo agent",t);x.className="primary";let p=!!n,d=!1;function v(b){x.disabled=!p||d||yn(b),n&&(x.textContent=yn(b)?"Waiting for reply\u2026":"Send prompt"),M&&(M.disabled=x.disabled),i&&p&&(i.disabled=d)}n||(o.required=!1,o.placeholder="Optional \xB7 Leave blank for a short hello",x.textContent=e?"Start harness":"Start demo harness",c.prepend("A blank prompt sends a greeting request. "));let M=n?tt("button","Close desk",t):null;M&&(M.type="button",M.className="close-desk",M.onclick=async()=>{d=!0,v(n);try{e?(await Ie(e,"dismiss",{id:n.id}),de.acknowledge(n),Ii(e)):(de.acknowledge(n),Pe=null,mc(ct.filter(b=>b!==n))),zt.close()}catch(b){g.textContent=b.message,d=!1,v(n)}}),v(n);let _;return n||(_=rp({select:i,form:t,input:o,submit:x,note:c,error:g,link:e,append:tt,setReady(b){p=b,v()}}),o.focus()),t.onsubmit=async b=>{b.preventDefault();let T=o.value.trim()||(n?"":"Say hello and tell me you are ready in one short sentence.");if(!(o.readOnly||x.disabled||!T)){d=!0,v(n);try{if(_?.app){let S=await _.open();t.isConnected&&zt.close(),si(S.notice);return}let A=r?.find(S=>S.label===s.value.trim()),I=A?.name||s?.value.trim();e?(await Ie(e,n?"prompt":"create",{...n?{id:n.id}:{harness:i.value},...I?{project:I}:{},...A?.id?{projectId:A.id}:{},prompt:T,environment:h.checked,pin:m.checked,personalize:u.checked}),Ii(e)):gm(n?.id,i?.value,T,h.checked,m.checked,u.checked,I),t.isConnected&&zt.close(),si(n?"Prompt sent":"Desk added \xB7 Select the agent to follow up")}catch(A){d=!1,v(n),g.textContent=A.message}}},v}xt("#create").onclick=()=>{if(Qe("Start a harness"),Rt&&!Rt.local){tt("p","Create agents from your local office.");let n=tt("a","Open local office \u2197");n.href="http://127.0.0.1:8765/";return}xm()};function ri(n){Qe(n?"Inbox":"Agents"),n||ye(Be,"Meet in the hall",()=>Ru.book("hall"),"hall-booking");let t=new Map,e=tt("p",n?"All caught up!":"Waiting for an agent to check in."),i=tt("div",""),s=Wd(i,r=>{Mu(r),zt.close()});Pe=()=>{let r=ct.filter(a=>!n||a.question||de.pending(a));e.hidden=r.length>0;for(let[a,o]of t)r.some(c=>c.id===a)||(o.remove(),t.delete(a));for(let a of r){let o=t.get(a.id);o||(o=tt("button","",i),o.className="row",o.innerHTML="<i></i><span><b></b><small></small></span><small></small>",o.onclick=()=>(n?Rr:Nu)(ct.findIndex(l=>l.id===a.id)),t.set(a.id,o)),o.querySelector("i").dataset.state=a.state,o.querySelector("b").textContent=(a.parentId!=null?"\u21B3 "+ct.find(l=>l.id===a.parentId)?.name+" / ":"")+a.name+" \xB7 "+(de.pending(a)?"Task finished":n?a.question:a.state);let c=o.querySelector("span small");c.className="agent-task",c.textContent=n?"":a.task,o.querySelector(":scope > small").textContent=de.pending(a)?"Review \u203A":n?"Reply \u203A":Iu(a)}n||s(ct,t)},Pe()}xt("#agents").onclick=()=>ri(!1);xt("#inbox").onclick=()=>ri(!0);xt("#activity").onclick=()=>{Qe("Activity"),Qi.length||tt("p","No activity yet."),Qi.forEach(n=>{tt("small",n.time),tt("p",n.msg)})};function _m(n,t=uo(n)){Qe("Wardrobe");let e={...t},i=.3,s=tt("div","");s.className="fitting";let r=tt("canvas","",s);r.width=r.height=152,r.setAttribute("aria-label",n.name+" outfit preview");let a=f=>{i+=f*Math.PI/4,xu(r,n,e,i)};for(let f of[-1,1]){let u=ye(s,f===1?"\u203A":"\u2039",()=>a(f));u.setAttribute("aria-label",f===1?"Rotate right":"Rotate left"),f===-1&&s.prepend(u)}tt("small",n.name+(Ha(n)?" \xB7 Agent chooses":" \xB7 Your saved outfit"));let o={};for(let[f,u]of[["outfit","Clothes"],["hat","Headwear"],["accessory","Accessory"]]){let m=tt("label",u);m.className="closet-row";let g=o[f]=tt("select","",m);g.name=f;for(let x of Va[f])g.add(new Option(x,x));g.onchange=()=>{e[f]=g.value,l()}}let c=tt("div","");c.className="swatches";for(let f of Va.color){let u=ye(c,"",()=>{e.color=f,l()});u.style.backgroundColor="#"+lo[f].toString(16).padStart(6,"0"),u.setAttribute("aria-label",f),u.title=f}function l(){for(let[f,u]of Object.entries(o))u.value=e[f];for(let f of c.children)f.setAttribute("aria-pressed",f.title===e.color);xu(r,n,e,i)}let h=tt("div","");h.className="agent-actions",ye(h,"Reset",()=>{Object.assign(e,ho()),l()}),ye(h,"Wear it",()=>{let f=kh(n,e);zt.close(),gu(n),si(f?"Outfit saved":"Outfit applied for this tab only")},"primary"),Ha(n)||ye(Be,"Let agent choose again",()=>{let f=kh(n,null);zt.close(),si(f?"Following the agent\u2019s outfit choices":"Following agent choices for this tab")},"auto-outfit"),l()}function Rr(n){let t=ct[n];if(!t)return ri(!1);Qe(t.name,'<small></small><p></p><progress max="100"></progress>'),Ou(t,"Details");let e=tt("div","");e.className="agent-actions",t.parentId==null&&(!Rt||Rt.local)&&ye(e,"Project",()=>I1(t)),Gn(t)?ye(e,"Message",()=>Ri(t.id),"message-agent"):t.detected&&Rt?.local&&ye(e,"New chat",()=>xt("#create").click()),ye(e,"Pet",()=>{zt.close(),pm(t)},"pet-agent"),ye(e,"Outfit",()=>_m(ct.find(p=>p.id===t.id)||t),"edit-outfit");let i=tt("pre","");i.className="desk-terminal",i.setAttribute("aria-label","Terminal preview");let s=tt("small",""),r=tt("p",""),a=tt("div",""),o=t.managed&&!t.closed&&(!Rt||Rt.local),c=tt("button","Acknowledge",Be);c.className="primary acknowledge",c.onclick=()=>{let p=ct.find(d=>d.id===t.id);!p||!de.pending(p)||(de.acknowledge(p),Pe=null,zt.close(),p.closed?mc(ct.filter(d=>d.id!==p.id)):(!Rt&&!p.managed&&(p.state="thinking",p.progress=0,delete p.output),un()))};let l=tt("details","");l.hidden=!0;let h,f=()=>{n=ct.findIndex(b=>b.id===t.id);let p=ct[n];if(!p||p.id!==t.id)return ri(!1);if(c.hidden=!de.pending(p),c.textContent=p.closed?"Acknowledge & say goodbye":"Acknowledge",t.closed!==p.closed||t.question!==p.question||t.requestId!==p.requestId)return Rr(n);let d=ct.filter(b=>b.parentId===t.id||b.id===t.parentId);a.replaceChildren(),d.length&&tt("small",t.parentId==null?"Subagents":"Project manager",a);for(let b of d){let T=tt("button",b.name+" \xB7 "+(b.question||b.state),a);T.className="row",T.onclick=()=>Rr(ct.indexOf(b))}let v=ct.find(b=>b.id===p.talkingTo||b.talkingTo===p.id);if(xt("section small").textContent=[p.meeting?"Group discussion":v?"Chatting with "+v.name:p.state,Iu(p),p.detected?"Local \xB7 read only":Rt?"Connected office":"Demo"].filter(Boolean).join(" \xB7 "),xt("section p").textContent=p.task,i.textContent=Ms(p.terminal),i.hidden=!i.textContent,o){h(p);let b=p.history.slice(0,p.output?-1:void 0);if(b.length&&l.childElementCount!==1+2*b.length){l.replaceChildren(),tt("summary","Earlier turns \xB7 "+b.length,l);for(let T of b)tt("p",T.prompt,l),tt("p",T.answer,l);l.hidden=!1}}let M=uo(p);s.textContent=[Ha(p)?p.look?"Agent\u2019s pick":"Default outfit":"Your pick",M.outfit==="Original"?"Original":M.color+" "+M.outfit,M.hat,M.accessory].filter(b=>b!=="None").join(" \xB7 ");let _=Za(p);r.hidden=p.parentId!=null,r.textContent=[_.color+" cubicle",_.mug+" mug",_.item==="none"?"":_.item].filter(Boolean).join(" \xB7 "),p.host!=null&&(r.textContent+=" \u2014 review led by "+(ct.find(b=>b.id===p.host)?.name||"teammate")),xt("progress").hidden=p.progress==null,xt("progress").value=p.progress??0;for(let b of["output","summary"]){let T=xt("."+b),A=b==="output"&&o&&p.failure||p[b];T.hidden=!A,T.textContent=A||""}};if(tt("p","").className="summary",tt("p","").className="output",Be.append(c),o&&(h=xm(t)),f(),Pe=f,t.answer&&tt("p","Your reply \xB7 "+t.answer),!t.question)return;let u=tt("form","");tt("p",t.question,u);let m=tt("textarea","",u);m.placeholder="Type your reply\u2026",m.setAttribute("aria-label","Reply"),m.maxLength=1500,Du(m,u),m.required=!0,m.focus();let g=tt("button","Send reply",u);g.className="primary";let x=tt("p","",u);x.role="alert",u.onsubmit=async p=>{p.preventDefault();let d=m.value.trim();if(m.readOnly||!d||g.disabled)return;g.disabled=!0;let v=Rt;try{if(v){if(await Ie(v,"reply",{id:t.id,requestId:t.requestId,answer:d}),Rt!==v)return}else t.answer=d,t.output="Got it, thanks!",delete t.question,t.state="thinking",t.progress=Math.min(100,t.progress+5);Ci("You answered "+t.name+" \xB7 "+d),u.isConnected&&zt.close(),Ir(),si("Reply sent to "+t.name),v?Ii(v):un()}catch(M){x.textContent="Reply failed. "+M.message,g.disabled=!1}}}function ym(n){let t=tt("div","");t.className="designs";function e(){for(let i of t.children)i.setAttribute("aria-pressed",String(i.dataset.design===_o()))}for(let[i,s]of Object.entries(Zi)){let r=ye(t,s.name,()=>{r.focus(),yo(i),e(),n(mp(i))});r.dataset.design=i,r.insertAdjacentHTML("afterbegin",Co(i))}return e(),t}function Fu(){Qe("Office design"),zt.classList.add("design-picker");let n=ym(e=>{xt("h2").textContent=e?"Office design":"Office design \xB7 This visit only"}),t=tt("fieldset","");t.className="upgrades",tt("legend",Rt?.hasUpgrades&&!Rt.local?"Office upgrades \xB7 managed on host":"Office upgrades",t);for(let[e,i]of Object.entries(Do)){let s=tt("label","",t),r=tt("input","",s);r.type="checkbox",r.name=e,r.checked=se[e],s.append(i);let a=Rt;r.disabled=!!(a?.hasUpgrades&&!a.local),r.onchange=async()=>{t.disabled=!0;try{let o={[e]:r.checked};if(a?.local){let c=await Ie(a,"actions",{action:"upgrades",upgrades:o});if(Rt!==a)return;Er(c.upgrades),await Ii(a)}else{if(Er({...se,...o}),Zu(se)||si("Saved for this visit only."),!Rt)for(let c of ct)!se.conference&&c.venue&&c.venue!=="hall"&&(delete c.meeting,delete c.venue,delete c.host),se.kitchen||delete c.outing;un()}}catch(o){si(o.message)}finally{r.checked=se[e],t.disabled=!1}}}n.querySelector('[aria-pressed="true"]').focus()}xt("#design").onclick=Fu;function vm(){cp({panel:Qe,append:tt,action:ye,section:Be,link:Rt,roomChoices:ym})}var Ru=np({upgrades:se,panel:Qe,append:tt,action:ye,section:Be,list:ri,bulletin:pc,poll:Ii,roster:()=>ct,connection:()=>Rt,clock:()=>ii,close:()=>zt.close(),resume:()=>{ln=!1},watch:n=>{Pe=n,n()}});function I1(n){let t=Rt;Qe("Project \xB7 "+n.name),Xd({agent:n,agents:ct,link:t,section:Be,append:tt,action:ye,done:async()=>{t?await Ii(t):un(),t===Rt&&ri(!1)}})}xt("#reception").onclick=()=>Pu("Reception");var rm=Te?null:$d({version:qd,mobile:!1,append:tt,action:ye});window.addEventListener("pipshift-check-updates",()=>{if(zt.open&&!xt(".releaseSettings"))return si("Close the current panel to check for updates.");zt.open||xt("#settings").click(),xt(".releaseSettings button")?.click()});xt("#settings").onclick=()=>{Qe("Settings",'<label><input id="motion" type="checkbox">Reduce motion</label><br><label><input id="audio" type="checkbox">Sound effects</label><br><label id="pauseRow"><input id="pause" type="checkbox">Pause demo</label><p>Drag to pan. Scroll or use + and \u2212 to zoom. Select a coworker to message them or change their outfit. Press and hold a robot to pet it.</p><p>\u{1F7E2} Working\u3000\u{1F7E3} Thinking<br>\u{1F7E1} Active \xB7 no specific action reported<br>\u{1F534} Needs help\u3000\u{1F535} Done</p><a href="https://github.com/gabecodez/pipshift" target="_blank" rel="noopener">Source &amp; setup on GitHub \u2197</a>');let n=ye(Be,"Office design & upgrades \xB7 "+Zi[_o()].name,Fu,"row");n.insertAdjacentHTML("afterbegin",Co("design")),xt("h2").after(n);let t=tt("details","");tt("summary","Explore office items",t);let e=tt("div","",t);e.className="item-actions",ye(e,"Bulletin board",pc);for(let i of tc)ye(e,i,()=>{zt.close(),Pu(i)});n.after(t),rm&&t.after(rm(Be)),n.before(ye(Be,"Replay setup guide",vm,"row")),xt("#motion").checked=To,xt("#motion").onchange=i=>{To=i.target.checked,document.body.classList.toggle("still",To)},xt("#audio").checked=Cr,xt("#audio").onchange=()=>xt("#sound").click(),xt("#pauseRow").hidden=!!Rt,xt("#pause").checked=ln,xt("#pause").onchange=i=>ln=i.target.checked};function mc(n){if(n=de.retain(ct,n),JSON.stringify(n)===JSON.stringify(ct))return;let{departures:t,arrivals:e,updates:i}=jd(ct,n);for(let{agent:s}of t)Ci(s.name+" left the office.");t.length&&Qp(t),yu(e);for(let{agent:s,question:r}of i)r&&Ir(),Ci(s.name+" \xB7 "+T1(s)+(s.talkingTo?" \u2192 "+s.talkingTo:""));ct=n,un(),Pe?.()}async function Ii(n){let t=++n.seq;n.pending=!0;try{let e=await Ie(n,"agents");if(n!==Rt||n.seq!==t)return;n.status=n.local?"Local office":"Live office",n.hasUpgrades=!!e.upgrades,e.upgrades&&Er(e.upgrades),Ro(e.notes,!!n.loaded),n.loaded=!0,mc(e.roster)}catch{if(n!==Rt||n.seq!==t)return;n.status="Offline"}n.pending=!1,un(),xt(".briefing")&&Pe?.()}setInterval(()=>{Rt&&!Rt.pending&&Ii(Rt)},2500);xt("#connect").onclick=()=>{if(Rt){Qe(Rt.status,'<p></p><small></small><button class="primary">Return to demo</button>'),xt("section p").textContent=Rt.local?"Watching supported local harnesses. Detected sessions are read only.":Rt.url,xt("section small").textContent=Rt.status==="Offline"?"Showing last known data. Retrying\u2026":"Updates every 2.5 seconds.",xt("section button").onclick=()=>{um(),zt.close()};return}Qe("Connect agents",'<p>Run python3 bridge.py serve and open the local office to detect active local harnesses. Or connect here with your bridge token.</p><form><label>Bridge URL<input required type="url" value="http://127.0.0.1:8765"></label><label>Bridge token<input type="password" required autocomplete="off" placeholder="Only use a Pipshift token"></label><button class="primary">Connect</button><p role="alert"></p></form><a href="https://github.com/gabecodez/pipshift#start-your-office" target="_blank" rel="noopener">Bridge setup \u2197</a>');let n=xt("form"),t=xt("form button");n.onsubmit=async e=>{e.preventDefault(),t.disabled=!0;try{let i={url:Gd(n.elements[0].value),token:n.elements[1].value,status:"Live office",seq:0},s=await Ie(i,"agents");if(!n.isConnected||!zt.open)return;zt.close(),Rt=i,Qi=[],ct=[],Ls.clear(),de.clear(),hc(),ln=!1,i.hasUpgrades=!!s.upgrades,Er(s.upgrades??xc()),Ro(s.notes,!1),i.loaded=!0,mc(s.roster),un(),s.roster.length||si("Connected! Waiting for agents.")}catch(i){t.disabled=!1,xt("form p")?.replaceChildren("Could not connect. "+i.message)}}};if(!Te&&location.search!=="?demo"&&location.origin==="http://127.0.0.1:8765")Rt={local:!0,url:location.origin,status:"Local office",seq:0},ct=[],Qi=[],Ro([],!1),un(),Ii(Rt);else if(!Te){let n=ct.find(e=>e.name==="Pi"),t=location.hash.match(/^#wardrobe-(.+)$/)?.[1];location.hash==="#design"?Fu():location.hash==="#talk"?Ri(n.id):t&&Object.hasOwn(Ar,t)&&_m(n,Ar[t])}!Te&&!zt.open&&ap()&&vm();})();
