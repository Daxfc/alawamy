(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();var du={exports:{}},ba={},fu={exports:{}},ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yp;function e0(){if(yp)return ft;yp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.iterator;function y(k){return k===null||typeof k!="object"?null:(k=_&&k[_]||k["@@iterator"],typeof k=="function"?k:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,T={};function M(k,re,De){this.props=k,this.context=re,this.refs=T,this.updater=De||S}M.prototype.isReactComponent={},M.prototype.setState=function(k,re){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,re,"setState")},M.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function v(){}v.prototype=M.prototype;function L(k,re,De){this.props=k,this.context=re,this.refs=T,this.updater=De||S}var N=L.prototype=new v;N.constructor=L,w(N,M.prototype),N.isPureReactComponent=!0;var R=Array.isArray,q=Object.prototype.hasOwnProperty,F={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function H(k,re,De){var ee,fe={},Ee=null,_e=null;if(re!=null)for(ee in re.ref!==void 0&&(_e=re.ref),re.key!==void 0&&(Ee=""+re.key),re)q.call(re,ee)&&!U.hasOwnProperty(ee)&&(fe[ee]=re[ee]);var be=arguments.length-2;if(be===1)fe.children=De;else if(1<be){for(var Ie=Array(be),Qe=0;Qe<be;Qe++)Ie[Qe]=arguments[Qe+2];fe.children=Ie}if(k&&k.defaultProps)for(ee in be=k.defaultProps,be)fe[ee]===void 0&&(fe[ee]=be[ee]);return{$$typeof:s,type:k,key:Ee,ref:_e,props:fe,_owner:F.current}}function b(k,re){return{$$typeof:s,type:k.type,key:re,ref:k.ref,props:k.props,_owner:k._owner}}function A(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function B(k){var re={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(De){return re[De]})}var Z=/\/+/g;function J(k,re){return typeof k=="object"&&k!==null&&k.key!=null?B(""+k.key):re.toString(36)}function de(k,re,De,ee,fe){var Ee=typeof k;(Ee==="undefined"||Ee==="boolean")&&(k=null);var _e=!1;if(k===null)_e=!0;else switch(Ee){case"string":case"number":_e=!0;break;case"object":switch(k.$$typeof){case s:case e:_e=!0}}if(_e)return _e=k,fe=fe(_e),k=ee===""?"."+J(_e,0):ee,R(fe)?(De="",k!=null&&(De=k.replace(Z,"$&/")+"/"),de(fe,re,De,"",function(Qe){return Qe})):fe!=null&&(A(fe)&&(fe=b(fe,De+(!fe.key||_e&&_e.key===fe.key?"":(""+fe.key).replace(Z,"$&/")+"/")+k)),re.push(fe)),1;if(_e=0,ee=ee===""?".":ee+":",R(k))for(var be=0;be<k.length;be++){Ee=k[be];var Ie=ee+J(Ee,be);_e+=de(Ee,re,De,Ie,fe)}else if(Ie=y(k),typeof Ie=="function")for(k=Ie.call(k),be=0;!(Ee=k.next()).done;)Ee=Ee.value,Ie=ee+J(Ee,be++),_e+=de(Ee,re,De,Ie,fe);else if(Ee==="object")throw re=String(k),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return _e}function ue(k,re,De){if(k==null)return k;var ee=[],fe=0;return de(k,ee,"","",function(Ee){return re.call(De,Ee,fe++)}),ee}function oe(k){if(k._status===-1){var re=k._result;re=re(),re.then(function(De){(k._status===0||k._status===-1)&&(k._status=1,k._result=De)},function(De){(k._status===0||k._status===-1)&&(k._status=2,k._result=De)}),k._status===-1&&(k._status=0,k._result=re)}if(k._status===1)return k._result.default;throw k._result}var se={current:null},O={transition:null},ce={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:O,ReactCurrentOwner:F};function ae(){throw Error("act(...) is not supported in production builds of React.")}return ft.Children={map:ue,forEach:function(k,re,De){ue(k,function(){re.apply(this,arguments)},De)},count:function(k){var re=0;return ue(k,function(){re++}),re},toArray:function(k){return ue(k,function(re){return re})||[]},only:function(k){if(!A(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},ft.Component=M,ft.Fragment=n,ft.Profiler=o,ft.PureComponent=L,ft.StrictMode=r,ft.Suspense=h,ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ce,ft.act=ae,ft.cloneElement=function(k,re,De){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var ee=w({},k.props),fe=k.key,Ee=k.ref,_e=k._owner;if(re!=null){if(re.ref!==void 0&&(Ee=re.ref,_e=F.current),re.key!==void 0&&(fe=""+re.key),k.type&&k.type.defaultProps)var be=k.type.defaultProps;for(Ie in re)q.call(re,Ie)&&!U.hasOwnProperty(Ie)&&(ee[Ie]=re[Ie]===void 0&&be!==void 0?be[Ie]:re[Ie])}var Ie=arguments.length-2;if(Ie===1)ee.children=De;else if(1<Ie){be=Array(Ie);for(var Qe=0;Qe<Ie;Qe++)be[Qe]=arguments[Qe+2];ee.children=be}return{$$typeof:s,type:k.type,key:fe,ref:Ee,props:ee,_owner:_e}},ft.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:c,_context:k},k.Consumer=k},ft.createElement=H,ft.createFactory=function(k){var re=H.bind(null,k);return re.type=k,re},ft.createRef=function(){return{current:null}},ft.forwardRef=function(k){return{$$typeof:f,render:k}},ft.isValidElement=A,ft.lazy=function(k){return{$$typeof:x,_payload:{_status:-1,_result:k},_init:oe}},ft.memo=function(k,re){return{$$typeof:m,type:k,compare:re===void 0?null:re}},ft.startTransition=function(k){var re=O.transition;O.transition={};try{k()}finally{O.transition=re}},ft.unstable_act=ae,ft.useCallback=function(k,re){return se.current.useCallback(k,re)},ft.useContext=function(k){return se.current.useContext(k)},ft.useDebugValue=function(){},ft.useDeferredValue=function(k){return se.current.useDeferredValue(k)},ft.useEffect=function(k,re){return se.current.useEffect(k,re)},ft.useId=function(){return se.current.useId()},ft.useImperativeHandle=function(k,re,De){return se.current.useImperativeHandle(k,re,De)},ft.useInsertionEffect=function(k,re){return se.current.useInsertionEffect(k,re)},ft.useLayoutEffect=function(k,re){return se.current.useLayoutEffect(k,re)},ft.useMemo=function(k,re){return se.current.useMemo(k,re)},ft.useReducer=function(k,re,De){return se.current.useReducer(k,re,De)},ft.useRef=function(k){return se.current.useRef(k)},ft.useState=function(k){return se.current.useState(k)},ft.useSyncExternalStore=function(k,re,De){return se.current.useSyncExternalStore(k,re,De)},ft.useTransition=function(){return se.current.useTransition()},ft.version="18.3.1",ft}var Sp;function kd(){return Sp||(Sp=1,fu.exports=e0()),fu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mp;function t0(){if(Mp)return ba;Mp=1;var s=kd(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function u(f,h,m){var x,_={},y=null,S=null;m!==void 0&&(y=""+m),h.key!==void 0&&(y=""+h.key),h.ref!==void 0&&(S=h.ref);for(x in h)r.call(h,x)&&!c.hasOwnProperty(x)&&(_[x]=h[x]);if(f&&f.defaultProps)for(x in h=f.defaultProps,h)_[x]===void 0&&(_[x]=h[x]);return{$$typeof:e,type:f,key:y,ref:S,props:_,_owner:o.current}}return ba.Fragment=n,ba.jsx=u,ba.jsxs=u,ba}var Ep;function n0(){return Ep||(Ep=1,du.exports=t0()),du.exports}var g=n0(),Be=kd(),Yo={},hu={exports:{}},An={},pu={exports:{}},mu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wp;function i0(){return wp||(wp=1,(function(s){function e(O,ce){var ae=O.length;O.push(ce);e:for(;0<ae;){var k=ae-1>>>1,re=O[k];if(0<o(re,ce))O[k]=ce,O[ae]=re,ae=k;else break e}}function n(O){return O.length===0?null:O[0]}function r(O){if(O.length===0)return null;var ce=O[0],ae=O.pop();if(ae!==ce){O[0]=ae;e:for(var k=0,re=O.length,De=re>>>1;k<De;){var ee=2*(k+1)-1,fe=O[ee],Ee=ee+1,_e=O[Ee];if(0>o(fe,ae))Ee<re&&0>o(_e,fe)?(O[k]=_e,O[Ee]=ae,k=Ee):(O[k]=fe,O[ee]=ae,k=ee);else if(Ee<re&&0>o(_e,ae))O[k]=_e,O[Ee]=ae,k=Ee;else break e}}return ce}function o(O,ce){var ae=O.sortIndex-ce.sortIndex;return ae!==0?ae:O.id-ce.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var h=[],m=[],x=1,_=null,y=3,S=!1,w=!1,T=!1,M=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(O){for(var ce=n(m);ce!==null;){if(ce.callback===null)r(m);else if(ce.startTime<=O)r(m),ce.sortIndex=ce.expirationTime,e(h,ce);else break;ce=n(m)}}function R(O){if(T=!1,N(O),!w)if(n(h)!==null)w=!0,oe(q);else{var ce=n(m);ce!==null&&se(R,ce.startTime-O)}}function q(O,ce){w=!1,T&&(T=!1,v(H),H=-1),S=!0;var ae=y;try{for(N(ce),_=n(h);_!==null&&(!(_.expirationTime>ce)||O&&!B());){var k=_.callback;if(typeof k=="function"){_.callback=null,y=_.priorityLevel;var re=k(_.expirationTime<=ce);ce=s.unstable_now(),typeof re=="function"?_.callback=re:_===n(h)&&r(h),N(ce)}else r(h);_=n(h)}if(_!==null)var De=!0;else{var ee=n(m);ee!==null&&se(R,ee.startTime-ce),De=!1}return De}finally{_=null,y=ae,S=!1}}var F=!1,U=null,H=-1,b=5,A=-1;function B(){return!(s.unstable_now()-A<b)}function Z(){if(U!==null){var O=s.unstable_now();A=O;var ce=!0;try{ce=U(!0,O)}finally{ce?J():(F=!1,U=null)}}else F=!1}var J;if(typeof L=="function")J=function(){L(Z)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,ue=de.port2;de.port1.onmessage=Z,J=function(){ue.postMessage(null)}}else J=function(){M(Z,0)};function oe(O){U=O,F||(F=!0,J())}function se(O,ce){H=M(function(){O(s.unstable_now())},ce)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(O){O.callback=null},s.unstable_continueExecution=function(){w||S||(w=!0,oe(q))},s.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<O?Math.floor(1e3/O):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return n(h)},s.unstable_next=function(O){switch(y){case 1:case 2:case 3:var ce=3;break;default:ce=y}var ae=y;y=ce;try{return O()}finally{y=ae}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(O,ce){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var ae=y;y=O;try{return ce()}finally{y=ae}},s.unstable_scheduleCallback=function(O,ce,ae){var k=s.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?k+ae:k):ae=k,O){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=ae+re,O={id:x++,callback:ce,priorityLevel:O,startTime:ae,expirationTime:re,sortIndex:-1},ae>k?(O.sortIndex=ae,e(m,O),n(h)===null&&O===n(m)&&(T?(v(H),H=-1):T=!0,se(R,ae-k))):(O.sortIndex=re,e(h,O),w||S||(w=!0,oe(q))),O},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(O){var ce=y;return function(){var ae=y;y=ce;try{return O.apply(this,arguments)}finally{y=ae}}}})(mu)),mu}var Tp;function r0(){return Tp||(Tp=1,pu.exports=i0()),pu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bp;function s0(){if(bp)return An;bp=1;var s=kd(),e=r0();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(t,i){u(t,i),u(t+"Capture",i)}function u(t,i){for(o[t]=i,t=0;t<i.length;t++)r.add(i[t])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},_={};function y(t){return h.call(_,t)?!0:h.call(x,t)?!1:m.test(t)?_[t]=!0:(x[t]=!0,!1)}function S(t,i,a,l){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function w(t,i,a,l){if(i===null||typeof i>"u"||S(t,i,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(t,i,a,l,d,p,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=t,this.type=i,this.sanitizeURL=p,this.removeEmptyString=E}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){M[t]=new T(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];M[i]=new T(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){M[t]=new T(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){M[t]=new T(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){M[t]=new T(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){M[t]=new T(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){M[t]=new T(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){M[t]=new T(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){M[t]=new T(t,5,!1,t.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function L(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(v,L);M[i]=new T(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(v,L);M[i]=new T(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(v,L);M[i]=new T(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){M[t]=new T(t,1,!1,t.toLowerCase(),null,!1,!1)}),M.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){M[t]=new T(t,1,!1,t.toLowerCase(),null,!0,!0)});function N(t,i,a,l){var d=M.hasOwnProperty(i)?M[i]:null;(d!==null?d.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,d,l)&&(a=null),l||d===null?y(i)&&(a===null?t.removeAttribute(i):t.setAttribute(i,""+a)):d.mustUseProperty?t[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,l=d.attributeNamespace,a===null?t.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,l?t.setAttributeNS(l,i,a):t.setAttribute(i,a))))}var R=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,q=Symbol.for("react.element"),F=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),B=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),de=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),oe=Symbol.for("react.lazy"),se=Symbol.for("react.offscreen"),O=Symbol.iterator;function ce(t){return t===null||typeof t!="object"?null:(t=O&&t[O]||t["@@iterator"],typeof t=="function"?t:null)}var ae=Object.assign,k;function re(t){if(k===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+t}var De=!1;function ee(t,i){if(!t||De)return"";De=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(te){var l=te}Reflect.construct(t,[],i)}else{try{i.call()}catch(te){l=te}t.call(i.prototype)}else{try{throw Error()}catch(te){l=te}t()}}catch(te){if(te&&l&&typeof te.stack=="string"){for(var d=te.stack.split(`
`),p=l.stack.split(`
`),E=d.length-1,I=p.length-1;1<=E&&0<=I&&d[E]!==p[I];)I--;for(;1<=E&&0<=I;E--,I--)if(d[E]!==p[I]){if(E!==1||I!==1)do if(E--,I--,0>I||d[E]!==p[I]){var z=`
`+d[E].replace(" at new "," at ");return t.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",t.displayName)),z}while(1<=E&&0<=I);break}}}finally{De=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?re(t):""}function fe(t){switch(t.tag){case 5:return re(t.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return t=ee(t.type,!1),t;case 11:return t=ee(t.type.render,!1),t;case 1:return t=ee(t.type,!0),t;default:return""}}function Ee(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case U:return"Fragment";case F:return"Portal";case b:return"Profiler";case H:return"StrictMode";case J:return"Suspense";case de:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case B:return(t.displayName||"Context")+".Consumer";case A:return(t._context.displayName||"Context")+".Provider";case Z:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ue:return i=t.displayName||null,i!==null?i:Ee(t.type)||"Memo";case oe:i=t._payload,t=t._init;try{return Ee(t(i))}catch{}}return null}function _e(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===H?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function be(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ie(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Qe(t){var i=Ie(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),l=""+t[i];if(!t.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,p=a.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return d.call(this)},set:function(E){l=""+E,p.call(this,E)}}),Object.defineProperty(t,i,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(E){l=""+E},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Ct(t){t._valueTracker||(t._valueTracker=Qe(t))}function pt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return t&&(l=Ie(t)?t.checked?"true":"false":t.value),t=l,t!==a?(i.setValue(t),!0):!1}function Lt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function X(t,i){var a=i.checked;return ae({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function pn(t,i){var a=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;a=be(i.value!=null?i.value:a),t._wrapperState={initialChecked:l,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ht(t,i){i=i.checked,i!=null&&N(t,"checked",i,!1)}function ut(t,i){ht(t,i);var a=be(i.value),l=i.type;if(a!=null)l==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(l==="submit"||l==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?bt(t,i.type,a):i.hasOwnProperty("defaultValue")&&bt(t,i.type,be(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function $e(t,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,a||i===t.value||(t.value=i),t.defaultValue=i}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function bt(t,i,a){(i!=="number"||Lt(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var Ye=Array.isArray;function D(t,i,a,l){if(t=t.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<t.length;a++)d=i.hasOwnProperty("$"+t[a].value),t[a].selected!==d&&(t[a].selected=d),d&&l&&(t[a].defaultSelected=!0)}else{for(a=""+be(a),i=null,d=0;d<t.length;d++){if(t[d].value===a){t[d].selected=!0,l&&(t[d].defaultSelected=!0);return}i!==null||t[d].disabled||(i=t[d])}i!==null&&(i.selected=!0)}}function C(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return ae({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Q(t,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(n(92));if(Ye(a)){if(1<a.length)throw Error(n(93));a=a[0]}i=a}i==null&&(i=""),a=i}t._wrapperState={initialValue:be(a)}}function me(t,i){var a=be(i.value),l=be(i.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),i.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),l!=null&&(t.defaultValue=""+l)}function xe(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function he(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ge(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?he(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ae,Ue=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,l,d){MSApp.execUnsafeLocalFunction(function(){return t(i,a,l,d)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Ae=Ae||document.createElement("div"),Ae.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ae.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function ct(t,i){if(i){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=i;return}}t.textContent=i}var Se={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Fe=["Webkit","ms","Moz","O"];Object.keys(Se).forEach(function(t){Fe.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Se[i]=Se[t]})});function Je(t,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Se.hasOwnProperty(t)&&Se[t]?(""+i).trim():i+"px"}function et(t,i){t=t.style;for(var a in i)if(i.hasOwnProperty(a)){var l=a.indexOf("--")===0,d=Je(a,i[a],l);a==="float"&&(a="cssFloat"),l?t.setProperty(a,d):t[a]=d}}var Oe=ae({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function dt(t,i){if(i){if(Oe[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function rt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tt=null;function G(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ce=null,le=null,pe=null;function Ne(t){if(t=da(t)){if(typeof Ce!="function")throw Error(n(280));var i=t.stateNode;i&&(i=lo(i),Ce(t.stateNode,t.type,i))}}function Pe(t){le?pe?pe.push(t):pe=[t]:le=t}function st(){if(le){var t=le,i=pe;if(pe=le=null,Ne(t),i)for(t=0;t<i.length;t++)Ne(i[t])}}function It(t,i){return t(i)}function Xt(){}var vt=!1;function yn(t,i,a){if(vt)return t(i,a);vt=!0;try{return It(t,i,a)}finally{vt=!1,(le!==null||pe!==null)&&(Xt(),st())}}function mn(t,i){var a=t.stateNode;if(a===null)return null;var l=lo(a);if(l===null)return null;a=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,i,typeof a));return a}var Zr=!1;if(f)try{var Wi={};Object.defineProperty(Wi,"passive",{get:function(){Zr=!0}}),window.addEventListener("test",Wi,Wi),window.removeEventListener("test",Wi,Wi)}catch{Zr=!1}function Ei(t,i,a,l,d,p,E,I,z){var te=Array.prototype.slice.call(arguments,3);try{i.apply(a,te)}catch(ve){this.onError(ve)}}var wi=!1,Er=null,wr=!1,Xi=null,Va={onError:function(t){wi=!0,Er=t}};function Qr(t,i,a,l,d,p,E,I,z){wi=!1,Er=null,Ei.apply(Va,arguments)}function Ga(t,i,a,l,d,p,E,I,z){if(Qr.apply(this,arguments),wi){if(wi){var te=Er;wi=!1,Er=null}else throw Error(n(198));wr||(wr=!0,Xi=te)}}function hi(t){var i=t,a=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(a=i.return),t=i.return;while(t)}return i.tag===3?a:null}function ja(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function Wa(t){if(hi(t)!==t)throw Error(n(188))}function Dl(t){var i=t.alternate;if(!i){if(i=hi(t),i===null)throw Error(n(188));return i!==t?null:t}for(var a=t,l=i;;){var d=a.return;if(d===null)break;var p=d.alternate;if(p===null){if(l=d.return,l!==null){a=l;continue}break}if(d.child===p.child){for(p=d.child;p;){if(p===a)return Wa(d),t;if(p===l)return Wa(d),i;p=p.sibling}throw Error(n(188))}if(a.return!==l.return)a=d,l=p;else{for(var E=!1,I=d.child;I;){if(I===a){E=!0,a=d,l=p;break}if(I===l){E=!0,l=d,a=p;break}I=I.sibling}if(!E){for(I=p.child;I;){if(I===a){E=!0,a=p,l=d;break}if(I===l){E=!0,l=p,a=d;break}I=I.sibling}if(!E)throw Error(n(189))}}if(a.alternate!==l)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:i}function P(t){return t=Dl(t),t!==null?j(t):null}function j(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=j(t);if(i!==null)return i;t=t.sibling}return null}var ne=e.unstable_scheduleCallback,ie=e.unstable_cancelCallback,W=e.unstable_shouldYield,Te=e.unstable_requestPaint,Me=e.unstable_now,je=e.unstable_getCurrentPriorityLevel,He=e.unstable_ImmediatePriority,tt=e.unstable_UserBlockingPriority,it=e.unstable_NormalPriority,We=e.unstable_LowPriority,gt=e.unstable_IdlePriority,wt=null,mt=null;function an(t){if(mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(wt,t,void 0,(t.current.flags&128)===128)}catch{}}var at=Math.clz32?Math.clz32:St,qe=Math.log,Zn=Math.LN2;function St(t){return t>>>=0,t===0?32:31-(qe(t)/Zn|0)|0}var on=64,Qn=4194304;function qt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function pi(t,i){var a=t.pendingLanes;if(a===0)return 0;var l=0,d=t.suspendedLanes,p=t.pingedLanes,E=a&268435455;if(E!==0){var I=E&~d;I!==0?l=qt(I):(p&=E,p!==0&&(l=qt(p)))}else E=a&~d,E!==0?l=qt(E):p!==0&&(l=qt(p));if(l===0)return 0;if(i!==0&&i!==l&&(i&d)===0&&(d=l&-l,p=i&-i,d>=p||d===16&&(p&4194240)!==0))return i;if((l&4)!==0&&(l|=a&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=l;0<i;)a=31-at(i),d=1<<a,l|=t[a],i&=~d;return l}function Nt(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zn(t,i){for(var a=t.suspendedLanes,l=t.pingedLanes,d=t.expirationTimes,p=t.pendingLanes;0<p;){var E=31-at(p),I=1<<E,z=d[E];z===-1?((I&a)===0||(I&l)!==0)&&(d[E]=Nt(I,i)):z<=i&&(t.expiredLanes|=I),p&=~I}}function Ti(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function gn(){var t=on;return on<<=1,(on&4194240)===0&&(on=64),t}function Hn(t){for(var i=[],a=0;31>a;a++)i.push(t);return i}function Sn(t,i,a){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-at(i),t[i]=a}function Xa(t,i){var a=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var l=t.eventTimes;for(t=t.expirationTimes;0<a;){var d=31-at(a),p=1<<d;i[d]=0,l[d]=-1,t[d]=-1,a&=~p}}function Il(t,i){var a=t.entangledLanes|=i;for(t=t.entanglements;a;){var l=31-at(a),d=1<<l;d&i|t[l]&i&&(t[l]|=i),a&=~d}}var At=0;function Zd(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Qd,Ul,Jd,ef,tf,kl=!1,qa=[],qi=null,Yi=null,$i=null,$s=new Map,Ks=new Map,Ki=[],Mg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function nf(t,i){switch(t){case"focusin":case"focusout":qi=null;break;case"dragenter":case"dragleave":Yi=null;break;case"mouseover":case"mouseout":$i=null;break;case"pointerover":case"pointerout":$s.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ks.delete(i.pointerId)}}function Zs(t,i,a,l,d,p){return t===null||t.nativeEvent!==p?(t={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:p,targetContainers:[d]},i!==null&&(i=da(i),i!==null&&Ul(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),t)}function Eg(t,i,a,l,d){switch(i){case"focusin":return qi=Zs(qi,t,i,a,l,d),!0;case"dragenter":return Yi=Zs(Yi,t,i,a,l,d),!0;case"mouseover":return $i=Zs($i,t,i,a,l,d),!0;case"pointerover":var p=d.pointerId;return $s.set(p,Zs($s.get(p)||null,t,i,a,l,d)),!0;case"gotpointercapture":return p=d.pointerId,Ks.set(p,Zs(Ks.get(p)||null,t,i,a,l,d)),!0}return!1}function rf(t){var i=Tr(t.target);if(i!==null){var a=hi(i);if(a!==null){if(i=a.tag,i===13){if(i=ja(a),i!==null){t.blockedOn=i,tf(t.priority,function(){Jd(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ya(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var a=Ol(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);Tt=l,a.target.dispatchEvent(l),Tt=null}else return i=da(a),i!==null&&Ul(i),t.blockedOn=a,!1;i.shift()}return!0}function sf(t,i,a){Ya(t)&&a.delete(i)}function wg(){kl=!1,qi!==null&&Ya(qi)&&(qi=null),Yi!==null&&Ya(Yi)&&(Yi=null),$i!==null&&Ya($i)&&($i=null),$s.forEach(sf),Ks.forEach(sf)}function Qs(t,i){t.blockedOn===i&&(t.blockedOn=null,kl||(kl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,wg)))}function Js(t){function i(d){return Qs(d,t)}if(0<qa.length){Qs(qa[0],t);for(var a=1;a<qa.length;a++){var l=qa[a];l.blockedOn===t&&(l.blockedOn=null)}}for(qi!==null&&Qs(qi,t),Yi!==null&&Qs(Yi,t),$i!==null&&Qs($i,t),$s.forEach(i),Ks.forEach(i),a=0;a<Ki.length;a++)l=Ki[a],l.blockedOn===t&&(l.blockedOn=null);for(;0<Ki.length&&(a=Ki[0],a.blockedOn===null);)rf(a),a.blockedOn===null&&Ki.shift()}var Jr=R.ReactCurrentBatchConfig,$a=!0;function Tg(t,i,a,l){var d=At,p=Jr.transition;Jr.transition=null;try{At=1,Fl(t,i,a,l)}finally{At=d,Jr.transition=p}}function bg(t,i,a,l){var d=At,p=Jr.transition;Jr.transition=null;try{At=4,Fl(t,i,a,l)}finally{At=d,Jr.transition=p}}function Fl(t,i,a,l){if($a){var d=Ol(t,i,a,l);if(d===null)tc(t,i,l,Ka,a),nf(t,l);else if(Eg(d,t,i,a,l))l.stopPropagation();else if(nf(t,l),i&4&&-1<Mg.indexOf(t)){for(;d!==null;){var p=da(d);if(p!==null&&Qd(p),p=Ol(t,i,a,l),p===null&&tc(t,i,l,Ka,a),p===d)break;d=p}d!==null&&l.stopPropagation()}else tc(t,i,l,null,a)}}var Ka=null;function Ol(t,i,a,l){if(Ka=null,t=G(l),t=Tr(t),t!==null)if(i=hi(t),i===null)t=null;else if(a=i.tag,a===13){if(t=ja(i),t!==null)return t;t=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return Ka=t,null}function af(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(je()){case He:return 1;case tt:return 4;case it:case We:return 16;case gt:return 536870912;default:return 16}default:return 16}}var Zi=null,Bl=null,Za=null;function of(){if(Za)return Za;var t,i=Bl,a=i.length,l,d="value"in Zi?Zi.value:Zi.textContent,p=d.length;for(t=0;t<a&&i[t]===d[t];t++);var E=a-t;for(l=1;l<=E&&i[a-l]===d[p-l];l++);return Za=d.slice(t,1<l?1-l:void 0)}function Qa(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function Ja(){return!0}function lf(){return!1}function Ln(t){function i(a,l,d,p,E){this._reactName=a,this._targetInst=d,this.type=l,this.nativeEvent=p,this.target=E,this.currentTarget=null;for(var I in t)t.hasOwnProperty(I)&&(a=t[I],this[I]=a?a(p):p[I]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?Ja:lf,this.isPropagationStopped=lf,this}return ae(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ja)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ja)},persist:function(){},isPersistent:Ja}),i}var es={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zl=Ln(es),ea=ae({},es,{view:0,detail:0}),Ag=Ln(ea),Hl,Vl,ta,eo=ae({},ea,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ta&&(ta&&t.type==="mousemove"?(Hl=t.screenX-ta.screenX,Vl=t.screenY-ta.screenY):Vl=Hl=0,ta=t),Hl)},movementY:function(t){return"movementY"in t?t.movementY:Vl}}),cf=Ln(eo),Cg=ae({},eo,{dataTransfer:0}),Rg=Ln(Cg),Pg=ae({},ea,{relatedTarget:0}),Gl=Ln(Pg),Ng=ae({},es,{animationName:0,elapsedTime:0,pseudoElement:0}),Lg=Ln(Ng),Dg=ae({},es,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ig=Ln(Dg),Ug=ae({},es,{data:0}),uf=Ln(Ug),kg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Fg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Og={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bg(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=Og[t])?!!i[t]:!1}function jl(){return Bg}var zg=ae({},ea,{key:function(t){if(t.key){var i=kg[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=Qa(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Fg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jl,charCode:function(t){return t.type==="keypress"?Qa(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Qa(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Hg=Ln(zg),Vg=ae({},eo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),df=Ln(Vg),Gg=ae({},ea,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jl}),jg=Ln(Gg),Wg=ae({},es,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xg=Ln(Wg),qg=ae({},eo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Yg=Ln(qg),$g=[9,13,27,32],Wl=f&&"CompositionEvent"in window,na=null;f&&"documentMode"in document&&(na=document.documentMode);var Kg=f&&"TextEvent"in window&&!na,ff=f&&(!Wl||na&&8<na&&11>=na),hf=" ",pf=!1;function mf(t,i){switch(t){case"keyup":return $g.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ts=!1;function Zg(t,i){switch(t){case"compositionend":return gf(i);case"keypress":return i.which!==32?null:(pf=!0,hf);case"textInput":return t=i.data,t===hf&&pf?null:t;default:return null}}function Qg(t,i){if(ts)return t==="compositionend"||!Wl&&mf(t,i)?(t=of(),Za=Bl=Zi=null,ts=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return ff&&i.locale!=="ko"?null:i.data;default:return null}}var Jg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!Jg[t.type]:i==="textarea"}function vf(t,i,a,l){Pe(l),i=so(i,"onChange"),0<i.length&&(a=new zl("onChange","change",null,a,l),t.push({event:a,listeners:i}))}var ia=null,ra=null;function ex(t){kf(t,0)}function to(t){var i=as(t);if(pt(i))return t}function tx(t,i){if(t==="change")return i}var _f=!1;if(f){var Xl;if(f){var ql="oninput"in document;if(!ql){var yf=document.createElement("div");yf.setAttribute("oninput","return;"),ql=typeof yf.oninput=="function"}Xl=ql}else Xl=!1;_f=Xl&&(!document.documentMode||9<document.documentMode)}function Sf(){ia&&(ia.detachEvent("onpropertychange",Mf),ra=ia=null)}function Mf(t){if(t.propertyName==="value"&&to(ra)){var i=[];vf(i,ra,t,G(t)),yn(ex,i)}}function nx(t,i,a){t==="focusin"?(Sf(),ia=i,ra=a,ia.attachEvent("onpropertychange",Mf)):t==="focusout"&&Sf()}function ix(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return to(ra)}function rx(t,i){if(t==="click")return to(i)}function sx(t,i){if(t==="input"||t==="change")return to(i)}function ax(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var Jn=typeof Object.is=="function"?Object.is:ax;function sa(t,i){if(Jn(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var a=Object.keys(t),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var d=a[l];if(!h.call(i,d)||!Jn(t[d],i[d]))return!1}return!0}function Ef(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function wf(t,i){var a=Ef(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=i&&l>=i)return{node:a,offset:i-t};t=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Ef(a)}}function Tf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Tf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function bf(){for(var t=window,i=Lt();i instanceof t.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)t=i.contentWindow;else break;i=Lt(t.document)}return i}function Yl(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function ox(t){var i=bf(),a=t.focusedElem,l=t.selectionRange;if(i!==a&&a&&a.ownerDocument&&Tf(a.ownerDocument.documentElement,a)){if(l!==null&&Yl(a)){if(i=l.start,t=l.end,t===void 0&&(t=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(t,a.value.length);else if(t=(i=a.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var d=a.textContent.length,p=Math.min(l.start,d);l=l.end===void 0?p:Math.min(l.end,d),!t.extend&&p>l&&(d=l,l=p,p=d),d=wf(a,p);var E=wf(a,l);d&&E&&(t.rangeCount!==1||t.anchorNode!==d.node||t.anchorOffset!==d.offset||t.focusNode!==E.node||t.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),t.removeAllRanges(),p>l?(t.addRange(i),t.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),t.addRange(i)))}}for(i=[],t=a;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)t=i[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var lx=f&&"documentMode"in document&&11>=document.documentMode,ns=null,$l=null,aa=null,Kl=!1;function Af(t,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Kl||ns==null||ns!==Lt(l)||(l=ns,"selectionStart"in l&&Yl(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),aa&&sa(aa,l)||(aa=l,l=so($l,"onSelect"),0<l.length&&(i=new zl("onSelect","select",null,i,a),t.push({event:i,listeners:l}),i.target=ns)))}function no(t,i){var a={};return a[t.toLowerCase()]=i.toLowerCase(),a["Webkit"+t]="webkit"+i,a["Moz"+t]="moz"+i,a}var is={animationend:no("Animation","AnimationEnd"),animationiteration:no("Animation","AnimationIteration"),animationstart:no("Animation","AnimationStart"),transitionend:no("Transition","TransitionEnd")},Zl={},Cf={};f&&(Cf=document.createElement("div").style,"AnimationEvent"in window||(delete is.animationend.animation,delete is.animationiteration.animation,delete is.animationstart.animation),"TransitionEvent"in window||delete is.transitionend.transition);function io(t){if(Zl[t])return Zl[t];if(!is[t])return t;var i=is[t],a;for(a in i)if(i.hasOwnProperty(a)&&a in Cf)return Zl[t]=i[a];return t}var Rf=io("animationend"),Pf=io("animationiteration"),Nf=io("animationstart"),Lf=io("transitionend"),Df=new Map,If="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qi(t,i){Df.set(t,i),c(i,[t])}for(var Ql=0;Ql<If.length;Ql++){var Jl=If[Ql],cx=Jl.toLowerCase(),ux=Jl[0].toUpperCase()+Jl.slice(1);Qi(cx,"on"+ux)}Qi(Rf,"onAnimationEnd"),Qi(Pf,"onAnimationIteration"),Qi(Nf,"onAnimationStart"),Qi("dblclick","onDoubleClick"),Qi("focusin","onFocus"),Qi("focusout","onBlur"),Qi(Lf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dx=new Set("cancel close invalid load scroll toggle".split(" ").concat(oa));function Uf(t,i,a){var l=t.type||"unknown-event";t.currentTarget=a,Ga(l,i,void 0,t),t.currentTarget=null}function kf(t,i){i=(i&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],d=l.event;l=l.listeners;e:{var p=void 0;if(i)for(var E=l.length-1;0<=E;E--){var I=l[E],z=I.instance,te=I.currentTarget;if(I=I.listener,z!==p&&d.isPropagationStopped())break e;Uf(d,I,te),p=z}else for(E=0;E<l.length;E++){if(I=l[E],z=I.instance,te=I.currentTarget,I=I.listener,z!==p&&d.isPropagationStopped())break e;Uf(d,I,te),p=z}}}if(wr)throw t=Xi,wr=!1,Xi=null,t}function Ut(t,i){var a=i[oc];a===void 0&&(a=i[oc]=new Set);var l=t+"__bubble";a.has(l)||(Ff(i,t,2,!1),a.add(l))}function ec(t,i,a){var l=0;i&&(l|=4),Ff(a,t,l,i)}var ro="_reactListening"+Math.random().toString(36).slice(2);function la(t){if(!t[ro]){t[ro]=!0,r.forEach(function(a){a!=="selectionchange"&&(dx.has(a)||ec(a,!1,t),ec(a,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[ro]||(i[ro]=!0,ec("selectionchange",!1,i))}}function Ff(t,i,a,l){switch(af(i)){case 1:var d=Tg;break;case 4:d=bg;break;default:d=Fl}a=d.bind(null,i,a,t),d=void 0,!Zr||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),l?d!==void 0?t.addEventListener(i,a,{capture:!0,passive:d}):t.addEventListener(i,a,!0):d!==void 0?t.addEventListener(i,a,{passive:d}):t.addEventListener(i,a,!1)}function tc(t,i,a,l,d){var p=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var E=l.tag;if(E===3||E===4){var I=l.stateNode.containerInfo;if(I===d||I.nodeType===8&&I.parentNode===d)break;if(E===4)for(E=l.return;E!==null;){var z=E.tag;if((z===3||z===4)&&(z=E.stateNode.containerInfo,z===d||z.nodeType===8&&z.parentNode===d))return;E=E.return}for(;I!==null;){if(E=Tr(I),E===null)return;if(z=E.tag,z===5||z===6){l=p=E;continue e}I=I.parentNode}}l=l.return}yn(function(){var te=p,ve=G(a),ye=[];e:{var ge=Df.get(t);if(ge!==void 0){var Le=zl,ze=t;switch(t){case"keypress":if(Qa(a)===0)break e;case"keydown":case"keyup":Le=Hg;break;case"focusin":ze="focus",Le=Gl;break;case"focusout":ze="blur",Le=Gl;break;case"beforeblur":case"afterblur":Le=Gl;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Le=cf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Le=Rg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Le=jg;break;case Rf:case Pf:case Nf:Le=Lg;break;case Lf:Le=Xg;break;case"scroll":Le=Ag;break;case"wheel":Le=Yg;break;case"copy":case"cut":case"paste":Le=Ig;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Le=df}var Ve=(i&4)!==0,Vt=!Ve&&t==="scroll",$=Ve?ge!==null?ge+"Capture":null:ge;Ve=[];for(var V=te,K;V!==null;){K=V;var we=K.stateNode;if(K.tag===5&&we!==null&&(K=we,$!==null&&(we=mn(V,$),we!=null&&Ve.push(ca(V,we,K)))),Vt)break;V=V.return}0<Ve.length&&(ge=new Le(ge,ze,null,a,ve),ye.push({event:ge,listeners:Ve}))}}if((i&7)===0){e:{if(ge=t==="mouseover"||t==="pointerover",Le=t==="mouseout"||t==="pointerout",ge&&a!==Tt&&(ze=a.relatedTarget||a.fromElement)&&(Tr(ze)||ze[bi]))break e;if((Le||ge)&&(ge=ve.window===ve?ve:(ge=ve.ownerDocument)?ge.defaultView||ge.parentWindow:window,Le?(ze=a.relatedTarget||a.toElement,Le=te,ze=ze?Tr(ze):null,ze!==null&&(Vt=hi(ze),ze!==Vt||ze.tag!==5&&ze.tag!==6)&&(ze=null)):(Le=null,ze=te),Le!==ze)){if(Ve=cf,we="onMouseLeave",$="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Ve=df,we="onPointerLeave",$="onPointerEnter",V="pointer"),Vt=Le==null?ge:as(Le),K=ze==null?ge:as(ze),ge=new Ve(we,V+"leave",Le,a,ve),ge.target=Vt,ge.relatedTarget=K,we=null,Tr(ve)===te&&(Ve=new Ve($,V+"enter",ze,a,ve),Ve.target=K,Ve.relatedTarget=Vt,we=Ve),Vt=we,Le&&ze)t:{for(Ve=Le,$=ze,V=0,K=Ve;K;K=rs(K))V++;for(K=0,we=$;we;we=rs(we))K++;for(;0<V-K;)Ve=rs(Ve),V--;for(;0<K-V;)$=rs($),K--;for(;V--;){if(Ve===$||$!==null&&Ve===$.alternate)break t;Ve=rs(Ve),$=rs($)}Ve=null}else Ve=null;Le!==null&&Of(ye,ge,Le,Ve,!1),ze!==null&&Vt!==null&&Of(ye,Vt,ze,Ve,!0)}}e:{if(ge=te?as(te):window,Le=ge.nodeName&&ge.nodeName.toLowerCase(),Le==="select"||Le==="input"&&ge.type==="file")var Xe=tx;else if(xf(ge))if(_f)Xe=sx;else{Xe=ix;var Ke=nx}else(Le=ge.nodeName)&&Le.toLowerCase()==="input"&&(ge.type==="checkbox"||ge.type==="radio")&&(Xe=rx);if(Xe&&(Xe=Xe(t,te))){vf(ye,Xe,a,ve);break e}Ke&&Ke(t,ge,te),t==="focusout"&&(Ke=ge._wrapperState)&&Ke.controlled&&ge.type==="number"&&bt(ge,"number",ge.value)}switch(Ke=te?as(te):window,t){case"focusin":(xf(Ke)||Ke.contentEditable==="true")&&(ns=Ke,$l=te,aa=null);break;case"focusout":aa=$l=ns=null;break;case"mousedown":Kl=!0;break;case"contextmenu":case"mouseup":case"dragend":Kl=!1,Af(ye,a,ve);break;case"selectionchange":if(lx)break;case"keydown":case"keyup":Af(ye,a,ve)}var Ze;if(Wl)e:{switch(t){case"compositionstart":var nt="onCompositionStart";break e;case"compositionend":nt="onCompositionEnd";break e;case"compositionupdate":nt="onCompositionUpdate";break e}nt=void 0}else ts?mf(t,a)&&(nt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(nt="onCompositionStart");nt&&(ff&&a.locale!=="ko"&&(ts||nt!=="onCompositionStart"?nt==="onCompositionEnd"&&ts&&(Ze=of()):(Zi=ve,Bl="value"in Zi?Zi.value:Zi.textContent,ts=!0)),Ke=so(te,nt),0<Ke.length&&(nt=new uf(nt,t,null,a,ve),ye.push({event:nt,listeners:Ke}),Ze?nt.data=Ze:(Ze=gf(a),Ze!==null&&(nt.data=Ze)))),(Ze=Kg?Zg(t,a):Qg(t,a))&&(te=so(te,"onBeforeInput"),0<te.length&&(ve=new uf("onBeforeInput","beforeinput",null,a,ve),ye.push({event:ve,listeners:te}),ve.data=Ze))}kf(ye,i)})}function ca(t,i,a){return{instance:t,listener:i,currentTarget:a}}function so(t,i){for(var a=i+"Capture",l=[];t!==null;){var d=t,p=d.stateNode;d.tag===5&&p!==null&&(d=p,p=mn(t,a),p!=null&&l.unshift(ca(t,p,d)),p=mn(t,i),p!=null&&l.push(ca(t,p,d))),t=t.return}return l}function rs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Of(t,i,a,l,d){for(var p=i._reactName,E=[];a!==null&&a!==l;){var I=a,z=I.alternate,te=I.stateNode;if(z!==null&&z===l)break;I.tag===5&&te!==null&&(I=te,d?(z=mn(a,p),z!=null&&E.unshift(ca(a,z,I))):d||(z=mn(a,p),z!=null&&E.push(ca(a,z,I)))),a=a.return}E.length!==0&&t.push({event:i,listeners:E})}var fx=/\r\n?/g,hx=/\u0000|\uFFFD/g;function Bf(t){return(typeof t=="string"?t:""+t).replace(fx,`
`).replace(hx,"")}function ao(t,i,a){if(i=Bf(i),Bf(t)!==i&&a)throw Error(n(425))}function oo(){}var nc=null,ic=null;function rc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var sc=typeof setTimeout=="function"?setTimeout:void 0,px=typeof clearTimeout=="function"?clearTimeout:void 0,zf=typeof Promise=="function"?Promise:void 0,mx=typeof queueMicrotask=="function"?queueMicrotask:typeof zf<"u"?function(t){return zf.resolve(null).then(t).catch(gx)}:sc;function gx(t){setTimeout(function(){throw t})}function ac(t,i){var a=i,l=0;do{var d=a.nextSibling;if(t.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(l===0){t.removeChild(d),Js(i);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=d}while(a);Js(i)}function Ji(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function Hf(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return t;i--}else a==="/$"&&i++}t=t.previousSibling}return null}var ss=Math.random().toString(36).slice(2),mi="__reactFiber$"+ss,ua="__reactProps$"+ss,bi="__reactContainer$"+ss,oc="__reactEvents$"+ss,xx="__reactListeners$"+ss,vx="__reactHandles$"+ss;function Tr(t){var i=t[mi];if(i)return i;for(var a=t.parentNode;a;){if(i=a[bi]||a[mi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(t=Hf(t);t!==null;){if(a=t[mi])return a;t=Hf(t)}return i}t=a,a=t.parentNode}return null}function da(t){return t=t[mi]||t[bi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function as(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function lo(t){return t[ua]||null}var lc=[],os=-1;function er(t){return{current:t}}function kt(t){0>os||(t.current=lc[os],lc[os]=null,os--)}function Dt(t,i){os++,lc[os]=t.current,t.current=i}var tr={},ln=er(tr),Mn=er(!1),br=tr;function ls(t,i){var a=t.type.contextTypes;if(!a)return tr;var l=t.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var d={},p;for(p in a)d[p]=i[p];return l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=d),d}function En(t){return t=t.childContextTypes,t!=null}function co(){kt(Mn),kt(ln)}function Vf(t,i,a){if(ln.current!==tr)throw Error(n(168));Dt(ln,i),Dt(Mn,a)}function Gf(t,i,a){var l=t.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var d in l)if(!(d in i))throw Error(n(108,_e(t)||"Unknown",d));return ae({},a,l)}function uo(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||tr,br=ln.current,Dt(ln,t),Dt(Mn,Mn.current),!0}function jf(t,i,a){var l=t.stateNode;if(!l)throw Error(n(169));a?(t=Gf(t,i,br),l.__reactInternalMemoizedMergedChildContext=t,kt(Mn),kt(ln),Dt(ln,t)):kt(Mn),Dt(Mn,a)}var Ai=null,fo=!1,cc=!1;function Wf(t){Ai===null?Ai=[t]:Ai.push(t)}function _x(t){fo=!0,Wf(t)}function nr(){if(!cc&&Ai!==null){cc=!0;var t=0,i=At;try{var a=Ai;for(At=1;t<a.length;t++){var l=a[t];do l=l(!0);while(l!==null)}Ai=null,fo=!1}catch(d){throw Ai!==null&&(Ai=Ai.slice(t+1)),ne(He,nr),d}finally{At=i,cc=!1}}return null}var cs=[],us=0,ho=null,po=0,Vn=[],Gn=0,Ar=null,Ci=1,Ri="";function Cr(t,i){cs[us++]=po,cs[us++]=ho,ho=t,po=i}function Xf(t,i,a){Vn[Gn++]=Ci,Vn[Gn++]=Ri,Vn[Gn++]=Ar,Ar=t;var l=Ci;t=Ri;var d=32-at(l)-1;l&=~(1<<d),a+=1;var p=32-at(i)+d;if(30<p){var E=d-d%5;p=(l&(1<<E)-1).toString(32),l>>=E,d-=E,Ci=1<<32-at(i)+d|a<<d|l,Ri=p+t}else Ci=1<<p|a<<d|l,Ri=t}function uc(t){t.return!==null&&(Cr(t,1),Xf(t,1,0))}function dc(t){for(;t===ho;)ho=cs[--us],cs[us]=null,po=cs[--us],cs[us]=null;for(;t===Ar;)Ar=Vn[--Gn],Vn[Gn]=null,Ri=Vn[--Gn],Vn[Gn]=null,Ci=Vn[--Gn],Vn[Gn]=null}var Dn=null,In=null,Ft=!1,ei=null;function qf(t,i){var a=qn(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=t,i=t.deletions,i===null?(t.deletions=[a],t.flags|=16):i.push(a)}function Yf(t,i){switch(t.tag){case 5:var a=t.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Dn=t,In=Ji(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Dn=t,In=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Ar!==null?{id:Ci,overflow:Ri}:null,t.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=qn(18,null,null,0),a.stateNode=i,a.return=t,t.child=a,Dn=t,In=null,!0):!1;default:return!1}}function fc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function hc(t){if(Ft){var i=In;if(i){var a=i;if(!Yf(t,i)){if(fc(t))throw Error(n(418));i=Ji(a.nextSibling);var l=Dn;i&&Yf(t,i)?qf(l,a):(t.flags=t.flags&-4097|2,Ft=!1,Dn=t)}}else{if(fc(t))throw Error(n(418));t.flags=t.flags&-4097|2,Ft=!1,Dn=t}}}function $f(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Dn=t}function mo(t){if(t!==Dn)return!1;if(!Ft)return $f(t),Ft=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!rc(t.type,t.memoizedProps)),i&&(i=In)){if(fc(t))throw Kf(),Error(n(418));for(;i;)qf(t,i),i=Ji(i.nextSibling)}if($f(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(i===0){In=Ji(t.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}t=t.nextSibling}In=null}}else In=Dn?Ji(t.stateNode.nextSibling):null;return!0}function Kf(){for(var t=In;t;)t=Ji(t.nextSibling)}function ds(){In=Dn=null,Ft=!1}function pc(t){ei===null?ei=[t]:ei.push(t)}var yx=R.ReactCurrentBatchConfig;function fa(t,i,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var l=a.stateNode}if(!l)throw Error(n(147,t));var d=l,p=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(E){var I=d.refs;E===null?delete I[p]:I[p]=E},i._stringRef=p,i)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function go(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function Zf(t){var i=t._init;return i(t._payload)}function Qf(t){function i($,V){if(t){var K=$.deletions;K===null?($.deletions=[V],$.flags|=16):K.push(V)}}function a($,V){if(!t)return null;for(;V!==null;)i($,V),V=V.sibling;return null}function l($,V){for($=new Map;V!==null;)V.key!==null?$.set(V.key,V):$.set(V.index,V),V=V.sibling;return $}function d($,V){return $=ur($,V),$.index=0,$.sibling=null,$}function p($,V,K){return $.index=K,t?(K=$.alternate,K!==null?(K=K.index,K<V?($.flags|=2,V):K):($.flags|=2,V)):($.flags|=1048576,V)}function E($){return t&&$.alternate===null&&($.flags|=2),$}function I($,V,K,we){return V===null||V.tag!==6?(V=su(K,$.mode,we),V.return=$,V):(V=d(V,K),V.return=$,V)}function z($,V,K,we){var Xe=K.type;return Xe===U?ve($,V,K.props.children,we,K.key):V!==null&&(V.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===oe&&Zf(Xe)===V.type)?(we=d(V,K.props),we.ref=fa($,V,K),we.return=$,we):(we=zo(K.type,K.key,K.props,null,$.mode,we),we.ref=fa($,V,K),we.return=$,we)}function te($,V,K,we){return V===null||V.tag!==4||V.stateNode.containerInfo!==K.containerInfo||V.stateNode.implementation!==K.implementation?(V=au(K,$.mode,we),V.return=$,V):(V=d(V,K.children||[]),V.return=$,V)}function ve($,V,K,we,Xe){return V===null||V.tag!==7?(V=kr(K,$.mode,we,Xe),V.return=$,V):(V=d(V,K),V.return=$,V)}function ye($,V,K){if(typeof V=="string"&&V!==""||typeof V=="number")return V=su(""+V,$.mode,K),V.return=$,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case q:return K=zo(V.type,V.key,V.props,null,$.mode,K),K.ref=fa($,null,V),K.return=$,K;case F:return V=au(V,$.mode,K),V.return=$,V;case oe:var we=V._init;return ye($,we(V._payload),K)}if(Ye(V)||ce(V))return V=kr(V,$.mode,K,null),V.return=$,V;go($,V)}return null}function ge($,V,K,we){var Xe=V!==null?V.key:null;if(typeof K=="string"&&K!==""||typeof K=="number")return Xe!==null?null:I($,V,""+K,we);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case q:return K.key===Xe?z($,V,K,we):null;case F:return K.key===Xe?te($,V,K,we):null;case oe:return Xe=K._init,ge($,V,Xe(K._payload),we)}if(Ye(K)||ce(K))return Xe!==null?null:ve($,V,K,we,null);go($,K)}return null}function Le($,V,K,we,Xe){if(typeof we=="string"&&we!==""||typeof we=="number")return $=$.get(K)||null,I(V,$,""+we,Xe);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case q:return $=$.get(we.key===null?K:we.key)||null,z(V,$,we,Xe);case F:return $=$.get(we.key===null?K:we.key)||null,te(V,$,we,Xe);case oe:var Ke=we._init;return Le($,V,K,Ke(we._payload),Xe)}if(Ye(we)||ce(we))return $=$.get(K)||null,ve(V,$,we,Xe,null);go(V,we)}return null}function ze($,V,K,we){for(var Xe=null,Ke=null,Ze=V,nt=V=0,en=null;Ze!==null&&nt<K.length;nt++){Ze.index>nt?(en=Ze,Ze=null):en=Ze.sibling;var Mt=ge($,Ze,K[nt],we);if(Mt===null){Ze===null&&(Ze=en);break}t&&Ze&&Mt.alternate===null&&i($,Ze),V=p(Mt,V,nt),Ke===null?Xe=Mt:Ke.sibling=Mt,Ke=Mt,Ze=en}if(nt===K.length)return a($,Ze),Ft&&Cr($,nt),Xe;if(Ze===null){for(;nt<K.length;nt++)Ze=ye($,K[nt],we),Ze!==null&&(V=p(Ze,V,nt),Ke===null?Xe=Ze:Ke.sibling=Ze,Ke=Ze);return Ft&&Cr($,nt),Xe}for(Ze=l($,Ze);nt<K.length;nt++)en=Le(Ze,$,nt,K[nt],we),en!==null&&(t&&en.alternate!==null&&Ze.delete(en.key===null?nt:en.key),V=p(en,V,nt),Ke===null?Xe=en:Ke.sibling=en,Ke=en);return t&&Ze.forEach(function(dr){return i($,dr)}),Ft&&Cr($,nt),Xe}function Ve($,V,K,we){var Xe=ce(K);if(typeof Xe!="function")throw Error(n(150));if(K=Xe.call(K),K==null)throw Error(n(151));for(var Ke=Xe=null,Ze=V,nt=V=0,en=null,Mt=K.next();Ze!==null&&!Mt.done;nt++,Mt=K.next()){Ze.index>nt?(en=Ze,Ze=null):en=Ze.sibling;var dr=ge($,Ze,Mt.value,we);if(dr===null){Ze===null&&(Ze=en);break}t&&Ze&&dr.alternate===null&&i($,Ze),V=p(dr,V,nt),Ke===null?Xe=dr:Ke.sibling=dr,Ke=dr,Ze=en}if(Mt.done)return a($,Ze),Ft&&Cr($,nt),Xe;if(Ze===null){for(;!Mt.done;nt++,Mt=K.next())Mt=ye($,Mt.value,we),Mt!==null&&(V=p(Mt,V,nt),Ke===null?Xe=Mt:Ke.sibling=Mt,Ke=Mt);return Ft&&Cr($,nt),Xe}for(Ze=l($,Ze);!Mt.done;nt++,Mt=K.next())Mt=Le(Ze,$,nt,Mt.value,we),Mt!==null&&(t&&Mt.alternate!==null&&Ze.delete(Mt.key===null?nt:Mt.key),V=p(Mt,V,nt),Ke===null?Xe=Mt:Ke.sibling=Mt,Ke=Mt);return t&&Ze.forEach(function(Jx){return i($,Jx)}),Ft&&Cr($,nt),Xe}function Vt($,V,K,we){if(typeof K=="object"&&K!==null&&K.type===U&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case q:e:{for(var Xe=K.key,Ke=V;Ke!==null;){if(Ke.key===Xe){if(Xe=K.type,Xe===U){if(Ke.tag===7){a($,Ke.sibling),V=d(Ke,K.props.children),V.return=$,$=V;break e}}else if(Ke.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===oe&&Zf(Xe)===Ke.type){a($,Ke.sibling),V=d(Ke,K.props),V.ref=fa($,Ke,K),V.return=$,$=V;break e}a($,Ke);break}else i($,Ke);Ke=Ke.sibling}K.type===U?(V=kr(K.props.children,$.mode,we,K.key),V.return=$,$=V):(we=zo(K.type,K.key,K.props,null,$.mode,we),we.ref=fa($,V,K),we.return=$,$=we)}return E($);case F:e:{for(Ke=K.key;V!==null;){if(V.key===Ke)if(V.tag===4&&V.stateNode.containerInfo===K.containerInfo&&V.stateNode.implementation===K.implementation){a($,V.sibling),V=d(V,K.children||[]),V.return=$,$=V;break e}else{a($,V);break}else i($,V);V=V.sibling}V=au(K,$.mode,we),V.return=$,$=V}return E($);case oe:return Ke=K._init,Vt($,V,Ke(K._payload),we)}if(Ye(K))return ze($,V,K,we);if(ce(K))return Ve($,V,K,we);go($,K)}return typeof K=="string"&&K!==""||typeof K=="number"?(K=""+K,V!==null&&V.tag===6?(a($,V.sibling),V=d(V,K),V.return=$,$=V):(a($,V),V=su(K,$.mode,we),V.return=$,$=V),E($)):a($,V)}return Vt}var fs=Qf(!0),Jf=Qf(!1),xo=er(null),vo=null,hs=null,mc=null;function gc(){mc=hs=vo=null}function xc(t){var i=xo.current;kt(xo),t._currentValue=i}function vc(t,i,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===a)break;t=t.return}}function ps(t,i){vo=t,mc=hs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(wn=!0),t.firstContext=null)}function jn(t){var i=t._currentValue;if(mc!==t)if(t={context:t,memoizedValue:i,next:null},hs===null){if(vo===null)throw Error(n(308));hs=t,vo.dependencies={lanes:0,firstContext:t}}else hs=hs.next=t;return i}var Rr=null;function _c(t){Rr===null?Rr=[t]:Rr.push(t)}function eh(t,i,a,l){var d=i.interleaved;return d===null?(a.next=a,_c(i)):(a.next=d.next,d.next=a),i.interleaved=a,Pi(t,l)}function Pi(t,i){t.lanes|=i;var a=t.alternate;for(a!==null&&(a.lanes|=i),a=t,t=t.return;t!==null;)t.childLanes|=i,a=t.alternate,a!==null&&(a.childLanes|=i),a=t,t=t.return;return a.tag===3?a.stateNode:null}var ir=!1;function yc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function th(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ni(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function rr(t,i,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(_t&2)!==0){var d=l.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),l.pending=i,Pi(t,a)}return d=l.interleaved,d===null?(i.next=i,_c(l)):(i.next=d.next,d.next=i),l.interleaved=i,Pi(t,a)}function _o(t,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var l=i.lanes;l&=t.pendingLanes,a|=l,i.lanes=a,Il(t,a)}}function nh(t,i){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var d=null,p=null;if(a=a.firstBaseUpdate,a!==null){do{var E={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};p===null?d=p=E:p=p.next=E,a=a.next}while(a!==null);p===null?d=p=i:p=p.next=i}else d=p=i;a={baseState:l.baseState,firstBaseUpdate:d,lastBaseUpdate:p,shared:l.shared,effects:l.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=i:t.next=i,a.lastBaseUpdate=i}function yo(t,i,a,l){var d=t.updateQueue;ir=!1;var p=d.firstBaseUpdate,E=d.lastBaseUpdate,I=d.shared.pending;if(I!==null){d.shared.pending=null;var z=I,te=z.next;z.next=null,E===null?p=te:E.next=te,E=z;var ve=t.alternate;ve!==null&&(ve=ve.updateQueue,I=ve.lastBaseUpdate,I!==E&&(I===null?ve.firstBaseUpdate=te:I.next=te,ve.lastBaseUpdate=z))}if(p!==null){var ye=d.baseState;E=0,ve=te=z=null,I=p;do{var ge=I.lane,Le=I.eventTime;if((l&ge)===ge){ve!==null&&(ve=ve.next={eventTime:Le,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var ze=t,Ve=I;switch(ge=i,Le=a,Ve.tag){case 1:if(ze=Ve.payload,typeof ze=="function"){ye=ze.call(Le,ye,ge);break e}ye=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=Ve.payload,ge=typeof ze=="function"?ze.call(Le,ye,ge):ze,ge==null)break e;ye=ae({},ye,ge);break e;case 2:ir=!0}}I.callback!==null&&I.lane!==0&&(t.flags|=64,ge=d.effects,ge===null?d.effects=[I]:ge.push(I))}else Le={eventTime:Le,lane:ge,tag:I.tag,payload:I.payload,callback:I.callback,next:null},ve===null?(te=ve=Le,z=ye):ve=ve.next=Le,E|=ge;if(I=I.next,I===null){if(I=d.shared.pending,I===null)break;ge=I,I=ge.next,ge.next=null,d.lastBaseUpdate=ge,d.shared.pending=null}}while(!0);if(ve===null&&(z=ye),d.baseState=z,d.firstBaseUpdate=te,d.lastBaseUpdate=ve,i=d.shared.interleaved,i!==null){d=i;do E|=d.lane,d=d.next;while(d!==i)}else p===null&&(d.shared.lanes=0);Lr|=E,t.lanes=E,t.memoizedState=ye}}function ih(t,i,a){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var l=t[i],d=l.callback;if(d!==null){if(l.callback=null,l=a,typeof d!="function")throw Error(n(191,d));d.call(l)}}}var ha={},gi=er(ha),pa=er(ha),ma=er(ha);function Pr(t){if(t===ha)throw Error(n(174));return t}function Sc(t,i){switch(Dt(ma,i),Dt(pa,t),Dt(gi,ha),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ge(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Ge(i,t)}kt(gi),Dt(gi,i)}function ms(){kt(gi),kt(pa),kt(ma)}function rh(t){Pr(ma.current);var i=Pr(gi.current),a=Ge(i,t.type);i!==a&&(Dt(pa,t),Dt(gi,a))}function Mc(t){pa.current===t&&(kt(gi),kt(pa))}var Bt=er(0);function So(t){for(var i=t;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ec=[];function wc(){for(var t=0;t<Ec.length;t++)Ec[t]._workInProgressVersionPrimary=null;Ec.length=0}var Mo=R.ReactCurrentDispatcher,Tc=R.ReactCurrentBatchConfig,Nr=0,zt=null,Yt=null,Qt=null,Eo=!1,ga=!1,xa=0,Sx=0;function cn(){throw Error(n(321))}function bc(t,i){if(i===null)return!1;for(var a=0;a<i.length&&a<t.length;a++)if(!Jn(t[a],i[a]))return!1;return!0}function Ac(t,i,a,l,d,p){if(Nr=p,zt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Mo.current=t===null||t.memoizedState===null?Tx:bx,t=a(l,d),ga){p=0;do{if(ga=!1,xa=0,25<=p)throw Error(n(301));p+=1,Qt=Yt=null,i.updateQueue=null,Mo.current=Ax,t=a(l,d)}while(ga)}if(Mo.current=bo,i=Yt!==null&&Yt.next!==null,Nr=0,Qt=Yt=zt=null,Eo=!1,i)throw Error(n(300));return t}function Cc(){var t=xa!==0;return xa=0,t}function xi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qt===null?zt.memoizedState=Qt=t:Qt=Qt.next=t,Qt}function Wn(){if(Yt===null){var t=zt.alternate;t=t!==null?t.memoizedState:null}else t=Yt.next;var i=Qt===null?zt.memoizedState:Qt.next;if(i!==null)Qt=i,Yt=t;else{if(t===null)throw Error(n(310));Yt=t,t={memoizedState:Yt.memoizedState,baseState:Yt.baseState,baseQueue:Yt.baseQueue,queue:Yt.queue,next:null},Qt===null?zt.memoizedState=Qt=t:Qt=Qt.next=t}return Qt}function va(t,i){return typeof i=="function"?i(t):i}function Rc(t){var i=Wn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var l=Yt,d=l.baseQueue,p=a.pending;if(p!==null){if(d!==null){var E=d.next;d.next=p.next,p.next=E}l.baseQueue=d=p,a.pending=null}if(d!==null){p=d.next,l=l.baseState;var I=E=null,z=null,te=p;do{var ve=te.lane;if((Nr&ve)===ve)z!==null&&(z=z.next={lane:0,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),l=te.hasEagerState?te.eagerState:t(l,te.action);else{var ye={lane:ve,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null};z===null?(I=z=ye,E=l):z=z.next=ye,zt.lanes|=ve,Lr|=ve}te=te.next}while(te!==null&&te!==p);z===null?E=l:z.next=I,Jn(l,i.memoizedState)||(wn=!0),i.memoizedState=l,i.baseState=E,i.baseQueue=z,a.lastRenderedState=l}if(t=a.interleaved,t!==null){d=t;do p=d.lane,zt.lanes|=p,Lr|=p,d=d.next;while(d!==t)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Pc(t){var i=Wn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var l=a.dispatch,d=a.pending,p=i.memoizedState;if(d!==null){a.pending=null;var E=d=d.next;do p=t(p,E.action),E=E.next;while(E!==d);Jn(p,i.memoizedState)||(wn=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),a.lastRenderedState=p}return[p,l]}function sh(){}function ah(t,i){var a=zt,l=Wn(),d=i(),p=!Jn(l.memoizedState,d);if(p&&(l.memoizedState=d,wn=!0),l=l.queue,Nc(ch.bind(null,a,l,t),[t]),l.getSnapshot!==i||p||Qt!==null&&Qt.memoizedState.tag&1){if(a.flags|=2048,_a(9,lh.bind(null,a,l,d,i),void 0,null),Jt===null)throw Error(n(349));(Nr&30)!==0||oh(a,i,d)}return d}function oh(t,i,a){t.flags|=16384,t={getSnapshot:i,value:a},i=zt.updateQueue,i===null?(i={lastEffect:null,stores:null},zt.updateQueue=i,i.stores=[t]):(a=i.stores,a===null?i.stores=[t]:a.push(t))}function lh(t,i,a,l){i.value=a,i.getSnapshot=l,uh(i)&&dh(t)}function ch(t,i,a){return a(function(){uh(i)&&dh(t)})}function uh(t){var i=t.getSnapshot;t=t.value;try{var a=i();return!Jn(t,a)}catch{return!0}}function dh(t){var i=Pi(t,1);i!==null&&ri(i,t,1,-1)}function fh(t){var i=xi();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:t},i.queue=t,t=t.dispatch=wx.bind(null,zt,t),[i.memoizedState,t]}function _a(t,i,a,l){return t={tag:t,create:i,destroy:a,deps:l,next:null},i=zt.updateQueue,i===null?(i={lastEffect:null,stores:null},zt.updateQueue=i,i.lastEffect=t.next=t):(a=i.lastEffect,a===null?i.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,i.lastEffect=t)),t}function hh(){return Wn().memoizedState}function wo(t,i,a,l){var d=xi();zt.flags|=t,d.memoizedState=_a(1|i,a,void 0,l===void 0?null:l)}function To(t,i,a,l){var d=Wn();l=l===void 0?null:l;var p=void 0;if(Yt!==null){var E=Yt.memoizedState;if(p=E.destroy,l!==null&&bc(l,E.deps)){d.memoizedState=_a(i,a,p,l);return}}zt.flags|=t,d.memoizedState=_a(1|i,a,p,l)}function ph(t,i){return wo(8390656,8,t,i)}function Nc(t,i){return To(2048,8,t,i)}function mh(t,i){return To(4,2,t,i)}function gh(t,i){return To(4,4,t,i)}function xh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function vh(t,i,a){return a=a!=null?a.concat([t]):null,To(4,4,xh.bind(null,i,t),a)}function Lc(){}function _h(t,i){var a=Wn();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&bc(i,l[1])?l[0]:(a.memoizedState=[t,i],t)}function yh(t,i){var a=Wn();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&bc(i,l[1])?l[0]:(t=t(),a.memoizedState=[t,i],t)}function Sh(t,i,a){return(Nr&21)===0?(t.baseState&&(t.baseState=!1,wn=!0),t.memoizedState=a):(Jn(a,i)||(a=gn(),zt.lanes|=a,Lr|=a,t.baseState=!0),i)}function Mx(t,i){var a=At;At=a!==0&&4>a?a:4,t(!0);var l=Tc.transition;Tc.transition={};try{t(!1),i()}finally{At=a,Tc.transition=l}}function Mh(){return Wn().memoizedState}function Ex(t,i,a){var l=lr(t);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},Eh(t))wh(i,a);else if(a=eh(t,i,a,l),a!==null){var d=vn();ri(a,t,l,d),Th(a,i,l)}}function wx(t,i,a){var l=lr(t),d={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(Eh(t))wh(i,d);else{var p=t.alternate;if(t.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var E=i.lastRenderedState,I=p(E,a);if(d.hasEagerState=!0,d.eagerState=I,Jn(I,E)){var z=i.interleaved;z===null?(d.next=d,_c(i)):(d.next=z.next,z.next=d),i.interleaved=d;return}}catch{}finally{}a=eh(t,i,d,l),a!==null&&(d=vn(),ri(a,t,l,d),Th(a,i,l))}}function Eh(t){var i=t.alternate;return t===zt||i!==null&&i===zt}function wh(t,i){ga=Eo=!0;var a=t.pending;a===null?i.next=i:(i.next=a.next,a.next=i),t.pending=i}function Th(t,i,a){if((a&4194240)!==0){var l=i.lanes;l&=t.pendingLanes,a|=l,i.lanes=a,Il(t,a)}}var bo={readContext:jn,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useInsertionEffect:cn,useLayoutEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useMutableSource:cn,useSyncExternalStore:cn,useId:cn,unstable_isNewReconciler:!1},Tx={readContext:jn,useCallback:function(t,i){return xi().memoizedState=[t,i===void 0?null:i],t},useContext:jn,useEffect:ph,useImperativeHandle:function(t,i,a){return a=a!=null?a.concat([t]):null,wo(4194308,4,xh.bind(null,i,t),a)},useLayoutEffect:function(t,i){return wo(4194308,4,t,i)},useInsertionEffect:function(t,i){return wo(4,2,t,i)},useMemo:function(t,i){var a=xi();return i=i===void 0?null:i,t=t(),a.memoizedState=[t,i],t},useReducer:function(t,i,a){var l=xi();return i=a!==void 0?a(i):i,l.memoizedState=l.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=Ex.bind(null,zt,t),[l.memoizedState,t]},useRef:function(t){var i=xi();return t={current:t},i.memoizedState=t},useState:fh,useDebugValue:Lc,useDeferredValue:function(t){return xi().memoizedState=t},useTransition:function(){var t=fh(!1),i=t[0];return t=Mx.bind(null,t[1]),xi().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,a){var l=zt,d=xi();if(Ft){if(a===void 0)throw Error(n(407));a=a()}else{if(a=i(),Jt===null)throw Error(n(349));(Nr&30)!==0||oh(l,i,a)}d.memoizedState=a;var p={value:a,getSnapshot:i};return d.queue=p,ph(ch.bind(null,l,p,t),[t]),l.flags|=2048,_a(9,lh.bind(null,l,p,a,i),void 0,null),a},useId:function(){var t=xi(),i=Jt.identifierPrefix;if(Ft){var a=Ri,l=Ci;a=(l&~(1<<32-at(l)-1)).toString(32)+a,i=":"+i+"R"+a,a=xa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Sx++,i=":"+i+"r"+a.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},bx={readContext:jn,useCallback:_h,useContext:jn,useEffect:Nc,useImperativeHandle:vh,useInsertionEffect:mh,useLayoutEffect:gh,useMemo:yh,useReducer:Rc,useRef:hh,useState:function(){return Rc(va)},useDebugValue:Lc,useDeferredValue:function(t){var i=Wn();return Sh(i,Yt.memoizedState,t)},useTransition:function(){var t=Rc(va)[0],i=Wn().memoizedState;return[t,i]},useMutableSource:sh,useSyncExternalStore:ah,useId:Mh,unstable_isNewReconciler:!1},Ax={readContext:jn,useCallback:_h,useContext:jn,useEffect:Nc,useImperativeHandle:vh,useInsertionEffect:mh,useLayoutEffect:gh,useMemo:yh,useReducer:Pc,useRef:hh,useState:function(){return Pc(va)},useDebugValue:Lc,useDeferredValue:function(t){var i=Wn();return Yt===null?i.memoizedState=t:Sh(i,Yt.memoizedState,t)},useTransition:function(){var t=Pc(va)[0],i=Wn().memoizedState;return[t,i]},useMutableSource:sh,useSyncExternalStore:ah,useId:Mh,unstable_isNewReconciler:!1};function ti(t,i){if(t&&t.defaultProps){i=ae({},i),t=t.defaultProps;for(var a in t)i[a]===void 0&&(i[a]=t[a]);return i}return i}function Dc(t,i,a,l){i=t.memoizedState,a=a(l,i),a=a==null?i:ae({},i,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Ao={isMounted:function(t){return(t=t._reactInternals)?hi(t)===t:!1},enqueueSetState:function(t,i,a){t=t._reactInternals;var l=vn(),d=lr(t),p=Ni(l,d);p.payload=i,a!=null&&(p.callback=a),i=rr(t,p,d),i!==null&&(ri(i,t,d,l),_o(i,t,d))},enqueueReplaceState:function(t,i,a){t=t._reactInternals;var l=vn(),d=lr(t),p=Ni(l,d);p.tag=1,p.payload=i,a!=null&&(p.callback=a),i=rr(t,p,d),i!==null&&(ri(i,t,d,l),_o(i,t,d))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var a=vn(),l=lr(t),d=Ni(a,l);d.tag=2,i!=null&&(d.callback=i),i=rr(t,d,l),i!==null&&(ri(i,t,l,a),_o(i,t,l))}};function bh(t,i,a,l,d,p,E){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,p,E):i.prototype&&i.prototype.isPureReactComponent?!sa(a,l)||!sa(d,p):!0}function Ah(t,i,a){var l=!1,d=tr,p=i.contextType;return typeof p=="object"&&p!==null?p=jn(p):(d=En(i)?br:ln.current,l=i.contextTypes,p=(l=l!=null)?ls(t,d):tr),i=new i(a,p),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ao,t.stateNode=i,i._reactInternals=t,l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=d,t.__reactInternalMemoizedMaskedChildContext=p),i}function Ch(t,i,a,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==t&&Ao.enqueueReplaceState(i,i.state,null)}function Ic(t,i,a,l){var d=t.stateNode;d.props=a,d.state=t.memoizedState,d.refs={},yc(t);var p=i.contextType;typeof p=="object"&&p!==null?d.context=jn(p):(p=En(i)?br:ln.current,d.context=ls(t,p)),d.state=t.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(Dc(t,i,p,a),d.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Ao.enqueueReplaceState(d,d.state,null),yo(t,a,d,l),d.state=t.memoizedState),typeof d.componentDidMount=="function"&&(t.flags|=4194308)}function gs(t,i){try{var a="",l=i;do a+=fe(l),l=l.return;while(l);var d=a}catch(p){d=`
Error generating stack: `+p.message+`
`+p.stack}return{value:t,source:i,stack:d,digest:null}}function Uc(t,i,a){return{value:t,source:null,stack:a??null,digest:i??null}}function kc(t,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Cx=typeof WeakMap=="function"?WeakMap:Map;function Rh(t,i,a){a=Ni(-1,a),a.tag=3,a.payload={element:null};var l=i.value;return a.callback=function(){Io||(Io=!0,Zc=l),kc(t,i)},a}function Ph(t,i,a){a=Ni(-1,a),a.tag=3;var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var d=i.value;a.payload=function(){return l(d)},a.callback=function(){kc(t,i)}}var p=t.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(a.callback=function(){kc(t,i),typeof l!="function"&&(ar===null?ar=new Set([this]):ar.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),a}function Nh(t,i,a){var l=t.pingCache;if(l===null){l=t.pingCache=new Cx;var d=new Set;l.set(i,d)}else d=l.get(i),d===void 0&&(d=new Set,l.set(i,d));d.has(a)||(d.add(a),t=Vx.bind(null,t,i,a),i.then(t,t))}function Lh(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function Dh(t,i,a,l,d){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Ni(-1,1),i.tag=2,rr(a,i,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=d,t)}var Rx=R.ReactCurrentOwner,wn=!1;function xn(t,i,a,l){i.child=t===null?Jf(i,null,a,l):fs(i,t.child,a,l)}function Ih(t,i,a,l,d){a=a.render;var p=i.ref;return ps(i,d),l=Ac(t,i,a,l,p,d),a=Cc(),t!==null&&!wn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~d,Li(t,i,d)):(Ft&&a&&uc(i),i.flags|=1,xn(t,i,l,d),i.child)}function Uh(t,i,a,l,d){if(t===null){var p=a.type;return typeof p=="function"&&!ru(p)&&p.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=p,kh(t,i,p,l,d)):(t=zo(a.type,null,l,i,i.mode,d),t.ref=i.ref,t.return=i,i.child=t)}if(p=t.child,(t.lanes&d)===0){var E=p.memoizedProps;if(a=a.compare,a=a!==null?a:sa,a(E,l)&&t.ref===i.ref)return Li(t,i,d)}return i.flags|=1,t=ur(p,l),t.ref=i.ref,t.return=i,i.child=t}function kh(t,i,a,l,d){if(t!==null){var p=t.memoizedProps;if(sa(p,l)&&t.ref===i.ref)if(wn=!1,i.pendingProps=l=p,(t.lanes&d)!==0)(t.flags&131072)!==0&&(wn=!0);else return i.lanes=t.lanes,Li(t,i,d)}return Fc(t,i,a,l,d)}function Fh(t,i,a){var l=i.pendingProps,d=l.children,p=t!==null?t.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(vs,Un),Un|=a;else{if((a&1073741824)===0)return t=p!==null?p.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Dt(vs,Un),Un|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=p!==null?p.baseLanes:a,Dt(vs,Un),Un|=l}else p!==null?(l=p.baseLanes|a,i.memoizedState=null):l=a,Dt(vs,Un),Un|=l;return xn(t,i,d,a),i.child}function Oh(t,i){var a=i.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Fc(t,i,a,l,d){var p=En(a)?br:ln.current;return p=ls(i,p),ps(i,d),a=Ac(t,i,a,l,p,d),l=Cc(),t!==null&&!wn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~d,Li(t,i,d)):(Ft&&l&&uc(i),i.flags|=1,xn(t,i,a,d),i.child)}function Bh(t,i,a,l,d){if(En(a)){var p=!0;uo(i)}else p=!1;if(ps(i,d),i.stateNode===null)Ro(t,i),Ah(i,a,l),Ic(i,a,l,d),l=!0;else if(t===null){var E=i.stateNode,I=i.memoizedProps;E.props=I;var z=E.context,te=a.contextType;typeof te=="object"&&te!==null?te=jn(te):(te=En(a)?br:ln.current,te=ls(i,te));var ve=a.getDerivedStateFromProps,ye=typeof ve=="function"||typeof E.getSnapshotBeforeUpdate=="function";ye||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(I!==l||z!==te)&&Ch(i,E,l,te),ir=!1;var ge=i.memoizedState;E.state=ge,yo(i,l,E,d),z=i.memoizedState,I!==l||ge!==z||Mn.current||ir?(typeof ve=="function"&&(Dc(i,a,ve,l),z=i.memoizedState),(I=ir||bh(i,a,I,l,ge,z,te))?(ye||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=z),E.props=l,E.state=z,E.context=te,l=I):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{E=i.stateNode,th(t,i),I=i.memoizedProps,te=i.type===i.elementType?I:ti(i.type,I),E.props=te,ye=i.pendingProps,ge=E.context,z=a.contextType,typeof z=="object"&&z!==null?z=jn(z):(z=En(a)?br:ln.current,z=ls(i,z));var Le=a.getDerivedStateFromProps;(ve=typeof Le=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(I!==ye||ge!==z)&&Ch(i,E,l,z),ir=!1,ge=i.memoizedState,E.state=ge,yo(i,l,E,d);var ze=i.memoizedState;I!==ye||ge!==ze||Mn.current||ir?(typeof Le=="function"&&(Dc(i,a,Le,l),ze=i.memoizedState),(te=ir||bh(i,a,te,l,ge,ze,z)||!1)?(ve||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(l,ze,z),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(l,ze,z)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||I===t.memoizedProps&&ge===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||I===t.memoizedProps&&ge===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ze),E.props=l,E.state=ze,E.context=z,l=te):(typeof E.componentDidUpdate!="function"||I===t.memoizedProps&&ge===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||I===t.memoizedProps&&ge===t.memoizedState||(i.flags|=1024),l=!1)}return Oc(t,i,a,l,p,d)}function Oc(t,i,a,l,d,p){Oh(t,i);var E=(i.flags&128)!==0;if(!l&&!E)return d&&jf(i,a,!1),Li(t,i,p);l=i.stateNode,Rx.current=i;var I=E&&typeof a.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,t!==null&&E?(i.child=fs(i,t.child,null,p),i.child=fs(i,null,I,p)):xn(t,i,I,p),i.memoizedState=l.state,d&&jf(i,a,!0),i.child}function zh(t){var i=t.stateNode;i.pendingContext?Vf(t,i.pendingContext,i.pendingContext!==i.context):i.context&&Vf(t,i.context,!1),Sc(t,i.containerInfo)}function Hh(t,i,a,l,d){return ds(),pc(d),i.flags|=256,xn(t,i,a,l),i.child}var Bc={dehydrated:null,treeContext:null,retryLane:0};function zc(t){return{baseLanes:t,cachePool:null,transitions:null}}function Vh(t,i,a){var l=i.pendingProps,d=Bt.current,p=!1,E=(i.flags&128)!==0,I;if((I=E)||(I=t!==null&&t.memoizedState===null?!1:(d&2)!==0),I?(p=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(d|=1),Dt(Bt,d&1),t===null)return hc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=l.children,t=l.fallback,p?(l=i.mode,p=i.child,E={mode:"hidden",children:E},(l&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=E):p=Ho(E,l,0,null),t=kr(t,l,a,null),p.return=i,t.return=i,p.sibling=t,i.child=p,i.child.memoizedState=zc(a),i.memoizedState=Bc,t):Hc(i,E));if(d=t.memoizedState,d!==null&&(I=d.dehydrated,I!==null))return Px(t,i,E,l,I,d,a);if(p){p=l.fallback,E=i.mode,d=t.child,I=d.sibling;var z={mode:"hidden",children:l.children};return(E&1)===0&&i.child!==d?(l=i.child,l.childLanes=0,l.pendingProps=z,i.deletions=null):(l=ur(d,z),l.subtreeFlags=d.subtreeFlags&14680064),I!==null?p=ur(I,p):(p=kr(p,E,a,null),p.flags|=2),p.return=i,l.return=i,l.sibling=p,i.child=l,l=p,p=i.child,E=t.child.memoizedState,E=E===null?zc(a):{baseLanes:E.baseLanes|a,cachePool:null,transitions:E.transitions},p.memoizedState=E,p.childLanes=t.childLanes&~a,i.memoizedState=Bc,l}return p=t.child,t=p.sibling,l=ur(p,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=a),l.return=i,l.sibling=null,t!==null&&(a=i.deletions,a===null?(i.deletions=[t],i.flags|=16):a.push(t)),i.child=l,i.memoizedState=null,l}function Hc(t,i){return i=Ho({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Co(t,i,a,l){return l!==null&&pc(l),fs(i,t.child,null,a),t=Hc(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function Px(t,i,a,l,d,p,E){if(a)return i.flags&256?(i.flags&=-257,l=Uc(Error(n(422))),Co(t,i,E,l)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(p=l.fallback,d=i.mode,l=Ho({mode:"visible",children:l.children},d,0,null),p=kr(p,d,E,null),p.flags|=2,l.return=i,p.return=i,l.sibling=p,i.child=l,(i.mode&1)!==0&&fs(i,t.child,null,E),i.child.memoizedState=zc(E),i.memoizedState=Bc,p);if((i.mode&1)===0)return Co(t,i,E,null);if(d.data==="$!"){if(l=d.nextSibling&&d.nextSibling.dataset,l)var I=l.dgst;return l=I,p=Error(n(419)),l=Uc(p,l,void 0),Co(t,i,E,l)}if(I=(E&t.childLanes)!==0,wn||I){if(l=Jt,l!==null){switch(E&-E){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(l.suspendedLanes|E))!==0?0:d,d!==0&&d!==p.retryLane&&(p.retryLane=d,Pi(t,d),ri(l,t,d,-1))}return iu(),l=Uc(Error(n(421))),Co(t,i,E,l)}return d.data==="$?"?(i.flags|=128,i.child=t.child,i=Gx.bind(null,t),d._reactRetry=i,null):(t=p.treeContext,In=Ji(d.nextSibling),Dn=i,Ft=!0,ei=null,t!==null&&(Vn[Gn++]=Ci,Vn[Gn++]=Ri,Vn[Gn++]=Ar,Ci=t.id,Ri=t.overflow,Ar=i),i=Hc(i,l.children),i.flags|=4096,i)}function Gh(t,i,a){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),vc(t.return,i,a)}function Vc(t,i,a,l,d){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:d}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=l,p.tail=a,p.tailMode=d)}function jh(t,i,a){var l=i.pendingProps,d=l.revealOrder,p=l.tail;if(xn(t,i,l.children,a),l=Bt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Gh(t,a,i);else if(t.tag===19)Gh(t,a,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}l&=1}if(Dt(Bt,l),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)t=a.alternate,t!==null&&So(t)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),Vc(i,!1,d,a,p);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(t=d.alternate,t!==null&&So(t)===null){i.child=d;break}t=d.sibling,d.sibling=a,a=d,d=t}Vc(i,!0,a,null,p);break;case"together":Vc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ro(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Li(t,i,a){if(t!==null&&(i.dependencies=t.dependencies),Lr|=i.lanes,(a&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,a=ur(t,t.pendingProps),i.child=a,a.return=i;t.sibling!==null;)t=t.sibling,a=a.sibling=ur(t,t.pendingProps),a.return=i;a.sibling=null}return i.child}function Nx(t,i,a){switch(i.tag){case 3:zh(i),ds();break;case 5:rh(i);break;case 1:En(i.type)&&uo(i);break;case 4:Sc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,d=i.memoizedProps.value;Dt(xo,l._currentValue),l._currentValue=d;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Dt(Bt,Bt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Vh(t,i,a):(Dt(Bt,Bt.current&1),t=Li(t,i,a),t!==null?t.sibling:null);Dt(Bt,Bt.current&1);break;case 19:if(l=(a&i.childLanes)!==0,(t.flags&128)!==0){if(l)return jh(t,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Dt(Bt,Bt.current),l)break;return null;case 22:case 23:return i.lanes=0,Fh(t,i,a)}return Li(t,i,a)}var Wh,Gc,Xh,qh;Wh=function(t,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Gc=function(){},Xh=function(t,i,a,l){var d=t.memoizedProps;if(d!==l){t=i.stateNode,Pr(gi.current);var p=null;switch(a){case"input":d=X(t,d),l=X(t,l),p=[];break;case"select":d=ae({},d,{value:void 0}),l=ae({},l,{value:void 0}),p=[];break;case"textarea":d=C(t,d),l=C(t,l),p=[];break;default:typeof d.onClick!="function"&&typeof l.onClick=="function"&&(t.onclick=oo)}dt(a,l);var E;a=null;for(te in d)if(!l.hasOwnProperty(te)&&d.hasOwnProperty(te)&&d[te]!=null)if(te==="style"){var I=d[te];for(E in I)I.hasOwnProperty(E)&&(a||(a={}),a[E]="")}else te!=="dangerouslySetInnerHTML"&&te!=="children"&&te!=="suppressContentEditableWarning"&&te!=="suppressHydrationWarning"&&te!=="autoFocus"&&(o.hasOwnProperty(te)?p||(p=[]):(p=p||[]).push(te,null));for(te in l){var z=l[te];if(I=d!=null?d[te]:void 0,l.hasOwnProperty(te)&&z!==I&&(z!=null||I!=null))if(te==="style")if(I){for(E in I)!I.hasOwnProperty(E)||z&&z.hasOwnProperty(E)||(a||(a={}),a[E]="");for(E in z)z.hasOwnProperty(E)&&I[E]!==z[E]&&(a||(a={}),a[E]=z[E])}else a||(p||(p=[]),p.push(te,a)),a=z;else te==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,I=I?I.__html:void 0,z!=null&&I!==z&&(p=p||[]).push(te,z)):te==="children"?typeof z!="string"&&typeof z!="number"||(p=p||[]).push(te,""+z):te!=="suppressContentEditableWarning"&&te!=="suppressHydrationWarning"&&(o.hasOwnProperty(te)?(z!=null&&te==="onScroll"&&Ut("scroll",t),p||I===z||(p=[])):(p=p||[]).push(te,z))}a&&(p=p||[]).push("style",a);var te=p;(i.updateQueue=te)&&(i.flags|=4)}},qh=function(t,i,a,l){a!==l&&(i.flags|=4)};function ya(t,i){if(!Ft)switch(t.tailMode){case"hidden":i=t.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function un(t){var i=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(i)for(var d=t.child;d!==null;)a|=d.lanes|d.childLanes,l|=d.subtreeFlags&14680064,l|=d.flags&14680064,d.return=t,d=d.sibling;else for(d=t.child;d!==null;)a|=d.lanes|d.childLanes,l|=d.subtreeFlags,l|=d.flags,d.return=t,d=d.sibling;return t.subtreeFlags|=l,t.childLanes=a,i}function Lx(t,i,a){var l=i.pendingProps;switch(dc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return un(i),null;case 1:return En(i.type)&&co(),un(i),null;case 3:return l=i.stateNode,ms(),kt(Mn),kt(ln),wc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(mo(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ei!==null&&(eu(ei),ei=null))),Gc(t,i),un(i),null;case 5:Mc(i);var d=Pr(ma.current);if(a=i.type,t!==null&&i.stateNode!=null)Xh(t,i,a,l,d),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(n(166));return un(i),null}if(t=Pr(gi.current),mo(i)){l=i.stateNode,a=i.type;var p=i.memoizedProps;switch(l[mi]=i,l[ua]=p,t=(i.mode&1)!==0,a){case"dialog":Ut("cancel",l),Ut("close",l);break;case"iframe":case"object":case"embed":Ut("load",l);break;case"video":case"audio":for(d=0;d<oa.length;d++)Ut(oa[d],l);break;case"source":Ut("error",l);break;case"img":case"image":case"link":Ut("error",l),Ut("load",l);break;case"details":Ut("toggle",l);break;case"input":pn(l,p),Ut("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!p.multiple},Ut("invalid",l);break;case"textarea":Q(l,p),Ut("invalid",l)}dt(a,p),d=null;for(var E in p)if(p.hasOwnProperty(E)){var I=p[E];E==="children"?typeof I=="string"?l.textContent!==I&&(p.suppressHydrationWarning!==!0&&ao(l.textContent,I,t),d=["children",I]):typeof I=="number"&&l.textContent!==""+I&&(p.suppressHydrationWarning!==!0&&ao(l.textContent,I,t),d=["children",""+I]):o.hasOwnProperty(E)&&I!=null&&E==="onScroll"&&Ut("scroll",l)}switch(a){case"input":Ct(l),$e(l,p,!0);break;case"textarea":Ct(l),xe(l);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(l.onclick=oo)}l=d,i.updateQueue=l,l!==null&&(i.flags|=4)}else{E=d.nodeType===9?d:d.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=he(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=E.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof l.is=="string"?t=E.createElement(a,{is:l.is}):(t=E.createElement(a),a==="select"&&(E=t,l.multiple?E.multiple=!0:l.size&&(E.size=l.size))):t=E.createElementNS(t,a),t[mi]=i,t[ua]=l,Wh(t,i,!1,!1),i.stateNode=t;e:{switch(E=rt(a,l),a){case"dialog":Ut("cancel",t),Ut("close",t),d=l;break;case"iframe":case"object":case"embed":Ut("load",t),d=l;break;case"video":case"audio":for(d=0;d<oa.length;d++)Ut(oa[d],t);d=l;break;case"source":Ut("error",t),d=l;break;case"img":case"image":case"link":Ut("error",t),Ut("load",t),d=l;break;case"details":Ut("toggle",t),d=l;break;case"input":pn(t,l),d=X(t,l),Ut("invalid",t);break;case"option":d=l;break;case"select":t._wrapperState={wasMultiple:!!l.multiple},d=ae({},l,{value:void 0}),Ut("invalid",t);break;case"textarea":Q(t,l),d=C(t,l),Ut("invalid",t);break;default:d=l}dt(a,d),I=d;for(p in I)if(I.hasOwnProperty(p)){var z=I[p];p==="style"?et(t,z):p==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Ue(t,z)):p==="children"?typeof z=="string"?(a!=="textarea"||z!=="")&&ct(t,z):typeof z=="number"&&ct(t,""+z):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(o.hasOwnProperty(p)?z!=null&&p==="onScroll"&&Ut("scroll",t):z!=null&&N(t,p,z,E))}switch(a){case"input":Ct(t),$e(t,l,!1);break;case"textarea":Ct(t),xe(t);break;case"option":l.value!=null&&t.setAttribute("value",""+be(l.value));break;case"select":t.multiple=!!l.multiple,p=l.value,p!=null?D(t,!!l.multiple,p,!1):l.defaultValue!=null&&D(t,!!l.multiple,l.defaultValue,!0);break;default:typeof d.onClick=="function"&&(t.onclick=oo)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return un(i),null;case 6:if(t&&i.stateNode!=null)qh(t,i,t.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(n(166));if(a=Pr(ma.current),Pr(gi.current),mo(i)){if(l=i.stateNode,a=i.memoizedProps,l[mi]=i,(p=l.nodeValue!==a)&&(t=Dn,t!==null))switch(t.tag){case 3:ao(l.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ao(l.nodeValue,a,(t.mode&1)!==0)}p&&(i.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[mi]=i,i.stateNode=l}return un(i),null;case 13:if(kt(Bt),l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ft&&In!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Kf(),ds(),i.flags|=98560,p=!1;else if(p=mo(i),l!==null&&l.dehydrated!==null){if(t===null){if(!p)throw Error(n(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(n(317));p[mi]=i}else ds(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;un(i),p=!1}else ei!==null&&(eu(ei),ei=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(l=l!==null,l!==(t!==null&&t.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(Bt.current&1)!==0?$t===0&&($t=3):iu())),i.updateQueue!==null&&(i.flags|=4),un(i),null);case 4:return ms(),Gc(t,i),t===null&&la(i.stateNode.containerInfo),un(i),null;case 10:return xc(i.type._context),un(i),null;case 17:return En(i.type)&&co(),un(i),null;case 19:if(kt(Bt),p=i.memoizedState,p===null)return un(i),null;if(l=(i.flags&128)!==0,E=p.rendering,E===null)if(l)ya(p,!1);else{if($t!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(E=So(t),E!==null){for(i.flags|=128,ya(p,!1),l=E.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=a,a=i.child;a!==null;)p=a,t=l,p.flags&=14680066,E=p.alternate,E===null?(p.childLanes=0,p.lanes=t,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=E.childLanes,p.lanes=E.lanes,p.child=E.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=E.memoizedProps,p.memoizedState=E.memoizedState,p.updateQueue=E.updateQueue,p.type=E.type,t=E.dependencies,p.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return Dt(Bt,Bt.current&1|2),i.child}t=t.sibling}p.tail!==null&&Me()>_s&&(i.flags|=128,l=!0,ya(p,!1),i.lanes=4194304)}else{if(!l)if(t=So(E),t!==null){if(i.flags|=128,l=!0,a=t.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),ya(p,!0),p.tail===null&&p.tailMode==="hidden"&&!E.alternate&&!Ft)return un(i),null}else 2*Me()-p.renderingStartTime>_s&&a!==1073741824&&(i.flags|=128,l=!0,ya(p,!1),i.lanes=4194304);p.isBackwards?(E.sibling=i.child,i.child=E):(a=p.last,a!==null?a.sibling=E:i.child=E,p.last=E)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=Me(),i.sibling=null,a=Bt.current,Dt(Bt,l?a&1|2:a&1),i):(un(i),null);case 22:case 23:return nu(),l=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(Un&1073741824)!==0&&(un(i),i.subtreeFlags&6&&(i.flags|=8192)):un(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function Dx(t,i){switch(dc(i),i.tag){case 1:return En(i.type)&&co(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return ms(),kt(Mn),kt(ln),wc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Mc(i),null;case 13:if(kt(Bt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));ds()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return kt(Bt),null;case 4:return ms(),null;case 10:return xc(i.type._context),null;case 22:case 23:return nu(),null;case 24:return null;default:return null}}var Po=!1,dn=!1,Ix=typeof WeakSet=="function"?WeakSet:Set,ke=null;function xs(t,i){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){Ht(t,i,l)}else a.current=null}function jc(t,i,a){try{a()}catch(l){Ht(t,i,l)}}var Yh=!1;function Ux(t,i){if(nc=$a,t=bf(),Yl(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var d=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{a.nodeType,p.nodeType}catch{a=null;break e}var E=0,I=-1,z=-1,te=0,ve=0,ye=t,ge=null;t:for(;;){for(var Le;ye!==a||d!==0&&ye.nodeType!==3||(I=E+d),ye!==p||l!==0&&ye.nodeType!==3||(z=E+l),ye.nodeType===3&&(E+=ye.nodeValue.length),(Le=ye.firstChild)!==null;)ge=ye,ye=Le;for(;;){if(ye===t)break t;if(ge===a&&++te===d&&(I=E),ge===p&&++ve===l&&(z=E),(Le=ye.nextSibling)!==null)break;ye=ge,ge=ye.parentNode}ye=Le}a=I===-1||z===-1?null:{start:I,end:z}}else a=null}a=a||{start:0,end:0}}else a=null;for(ic={focusedElem:t,selectionRange:a},$a=!1,ke=i;ke!==null;)if(i=ke,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,ke=t;else for(;ke!==null;){i=ke;try{var ze=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ze!==null){var Ve=ze.memoizedProps,Vt=ze.memoizedState,$=i.stateNode,V=$.getSnapshotBeforeUpdate(i.elementType===i.type?Ve:ti(i.type,Ve),Vt);$.__reactInternalSnapshotBeforeUpdate=V}break;case 3:var K=i.stateNode.containerInfo;K.nodeType===1?K.textContent="":K.nodeType===9&&K.documentElement&&K.removeChild(K.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(we){Ht(i,i.return,we)}if(t=i.sibling,t!==null){t.return=i.return,ke=t;break}ke=i.return}return ze=Yh,Yh=!1,ze}function Sa(t,i,a){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var d=l=l.next;do{if((d.tag&t)===t){var p=d.destroy;d.destroy=void 0,p!==void 0&&jc(i,a,p)}d=d.next}while(d!==l)}}function No(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&t)===t){var l=a.create;a.destroy=l()}a=a.next}while(a!==i)}}function Wc(t){var i=t.ref;if(i!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof i=="function"?i(t):i.current=t}}function $h(t){var i=t.alternate;i!==null&&(t.alternate=null,$h(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[mi],delete i[ua],delete i[oc],delete i[xx],delete i[vx])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Kh(t){return t.tag===5||t.tag===3||t.tag===4}function Zh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Kh(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Xc(t,i,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(t,i):a.insertBefore(t,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(t,a)):(i=a,i.appendChild(t)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=oo));else if(l!==4&&(t=t.child,t!==null))for(Xc(t,i,a),t=t.sibling;t!==null;)Xc(t,i,a),t=t.sibling}function qc(t,i,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?a.insertBefore(t,i):a.appendChild(t);else if(l!==4&&(t=t.child,t!==null))for(qc(t,i,a),t=t.sibling;t!==null;)qc(t,i,a),t=t.sibling}var nn=null,ni=!1;function sr(t,i,a){for(a=a.child;a!==null;)Qh(t,i,a),a=a.sibling}function Qh(t,i,a){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(wt,a)}catch{}switch(a.tag){case 5:dn||xs(a,i);case 6:var l=nn,d=ni;nn=null,sr(t,i,a),nn=l,ni=d,nn!==null&&(ni?(t=nn,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):nn.removeChild(a.stateNode));break;case 18:nn!==null&&(ni?(t=nn,a=a.stateNode,t.nodeType===8?ac(t.parentNode,a):t.nodeType===1&&ac(t,a),Js(t)):ac(nn,a.stateNode));break;case 4:l=nn,d=ni,nn=a.stateNode.containerInfo,ni=!0,sr(t,i,a),nn=l,ni=d;break;case 0:case 11:case 14:case 15:if(!dn&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){d=l=l.next;do{var p=d,E=p.destroy;p=p.tag,E!==void 0&&((p&2)!==0||(p&4)!==0)&&jc(a,i,E),d=d.next}while(d!==l)}sr(t,i,a);break;case 1:if(!dn&&(xs(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(I){Ht(a,i,I)}sr(t,i,a);break;case 21:sr(t,i,a);break;case 22:a.mode&1?(dn=(l=dn)||a.memoizedState!==null,sr(t,i,a),dn=l):sr(t,i,a);break;default:sr(t,i,a)}}function Jh(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new Ix),i.forEach(function(l){var d=jx.bind(null,t,l);a.has(l)||(a.add(l),l.then(d,d))})}}function ii(t,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var d=a[l];try{var p=t,E=i,I=E;e:for(;I!==null;){switch(I.tag){case 5:nn=I.stateNode,ni=!1;break e;case 3:nn=I.stateNode.containerInfo,ni=!0;break e;case 4:nn=I.stateNode.containerInfo,ni=!0;break e}I=I.return}if(nn===null)throw Error(n(160));Qh(p,E,d),nn=null,ni=!1;var z=d.alternate;z!==null&&(z.return=null),d.return=null}catch(te){Ht(d,i,te)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)ep(i,t),i=i.sibling}function ep(t,i){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ii(i,t),vi(t),l&4){try{Sa(3,t,t.return),No(3,t)}catch(Ve){Ht(t,t.return,Ve)}try{Sa(5,t,t.return)}catch(Ve){Ht(t,t.return,Ve)}}break;case 1:ii(i,t),vi(t),l&512&&a!==null&&xs(a,a.return);break;case 5:if(ii(i,t),vi(t),l&512&&a!==null&&xs(a,a.return),t.flags&32){var d=t.stateNode;try{ct(d,"")}catch(Ve){Ht(t,t.return,Ve)}}if(l&4&&(d=t.stateNode,d!=null)){var p=t.memoizedProps,E=a!==null?a.memoizedProps:p,I=t.type,z=t.updateQueue;if(t.updateQueue=null,z!==null)try{I==="input"&&p.type==="radio"&&p.name!=null&&ht(d,p),rt(I,E);var te=rt(I,p);for(E=0;E<z.length;E+=2){var ve=z[E],ye=z[E+1];ve==="style"?et(d,ye):ve==="dangerouslySetInnerHTML"?Ue(d,ye):ve==="children"?ct(d,ye):N(d,ve,ye,te)}switch(I){case"input":ut(d,p);break;case"textarea":me(d,p);break;case"select":var ge=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!p.multiple;var Le=p.value;Le!=null?D(d,!!p.multiple,Le,!1):ge!==!!p.multiple&&(p.defaultValue!=null?D(d,!!p.multiple,p.defaultValue,!0):D(d,!!p.multiple,p.multiple?[]:"",!1))}d[ua]=p}catch(Ve){Ht(t,t.return,Ve)}}break;case 6:if(ii(i,t),vi(t),l&4){if(t.stateNode===null)throw Error(n(162));d=t.stateNode,p=t.memoizedProps;try{d.nodeValue=p}catch(Ve){Ht(t,t.return,Ve)}}break;case 3:if(ii(i,t),vi(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Js(i.containerInfo)}catch(Ve){Ht(t,t.return,Ve)}break;case 4:ii(i,t),vi(t);break;case 13:ii(i,t),vi(t),d=t.child,d.flags&8192&&(p=d.memoizedState!==null,d.stateNode.isHidden=p,!p||d.alternate!==null&&d.alternate.memoizedState!==null||(Kc=Me())),l&4&&Jh(t);break;case 22:if(ve=a!==null&&a.memoizedState!==null,t.mode&1?(dn=(te=dn)||ve,ii(i,t),dn=te):ii(i,t),vi(t),l&8192){if(te=t.memoizedState!==null,(t.stateNode.isHidden=te)&&!ve&&(t.mode&1)!==0)for(ke=t,ve=t.child;ve!==null;){for(ye=ke=ve;ke!==null;){switch(ge=ke,Le=ge.child,ge.tag){case 0:case 11:case 14:case 15:Sa(4,ge,ge.return);break;case 1:xs(ge,ge.return);var ze=ge.stateNode;if(typeof ze.componentWillUnmount=="function"){l=ge,a=ge.return;try{i=l,ze.props=i.memoizedProps,ze.state=i.memoizedState,ze.componentWillUnmount()}catch(Ve){Ht(l,a,Ve)}}break;case 5:xs(ge,ge.return);break;case 22:if(ge.memoizedState!==null){ip(ye);continue}}Le!==null?(Le.return=ge,ke=Le):ip(ye)}ve=ve.sibling}e:for(ve=null,ye=t;;){if(ye.tag===5){if(ve===null){ve=ye;try{d=ye.stateNode,te?(p=d.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(I=ye.stateNode,z=ye.memoizedProps.style,E=z!=null&&z.hasOwnProperty("display")?z.display:null,I.style.display=Je("display",E))}catch(Ve){Ht(t,t.return,Ve)}}}else if(ye.tag===6){if(ve===null)try{ye.stateNode.nodeValue=te?"":ye.memoizedProps}catch(Ve){Ht(t,t.return,Ve)}}else if((ye.tag!==22&&ye.tag!==23||ye.memoizedState===null||ye===t)&&ye.child!==null){ye.child.return=ye,ye=ye.child;continue}if(ye===t)break e;for(;ye.sibling===null;){if(ye.return===null||ye.return===t)break e;ve===ye&&(ve=null),ye=ye.return}ve===ye&&(ve=null),ye.sibling.return=ye.return,ye=ye.sibling}}break;case 19:ii(i,t),vi(t),l&4&&Jh(t);break;case 21:break;default:ii(i,t),vi(t)}}function vi(t){var i=t.flags;if(i&2){try{e:{for(var a=t.return;a!==null;){if(Kh(a)){var l=a;break e}a=a.return}throw Error(n(160))}switch(l.tag){case 5:var d=l.stateNode;l.flags&32&&(ct(d,""),l.flags&=-33);var p=Zh(t);qc(t,p,d);break;case 3:case 4:var E=l.stateNode.containerInfo,I=Zh(t);Xc(t,I,E);break;default:throw Error(n(161))}}catch(z){Ht(t,t.return,z)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function kx(t,i,a){ke=t,tp(t)}function tp(t,i,a){for(var l=(t.mode&1)!==0;ke!==null;){var d=ke,p=d.child;if(d.tag===22&&l){var E=d.memoizedState!==null||Po;if(!E){var I=d.alternate,z=I!==null&&I.memoizedState!==null||dn;I=Po;var te=dn;if(Po=E,(dn=z)&&!te)for(ke=d;ke!==null;)E=ke,z=E.child,E.tag===22&&E.memoizedState!==null?rp(d):z!==null?(z.return=E,ke=z):rp(d);for(;p!==null;)ke=p,tp(p),p=p.sibling;ke=d,Po=I,dn=te}np(t)}else(d.subtreeFlags&8772)!==0&&p!==null?(p.return=d,ke=p):np(t)}}function np(t){for(;ke!==null;){var i=ke;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:dn||No(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!dn)if(a===null)l.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:ti(i.type,a.memoizedProps);l.componentDidUpdate(d,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&ih(i,p,l);break;case 3:var E=i.updateQueue;if(E!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}ih(i,E,a)}break;case 5:var I=i.stateNode;if(a===null&&i.flags&4){a=I;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&a.focus();break;case"img":z.src&&(a.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var te=i.alternate;if(te!==null){var ve=te.memoizedState;if(ve!==null){var ye=ve.dehydrated;ye!==null&&Js(ye)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}dn||i.flags&512&&Wc(i)}catch(ge){Ht(i,i.return,ge)}}if(i===t){ke=null;break}if(a=i.sibling,a!==null){a.return=i.return,ke=a;break}ke=i.return}}function ip(t){for(;ke!==null;){var i=ke;if(i===t){ke=null;break}var a=i.sibling;if(a!==null){a.return=i.return,ke=a;break}ke=i.return}}function rp(t){for(;ke!==null;){var i=ke;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{No(4,i)}catch(z){Ht(i,a,z)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var d=i.return;try{l.componentDidMount()}catch(z){Ht(i,d,z)}}var p=i.return;try{Wc(i)}catch(z){Ht(i,p,z)}break;case 5:var E=i.return;try{Wc(i)}catch(z){Ht(i,E,z)}}}catch(z){Ht(i,i.return,z)}if(i===t){ke=null;break}var I=i.sibling;if(I!==null){I.return=i.return,ke=I;break}ke=i.return}}var Fx=Math.ceil,Lo=R.ReactCurrentDispatcher,Yc=R.ReactCurrentOwner,Xn=R.ReactCurrentBatchConfig,_t=0,Jt=null,jt=null,rn=0,Un=0,vs=er(0),$t=0,Ma=null,Lr=0,Do=0,$c=0,Ea=null,Tn=null,Kc=0,_s=1/0,Di=null,Io=!1,Zc=null,ar=null,Uo=!1,or=null,ko=0,wa=0,Qc=null,Fo=-1,Oo=0;function vn(){return(_t&6)!==0?Me():Fo!==-1?Fo:Fo=Me()}function lr(t){return(t.mode&1)===0?1:(_t&2)!==0&&rn!==0?rn&-rn:yx.transition!==null?(Oo===0&&(Oo=gn()),Oo):(t=At,t!==0||(t=window.event,t=t===void 0?16:af(t.type)),t)}function ri(t,i,a,l){if(50<wa)throw wa=0,Qc=null,Error(n(185));Sn(t,a,l),((_t&2)===0||t!==Jt)&&(t===Jt&&((_t&2)===0&&(Do|=a),$t===4&&cr(t,rn)),bn(t,l),a===1&&_t===0&&(i.mode&1)===0&&(_s=Me()+500,fo&&nr()))}function bn(t,i){var a=t.callbackNode;zn(t,i);var l=pi(t,t===Jt?rn:0);if(l===0)a!==null&&ie(a),t.callbackNode=null,t.callbackPriority=0;else if(i=l&-l,t.callbackPriority!==i){if(a!=null&&ie(a),i===1)t.tag===0?_x(ap.bind(null,t)):Wf(ap.bind(null,t)),mx(function(){(_t&6)===0&&nr()}),a=null;else{switch(Zd(l)){case 1:a=He;break;case 4:a=tt;break;case 16:a=it;break;case 536870912:a=gt;break;default:a=it}a=pp(a,sp.bind(null,t))}t.callbackPriority=i,t.callbackNode=a}}function sp(t,i){if(Fo=-1,Oo=0,(_t&6)!==0)throw Error(n(327));var a=t.callbackNode;if(ys()&&t.callbackNode!==a)return null;var l=pi(t,t===Jt?rn:0);if(l===0)return null;if((l&30)!==0||(l&t.expiredLanes)!==0||i)i=Bo(t,l);else{i=l;var d=_t;_t|=2;var p=lp();(Jt!==t||rn!==i)&&(Di=null,_s=Me()+500,Ir(t,i));do try{zx();break}catch(I){op(t,I)}while(!0);gc(),Lo.current=p,_t=d,jt!==null?i=0:(Jt=null,rn=0,i=$t)}if(i!==0){if(i===2&&(d=Ti(t),d!==0&&(l=d,i=Jc(t,d))),i===1)throw a=Ma,Ir(t,0),cr(t,l),bn(t,Me()),a;if(i===6)cr(t,l);else{if(d=t.current.alternate,(l&30)===0&&!Ox(d)&&(i=Bo(t,l),i===2&&(p=Ti(t),p!==0&&(l=p,i=Jc(t,p))),i===1))throw a=Ma,Ir(t,0),cr(t,l),bn(t,Me()),a;switch(t.finishedWork=d,t.finishedLanes=l,i){case 0:case 1:throw Error(n(345));case 2:Ur(t,Tn,Di);break;case 3:if(cr(t,l),(l&130023424)===l&&(i=Kc+500-Me(),10<i)){if(pi(t,0)!==0)break;if(d=t.suspendedLanes,(d&l)!==l){vn(),t.pingedLanes|=t.suspendedLanes&d;break}t.timeoutHandle=sc(Ur.bind(null,t,Tn,Di),i);break}Ur(t,Tn,Di);break;case 4:if(cr(t,l),(l&4194240)===l)break;for(i=t.eventTimes,d=-1;0<l;){var E=31-at(l);p=1<<E,E=i[E],E>d&&(d=E),l&=~p}if(l=d,l=Me()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*Fx(l/1960))-l,10<l){t.timeoutHandle=sc(Ur.bind(null,t,Tn,Di),l);break}Ur(t,Tn,Di);break;case 5:Ur(t,Tn,Di);break;default:throw Error(n(329))}}}return bn(t,Me()),t.callbackNode===a?sp.bind(null,t):null}function Jc(t,i){var a=Ea;return t.current.memoizedState.isDehydrated&&(Ir(t,i).flags|=256),t=Bo(t,i),t!==2&&(i=Tn,Tn=a,i!==null&&eu(i)),t}function eu(t){Tn===null?Tn=t:Tn.push.apply(Tn,t)}function Ox(t){for(var i=t;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var d=a[l],p=d.getSnapshot;d=d.value;try{if(!Jn(p(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function cr(t,i){for(i&=~$c,i&=~Do,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var a=31-at(i),l=1<<a;t[a]=-1,i&=~l}}function ap(t){if((_t&6)!==0)throw Error(n(327));ys();var i=pi(t,0);if((i&1)===0)return bn(t,Me()),null;var a=Bo(t,i);if(t.tag!==0&&a===2){var l=Ti(t);l!==0&&(i=l,a=Jc(t,l))}if(a===1)throw a=Ma,Ir(t,0),cr(t,i),bn(t,Me()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Ur(t,Tn,Di),bn(t,Me()),null}function tu(t,i){var a=_t;_t|=1;try{return t(i)}finally{_t=a,_t===0&&(_s=Me()+500,fo&&nr())}}function Dr(t){or!==null&&or.tag===0&&(_t&6)===0&&ys();var i=_t;_t|=1;var a=Xn.transition,l=At;try{if(Xn.transition=null,At=1,t)return t()}finally{At=l,Xn.transition=a,_t=i,(_t&6)===0&&nr()}}function nu(){Un=vs.current,kt(vs)}function Ir(t,i){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,px(a)),jt!==null)for(a=jt.return;a!==null;){var l=a;switch(dc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&co();break;case 3:ms(),kt(Mn),kt(ln),wc();break;case 5:Mc(l);break;case 4:ms();break;case 13:kt(Bt);break;case 19:kt(Bt);break;case 10:xc(l.type._context);break;case 22:case 23:nu()}a=a.return}if(Jt=t,jt=t=ur(t.current,null),rn=Un=i,$t=0,Ma=null,$c=Do=Lr=0,Tn=Ea=null,Rr!==null){for(i=0;i<Rr.length;i++)if(a=Rr[i],l=a.interleaved,l!==null){a.interleaved=null;var d=l.next,p=a.pending;if(p!==null){var E=p.next;p.next=d,l.next=E}a.pending=l}Rr=null}return t}function op(t,i){do{var a=jt;try{if(gc(),Mo.current=bo,Eo){for(var l=zt.memoizedState;l!==null;){var d=l.queue;d!==null&&(d.pending=null),l=l.next}Eo=!1}if(Nr=0,Qt=Yt=zt=null,ga=!1,xa=0,Yc.current=null,a===null||a.return===null){$t=1,Ma=i,jt=null;break}e:{var p=t,E=a.return,I=a,z=i;if(i=rn,I.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var te=z,ve=I,ye=ve.tag;if((ve.mode&1)===0&&(ye===0||ye===11||ye===15)){var ge=ve.alternate;ge?(ve.updateQueue=ge.updateQueue,ve.memoizedState=ge.memoizedState,ve.lanes=ge.lanes):(ve.updateQueue=null,ve.memoizedState=null)}var Le=Lh(E);if(Le!==null){Le.flags&=-257,Dh(Le,E,I,p,i),Le.mode&1&&Nh(p,te,i),i=Le,z=te;var ze=i.updateQueue;if(ze===null){var Ve=new Set;Ve.add(z),i.updateQueue=Ve}else ze.add(z);break e}else{if((i&1)===0){Nh(p,te,i),iu();break e}z=Error(n(426))}}else if(Ft&&I.mode&1){var Vt=Lh(E);if(Vt!==null){(Vt.flags&65536)===0&&(Vt.flags|=256),Dh(Vt,E,I,p,i),pc(gs(z,I));break e}}p=z=gs(z,I),$t!==4&&($t=2),Ea===null?Ea=[p]:Ea.push(p),p=E;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var $=Rh(p,z,i);nh(p,$);break e;case 1:I=z;var V=p.type,K=p.stateNode;if((p.flags&128)===0&&(typeof V.getDerivedStateFromError=="function"||K!==null&&typeof K.componentDidCatch=="function"&&(ar===null||!ar.has(K)))){p.flags|=65536,i&=-i,p.lanes|=i;var we=Ph(p,I,i);nh(p,we);break e}}p=p.return}while(p!==null)}up(a)}catch(Xe){i=Xe,jt===a&&a!==null&&(jt=a=a.return);continue}break}while(!0)}function lp(){var t=Lo.current;return Lo.current=bo,t===null?bo:t}function iu(){($t===0||$t===3||$t===2)&&($t=4),Jt===null||(Lr&268435455)===0&&(Do&268435455)===0||cr(Jt,rn)}function Bo(t,i){var a=_t;_t|=2;var l=lp();(Jt!==t||rn!==i)&&(Di=null,Ir(t,i));do try{Bx();break}catch(d){op(t,d)}while(!0);if(gc(),_t=a,Lo.current=l,jt!==null)throw Error(n(261));return Jt=null,rn=0,$t}function Bx(){for(;jt!==null;)cp(jt)}function zx(){for(;jt!==null&&!W();)cp(jt)}function cp(t){var i=hp(t.alternate,t,Un);t.memoizedProps=t.pendingProps,i===null?up(t):jt=i,Yc.current=null}function up(t){var i=t;do{var a=i.alternate;if(t=i.return,(i.flags&32768)===0){if(a=Lx(a,i,Un),a!==null){jt=a;return}}else{if(a=Dx(a,i),a!==null){a.flags&=32767,jt=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{$t=6,jt=null;return}}if(i=i.sibling,i!==null){jt=i;return}jt=i=t}while(i!==null);$t===0&&($t=5)}function Ur(t,i,a){var l=At,d=Xn.transition;try{Xn.transition=null,At=1,Hx(t,i,a,l)}finally{Xn.transition=d,At=l}return null}function Hx(t,i,a,l){do ys();while(or!==null);if((_t&6)!==0)throw Error(n(327));a=t.finishedWork;var d=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var p=a.lanes|a.childLanes;if(Xa(t,p),t===Jt&&(jt=Jt=null,rn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Uo||(Uo=!0,pp(it,function(){return ys(),null})),p=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||p){p=Xn.transition,Xn.transition=null;var E=At;At=1;var I=_t;_t|=4,Yc.current=null,Ux(t,a),ep(a,t),ox(ic),$a=!!nc,ic=nc=null,t.current=a,kx(a),Te(),_t=I,At=E,Xn.transition=p}else t.current=a;if(Uo&&(Uo=!1,or=t,ko=d),p=t.pendingLanes,p===0&&(ar=null),an(a.stateNode),bn(t,Me()),i!==null)for(l=t.onRecoverableError,a=0;a<i.length;a++)d=i[a],l(d.value,{componentStack:d.stack,digest:d.digest});if(Io)throw Io=!1,t=Zc,Zc=null,t;return(ko&1)!==0&&t.tag!==0&&ys(),p=t.pendingLanes,(p&1)!==0?t===Qc?wa++:(wa=0,Qc=t):wa=0,nr(),null}function ys(){if(or!==null){var t=Zd(ko),i=Xn.transition,a=At;try{if(Xn.transition=null,At=16>t?16:t,or===null)var l=!1;else{if(t=or,or=null,ko=0,(_t&6)!==0)throw Error(n(331));var d=_t;for(_t|=4,ke=t.current;ke!==null;){var p=ke,E=p.child;if((ke.flags&16)!==0){var I=p.deletions;if(I!==null){for(var z=0;z<I.length;z++){var te=I[z];for(ke=te;ke!==null;){var ve=ke;switch(ve.tag){case 0:case 11:case 15:Sa(8,ve,p)}var ye=ve.child;if(ye!==null)ye.return=ve,ke=ye;else for(;ke!==null;){ve=ke;var ge=ve.sibling,Le=ve.return;if($h(ve),ve===te){ke=null;break}if(ge!==null){ge.return=Le,ke=ge;break}ke=Le}}}var ze=p.alternate;if(ze!==null){var Ve=ze.child;if(Ve!==null){ze.child=null;do{var Vt=Ve.sibling;Ve.sibling=null,Ve=Vt}while(Ve!==null)}}ke=p}}if((p.subtreeFlags&2064)!==0&&E!==null)E.return=p,ke=E;else e:for(;ke!==null;){if(p=ke,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:Sa(9,p,p.return)}var $=p.sibling;if($!==null){$.return=p.return,ke=$;break e}ke=p.return}}var V=t.current;for(ke=V;ke!==null;){E=ke;var K=E.child;if((E.subtreeFlags&2064)!==0&&K!==null)K.return=E,ke=K;else e:for(E=V;ke!==null;){if(I=ke,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:No(9,I)}}catch(Xe){Ht(I,I.return,Xe)}if(I===E){ke=null;break e}var we=I.sibling;if(we!==null){we.return=I.return,ke=we;break e}ke=I.return}}if(_t=d,nr(),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(wt,t)}catch{}l=!0}return l}finally{At=a,Xn.transition=i}}return!1}function dp(t,i,a){i=gs(a,i),i=Rh(t,i,1),t=rr(t,i,1),i=vn(),t!==null&&(Sn(t,1,i),bn(t,i))}function Ht(t,i,a){if(t.tag===3)dp(t,t,a);else for(;i!==null;){if(i.tag===3){dp(i,t,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ar===null||!ar.has(l))){t=gs(a,t),t=Ph(i,t,1),i=rr(i,t,1),t=vn(),i!==null&&(Sn(i,1,t),bn(i,t));break}}i=i.return}}function Vx(t,i,a){var l=t.pingCache;l!==null&&l.delete(i),i=vn(),t.pingedLanes|=t.suspendedLanes&a,Jt===t&&(rn&a)===a&&($t===4||$t===3&&(rn&130023424)===rn&&500>Me()-Kc?Ir(t,0):$c|=a),bn(t,i)}function fp(t,i){i===0&&((t.mode&1)===0?i=1:(i=Qn,Qn<<=1,(Qn&130023424)===0&&(Qn=4194304)));var a=vn();t=Pi(t,i),t!==null&&(Sn(t,i,a),bn(t,a))}function Gx(t){var i=t.memoizedState,a=0;i!==null&&(a=i.retryLane),fp(t,a)}function jx(t,i){var a=0;switch(t.tag){case 13:var l=t.stateNode,d=t.memoizedState;d!==null&&(a=d.retryLane);break;case 19:l=t.stateNode;break;default:throw Error(n(314))}l!==null&&l.delete(i),fp(t,a)}var hp;hp=function(t,i,a){if(t!==null)if(t.memoizedProps!==i.pendingProps||Mn.current)wn=!0;else{if((t.lanes&a)===0&&(i.flags&128)===0)return wn=!1,Nx(t,i,a);wn=(t.flags&131072)!==0}else wn=!1,Ft&&(i.flags&1048576)!==0&&Xf(i,po,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;Ro(t,i),t=i.pendingProps;var d=ls(i,ln.current);ps(i,a),d=Ac(null,i,l,t,d,a);var p=Cc();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,En(l)?(p=!0,uo(i)):p=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,yc(i),d.updater=Ao,i.stateNode=d,d._reactInternals=i,Ic(i,l,t,a),i=Oc(null,i,l,!0,p,a)):(i.tag=0,Ft&&p&&uc(i),xn(null,i,d,a),i=i.child),i;case 16:l=i.elementType;e:{switch(Ro(t,i),t=i.pendingProps,d=l._init,l=d(l._payload),i.type=l,d=i.tag=Xx(l),t=ti(l,t),d){case 0:i=Fc(null,i,l,t,a);break e;case 1:i=Bh(null,i,l,t,a);break e;case 11:i=Ih(null,i,l,t,a);break e;case 14:i=Uh(null,i,l,ti(l.type,t),a);break e}throw Error(n(306,l,""))}return i;case 0:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:ti(l,d),Fc(t,i,l,d,a);case 1:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:ti(l,d),Bh(t,i,l,d,a);case 3:e:{if(zh(i),t===null)throw Error(n(387));l=i.pendingProps,p=i.memoizedState,d=p.element,th(t,i),yo(i,l,null,a);var E=i.memoizedState;if(l=E.element,p.isDehydrated)if(p={element:l,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){d=gs(Error(n(423)),i),i=Hh(t,i,l,a,d);break e}else if(l!==d){d=gs(Error(n(424)),i),i=Hh(t,i,l,a,d);break e}else for(In=Ji(i.stateNode.containerInfo.firstChild),Dn=i,Ft=!0,ei=null,a=Jf(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ds(),l===d){i=Li(t,i,a);break e}xn(t,i,l,a)}i=i.child}return i;case 5:return rh(i),t===null&&hc(i),l=i.type,d=i.pendingProps,p=t!==null?t.memoizedProps:null,E=d.children,rc(l,d)?E=null:p!==null&&rc(l,p)&&(i.flags|=32),Oh(t,i),xn(t,i,E,a),i.child;case 6:return t===null&&hc(i),null;case 13:return Vh(t,i,a);case 4:return Sc(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=fs(i,null,l,a):xn(t,i,l,a),i.child;case 11:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:ti(l,d),Ih(t,i,l,d,a);case 7:return xn(t,i,i.pendingProps,a),i.child;case 8:return xn(t,i,i.pendingProps.children,a),i.child;case 12:return xn(t,i,i.pendingProps.children,a),i.child;case 10:e:{if(l=i.type._context,d=i.pendingProps,p=i.memoizedProps,E=d.value,Dt(xo,l._currentValue),l._currentValue=E,p!==null)if(Jn(p.value,E)){if(p.children===d.children&&!Mn.current){i=Li(t,i,a);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var I=p.dependencies;if(I!==null){E=p.child;for(var z=I.firstContext;z!==null;){if(z.context===l){if(p.tag===1){z=Ni(-1,a&-a),z.tag=2;var te=p.updateQueue;if(te!==null){te=te.shared;var ve=te.pending;ve===null?z.next=z:(z.next=ve.next,ve.next=z),te.pending=z}}p.lanes|=a,z=p.alternate,z!==null&&(z.lanes|=a),vc(p.return,a,i),I.lanes|=a;break}z=z.next}}else if(p.tag===10)E=p.type===i.type?null:p.child;else if(p.tag===18){if(E=p.return,E===null)throw Error(n(341));E.lanes|=a,I=E.alternate,I!==null&&(I.lanes|=a),vc(E,a,i),E=p.sibling}else E=p.child;if(E!==null)E.return=p;else for(E=p;E!==null;){if(E===i){E=null;break}if(p=E.sibling,p!==null){p.return=E.return,E=p;break}E=E.return}p=E}xn(t,i,d.children,a),i=i.child}return i;case 9:return d=i.type,l=i.pendingProps.children,ps(i,a),d=jn(d),l=l(d),i.flags|=1,xn(t,i,l,a),i.child;case 14:return l=i.type,d=ti(l,i.pendingProps),d=ti(l.type,d),Uh(t,i,l,d,a);case 15:return kh(t,i,i.type,i.pendingProps,a);case 17:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:ti(l,d),Ro(t,i),i.tag=1,En(l)?(t=!0,uo(i)):t=!1,ps(i,a),Ah(i,l,d),Ic(i,l,d,a),Oc(null,i,l,!0,t,a);case 19:return jh(t,i,a);case 22:return Fh(t,i,a)}throw Error(n(156,i.tag))};function pp(t,i){return ne(t,i)}function Wx(t,i,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,i,a,l){return new Wx(t,i,a,l)}function ru(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Xx(t){if(typeof t=="function")return ru(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Z)return 11;if(t===ue)return 14}return 2}function ur(t,i){var a=t.alternate;return a===null?(a=qn(t.tag,i,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=i,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,i=t.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function zo(t,i,a,l,d,p){var E=2;if(l=t,typeof t=="function")ru(t)&&(E=1);else if(typeof t=="string")E=5;else e:switch(t){case U:return kr(a.children,d,p,i);case H:E=8,d|=8;break;case b:return t=qn(12,a,i,d|2),t.elementType=b,t.lanes=p,t;case J:return t=qn(13,a,i,d),t.elementType=J,t.lanes=p,t;case de:return t=qn(19,a,i,d),t.elementType=de,t.lanes=p,t;case se:return Ho(a,d,p,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case A:E=10;break e;case B:E=9;break e;case Z:E=11;break e;case ue:E=14;break e;case oe:E=16,l=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=qn(E,a,i,d),i.elementType=t,i.type=l,i.lanes=p,i}function kr(t,i,a,l){return t=qn(7,t,l,i),t.lanes=a,t}function Ho(t,i,a,l){return t=qn(22,t,l,i),t.elementType=se,t.lanes=a,t.stateNode={isHidden:!1},t}function su(t,i,a){return t=qn(6,t,null,i),t.lanes=a,t}function au(t,i,a){return i=qn(4,t.children!==null?t.children:[],t.key,i),i.lanes=a,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function qx(t,i,a,l,d){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Hn(0),this.expirationTimes=Hn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hn(0),this.identifierPrefix=l,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function ou(t,i,a,l,d,p,E,I,z){return t=new qx(t,i,a,I,z),i===1?(i=1,p===!0&&(i|=8)):i=0,p=qn(3,null,null,i),t.current=p,p.stateNode=t,p.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},yc(p),t}function Yx(t,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:l==null?null:""+l,children:t,containerInfo:i,implementation:a}}function mp(t){if(!t)return tr;t=t._reactInternals;e:{if(hi(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(En(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(En(a))return Gf(t,a,i)}return i}function gp(t,i,a,l,d,p,E,I,z){return t=ou(a,l,!0,t,d,p,E,I,z),t.context=mp(null),a=t.current,l=vn(),d=lr(a),p=Ni(l,d),p.callback=i??null,rr(a,p,d),t.current.lanes=d,Sn(t,d,l),bn(t,l),t}function Vo(t,i,a,l){var d=i.current,p=vn(),E=lr(d);return a=mp(a),i.context===null?i.context=a:i.pendingContext=a,i=Ni(p,E),i.payload={element:t},l=l===void 0?null:l,l!==null&&(i.callback=l),t=rr(d,i,E),t!==null&&(ri(t,d,E,p),_o(t,d,E)),E}function Go(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function xp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<i?a:i}}function lu(t,i){xp(t,i),(t=t.alternate)&&xp(t,i)}function $x(){return null}var vp=typeof reportError=="function"?reportError:function(t){console.error(t)};function cu(t){this._internalRoot=t}jo.prototype.render=cu.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Vo(t,i,null,null)},jo.prototype.unmount=cu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;Dr(function(){Vo(null,t,null,null)}),i[bi]=null}};function jo(t){this._internalRoot=t}jo.prototype.unstable_scheduleHydration=function(t){if(t){var i=ef();t={blockedOn:null,target:t,priority:i};for(var a=0;a<Ki.length&&i!==0&&i<Ki[a].priority;a++);Ki.splice(a,0,t),a===0&&rf(t)}};function uu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Wo(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function _p(){}function Kx(t,i,a,l,d){if(d){if(typeof l=="function"){var p=l;l=function(){var te=Go(E);p.call(te)}}var E=gp(i,l,t,0,null,!1,!1,"",_p);return t._reactRootContainer=E,t[bi]=E.current,la(t.nodeType===8?t.parentNode:t),Dr(),E}for(;d=t.lastChild;)t.removeChild(d);if(typeof l=="function"){var I=l;l=function(){var te=Go(z);I.call(te)}}var z=ou(t,0,!1,null,null,!1,!1,"",_p);return t._reactRootContainer=z,t[bi]=z.current,la(t.nodeType===8?t.parentNode:t),Dr(function(){Vo(i,z,a,l)}),z}function Xo(t,i,a,l,d){var p=a._reactRootContainer;if(p){var E=p;if(typeof d=="function"){var I=d;d=function(){var z=Go(E);I.call(z)}}Vo(i,E,t,d)}else E=Kx(a,i,t,d,l);return Go(E)}Qd=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var a=qt(i.pendingLanes);a!==0&&(Il(i,a|1),bn(i,Me()),(_t&6)===0&&(_s=Me()+500,nr()))}break;case 13:Dr(function(){var l=Pi(t,1);if(l!==null){var d=vn();ri(l,t,1,d)}}),lu(t,1)}},Ul=function(t){if(t.tag===13){var i=Pi(t,134217728);if(i!==null){var a=vn();ri(i,t,134217728,a)}lu(t,134217728)}},Jd=function(t){if(t.tag===13){var i=lr(t),a=Pi(t,i);if(a!==null){var l=vn();ri(a,t,i,l)}lu(t,i)}},ef=function(){return At},tf=function(t,i){var a=At;try{return At=t,i()}finally{At=a}},Ce=function(t,i,a){switch(i){case"input":if(ut(t,a),i=a.name,a.type==="radio"&&i!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==t&&l.form===t.form){var d=lo(l);if(!d)throw Error(n(90));pt(l),ut(l,d)}}}break;case"textarea":me(t,a);break;case"select":i=a.value,i!=null&&D(t,!!a.multiple,i,!1)}},It=tu,Xt=Dr;var Zx={usingClientEntryPoint:!1,Events:[da,as,lo,Pe,st,tu]},Ta={findFiberByHostInstance:Tr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Qx={bundleType:Ta.bundleType,version:Ta.version,rendererPackageName:Ta.rendererPackageName,rendererConfig:Ta.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=P(t),t===null?null:t.stateNode},findFiberByHostInstance:Ta.findFiberByHostInstance||$x,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qo.isDisabled&&qo.supportsFiber)try{wt=qo.inject(Qx),mt=qo}catch{}}return An.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Zx,An.createPortal=function(t,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!uu(i))throw Error(n(200));return Yx(t,i,null,a)},An.createRoot=function(t,i){if(!uu(t))throw Error(n(299));var a=!1,l="",d=vp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=ou(t,1,!1,null,null,a,!1,l,d),t[bi]=i.current,la(t.nodeType===8?t.parentNode:t),new cu(i)},An.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=P(i),t=t===null?null:t.stateNode,t},An.flushSync=function(t){return Dr(t)},An.hydrate=function(t,i,a){if(!Wo(i))throw Error(n(200));return Xo(null,t,i,!0,a)},An.hydrateRoot=function(t,i,a){if(!uu(t))throw Error(n(405));var l=a!=null&&a.hydratedSources||null,d=!1,p="",E=vp;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(p=a.identifierPrefix),a.onRecoverableError!==void 0&&(E=a.onRecoverableError)),i=gp(i,null,t,1,a??null,d,!1,p,E),t[bi]=i.current,la(t),l)for(t=0;t<l.length;t++)a=l[t],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new jo(i)},An.render=function(t,i,a){if(!Wo(i))throw Error(n(200));return Xo(null,t,i,!1,a)},An.unmountComponentAtNode=function(t){if(!Wo(t))throw Error(n(40));return t._reactRootContainer?(Dr(function(){Xo(null,null,t,!1,function(){t._reactRootContainer=null,t[bi]=null})}),!0):!1},An.unstable_batchedUpdates=tu,An.unstable_renderSubtreeIntoContainer=function(t,i,a,l){if(!Wo(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Xo(t,i,a,!1,l)},An.version="18.3.1-next-f1338f8080-20240426",An}var Ap;function a0(){if(Ap)return hu.exports;Ap=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),hu.exports=s0(),hu.exports}var Cp;function o0(){if(Cp)return Yo;Cp=1;var s=a0();return Yo.createRoot=s.createRoot,Yo.hydrateRoot=s.hydrateRoot,Yo}var l0=o0();const Rp=[{label:"الرئيسية",route:"/",iconClass:"fa-solid fa-house"},{label:"الخدمات",route:"/",scrollToId:"services",iconClass:"fa-solid fa-grip"},{label:"التصنيفات",route:"/category",iconClass:"fa-solid fa-layer-group"},{label:"حجز الحلاقين",route:"/barbers",iconClass:"fa-solid fa-scissors"},{label:"أضف خدمة",route:"/add-service",requiresAuth:!0,iconClass:"fa-solid fa-circle-plus"},{label:"طلبات الخدمات",route:"/service-requests",iconClass:"fa-solid fa-thumbtack"}],Pp=[{label:"العروض",route:"/offers",requiresAuth:!0,iconClass:"fa-solid fa-tag"},{label:"المجتمع",route:"/community",iconClass:"fa-solid fa-users"},{label:"تحميل التطبيق",route:"/download",iconClass:"fa-solid fa-mobile-screen-button"}];function c0({currentRoute:s,cartCount:e,user:n,isDark:r,onToggleTheme:o,onNavigate:c,onLogout:u}){const[f,h]=Be.useState(!1),[m,x]=Be.useState(!1),_=Be.useRef(null);Be.useEffect(()=>{const S=T=>{_.current&&!_.current.contains(T.target)&&x(!1)},w=T=>{T.key==="Escape"&&(h(!1),x(!1))};return document.addEventListener("mousedown",S),document.addEventListener("keydown",w),()=>{document.removeEventListener("mousedown",S),document.removeEventListener("keydown",w)}},[]);const y=S=>{if(h(!1),x(!1),S.requiresAuth&&!n){c("/login",{redirectAfterLogin:S.route});return}c(S.route,{scrollToId:S.scrollToId})};return g.jsxs(g.Fragment,{children:[g.jsx("header",{className:"sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-900/95",children:g.jsxs("div",{className:"mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-2 px-3 py-3 sm:px-4",children:[g.jsx("button",{type:"button",onClick:()=>{h(!1),x(!1),c("/")},className:"shrink-0 whitespace-nowrap text-xl font-extrabold tracking-tight text-primary transition hover:text-primary-dark sm:text-2xl",children:"ElaWamy"}),g.jsxs("nav",{className:"hidden flex-nowrap items-center gap-1 xl:flex",children:[Rp.map(S=>{const w=s===S.route&&!S.scrollToId;return g.jsx("button",{type:"button",onClick:()=>y(S),className:`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-semibold transition ${w?"bg-primary-light text-primary-dark dark:bg-primary/20 dark:text-emerald-300":"text-ink-soft hover:bg-gray-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800"}`,children:S.label},S.label)}),g.jsxs("div",{className:"relative",ref:_,children:[g.jsxs("button",{type:"button",onClick:()=>x(S=>!S),className:"inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-semibold text-ink-soft transition hover:bg-gray-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800",children:[g.jsx("span",{children:"المزيد"}),g.jsx("i",{className:`fa-solid fa-chevron-down text-xs transition-transform ${m?"rotate-180":""}`})]}),m&&g.jsx("div",{className:"absolute left-0 top-full mt-2 w-48 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-card dark:border-slate-700 dark:bg-slate-900",children:Pp.map(S=>g.jsxs("button",{type:"button",onClick:()=>y(S),className:"flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-right text-sm font-semibold text-ink transition hover:bg-primary-light hover:text-primary-dark dark:text-slate-200 dark:hover:bg-slate-800",children:[g.jsx("i",{className:`${S.iconClass} w-4 text-primary`}),g.jsx("span",{children:S.label})]},S.label))})]})]}),g.jsxs("div",{className:"flex shrink-0 flex-nowrap items-center gap-1.5",children:[g.jsx("button",{type:"button",onClick:o,title:r?"الوضع النهاري":"الوضع الليلي","aria-label":r?"تفعيل الوضع النهاري":"تفعيل الوضع الليلي",className:"inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-ink-soft transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-amber-400",children:g.jsx("i",{className:`fa-solid ${r?"fa-sun":"fa-moon"} text-base`})}),g.jsx("button",{type:"button",title:"الرسائل","aria-label":"الرسائل",onClick:()=>n?c("/messages"):c("/login",{redirectAfterLogin:"/messages"}),className:`hidden h-10 w-10 items-center justify-center rounded-xl border transition sm:inline-flex ${s==="/messages"?"border-primary bg-primary-light text-primary-dark dark:bg-primary/20 dark:text-emerald-300":"border-gray-200 bg-white text-ink-soft hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"}`,children:g.jsx("i",{className:"fa-solid fa-envelope text-base"})}),g.jsx("button",{type:"button",title:"الدعم الفني","aria-label":"الدعم الفني",onClick:()=>c("/support"),className:`hidden h-10 w-10 items-center justify-center rounded-xl border transition sm:inline-flex ${s==="/support"?"border-primary bg-primary-light text-primary-dark dark:bg-primary/20 dark:text-emerald-300":"border-gray-200 bg-white text-ink-soft hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"}`,children:g.jsx("i",{className:"fa-solid fa-headset text-base"})}),g.jsxs("button",{type:"button",title:"السلة","aria-label":"السلة",onClick:()=>c("/cart"),className:`relative inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 text-sm font-bold transition sm:px-3 ${s==="/cart"?"border-primary bg-primary-light text-primary-dark dark:bg-primary/20 dark:text-emerald-300":"border-gray-200 bg-white text-ink hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"}`,children:[g.jsx("i",{className:"fa-solid fa-cart-shopping text-base text-primary"}),g.jsx("span",{className:"hidden md:inline",children:"السلة"}),e>0&&g.jsx("span",{className:"inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-white",children:e})]}),n?g.jsxs("div",{className:"hidden items-center gap-1.5 sm:flex",children:[g.jsxs("button",{type:"button",onClick:()=>c("/profile"),className:"inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-primary/30 bg-primary-light px-3 text-sm font-bold text-primary-dark transition hover:bg-primary hover:text-white dark:bg-primary/20 dark:text-emerald-300",children:[g.jsx("i",{className:"fa-solid fa-user text-sm"}),g.jsx("span",{children:n.name})]}),g.jsx("button",{type:"button",onClick:u,title:"خروج","aria-label":"خروج",className:"inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-red-600 transition hover:bg-red-50 dark:border-slate-700 dark:bg-slate-800",children:g.jsx("i",{className:"fa-solid fa-right-from-bracket text-sm"})})]}):g.jsxs("button",{type:"button",onClick:()=>c("/login"),className:"hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-primary bg-white px-3.5 text-sm font-bold text-primary transition hover:bg-primary hover:text-white dark:bg-slate-900 sm:inline-flex",children:[g.jsx("i",{className:"fa-solid fa-right-to-bracket text-sm"}),g.jsx("span",{children:"دخول / تسجيل"})]}),g.jsx("button",{type:"button","aria-label":"فتح القائمة",onClick:()=>h(!0),className:"inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-ink transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 xl:hidden",children:g.jsx("i",{className:"fa-solid fa-bars text-lg"})})]})]})}),g.jsxs("div",{className:`fixed inset-0 z-[120] transition-opacity duration-300 xl:hidden ${f?"pointer-events-auto opacity-100":"pointer-events-none opacity-0"}`,children:[g.jsx("div",{onClick:()=>h(!1),className:"absolute inset-0 bg-slate-950/50 backdrop-blur-sm"}),g.jsxs("aside",{className:`absolute bottom-0 left-0 top-0 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out dark:bg-slate-900 ${f?"translate-x-0":"-translate-x-full"}`,children:[g.jsxs("div",{className:"flex items-center justify-between border-b border-gray-200 px-4 py-4 dark:border-slate-800",children:[g.jsx("span",{className:"text-xl font-extrabold text-primary",children:"ElaWamy"}),g.jsx("button",{type:"button","aria-label":"إغلاق القائمة",onClick:()=>h(!1),className:"inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 text-ink-soft transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300",children:g.jsx("i",{className:"fa-solid fa-xmark text-lg"})})]}),g.jsxs("div",{className:"custom-scrollbar flex-1 space-y-1 overflow-y-auto p-3",children:[[...Rp,...Pp].map(S=>g.jsxs("button",{type:"button",onClick:()=>y(S),className:`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-semibold transition ${s===S.route&&!S.scrollToId?"bg-primary-light text-primary-dark dark:bg-primary/20 dark:text-emerald-300":"text-ink hover:bg-canvas dark:text-slate-200 dark:hover:bg-slate-800"}`,children:[g.jsx("i",{className:`${S.iconClass} w-5 text-primary`}),g.jsx("span",{children:S.label})]},S.label)),g.jsx("div",{className:"my-2 border-t border-gray-100 dark:border-slate-800"}),g.jsxs("button",{type:"button",onClick:()=>{h(!1),n?c("/messages"):c("/login",{redirectAfterLogin:"/messages"})},className:"flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-semibold text-ink hover:bg-canvas dark:text-slate-200 dark:hover:bg-slate-800",children:[g.jsx("i",{className:"fa-solid fa-envelope w-5 text-primary"}),g.jsx("span",{children:"الرسائل"})]}),g.jsxs("button",{type:"button",onClick:()=>{h(!1),c("/support")},className:"flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-semibold text-ink hover:bg-canvas dark:text-slate-200 dark:hover:bg-slate-800",children:[g.jsx("i",{className:"fa-solid fa-headset w-5 text-primary"}),g.jsx("span",{children:"الدعم الفني"})]})]}),g.jsx("div",{className:"border-t border-gray-200 p-4 dark:border-slate-800",children:n?g.jsxs("div",{className:"flex items-center justify-between gap-2",children:[g.jsx("button",{type:"button",onClick:()=>{h(!1),c("/profile")},className:"flex-1 rounded-xl bg-primary-light px-3 py-2.5 text-sm font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:n.name}),g.jsx("button",{type:"button",onClick:()=>{h(!1),u()},className:"rounded-xl border border-red-200 px-3 py-2.5 text-sm font-bold text-red-600 dark:border-red-900",children:"خروج"})]}):g.jsx("button",{type:"button",onClick:()=>{h(!1),c("/login")},className:"w-full rounded-xl bg-primary py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark",children:"تسجيل الدخول"})})]})]})]})}const u0=[{label:"الرئيسية",route:"/"},{label:"الخدمات",route:"/",scrollToId:"services"},{label:"حجز الحلاقين",route:"/barbers"},{label:"تحميل التطبيق",route:"/download"},{label:"أضف خدمة",route:"/add-service",requiresAuth:!0},{label:"الطلبات",route:"/orders"},{label:"حسابي",route:"/profile"},{label:"الدعم الفني",route:"/support"},{label:"من عمل الموقع",route:"/creator"}];function d0({user:s,onNavigate:e}){return g.jsx("footer",{className:"mt-12 border-t border-gray-200 bg-white py-9 transition-colors dark:border-slate-800 dark:bg-slate-900",children:g.jsxs("div",{className:"mx-auto max-w-7xl px-4",children:[g.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-6 pb-6",children:[g.jsxs("div",{children:[g.jsx("div",{className:"text-xl font-extrabold text-primary",children:"ElaWamy"}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-400",children:"سوق الخدمات الرقمية العربية"})]}),g.jsx("ul",{className:"flex flex-wrap gap-x-5 gap-y-2",children:u0.map(n=>g.jsx("li",{children:g.jsx("button",{type:"button",onClick:()=>{n.requiresAuth&&!s?e("/login",{redirectAfterLogin:n.route}):e(n.route,{scrollToId:n.scrollToId})},className:"text-sm font-medium text-ink-soft transition hover:text-primary dark:text-slate-400 dark:hover:text-emerald-400",children:n.label})},n.label))})]}),g.jsxs("div",{className:"border-t border-gray-100 pt-5 text-center text-xs text-ink-soft dark:border-slate-800 dark:text-slate-500",children:["© ",new Date().getFullYear()," ElaWamy. جميع الحقوق محفوظة."]})]})})}function f0({progress:s,visible:e}){return g.jsx("div",{dir:"ltr","aria-hidden":"true",className:`pointer-events-none fixed left-0 right-0 top-0 z-[9999] h-[3px] transition-opacity duration-300 ${e?"opacity-100":"opacity-0"}`,children:g.jsx("div",{className:"h-full bg-gradient-to-r from-primary-dark via-primary to-emerald-400 shadow-[0_0_10px_rgba(21,148,127,0.8)] transition-[width] duration-200 ease-out",style:{width:`${s}%`}})})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fd="170",h0=0,Np=1,p0=2,Hm=1,m0=2,Bi=3,Sr=0,Pn=1,zi=2,_r=0,ks=1,Lp=2,Dp=3,Ip=4,g0=5,Wr=100,x0=101,v0=102,_0=103,y0=104,S0=200,M0=201,E0=202,w0=203,Yu=204,$u=205,T0=206,b0=207,A0=208,C0=209,R0=210,P0=211,N0=212,L0=213,D0=214,Ku=0,Zu=1,Qu=2,Bs=3,Ju=4,ed=5,td=6,nd=7,Vm=0,I0=1,U0=2,yr=0,k0=1,F0=2,O0=3,B0=4,z0=5,H0=6,V0=7,Gm=300,zs=301,Hs=302,id=303,rd=304,Al=306,sd=1e3,qr=1001,ad=1002,ui=1003,G0=1004,$o=1005,yi=1006,gu=1007,Yr=1008,ji=1009,jm=1010,Wm=1011,ka=1012,Od=1013,$r=1014,Hi=1015,Fa=1016,Bd=1017,zd=1018,Vs=1020,Xm=35902,qm=1021,Ym=1022,ci=1023,$m=1024,Km=1025,Fs=1026,Gs=1027,Zm=1028,Hd=1029,Qm=1030,Vd=1031,Gd=1033,vl=33776,_l=33777,yl=33778,Sl=33779,od=35840,ld=35841,cd=35842,ud=35843,dd=36196,fd=37492,hd=37496,pd=37808,md=37809,gd=37810,xd=37811,vd=37812,_d=37813,yd=37814,Sd=37815,Md=37816,Ed=37817,wd=37818,Td=37819,bd=37820,Ad=37821,Ml=36492,Cd=36494,Rd=36495,Jm=36283,Pd=36284,Nd=36285,Ld=36286,j0=3200,W0=3201,eg=0,X0=1,vr="",$n="srgb",Ws="srgb-linear",Cl="linear",Rt="srgb",Ss=7680,Up=519,q0=512,Y0=513,$0=514,tg=515,K0=516,Z0=517,Q0=518,J0=519,kp=35044,Fp="300 es",Vi=2e3,wl=2001;class Xs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=Math.PI/180,Dd=180/Math.PI;function Oa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[n&63|128]+fn[n>>8&255]+"-"+fn[n>>16&255]+fn[n>>24&255]+fn[r&255]+fn[r>>8&255]+fn[r>>16&255]+fn[r>>24&255]).toLowerCase()}function Rn(s,e,n){return Math.max(e,Math.min(n,s))}function ev(s,e){return(s%e+e)%e}function vu(s,e,n){return(1-n)*s+n*e}function Aa(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class xt{constructor(e=0,n=0){xt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,o=e.elements;return this.x=o[0]*n+o[3]*r+o[6],this.y=o[1]*n+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Rn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),o=Math.sin(n),c=this.x-e.x,u=this.y-e.y;return this.x=c*r-u*o+e.x,this.y=c*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ot{constructor(e,n,r,o,c,u,f,h,m){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,o,c,u,f,h,m)}set(e,n,r,o,c,u,f,h,m){const x=this.elements;return x[0]=e,x[1]=o,x[2]=f,x[3]=n,x[4]=c,x[5]=h,x[6]=r,x[7]=u,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,c=this.elements,u=r[0],f=r[3],h=r[6],m=r[1],x=r[4],_=r[7],y=r[2],S=r[5],w=r[8],T=o[0],M=o[3],v=o[6],L=o[1],N=o[4],R=o[7],q=o[2],F=o[5],U=o[8];return c[0]=u*T+f*L+h*q,c[3]=u*M+f*N+h*F,c[6]=u*v+f*R+h*U,c[1]=m*T+x*L+_*q,c[4]=m*M+x*N+_*F,c[7]=m*v+x*R+_*U,c[2]=y*T+S*L+w*q,c[5]=y*M+S*N+w*F,c[8]=y*v+S*R+w*U,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],u=e[4],f=e[5],h=e[6],m=e[7],x=e[8];return n*u*x-n*f*m-r*c*x+r*f*h+o*c*m-o*u*h}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],u=e[4],f=e[5],h=e[6],m=e[7],x=e[8],_=x*u-f*m,y=f*h-x*c,S=m*c-u*h,w=n*_+r*y+o*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=_*T,e[1]=(o*m-x*r)*T,e[2]=(f*r-o*u)*T,e[3]=y*T,e[4]=(x*n-o*h)*T,e[5]=(o*c-f*n)*T,e[6]=S*T,e[7]=(r*h-m*n)*T,e[8]=(u*n-r*c)*T,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,o,c,u,f){const h=Math.cos(c),m=Math.sin(c);return this.set(r*h,r*m,-r*(h*u+m*f)+u+e,-o*m,o*h,-o*(-m*u+h*f)+f+n,0,0,1),this}scale(e,n){return this.premultiply(_u.makeScale(e,n)),this}rotate(e){return this.premultiply(_u.makeRotation(-e)),this}translate(e,n){return this.premultiply(_u.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<9;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _u=new ot;function ng(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Tl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tv(){const s=Tl("canvas");return s.style.display="block",s}const Op={};function Da(s){s in Op||(Op[s]=!0,console.warn(s))}function nv(s,e,n){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:r()}}setTimeout(c,n)})}function iv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const yt={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Rt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Rt&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vr?Cl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Bp=[.64,.33,.3,.6,.15,.06],zp=[.2126,.7152,.0722],Hp=[.3127,.329],Vp=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);yt.define({[Ws]:{primaries:Bp,whitePoint:Hp,transfer:Cl,toXYZ:Vp,fromXYZ:Gp,luminanceCoefficients:zp,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:Bp,whitePoint:Hp,transfer:Rt,toXYZ:Vp,fromXYZ:Gp,luminanceCoefficients:zp,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}});let Ms;class sv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=Tl("canvas")),Ms.width=e.width,Ms.height=e.height;const r=Ms.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ms}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Tl("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=Gi(c[u]/255)*255;return r.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(Gi(n[r]/255)*255):n[r]=Gi(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let av=0;class ig{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Oa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?c.push(yu(o[u].image)):c.push(yu(o[u]))}else c=yu(o);r.url=c}return n||(e.images[this.uuid]=r),r}}function yu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ov=0;class Nn extends Xs{constructor(e=Nn.DEFAULT_IMAGE,n=Nn.DEFAULT_MAPPING,r=qr,o=qr,c=yi,u=Yr,f=ci,h=ji,m=Nn.DEFAULT_ANISOTROPY,x=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Oa(),this.name="",this.source=new ig(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=m,this.format=f,this.internalFormat=null,this.type=h,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sd:e.x=e.x-Math.floor(e.x);break;case qr:e.x=e.x<0?0:1;break;case ad:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sd:e.y=e.y-Math.floor(e.y);break;case qr:e.y=e.y<0?0:1;break;case ad:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Gm;Nn.DEFAULT_ANISOTROPY=1;class Pt{constructor(e=0,n=0,r=0,o=1){Pt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,o){return this.x=e,this.y=n,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,c=this.w,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*o+u[12]*c,this.y=u[1]*n+u[5]*r+u[9]*o+u[13]*c,this.z=u[2]*n+u[6]*r+u[10]*o+u[14]*c,this.w=u[3]*n+u[7]*r+u[11]*o+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,o,c;const h=e.elements,m=h[0],x=h[4],_=h[8],y=h[1],S=h[5],w=h[9],T=h[2],M=h[6],v=h[10];if(Math.abs(x-y)<.01&&Math.abs(_-T)<.01&&Math.abs(w-M)<.01){if(Math.abs(x+y)<.1&&Math.abs(_+T)<.1&&Math.abs(w+M)<.1&&Math.abs(m+S+v-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const N=(m+1)/2,R=(S+1)/2,q=(v+1)/2,F=(x+y)/4,U=(_+T)/4,H=(w+M)/4;return N>R&&N>q?N<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(N),o=F/r,c=U/r):R>q?R<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(R),r=F/o,c=H/o):q<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(q),r=U/c,o=H/c),this.set(r,o,c,n),this}let L=Math.sqrt((M-w)*(M-w)+(_-T)*(_-T)+(y-x)*(y-x));return Math.abs(L)<.001&&(L=1),this.x=(M-w)/L,this.y=(_-T)/L,this.z=(y-x)/L,this.w=Math.acos((m+S+v-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lv extends Xs{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Pt(0,0,e,n),this.scissorTest=!1,this.viewport=new Pt(0,0,e,n);const o={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new Nn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=c.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=n,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new ig(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kr extends lv{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class rg extends Nn{constructor(e=null,n=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=ui,this.minFilter=ui,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cv extends Nn{constructor(e=null,n=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=ui,this.minFilter=ui,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ba{constructor(e=0,n=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=o}static slerpFlat(e,n,r,o,c,u,f){let h=r[o+0],m=r[o+1],x=r[o+2],_=r[o+3];const y=c[u+0],S=c[u+1],w=c[u+2],T=c[u+3];if(f===0){e[n+0]=h,e[n+1]=m,e[n+2]=x,e[n+3]=_;return}if(f===1){e[n+0]=y,e[n+1]=S,e[n+2]=w,e[n+3]=T;return}if(_!==T||h!==y||m!==S||x!==w){let M=1-f;const v=h*y+m*S+x*w+_*T,L=v>=0?1:-1,N=1-v*v;if(N>Number.EPSILON){const q=Math.sqrt(N),F=Math.atan2(q,v*L);M=Math.sin(M*F)/q,f=Math.sin(f*F)/q}const R=f*L;if(h=h*M+y*R,m=m*M+S*R,x=x*M+w*R,_=_*M+T*R,M===1-f){const q=1/Math.sqrt(h*h+m*m+x*x+_*_);h*=q,m*=q,x*=q,_*=q}}e[n]=h,e[n+1]=m,e[n+2]=x,e[n+3]=_}static multiplyQuaternionsFlat(e,n,r,o,c,u){const f=r[o],h=r[o+1],m=r[o+2],x=r[o+3],_=c[u],y=c[u+1],S=c[u+2],w=c[u+3];return e[n]=f*w+x*_+h*S-m*y,e[n+1]=h*w+x*y+m*_-f*S,e[n+2]=m*w+x*S+f*y-h*_,e[n+3]=x*w-f*_-h*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,o){return this._x=e,this._y=n,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,o=e._y,c=e._z,u=e._order,f=Math.cos,h=Math.sin,m=f(r/2),x=f(o/2),_=f(c/2),y=h(r/2),S=h(o/2),w=h(c/2);switch(u){case"XYZ":this._x=y*x*_+m*S*w,this._y=m*S*_-y*x*w,this._z=m*x*w+y*S*_,this._w=m*x*_-y*S*w;break;case"YXZ":this._x=y*x*_+m*S*w,this._y=m*S*_-y*x*w,this._z=m*x*w-y*S*_,this._w=m*x*_+y*S*w;break;case"ZXY":this._x=y*x*_-m*S*w,this._y=m*S*_+y*x*w,this._z=m*x*w+y*S*_,this._w=m*x*_-y*S*w;break;case"ZYX":this._x=y*x*_-m*S*w,this._y=m*S*_+y*x*w,this._z=m*x*w-y*S*_,this._w=m*x*_+y*S*w;break;case"YZX":this._x=y*x*_+m*S*w,this._y=m*S*_+y*x*w,this._z=m*x*w-y*S*_,this._w=m*x*_-y*S*w;break;case"XZY":this._x=y*x*_-m*S*w,this._y=m*S*_-y*x*w,this._z=m*x*w+y*S*_,this._w=m*x*_+y*S*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],o=n[4],c=n[8],u=n[1],f=n[5],h=n[9],m=n[2],x=n[6],_=n[10],y=r+f+_;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(x-h)*S,this._y=(c-m)*S,this._z=(u-o)*S}else if(r>f&&r>_){const S=2*Math.sqrt(1+r-f-_);this._w=(x-h)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(c+m)/S}else if(f>_){const S=2*Math.sqrt(1+f-r-_);this._w=(c-m)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(h+x)/S}else{const S=2*Math.sqrt(1+_-r-f);this._w=(u-o)/S,this._x=(c+m)/S,this._y=(h+x)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rn(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,n/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,o=e._y,c=e._z,u=e._w,f=n._x,h=n._y,m=n._z,x=n._w;return this._x=r*x+u*f+o*m-c*h,this._y=o*x+u*h+c*f-r*m,this._z=c*x+u*m+r*h-o*f,this._w=u*x-r*f-o*h-c*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,o=this._y,c=this._z,u=this._w;let f=u*e._w+r*e._x+o*e._y+c*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=u,this._x=r,this._y=o,this._z=c,this;const h=1-f*f;if(h<=Number.EPSILON){const S=1-n;return this._w=S*u+n*this._w,this._x=S*r+n*this._x,this._y=S*o+n*this._y,this._z=S*c+n*this._z,this.normalize(),this}const m=Math.sqrt(h),x=Math.atan2(m,f),_=Math.sin((1-n)*x)/m,y=Math.sin(n*x)/m;return this._w=u*_+this._w*y,this._x=r*_+this._x*y,this._y=o*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,n=0,r=0){Y.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(jp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(jp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*n+c[3]*r+c[6]*o,this.y=c[1]*n+c[4]*r+c[7]*o,this.z=c[2]*n+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,c=e.elements,u=1/(c[3]*n+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*r+c[8]*o+c[12])*u,this.y=(c[1]*n+c[5]*r+c[9]*o+c[13])*u,this.z=(c[2]*n+c[6]*r+c[10]*o+c[14])*u,this}applyQuaternion(e){const n=this.x,r=this.y,o=this.z,c=e.x,u=e.y,f=e.z,h=e.w,m=2*(u*o-f*r),x=2*(f*n-c*o),_=2*(c*r-u*n);return this.x=n+h*m+u*_-f*x,this.y=r+h*x+f*m-c*_,this.z=o+h*_+c*x-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*n+c[4]*r+c[8]*o,this.y=c[1]*n+c[5]*r+c[9]*o,this.z=c[2]*n+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,o=e.y,c=e.z,u=n.x,f=n.y,h=n.z;return this.x=o*h-c*f,this.y=c*u-r*h,this.z=r*f-o*u,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Su.copy(this).projectOnVector(e),this.sub(Su)}reflect(e){return this.sub(Su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Rn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return n*n+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const o=Math.sin(n)*e;return this.x=o*Math.sin(r),this.y=Math.cos(n)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Su=new Y,jp=new Ba;class za{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(si.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(si.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=si.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let u=0,f=c.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,si):si.fromBufferAttribute(c,u),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ko.copy(r.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}const o=e.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),Zo.subVectors(this.max,Ca),Es.subVectors(e.a,Ca),ws.subVectors(e.b,Ca),Ts.subVectors(e.c,Ca),fr.subVectors(ws,Es),hr.subVectors(Ts,ws),Fr.subVectors(Es,Ts);let n=[0,-fr.z,fr.y,0,-hr.z,hr.y,0,-Fr.z,Fr.y,fr.z,0,-fr.x,hr.z,0,-hr.x,Fr.z,0,-Fr.x,-fr.y,fr.x,0,-hr.y,hr.x,0,-Fr.y,Fr.x,0];return!Mu(n,Es,ws,Ts,Zo)||(n=[1,0,0,0,1,0,0,0,1],!Mu(n,Es,ws,Ts,Zo))?!1:(Qo.crossVectors(fr,hr),n=[Qo.x,Qo.y,Qo.z],Mu(n,Es,ws,Ts,Zo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ii=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],si=new Y,Ko=new za,Es=new Y,ws=new Y,Ts=new Y,fr=new Y,hr=new Y,Fr=new Y,Ca=new Y,Zo=new Y,Qo=new Y,Or=new Y;function Mu(s,e,n,r,o){for(let c=0,u=s.length-3;c<=u;c+=3){Or.fromArray(s,c);const f=o.x*Math.abs(Or.x)+o.y*Math.abs(Or.y)+o.z*Math.abs(Or.z),h=e.dot(Or),m=n.dot(Or),x=r.dot(Or);if(Math.max(-Math.max(h,m,x),Math.min(h,m,x))>f)return!1}return!0}const uv=new za,Ra=new Y,Eu=new Y;class Rl{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):uv.setFromPoints(e).getCenter(r);let o=0;for(let c=0,u=e.length;c<u;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);const n=Ra.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),o=(r-this.radius)*.5;this.center.addScaledVector(Ra,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(Eu)),this.expandByPoint(Ra.copy(e.center).sub(Eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ui=new Y,wu=new Y,Jo=new Y,pr=new Y,Tu=new Y,el=new Y,bu=new Y;class sg{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ui.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,n),Ui.distanceToSquared(e))}distanceSqToSegment(e,n,r,o){wu.copy(e).add(n).multiplyScalar(.5),Jo.copy(n).sub(e).normalize(),pr.copy(this.origin).sub(wu);const c=e.distanceTo(n)*.5,u=-this.direction.dot(Jo),f=pr.dot(this.direction),h=-pr.dot(Jo),m=pr.lengthSq(),x=Math.abs(1-u*u);let _,y,S,w;if(x>0)if(_=u*h-f,y=u*f-h,w=c*x,_>=0)if(y>=-w)if(y<=w){const T=1/x;_*=T,y*=T,S=_*(_+u*y+2*f)+y*(u*_+y+2*h)+m}else y=c,_=Math.max(0,-(u*y+f)),S=-_*_+y*(y+2*h)+m;else y=-c,_=Math.max(0,-(u*y+f)),S=-_*_+y*(y+2*h)+m;else y<=-w?(_=Math.max(0,-(-u*c+f)),y=_>0?-c:Math.min(Math.max(-c,-h),c),S=-_*_+y*(y+2*h)+m):y<=w?(_=0,y=Math.min(Math.max(-c,-h),c),S=y*(y+2*h)+m):(_=Math.max(0,-(u*c+f)),y=_>0?c:Math.min(Math.max(-c,-h),c),S=-_*_+y*(y+2*h)+m);else y=u>0?-c:c,_=Math.max(0,-(u*y+f)),S=-_*_+y*(y+2*h)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(wu).addScaledVector(Jo,y),S}intersectSphere(e,n){Ui.subVectors(e.center,this.origin);const r=Ui.dot(this.direction),o=Ui.dot(Ui)-r*r,c=e.radius*e.radius;if(o>c)return null;const u=Math.sqrt(c-o),f=r-u,h=r+u;return h<0?null:f<0?this.at(h,n):this.at(f,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,o,c,u,f,h;const m=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,o=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,o=(e.min.x-y.x)*m),x>=0?(c=(e.min.y-y.y)*x,u=(e.max.y-y.y)*x):(c=(e.max.y-y.y)*x,u=(e.min.y-y.y)*x),r>u||c>o||((c>r||isNaN(r))&&(r=c),(u<o||isNaN(o))&&(o=u),_>=0?(f=(e.min.z-y.z)*_,h=(e.max.z-y.z)*_):(f=(e.max.z-y.z)*_,h=(e.min.z-y.z)*_),r>h||f>o)||((f>r||r!==r)&&(r=f),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,n)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,n,r,o,c){Tu.subVectors(n,e),el.subVectors(r,e),bu.crossVectors(Tu,el);let u=this.direction.dot(bu),f;if(u>0){if(o)return null;f=1}else if(u<0)f=-1,u=-u;else return null;pr.subVectors(this.origin,e);const h=f*this.direction.dot(el.crossVectors(pr,el));if(h<0)return null;const m=f*this.direction.dot(Tu.cross(pr));if(m<0||h+m>u)return null;const x=-f*pr.dot(bu);return x<0?null:this.at(x/u,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(e,n,r,o,c,u,f,h,m,x,_,y,S,w,T,M){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,o,c,u,f,h,m,x,_,y,S,w,T,M)}set(e,n,r,o,c,u,f,h,m,x,_,y,S,w,T,M){const v=this.elements;return v[0]=e,v[4]=n,v[8]=r,v[12]=o,v[1]=c,v[5]=u,v[9]=f,v[13]=h,v[2]=m,v[6]=x,v[10]=_,v[14]=y,v[3]=S,v[7]=w,v[11]=T,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,o=1/bs.setFromMatrixColumn(e,0).length(),c=1/bs.setFromMatrixColumn(e,1).length(),u=1/bs.setFromMatrixColumn(e,2).length();return n[0]=r[0]*o,n[1]=r[1]*o,n[2]=r[2]*o,n[3]=0,n[4]=r[4]*c,n[5]=r[5]*c,n[6]=r[6]*c,n[7]=0,n[8]=r[8]*u,n[9]=r[9]*u,n[10]=r[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,o=e.y,c=e.z,u=Math.cos(r),f=Math.sin(r),h=Math.cos(o),m=Math.sin(o),x=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const y=u*x,S=u*_,w=f*x,T=f*_;n[0]=h*x,n[4]=-h*_,n[8]=m,n[1]=S+w*m,n[5]=y-T*m,n[9]=-f*h,n[2]=T-y*m,n[6]=w+S*m,n[10]=u*h}else if(e.order==="YXZ"){const y=h*x,S=h*_,w=m*x,T=m*_;n[0]=y+T*f,n[4]=w*f-S,n[8]=u*m,n[1]=u*_,n[5]=u*x,n[9]=-f,n[2]=S*f-w,n[6]=T+y*f,n[10]=u*h}else if(e.order==="ZXY"){const y=h*x,S=h*_,w=m*x,T=m*_;n[0]=y-T*f,n[4]=-u*_,n[8]=w+S*f,n[1]=S+w*f,n[5]=u*x,n[9]=T-y*f,n[2]=-u*m,n[6]=f,n[10]=u*h}else if(e.order==="ZYX"){const y=u*x,S=u*_,w=f*x,T=f*_;n[0]=h*x,n[4]=w*m-S,n[8]=y*m+T,n[1]=h*_,n[5]=T*m+y,n[9]=S*m-w,n[2]=-m,n[6]=f*h,n[10]=u*h}else if(e.order==="YZX"){const y=u*h,S=u*m,w=f*h,T=f*m;n[0]=h*x,n[4]=T-y*_,n[8]=w*_+S,n[1]=_,n[5]=u*x,n[9]=-f*x,n[2]=-m*x,n[6]=S*_+w,n[10]=y-T*_}else if(e.order==="XZY"){const y=u*h,S=u*m,w=f*h,T=f*m;n[0]=h*x,n[4]=-_,n[8]=m*x,n[1]=y*_+T,n[5]=u*x,n[9]=S*_-w,n[2]=w*_-S,n[6]=f*x,n[10]=T*_+y}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dv,e,fv)}lookAt(e,n,r){const o=this.elements;return kn.subVectors(e,n),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),mr.crossVectors(r,kn),mr.lengthSq()===0&&(Math.abs(r.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),mr.crossVectors(r,kn)),mr.normalize(),tl.crossVectors(kn,mr),o[0]=mr.x,o[4]=tl.x,o[8]=kn.x,o[1]=mr.y,o[5]=tl.y,o[9]=kn.y,o[2]=mr.z,o[6]=tl.z,o[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,c=this.elements,u=r[0],f=r[4],h=r[8],m=r[12],x=r[1],_=r[5],y=r[9],S=r[13],w=r[2],T=r[6],M=r[10],v=r[14],L=r[3],N=r[7],R=r[11],q=r[15],F=o[0],U=o[4],H=o[8],b=o[12],A=o[1],B=o[5],Z=o[9],J=o[13],de=o[2],ue=o[6],oe=o[10],se=o[14],O=o[3],ce=o[7],ae=o[11],k=o[15];return c[0]=u*F+f*A+h*de+m*O,c[4]=u*U+f*B+h*ue+m*ce,c[8]=u*H+f*Z+h*oe+m*ae,c[12]=u*b+f*J+h*se+m*k,c[1]=x*F+_*A+y*de+S*O,c[5]=x*U+_*B+y*ue+S*ce,c[9]=x*H+_*Z+y*oe+S*ae,c[13]=x*b+_*J+y*se+S*k,c[2]=w*F+T*A+M*de+v*O,c[6]=w*U+T*B+M*ue+v*ce,c[10]=w*H+T*Z+M*oe+v*ae,c[14]=w*b+T*J+M*se+v*k,c[3]=L*F+N*A+R*de+q*O,c[7]=L*U+N*B+R*ue+q*ce,c[11]=L*H+N*Z+R*oe+q*ae,c[15]=L*b+N*J+R*se+q*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],o=e[8],c=e[12],u=e[1],f=e[5],h=e[9],m=e[13],x=e[2],_=e[6],y=e[10],S=e[14],w=e[3],T=e[7],M=e[11],v=e[15];return w*(+c*h*_-o*m*_-c*f*y+r*m*y+o*f*S-r*h*S)+T*(+n*h*S-n*m*y+c*u*y-o*u*S+o*m*x-c*h*x)+M*(+n*m*_-n*f*S-c*u*_+r*u*S+c*f*x-r*m*x)+v*(-o*f*x-n*h*_+n*f*y+o*u*_-r*u*y+r*h*x)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],u=e[4],f=e[5],h=e[6],m=e[7],x=e[8],_=e[9],y=e[10],S=e[11],w=e[12],T=e[13],M=e[14],v=e[15],L=_*M*m-T*y*m+T*h*S-f*M*S-_*h*v+f*y*v,N=w*y*m-x*M*m-w*h*S+u*M*S+x*h*v-u*y*v,R=x*T*m-w*_*m+w*f*S-u*T*S-x*f*v+u*_*v,q=w*_*h-x*T*h-w*f*y+u*T*y+x*f*M-u*_*M,F=n*L+r*N+o*R+c*q;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/F;return e[0]=L*U,e[1]=(T*y*c-_*M*c-T*o*S+r*M*S+_*o*v-r*y*v)*U,e[2]=(f*M*c-T*h*c+T*o*m-r*M*m-f*o*v+r*h*v)*U,e[3]=(_*h*c-f*y*c-_*o*m+r*y*m+f*o*S-r*h*S)*U,e[4]=N*U,e[5]=(x*M*c-w*y*c+w*o*S-n*M*S-x*o*v+n*y*v)*U,e[6]=(w*h*c-u*M*c-w*o*m+n*M*m+u*o*v-n*h*v)*U,e[7]=(u*y*c-x*h*c+x*o*m-n*y*m-u*o*S+n*h*S)*U,e[8]=R*U,e[9]=(w*_*c-x*T*c-w*r*S+n*T*S+x*r*v-n*_*v)*U,e[10]=(u*T*c-w*f*c+w*r*m-n*T*m-u*r*v+n*f*v)*U,e[11]=(x*f*c-u*_*c-x*r*m+n*_*m+u*r*S-n*f*S)*U,e[12]=q*U,e[13]=(x*T*o-w*_*o+w*r*y-n*T*y-x*r*M+n*_*M)*U,e[14]=(w*f*o-u*T*o-w*r*h+n*T*h+u*r*M-n*f*M)*U,e[15]=(u*_*o-x*f*o+x*r*h-n*_*h-u*r*y+n*f*y)*U,this}scale(e){const n=this.elements,r=e.x,o=e.y,c=e.z;return n[0]*=r,n[4]*=o,n[8]*=c,n[1]*=r,n[5]*=o,n[9]*=c,n[2]*=r,n[6]*=o,n[10]*=c,n[3]*=r,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,o))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),o=Math.sin(n),c=1-r,u=e.x,f=e.y,h=e.z,m=c*u,x=c*f;return this.set(m*u+r,m*f-o*h,m*h+o*f,0,m*f+o*h,x*f+r,x*h-o*u,0,m*h-o*f,x*h+o*u,c*h*h+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,o,c,u){return this.set(1,r,c,0,e,1,u,0,n,o,1,0,0,0,0,1),this}compose(e,n,r){const o=this.elements,c=n._x,u=n._y,f=n._z,h=n._w,m=c+c,x=u+u,_=f+f,y=c*m,S=c*x,w=c*_,T=u*x,M=u*_,v=f*_,L=h*m,N=h*x,R=h*_,q=r.x,F=r.y,U=r.z;return o[0]=(1-(T+v))*q,o[1]=(S+R)*q,o[2]=(w-N)*q,o[3]=0,o[4]=(S-R)*F,o[5]=(1-(y+v))*F,o[6]=(M+L)*F,o[7]=0,o[8]=(w+N)*U,o[9]=(M-L)*U,o[10]=(1-(y+T))*U,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,r){const o=this.elements;let c=bs.set(o[0],o[1],o[2]).length();const u=bs.set(o[4],o[5],o[6]).length(),f=bs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),e.x=o[12],e.y=o[13],e.z=o[14],ai.copy(this);const m=1/c,x=1/u,_=1/f;return ai.elements[0]*=m,ai.elements[1]*=m,ai.elements[2]*=m,ai.elements[4]*=x,ai.elements[5]*=x,ai.elements[6]*=x,ai.elements[8]*=_,ai.elements[9]*=_,ai.elements[10]*=_,n.setFromRotationMatrix(ai),r.x=c,r.y=u,r.z=f,this}makePerspective(e,n,r,o,c,u,f=Vi){const h=this.elements,m=2*c/(n-e),x=2*c/(r-o),_=(n+e)/(n-e),y=(r+o)/(r-o);let S,w;if(f===Vi)S=-(u+c)/(u-c),w=-2*u*c/(u-c);else if(f===wl)S=-u/(u-c),w=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=m,h[4]=0,h[8]=_,h[12]=0,h[1]=0,h[5]=x,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,r,o,c,u,f=Vi){const h=this.elements,m=1/(n-e),x=1/(r-o),_=1/(u-c),y=(n+e)*m,S=(r+o)*x;let w,T;if(f===Vi)w=(u+c)*_,T=-2*_;else if(f===wl)w=c*_,T=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-y,h[1]=0,h[5]=2*x,h[9]=0,h[13]=-S,h[2]=0,h[6]=0,h[10]=T,h[14]=-w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<16;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const bs=new Y,ai=new Ot,dv=new Y(0,0,0),fv=new Y(1,1,1),mr=new Y,tl=new Y,kn=new Y,Wp=new Ot,Xp=new Ba;class Si{constructor(e=0,n=0,r=0,o=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,o=this._order){return this._x=e,this._y=n,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const o=e.elements,c=o[0],u=o[4],f=o[8],h=o[1],m=o[5],x=o[9],_=o[2],y=o[6],S=o[10];switch(n){case"XYZ":this._y=Math.asin(Rn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-x,S),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(f,S),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(h,c));break;case"ZYX":this._y=Math.asin(-Rn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(h,c)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(Rn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(f,S));break;case"XZY":this._z=Math.asin(-Rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(f,c)):(this._x=Math.atan2(-x,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return Wp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wp,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Xp.setFromEuler(this),this.setFromQuaternion(Xp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class ag{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hv=0;const qp=new Y,As=new Ba,ki=new Ot,nl=new Y,Pa=new Y,pv=new Y,mv=new Ba,Yp=new Y(1,0,0),$p=new Y(0,1,0),Kp=new Y(0,0,1),Zp={type:"added"},gv={type:"removed"},Cs={type:"childadded",child:null},Au={type:"childremoved",child:null};class sn extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new Y,n=new Si,r=new Ba,o=new Y(1,1,1);function c(){r.setFromEuler(n,!1)}function u(){n.setFromQuaternion(r,void 0,!1)}n._onChange(c),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ot},normalMatrix:{value:new ot}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ag,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return As.setFromAxisAngle(e,n),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,n){return As.setFromAxisAngle(e,n),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Yp,e)}rotateY(e){return this.rotateOnAxis($p,e)}rotateZ(e){return this.rotateOnAxis(Kp,e)}translateOnAxis(e,n){return qp.copy(e).applyQuaternion(this.quaternion),this.position.add(qp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Yp,e)}translateY(e){return this.translateOnAxis($p,e)}translateZ(e){return this.translateOnAxis(Kp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?nl.copy(e):nl.set(e,n,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Pa,nl,this.up):ki.lookAt(nl,Pa,this.up),this.quaternion.setFromRotationMatrix(ki),o&&(ki.extractRotation(o.matrixWorld),As.setFromRotationMatrix(ki),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zp),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(gv),Au.child=e,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zp),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,n);if(u!==void 0)return u}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function c(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let m=0,x=h.length;m<x;m++){const _=h[m];c(e.shapes,_)}else c(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,m=this.material.length;h<m;h++)f.push(c(e.materials,this.material[h]));o.material=f}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];o.animations.push(c(e.animations,h))}}if(n){const f=u(e.geometries),h=u(e.materials),m=u(e.textures),x=u(e.images),_=u(e.shapes),y=u(e.skeletons),S=u(e.animations),w=u(e.nodes);f.length>0&&(r.geometries=f),h.length>0&&(r.materials=h),m.length>0&&(r.textures=m),x.length>0&&(r.images=x),_.length>0&&(r.shapes=_),y.length>0&&(r.skeletons=y),S.length>0&&(r.animations=S),w.length>0&&(r.nodes=w)}return r.object=o,r;function u(f){const h=[];for(const m in f){const x=f[m];delete x.metadata,h.push(x)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}sn.DEFAULT_UP=new Y(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const oi=new Y,Fi=new Y,Cu=new Y,Oi=new Y,Rs=new Y,Ps=new Y,Qp=new Y,Ru=new Y,Pu=new Y,Nu=new Y,Lu=new Pt,Du=new Pt,Iu=new Pt;class li{constructor(e=new Y,n=new Y,r=new Y){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,o){o.subVectors(r,n),oi.subVectors(e,n),o.cross(oi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,n,r,o,c){oi.subVectors(o,n),Fi.subVectors(r,n),Cu.subVectors(e,n);const u=oi.dot(oi),f=oi.dot(Fi),h=oi.dot(Cu),m=Fi.dot(Fi),x=Fi.dot(Cu),_=u*m-f*f;if(_===0)return c.set(0,0,0),null;const y=1/_,S=(m*h-f*x)*y,w=(u*x-f*h)*y;return c.set(1-S-w,w,S)}static containsPoint(e,n,r,o){return this.getBarycoord(e,n,r,o,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,n,r,o,c,u,f,h){return this.getBarycoord(e,n,r,o,Oi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(c,Oi.x),h.addScaledVector(u,Oi.y),h.addScaledVector(f,Oi.z),h)}static getInterpolatedAttribute(e,n,r,o,c,u){return Lu.setScalar(0),Du.setScalar(0),Iu.setScalar(0),Lu.fromBufferAttribute(e,n),Du.fromBufferAttribute(e,r),Iu.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Lu,c.x),u.addScaledVector(Du,c.y),u.addScaledVector(Iu,c.z),u}static isFrontFacing(e,n,r,o){return oi.subVectors(r,n),Fi.subVectors(e,n),oi.cross(Fi).dot(o)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,o){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,r,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),oi.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return li.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,o,c){return li.getInterpolation(e,this.a,this.b,this.c,n,r,o,c)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,o=this.b,c=this.c;let u,f;Rs.subVectors(o,r),Ps.subVectors(c,r),Ru.subVectors(e,r);const h=Rs.dot(Ru),m=Ps.dot(Ru);if(h<=0&&m<=0)return n.copy(r);Pu.subVectors(e,o);const x=Rs.dot(Pu),_=Ps.dot(Pu);if(x>=0&&_<=x)return n.copy(o);const y=h*_-x*m;if(y<=0&&h>=0&&x<=0)return u=h/(h-x),n.copy(r).addScaledVector(Rs,u);Nu.subVectors(e,c);const S=Rs.dot(Nu),w=Ps.dot(Nu);if(w>=0&&S<=w)return n.copy(c);const T=S*m-h*w;if(T<=0&&m>=0&&w<=0)return f=m/(m-w),n.copy(r).addScaledVector(Ps,f);const M=x*w-S*_;if(M<=0&&_-x>=0&&S-w>=0)return Qp.subVectors(c,o),f=(_-x)/(_-x+(S-w)),n.copy(o).addScaledVector(Qp,f);const v=1/(M+T+y);return u=T*v,f=y*v,n.copy(r).addScaledVector(Rs,u).addScaledVector(Ps,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},il={h:0,s:0,l:0};function Uu(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class Et{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,o=yt.workingColorSpace){return this.r=e,this.g=n,this.b=r,yt.toWorkingColorSpace(this,o),this}setHSL(e,n,r,o=yt.workingColorSpace){if(e=ev(e,1),n=Rn(n,0,1),r=Rn(r,0,1),n===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+n):r+n-r*n,u=2*r-c;this.r=Uu(u,c,e+1/3),this.g=Uu(u,c,e),this.b=Uu(u,c,e-1/3)}return yt.toWorkingColorSpace(this,o),this}setStyle(e,n=$n){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=$n){const r=og[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return yt.fromWorkingColorSpace(hn.copy(this),e),Math.round(Rn(hn.r*255,0,255))*65536+Math.round(Rn(hn.g*255,0,255))*256+Math.round(Rn(hn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=yt.workingColorSpace){yt.fromWorkingColorSpace(hn.copy(this),n);const r=hn.r,o=hn.g,c=hn.b,u=Math.max(r,o,c),f=Math.min(r,o,c);let h,m;const x=(f+u)/2;if(f===u)h=0,m=0;else{const _=u-f;switch(m=x<=.5?_/(u+f):_/(2-u-f),u){case r:h=(o-c)/_+(o<c?6:0);break;case o:h=(c-r)/_+2;break;case c:h=(r-o)/_+4;break}h/=6}return e.h=h,e.s=m,e.l=x,e}getRGB(e,n=yt.workingColorSpace){return yt.fromWorkingColorSpace(hn.copy(this),n),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=$n){yt.fromWorkingColorSpace(hn.copy(this),e);const n=hn.r,r=hn.g,o=hn.b;return e!==$n?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,n,r){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+n,gr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(gr),e.getHSL(il);const r=vu(gr.h,il.h,n),o=vu(gr.s,il.s,n),c=vu(gr.l,il.l,n);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*n+c[3]*r+c[6]*o,this.g=c[1]*n+c[4]*r+c[7]*o,this.b=c[2]*n+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Et;Et.NAMES=og;let xv=0;class qs extends Xs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Oa(),this.name="",this.blending=ks,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=$u,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(r.blending=this.blending),this.side!==Sr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Yu&&(r.blendSrc=this.blendSrc),this.blendDst!==$u&&(r.blendDst=this.blendDst),this.blendEquation!==Wr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Up&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const u=[];for(const f in c){const h=c[f];delete h.metadata,u.push(h)}return u}if(n){const c=o(e.textures),u=o(e.images);c.length>0&&(r.textures=c),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const o=n.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=n[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jd extends qs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Vm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new Y,rl=new xt;class di{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=kp,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=n.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)rl.fromBufferAttribute(this,n),rl.applyMatrix3(e),this.setXY(n,rl.x,rl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix3(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix4(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Wt.fromBufferAttribute(this,n),Wt.applyNormalMatrix(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Wt.fromBufferAttribute(this,n),Wt.transformDirection(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Aa(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Cn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Aa(n,this.array)),n}setX(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Aa(n,this.array)),n}setY(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Aa(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Aa(n,this.array)),n}setW(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Cn(n,this.array),r=Cn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,o){return e*=this.itemSize,this.normalized&&(n=Cn(n,this.array),r=Cn(r,this.array),o=Cn(o,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,n,r,o,c){return e*=this.itemSize,this.normalized&&(n=Cn(n,this.array),r=Cn(r,this.array),o=Cn(o,this.array),c=Cn(c,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kp&&(e.usage=this.usage),e}}class lg extends di{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class cg extends di{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class Bn extends di{constructor(e,n,r){super(new Float32Array(e),n,r)}}let vv=0;const Yn=new Ot,ku=new sn,Ns=new Y,Fn=new za,Na=new za,tn=new Y;class fi extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=Oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ng(e)?cg:lg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new ot().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,n,r){return Yn.makeTranslation(e,n,r),this.applyMatrix4(Yn),this}scale(e,n,r){return Yn.makeScale(e,n,r),this.applyMatrix4(Yn),this}lookAt(e){return ku.lookAt(e),ku.updateMatrix(),this.applyMatrix4(ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Bn(r,3))}else{for(let r=0,o=n.count;r<o;r++){const c=e[r];n.setXYZ(r,c.x,c.y,c.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new za);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const c=n[r];Fn.setFromBufferAttribute(c),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const r=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),n)for(let c=0,u=n.length;c<u;c++){const f=n[c];Na.setFromBufferAttribute(f),this.morphTargetsRelative?(tn.addVectors(Fn.min,Na.min),Fn.expandByPoint(tn),tn.addVectors(Fn.max,Na.max),Fn.expandByPoint(tn)):(Fn.expandByPoint(Na.min),Fn.expandByPoint(Na.max))}Fn.getCenter(r);let o=0;for(let c=0,u=e.count;c<u;c++)tn.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(tn));if(n)for(let c=0,u=n.length;c<u;c++){const f=n[c],h=this.morphTargetsRelative;for(let m=0,x=f.count;m<x;m++)tn.fromBufferAttribute(f,m),h&&(Ns.fromBufferAttribute(e,m),tn.add(Ns)),o=Math.max(o,r.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),f=[],h=[];for(let H=0;H<r.count;H++)f[H]=new Y,h[H]=new Y;const m=new Y,x=new Y,_=new Y,y=new xt,S=new xt,w=new xt,T=new Y,M=new Y;function v(H,b,A){m.fromBufferAttribute(r,H),x.fromBufferAttribute(r,b),_.fromBufferAttribute(r,A),y.fromBufferAttribute(c,H),S.fromBufferAttribute(c,b),w.fromBufferAttribute(c,A),x.sub(m),_.sub(m),S.sub(y),w.sub(y);const B=1/(S.x*w.y-w.x*S.y);isFinite(B)&&(T.copy(x).multiplyScalar(w.y).addScaledVector(_,-S.y).multiplyScalar(B),M.copy(_).multiplyScalar(S.x).addScaledVector(x,-w.x).multiplyScalar(B),f[H].add(T),f[b].add(T),f[A].add(T),h[H].add(M),h[b].add(M),h[A].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let H=0,b=L.length;H<b;++H){const A=L[H],B=A.start,Z=A.count;for(let J=B,de=B+Z;J<de;J+=3)v(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const N=new Y,R=new Y,q=new Y,F=new Y;function U(H){q.fromBufferAttribute(o,H),F.copy(q);const b=f[H];N.copy(b),N.sub(q.multiplyScalar(q.dot(b))).normalize(),R.crossVectors(F,b);const B=R.dot(h[H])<0?-1:1;u.setXYZW(H,N.x,N.y,N.z,B)}for(let H=0,b=L.length;H<b;++H){const A=L[H],B=A.start,Z=A.count;for(let J=B,de=B+Z;J<de;J+=3)U(e.getX(J+0)),U(e.getX(J+1)),U(e.getX(J+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new di(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let y=0,S=r.count;y<S;y++)r.setXYZ(y,0,0,0);const o=new Y,c=new Y,u=new Y,f=new Y,h=new Y,m=new Y,x=new Y,_=new Y;if(e)for(let y=0,S=e.count;y<S;y+=3){const w=e.getX(y+0),T=e.getX(y+1),M=e.getX(y+2);o.fromBufferAttribute(n,w),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),x.subVectors(u,c),_.subVectors(o,c),x.cross(_),f.fromBufferAttribute(r,w),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,M),f.add(x),h.add(x),m.add(x),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=n.count;y<S;y+=3)o.fromBufferAttribute(n,y+0),c.fromBufferAttribute(n,y+1),u.fromBufferAttribute(n,y+2),x.subVectors(u,c),_.subVectors(o,c),x.cross(_),r.setXYZ(y+0,x.x,x.y,x.z),r.setXYZ(y+1,x.x,x.y,x.z),r.setXYZ(y+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(f,h){const m=f.array,x=f.itemSize,_=f.normalized,y=new m.constructor(h.length*x);let S=0,w=0;for(let T=0,M=h.length;T<M;T++){f.isInterleavedBufferAttribute?S=h[T]*f.data.stride+f.offset:S=h[T]*x;for(let v=0;v<x;v++)y[w++]=m[S++]}return new di(y,x,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new fi,r=this.index.array,o=this.attributes;for(const f in o){const h=o[f],m=e(h,r);n.setAttribute(f,m)}const c=this.morphAttributes;for(const f in c){const h=[],m=c[f];for(let x=0,_=m.length;x<_;x++){const y=m[x],S=e(y,r);h.push(S)}n.morphAttributes[f]=h}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,h=u.length;f<h;f++){const m=u[f];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const h in r){const m=r[h];e.data.attributes[h]=m.toJSON(e.data)}const o={};let c=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],x=[];for(let _=0,y=m.length;_<y;_++){const S=m[_];x.push(S.toJSON(e.data))}x.length>0&&(o[h]=x,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const o=e.attributes;for(const m in o){const x=o[m];this.setAttribute(m,x.clone(n))}const c=e.morphAttributes;for(const m in c){const x=[],_=c[m];for(let y=0,S=_.length;y<S;y++)x.push(_[y].clone(n));this.morphAttributes[m]=x}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,x=u.length;m<x;m++){const _=u[m];this.addGroup(_.start,_.count,_.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jp=new Ot,Br=new sg,sl=new Rl,em=new Y,al=new Y,ol=new Y,ll=new Y,Fu=new Y,cl=new Y,tm=new Y,ul=new Y;class Kn extends sn{constructor(e=new fi,n=new jd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const f=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}getVertexPosition(e,n){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,u=r.morphTargetsRelative;n.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(c&&f){cl.set(0,0,0);for(let h=0,m=c.length;h<m;h++){const x=f[h],_=c[h];x!==0&&(Fu.fromBufferAttribute(_,e),u?cl.addScaledVector(Fu,x):cl.addScaledVector(Fu.sub(n),x))}n.add(cl)}return n}raycast(e,n){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),sl.copy(r.boundingSphere),sl.applyMatrix4(c),Br.copy(e.ray).recast(e.near),!(sl.containsPoint(Br.origin)===!1&&(Br.intersectSphere(sl,em)===null||Br.origin.distanceToSquared(em)>(e.far-e.near)**2))&&(Jp.copy(c).invert(),Br.copy(e.ray).applyMatrix4(Jp),!(r.boundingBox!==null&&Br.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Br)))}_computeIntersections(e,n,r){let o;const c=this.geometry,u=this.material,f=c.index,h=c.attributes.position,m=c.attributes.uv,x=c.attributes.uv1,_=c.attributes.normal,y=c.groups,S=c.drawRange;if(f!==null)if(Array.isArray(u))for(let w=0,T=y.length;w<T;w++){const M=y[w],v=u[M.materialIndex],L=Math.max(M.start,S.start),N=Math.min(f.count,Math.min(M.start+M.count,S.start+S.count));for(let R=L,q=N;R<q;R+=3){const F=f.getX(R),U=f.getX(R+1),H=f.getX(R+2);o=dl(this,v,e,r,m,x,_,F,U,H),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=M.materialIndex,n.push(o))}}else{const w=Math.max(0,S.start),T=Math.min(f.count,S.start+S.count);for(let M=w,v=T;M<v;M+=3){const L=f.getX(M),N=f.getX(M+1),R=f.getX(M+2);o=dl(this,u,e,r,m,x,_,L,N,R),o&&(o.faceIndex=Math.floor(M/3),n.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let w=0,T=y.length;w<T;w++){const M=y[w],v=u[M.materialIndex],L=Math.max(M.start,S.start),N=Math.min(h.count,Math.min(M.start+M.count,S.start+S.count));for(let R=L,q=N;R<q;R+=3){const F=R,U=R+1,H=R+2;o=dl(this,v,e,r,m,x,_,F,U,H),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=M.materialIndex,n.push(o))}}else{const w=Math.max(0,S.start),T=Math.min(h.count,S.start+S.count);for(let M=w,v=T;M<v;M+=3){const L=M,N=M+1,R=M+2;o=dl(this,u,e,r,m,x,_,L,N,R),o&&(o.faceIndex=Math.floor(M/3),n.push(o))}}}}function _v(s,e,n,r,o,c,u,f){let h;if(e.side===Pn?h=r.intersectTriangle(u,c,o,!0,f):h=r.intersectTriangle(o,c,u,e.side===Sr,f),h===null)return null;ul.copy(f),ul.applyMatrix4(s.matrixWorld);const m=n.ray.origin.distanceTo(ul);return m<n.near||m>n.far?null:{distance:m,point:ul.clone(),object:s}}function dl(s,e,n,r,o,c,u,f,h,m){s.getVertexPosition(f,al),s.getVertexPosition(h,ol),s.getVertexPosition(m,ll);const x=_v(s,e,n,r,al,ol,ll,tm);if(x){const _=new Y;li.getBarycoord(tm,al,ol,ll,_),o&&(x.uv=li.getInterpolatedAttribute(o,f,h,m,_,new xt)),c&&(x.uv1=li.getInterpolatedAttribute(c,f,h,m,_,new xt)),u&&(x.normal=li.getInterpolatedAttribute(u,f,h,m,_,new Y),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const y={a:f,b:h,c:m,normal:new Y,materialIndex:0};li.getNormal(al,ol,ll,y.normal),x.face=y,x.barycoord=_}return x}class Ha extends fi{constructor(e=1,n=1,r=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:o,heightSegments:c,depthSegments:u};const f=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const h=[],m=[],x=[],_=[];let y=0,S=0;w("z","y","x",-1,-1,r,n,e,u,c,0),w("z","y","x",1,-1,r,n,-e,u,c,1),w("x","z","y",1,1,e,r,n,o,u,2),w("x","z","y",1,-1,e,r,-n,o,u,3),w("x","y","z",1,-1,e,n,r,o,c,4),w("x","y","z",-1,-1,e,n,-r,o,c,5),this.setIndex(h),this.setAttribute("position",new Bn(m,3)),this.setAttribute("normal",new Bn(x,3)),this.setAttribute("uv",new Bn(_,2));function w(T,M,v,L,N,R,q,F,U,H,b){const A=R/U,B=q/H,Z=R/2,J=q/2,de=F/2,ue=U+1,oe=H+1;let se=0,O=0;const ce=new Y;for(let ae=0;ae<oe;ae++){const k=ae*B-J;for(let re=0;re<ue;re++){const De=re*A-Z;ce[T]=De*L,ce[M]=k*N,ce[v]=de,m.push(ce.x,ce.y,ce.z),ce[T]=0,ce[M]=0,ce[v]=F>0?1:-1,x.push(ce.x,ce.y,ce.z),_.push(re/U),_.push(1-ae/H),se+=1}}for(let ae=0;ae<H;ae++)for(let k=0;k<U;k++){const re=y+k+ue*ae,De=y+k+ue*(ae+1),ee=y+(k+1)+ue*(ae+1),fe=y+(k+1)+ue*ae;h.push(re,De,fe),h.push(De,ee,fe),O+=6}f.addGroup(S,O,b),S+=O,y+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function js(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const o=s[n][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=o.clone():Array.isArray(o)?e[n][r]=o.slice():e[n][r]=o}}return e}function _n(s){const e={};for(let n=0;n<s.length;n++){const r=js(s[n]);for(const o in r)e[o]=r[o]}return e}function yv(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function ug(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const Sv={clone:js,merge:_n};var Mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mr extends qs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mv,this.fragmentShader=Ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=yv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?n.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?n.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[o]={type:"m4",value:u.toArray()}:n.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class dg extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Vi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xr=new Y,nm=new xt,im=new xt;class On extends dg{constructor(e=50,n=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Dd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dd*2*Math.atan(Math.tan(xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,n){return this.getViewBounds(e,nm,im),n.subVectors(im,nm)}setViewOffset(e,n,r,o,c,u){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(xu*.5*this.fov)/this.zoom,r=2*n,o=this.aspect*r,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,m=u.fullHeight;c+=u.offsetX*o/h,n-=u.offsetY*r/m,o*=u.width/h,r*=u.height/m}const f=this.filmOffset;f!==0&&(c+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ls=-90,Ds=1;class wv extends sn{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new On(Ls,Ds,e,n);o.layers=this.layers,this.add(o);const c=new On(Ls,Ds,e,n);c.layers=this.layers,this.add(c);const u=new On(Ls,Ds,e,n);u.layers=this.layers,this.add(u);const f=new On(Ls,Ds,e,n);f.layers=this.layers,this.add(f);const h=new On(Ls,Ds,e,n);h.layers=this.layers,this.add(h);const m=new On(Ls,Ds,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,o,c,u,f,h]=n;for(const m of n)this.remove(m);if(e===Vi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===wl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,f,h,m,x]=this.children,_=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(n,c),e.setRenderTarget(r,1,o),e.render(n,u),e.setRenderTarget(r,2,o),e.render(n,f),e.setRenderTarget(r,3,o),e.render(n,h),e.setRenderTarget(r,4,o),e.render(n,m),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,o),e.render(n,x),e.setRenderTarget(_,y,S),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class fg extends Nn{constructor(e,n,r,o,c,u,f,h,m,x){e=e!==void 0?e:[],n=n!==void 0?n:zs,super(e,n,r,o,c,u,f,h,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tv extends Kr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new fg(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:yi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ha(5,5,5),c=new Mr({name:"CubemapFromEquirect",uniforms:js(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Pn,blending:_r});c.uniforms.tEquirect.value=n;const u=new Kn(o,c),f=n.minFilter;return n.minFilter===Yr&&(n.minFilter=yi),new wv(1,10,this).update(e,u),n.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,n,r,o){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(n,r,o);e.setRenderTarget(c)}}const Ou=new Y,bv=new Y,Av=new ot;class Gr{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,o){return this.normal.set(e,n,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const o=Ou.subVectors(r,n).cross(bv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(Ou),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||Av.getNormalMatrix(e),o=this.coplanarPoint(Ou).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zr=new Rl,fl=new Y;class Wd{constructor(e=new Gr,n=new Gr,r=new Gr,o=new Gr,c=new Gr,u=new Gr){this.planes=[e,n,r,o,c,u]}set(e,n,r,o,c,u){const f=this.planes;return f[0].copy(e),f[1].copy(n),f[2].copy(r),f[3].copy(o),f[4].copy(c),f[5].copy(u),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Vi){const r=this.planes,o=e.elements,c=o[0],u=o[1],f=o[2],h=o[3],m=o[4],x=o[5],_=o[6],y=o[7],S=o[8],w=o[9],T=o[10],M=o[11],v=o[12],L=o[13],N=o[14],R=o[15];if(r[0].setComponents(h-c,y-m,M-S,R-v).normalize(),r[1].setComponents(h+c,y+m,M+S,R+v).normalize(),r[2].setComponents(h+u,y+x,M+w,R+L).normalize(),r[3].setComponents(h-u,y-x,M-w,R-L).normalize(),r[4].setComponents(h-f,y-_,M-T,R-N).normalize(),n===Vi)r[5].setComponents(h+f,y+_,M+T,R+N).normalize();else if(n===wl)r[5].setComponents(f,_,T,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){return zr.center.set(0,0,0),zr.radius=.7071067811865476,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){const n=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const o=n[r];if(fl.x=o.normal.x>0?e.max.x:e.min.x,fl.y=o.normal.y>0?e.max.y:e.min.y,fl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hg(){let s=null,e=!1,n=null,r=null;function o(c,u){n(c,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){s=c}}}function Cv(s){const e=new WeakMap;function n(f,h){const m=f.array,x=f.usage,_=m.byteLength,y=s.createBuffer();s.bindBuffer(h,y),s.bufferData(h,m,x),f.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(m instanceof Uint16Array)f.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:f.version,size:_}}function r(f,h,m){const x=h.array,_=h.updateRanges;if(s.bindBuffer(m,f),_.length===0)s.bufferSubData(m,0,x);else{_.sort((S,w)=>S.start-w.start);let y=0;for(let S=1;S<_.length;S++){const w=_[y],T=_[S];T.start<=w.start+w.count+1?w.count=Math.max(w.count,T.start+T.count-w.start):(++y,_[y]=T)}_.length=y+1;for(let S=0,w=_.length;S<w;S++){const T=_[S];s.bufferSubData(m,T.start*x.BYTES_PER_ELEMENT,x,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function c(f){f.isInterleavedBufferAttribute&&(f=f.data);const h=e.get(f);h&&(s.deleteBuffer(h.buffer),e.delete(f))}function u(f,h){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const x=e.get(f);(!x||x.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const m=e.get(f);if(m===void 0)e.set(f,n(f,h));else if(m.version<f.version){if(m.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,f,h),m.version=f.version}}return{get:o,remove:c,update:u}}class Pl extends fi{constructor(e=1,n=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:o};const c=e/2,u=n/2,f=Math.floor(r),h=Math.floor(o),m=f+1,x=h+1,_=e/f,y=n/h,S=[],w=[],T=[],M=[];for(let v=0;v<x;v++){const L=v*y-u;for(let N=0;N<m;N++){const R=N*_-c;w.push(R,-L,0),T.push(0,0,1),M.push(N/f),M.push(1-v/h)}}for(let v=0;v<h;v++)for(let L=0;L<f;L++){const N=L+m*v,R=L+m*(v+1),q=L+1+m*(v+1),F=L+1+m*v;S.push(N,R,F),S.push(R,q,F)}this.setIndex(S),this.setAttribute("position",new Bn(w,3)),this.setAttribute("normal",new Bn(T,3)),this.setAttribute("uv",new Bn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pl(e.width,e.height,e.widthSegments,e.heightSegments)}}var Rv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pv=`#ifdef USE_ALPHAHASH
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
#endif`,Nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uv=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fv=`#ifdef USE_BATCHING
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
#endif`,Ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vv=`#ifdef USE_IRIDESCENCE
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
#endif`,Gv=`#ifdef USE_BUMPMAP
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qv=`#define PI 3.141592653589793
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
} // validated`,Jv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e_=`vec3 transformedNormal = objectNormal;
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
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s_="gl_FragColor = linearToOutputTexel( gl_FragColor );",a_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g_=`#ifdef USE_GRADIENTMAP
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
}`,x_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y_=`uniform bool receiveShadow;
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
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,M_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,A_=`struct PhysicalMaterial {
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
}`,C_=`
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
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
#endif`,P_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O_=`#if defined( USE_POINTS_UV )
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
#endif`,B_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j_=`#ifdef USE_MORPHTARGETS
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
#endif`,W_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z_=`#ifdef USE_NORMALMAP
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
#endif`,Q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hy=`float getShadowMask() {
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
}`,py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ry=`uniform sampler2D t2D;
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,ky=`#define DISTANCE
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
}`,Fy=`#define DISTANCE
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,By=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`uniform float scale;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Gy=`uniform vec3 diffuse;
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
}`,jy=`#define LAMBERT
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define MATCAP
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
}`,Yy=`#define NORMAL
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
}`,$y=`#define NORMAL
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
}`,Ky=`#define PHONG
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
}`,Zy=`#define PHONG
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
}`,Qy=`#define STANDARD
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
}`,Jy=`#define STANDARD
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
}`,eS=`#define TOON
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
}`,tS=`#define TOON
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
}`,nS=`uniform float size;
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
}`,iS=`uniform vec3 diffuse;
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
}`,rS=`#include <common>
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
}`,sS=`uniform vec3 color;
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
}`,aS=`uniform float rotation;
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
}`,oS=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Rv,alphahash_pars_fragment:Pv,alphamap_fragment:Nv,alphamap_pars_fragment:Lv,alphatest_fragment:Dv,alphatest_pars_fragment:Iv,aomap_fragment:Uv,aomap_pars_fragment:kv,batching_pars_vertex:Fv,batching_vertex:Ov,begin_vertex:Bv,beginnormal_vertex:zv,bsdfs:Hv,iridescence_fragment:Vv,bumpmap_pars_fragment:Gv,clipping_planes_fragment:jv,clipping_planes_pars_fragment:Wv,clipping_planes_pars_vertex:Xv,clipping_planes_vertex:qv,color_fragment:Yv,color_pars_fragment:$v,color_pars_vertex:Kv,color_vertex:Zv,common:Qv,cube_uv_reflection_fragment:Jv,defaultnormal_vertex:e_,displacementmap_pars_vertex:t_,displacementmap_vertex:n_,emissivemap_fragment:i_,emissivemap_pars_fragment:r_,colorspace_fragment:s_,colorspace_pars_fragment:a_,envmap_fragment:o_,envmap_common_pars_fragment:l_,envmap_pars_fragment:c_,envmap_pars_vertex:u_,envmap_physical_pars_fragment:S_,envmap_vertex:d_,fog_vertex:f_,fog_pars_vertex:h_,fog_fragment:p_,fog_pars_fragment:m_,gradientmap_pars_fragment:g_,lightmap_pars_fragment:x_,lights_lambert_fragment:v_,lights_lambert_pars_fragment:__,lights_pars_begin:y_,lights_toon_fragment:M_,lights_toon_pars_fragment:E_,lights_phong_fragment:w_,lights_phong_pars_fragment:T_,lights_physical_fragment:b_,lights_physical_pars_fragment:A_,lights_fragment_begin:C_,lights_fragment_maps:R_,lights_fragment_end:P_,logdepthbuf_fragment:N_,logdepthbuf_pars_fragment:L_,logdepthbuf_pars_vertex:D_,logdepthbuf_vertex:I_,map_fragment:U_,map_pars_fragment:k_,map_particle_fragment:F_,map_particle_pars_fragment:O_,metalnessmap_fragment:B_,metalnessmap_pars_fragment:z_,morphinstance_vertex:H_,morphcolor_vertex:V_,morphnormal_vertex:G_,morphtarget_pars_vertex:j_,morphtarget_vertex:W_,normal_fragment_begin:X_,normal_fragment_maps:q_,normal_pars_fragment:Y_,normal_pars_vertex:$_,normal_vertex:K_,normalmap_pars_fragment:Z_,clearcoat_normal_fragment_begin:Q_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:ey,iridescence_pars_fragment:ty,opaque_fragment:ny,packing:iy,premultiplied_alpha_fragment:ry,project_vertex:sy,dithering_fragment:ay,dithering_pars_fragment:oy,roughnessmap_fragment:ly,roughnessmap_pars_fragment:cy,shadowmap_pars_fragment:uy,shadowmap_pars_vertex:dy,shadowmap_vertex:fy,shadowmask_pars_fragment:hy,skinbase_vertex:py,skinning_pars_vertex:my,skinning_vertex:gy,skinnormal_vertex:xy,specularmap_fragment:vy,specularmap_pars_fragment:_y,tonemapping_fragment:yy,tonemapping_pars_fragment:Sy,transmission_fragment:My,transmission_pars_fragment:Ey,uv_pars_fragment:wy,uv_pars_vertex:Ty,uv_vertex:by,worldpos_vertex:Ay,background_vert:Cy,background_frag:Ry,backgroundCube_vert:Py,backgroundCube_frag:Ny,cube_vert:Ly,cube_frag:Dy,depth_vert:Iy,depth_frag:Uy,distanceRGBA_vert:ky,distanceRGBA_frag:Fy,equirect_vert:Oy,equirect_frag:By,linedashed_vert:zy,linedashed_frag:Hy,meshbasic_vert:Vy,meshbasic_frag:Gy,meshlambert_vert:jy,meshlambert_frag:Wy,meshmatcap_vert:Xy,meshmatcap_frag:qy,meshnormal_vert:Yy,meshnormal_frag:$y,meshphong_vert:Ky,meshphong_frag:Zy,meshphysical_vert:Qy,meshphysical_frag:Jy,meshtoon_vert:eS,meshtoon_frag:tS,points_vert:nS,points_frag:iS,shadow_vert:rS,shadow_frag:sS,sprite_vert:aS,sprite_frag:oS},Re={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},_i={basic:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Et(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:_n([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:_n([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Et(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:_n([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:_n([Re.points,Re.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:_n([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:_n([Re.common,Re.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:_n([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:_n([Re.sprite,Re.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:_n([Re.common,Re.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:_n([Re.lights,Re.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};_i.physical={uniforms:_n([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const hl={r:0,b:0,g:0},Hr=new Si,lS=new Ot;function cS(s,e,n,r,o,c,u){const f=new Et(0);let h=c===!0?0:1,m,x,_=null,y=0,S=null;function w(L){let N=L.isScene===!0?L.background:null;return N&&N.isTexture&&(N=(L.backgroundBlurriness>0?n:e).get(N)),N}function T(L){let N=!1;const R=w(L);R===null?v(f,h):R&&R.isColor&&(v(R,1),N=!0);const q=s.xr.getEnvironmentBlendMode();q==="additive"?r.buffers.color.setClear(0,0,0,1,u):q==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(L,N){const R=w(N);R&&(R.isCubeTexture||R.mapping===Al)?(x===void 0&&(x=new Kn(new Ha(1,1,1),new Mr({name:"BackgroundCubeMaterial",uniforms:js(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(q,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),Hr.copy(N.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),x.material.uniforms.envMap.value=R,x.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(lS.makeRotationFromEuler(Hr)),x.material.toneMapped=yt.getTransfer(R.colorSpace)!==Rt,(_!==R||y!==R.version||S!==s.toneMapping)&&(x.material.needsUpdate=!0,_=R,y=R.version,S=s.toneMapping),x.layers.enableAll(),L.unshift(x,x.geometry,x.material,0,0,null)):R&&R.isTexture&&(m===void 0&&(m=new Kn(new Pl(2,2),new Mr({name:"BackgroundMaterial",uniforms:js(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=R,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=yt.getTransfer(R.colorSpace)!==Rt,R.matrixAutoUpdate===!0&&R.updateMatrix(),m.material.uniforms.uvTransform.value.copy(R.matrix),(_!==R||y!==R.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,_=R,y=R.version,S=s.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function v(L,N){L.getRGB(hl,ug(s)),r.buffers.color.setClear(hl.r,hl.g,hl.b,N,u)}return{getClearColor:function(){return f},setClearColor:function(L,N=1){f.set(L),h=N,v(f,h)},getClearAlpha:function(){return h},setClearAlpha:function(L){h=L,v(f,h)},render:T,addToRenderList:M}}function uS(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=y(null);let c=o,u=!1;function f(A,B,Z,J,de){let ue=!1;const oe=_(J,Z,B);c!==oe&&(c=oe,m(c.object)),ue=S(A,J,Z,de),ue&&w(A,J,Z,de),de!==null&&e.update(de,s.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,R(A,B,Z,J),de!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(de).buffer))}function h(){return s.createVertexArray()}function m(A){return s.bindVertexArray(A)}function x(A){return s.deleteVertexArray(A)}function _(A,B,Z){const J=Z.wireframe===!0;let de=r[A.id];de===void 0&&(de={},r[A.id]=de);let ue=de[B.id];ue===void 0&&(ue={},de[B.id]=ue);let oe=ue[J];return oe===void 0&&(oe=y(h()),ue[J]=oe),oe}function y(A){const B=[],Z=[],J=[];for(let de=0;de<n;de++)B[de]=0,Z[de]=0,J[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Z,attributeDivisors:J,object:A,attributes:{},index:null}}function S(A,B,Z,J){const de=c.attributes,ue=B.attributes;let oe=0;const se=Z.getAttributes();for(const O in se)if(se[O].location>=0){const ae=de[O];let k=ue[O];if(k===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(k=A.instanceColor)),ae===void 0||ae.attribute!==k||k&&ae.data!==k.data)return!0;oe++}return c.attributesNum!==oe||c.index!==J}function w(A,B,Z,J){const de={},ue=B.attributes;let oe=0;const se=Z.getAttributes();for(const O in se)if(se[O].location>=0){let ae=ue[O];ae===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor));const k={};k.attribute=ae,ae&&ae.data&&(k.data=ae.data),de[O]=k,oe++}c.attributes=de,c.attributesNum=oe,c.index=J}function T(){const A=c.newAttributes;for(let B=0,Z=A.length;B<Z;B++)A[B]=0}function M(A){v(A,0)}function v(A,B){const Z=c.newAttributes,J=c.enabledAttributes,de=c.attributeDivisors;Z[A]=1,J[A]===0&&(s.enableVertexAttribArray(A),J[A]=1),de[A]!==B&&(s.vertexAttribDivisor(A,B),de[A]=B)}function L(){const A=c.newAttributes,B=c.enabledAttributes;for(let Z=0,J=B.length;Z<J;Z++)B[Z]!==A[Z]&&(s.disableVertexAttribArray(Z),B[Z]=0)}function N(A,B,Z,J,de,ue,oe){oe===!0?s.vertexAttribIPointer(A,B,Z,de,ue):s.vertexAttribPointer(A,B,Z,J,de,ue)}function R(A,B,Z,J){T();const de=J.attributes,ue=Z.getAttributes(),oe=B.defaultAttributeValues;for(const se in ue){const O=ue[se];if(O.location>=0){let ce=de[se];if(ce===void 0&&(se==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),se==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor)),ce!==void 0){const ae=ce.normalized,k=ce.itemSize,re=e.get(ce);if(re===void 0)continue;const De=re.buffer,ee=re.type,fe=re.bytesPerElement,Ee=ee===s.INT||ee===s.UNSIGNED_INT||ce.gpuType===Od;if(ce.isInterleavedBufferAttribute){const _e=ce.data,be=_e.stride,Ie=ce.offset;if(_e.isInstancedInterleavedBuffer){for(let Qe=0;Qe<O.locationSize;Qe++)v(O.location+Qe,_e.meshPerAttribute);A.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Qe=0;Qe<O.locationSize;Qe++)M(O.location+Qe);s.bindBuffer(s.ARRAY_BUFFER,De);for(let Qe=0;Qe<O.locationSize;Qe++)N(O.location+Qe,k/O.locationSize,ee,ae,be*fe,(Ie+k/O.locationSize*Qe)*fe,Ee)}else{if(ce.isInstancedBufferAttribute){for(let _e=0;_e<O.locationSize;_e++)v(O.location+_e,ce.meshPerAttribute);A.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let _e=0;_e<O.locationSize;_e++)M(O.location+_e);s.bindBuffer(s.ARRAY_BUFFER,De);for(let _e=0;_e<O.locationSize;_e++)N(O.location+_e,k/O.locationSize,ee,ae,k*fe,k/O.locationSize*_e*fe,Ee)}}else if(oe!==void 0){const ae=oe[se];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(O.location,ae);break;case 3:s.vertexAttrib3fv(O.location,ae);break;case 4:s.vertexAttrib4fv(O.location,ae);break;default:s.vertexAttrib1fv(O.location,ae)}}}}L()}function q(){H();for(const A in r){const B=r[A];for(const Z in B){const J=B[Z];for(const de in J)x(J[de].object),delete J[de];delete B[Z]}delete r[A]}}function F(A){if(r[A.id]===void 0)return;const B=r[A.id];for(const Z in B){const J=B[Z];for(const de in J)x(J[de].object),delete J[de];delete B[Z]}delete r[A.id]}function U(A){for(const B in r){const Z=r[B];if(Z[A.id]===void 0)continue;const J=Z[A.id];for(const de in J)x(J[de].object),delete J[de];delete Z[A.id]}}function H(){b(),u=!0,c!==o&&(c=o,m(c.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:H,resetDefaultState:b,dispose:q,releaseStatesOfGeometry:F,releaseStatesOfProgram:U,initAttributes:T,enableAttribute:M,disableUnusedAttributes:L}}function dS(s,e,n){let r;function o(m){r=m}function c(m,x){s.drawArrays(r,m,x),n.update(x,r,1)}function u(m,x,_){_!==0&&(s.drawArraysInstanced(r,m,x,_),n.update(x,r,_))}function f(m,x,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,x,0,_);let S=0;for(let w=0;w<_;w++)S+=x[w];n.update(S,r,1)}function h(m,x,_,y){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let w=0;w<m.length;w++)u(m[w],x[w],y[w]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,x,0,y,0,_);let w=0;for(let T=0;T<_;T++)w+=x[T]*y[T];n.update(w,r,1)}}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function fS(s,e,n,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(U){return!(U!==ci&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(U){const H=U===Fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==ji&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Hi&&!H)}function h(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const x=h(m);x!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const _=n.logarithmicDepthBuffer===!0,y=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),q=w>0,F=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:f,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:S,maxVertexTextures:w,maxTextureSize:T,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:R,vertexTextures:q,maxSamples:F}}function hS(s){const e=this;let n=null,r=0,o=!1,c=!1;const u=new Gr,f=new ot,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const S=_.length!==0||y||r!==0||o;return o=y,r=_.length,S},this.beginShadows=function(){c=!0,x(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){n=x(_,y,0)},this.setState=function(_,y,S){const w=_.clippingPlanes,T=_.clipIntersection,M=_.clipShadows,v=s.get(_);if(!o||w===null||w.length===0||c&&!M)c?x(null):m();else{const L=c?0:r,N=L*4;let R=v.clippingState||null;h.value=R,R=x(w,y,N,S);for(let q=0;q!==N;++q)R[q]=n[q];v.clippingState=R,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function m(){h.value!==n&&(h.value=n,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(_,y,S,w){const T=_!==null?_.length:0;let M=null;if(T!==0){if(M=h.value,w!==!0||M===null){const v=S+T*4,L=y.matrixWorldInverse;f.getNormalMatrix(L),(M===null||M.length<v)&&(M=new Float32Array(v));for(let N=0,R=S;N!==T;++N,R+=4)u.copy(_[N]).applyMatrix4(L,f),u.normal.toArray(M,R),M[R+3]=u.constant}h.value=M,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function pS(s){let e=new WeakMap;function n(u,f){return f===id?u.mapping=zs:f===rd&&(u.mapping=Hs),u}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===id||f===rd)if(e.has(u)){const h=e.get(u).texture;return n(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const m=new Tv(h.height);return m.fromEquirectangularTexture(s,u),e.set(u,m),u.addEventListener("dispose",o),n(m.texture,u.mapping)}else return null}}return u}function o(u){const f=u.target;f.removeEventListener("dispose",o);const h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}class pg extends dg{constructor(e=-1,n=1,r=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,u=r+e,f=o+n,h=o-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,u=c+m*this.view.width,f-=x*this.view.offsetY,h=f-x*this.view.height}this.projectionMatrix.makeOrthographic(c,u,f,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Us=4,rm=[.125,.215,.35,.446,.526,.582],Xr=20,Bu=new pg,sm=new Et;let zu=null,Hu=0,Vu=0,Gu=!1;const jr=(1+Math.sqrt(5))/2,Is=1/jr,am=[new Y(-jr,Is,0),new Y(jr,Is,0),new Y(-Is,0,jr),new Y(Is,0,jr),new Y(0,jr,-Is),new Y(0,jr,Is),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];class om{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,o=100){zu=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,o,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zu,Hu,Vu),this._renderer.xr.enabled=Gu,e.scissorTest=!1,pl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===zs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zu=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:Fa,format:ci,colorSpace:Ws,depthBuffer:!1},o=lm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lm(e,n,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mS(c)),this._blurMaterial=gS(c,e,n)}return o}_compileMaterial(e){const n=new Kn(this._lodPlanes[0],e);this._renderer.compile(n,Bu)}_sceneToCubeUV(e,n,r,o){const f=new On(90,1,n,r),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],x=this._renderer,_=x.autoClear,y=x.toneMapping;x.getClearColor(sm),x.toneMapping=yr,x.autoClear=!1;const S=new jd({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),w=new Kn(new Ha,S);let T=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,T=!0):(S.color.copy(sm),T=!0);for(let v=0;v<6;v++){const L=v%3;L===0?(f.up.set(0,h[v],0),f.lookAt(m[v],0,0)):L===1?(f.up.set(0,0,h[v]),f.lookAt(0,m[v],0)):(f.up.set(0,h[v],0),f.lookAt(0,0,m[v]));const N=this._cubeSize;pl(o,L*N,v>2?N:0,N,N),x.setRenderTarget(o),T&&x.render(w,f),x.render(e,f)}w.geometry.dispose(),w.material.dispose(),x.toneMapping=y,x.autoClear=_,e.background=M}_textureToCubeUV(e,n){const r=this._renderer,o=e.mapping===zs||e.mapping===Hs;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cm());const c=o?this._cubemapMaterial:this._equirectMaterial,u=new Kn(this._lodPlanes[0],c),f=c.uniforms;f.envMap.value=e;const h=this._cubeSize;pl(n,0,0,3*h,2*h),r.setRenderTarget(n),r.render(u,Bu)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let c=1;c<o;c++){const u=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),f=am[(o-c-1)%am.length];this._blur(e,c-1,c,u,f)}n.autoClear=r}_blur(e,n,r,o,c){const u=this._pingPongRenderTarget;this._halfBlur(e,u,n,r,o,"latitudinal",c),this._halfBlur(u,e,r,r,o,"longitudinal",c)}_halfBlur(e,n,r,o,c,u,f){const h=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,_=new Kn(this._lodPlanes[o],m),y=m.uniforms,S=this._sizeLods[r]-1,w=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Xr-1),T=c/w,M=isFinite(c)?1+Math.floor(x*T):Xr;M>Xr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Xr}`);const v=[];let L=0;for(let U=0;U<Xr;++U){const H=U/T,b=Math.exp(-H*H/2);v.push(b),U===0?L+=b:U<M&&(L+=2*b)}for(let U=0;U<v.length;U++)v[U]=v[U]/L;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=v,y.latitudinal.value=u==="latitudinal",f&&(y.poleAxis.value=f);const{_lodMax:N}=this;y.dTheta.value=w,y.mipInt.value=N-r;const R=this._sizeLods[o],q=3*R*(o>N-Us?o-N+Us:0),F=4*(this._cubeSize-R);pl(n,q,F,3*R,2*R),h.setRenderTarget(n),h.render(_,Bu)}}function mS(s){const e=[],n=[],r=[];let o=s;const c=s-Us+1+rm.length;for(let u=0;u<c;u++){const f=Math.pow(2,o);n.push(f);let h=1/f;u>s-Us?h=rm[u-s+Us-1]:u===0&&(h=0),r.push(h);const m=1/(f-2),x=-m,_=1+m,y=[x,x,_,x,_,_,x,x,_,_,x,_],S=6,w=6,T=3,M=2,v=1,L=new Float32Array(T*w*S),N=new Float32Array(M*w*S),R=new Float32Array(v*w*S);for(let F=0;F<S;F++){const U=F%3*2/3-1,H=F>2?0:-1,b=[U,H,0,U+2/3,H,0,U+2/3,H+1,0,U,H,0,U+2/3,H+1,0,U,H+1,0];L.set(b,T*w*F),N.set(y,M*w*F);const A=[F,F,F,F,F,F];R.set(A,v*w*F)}const q=new fi;q.setAttribute("position",new di(L,T)),q.setAttribute("uv",new di(N,M)),q.setAttribute("faceIndex",new di(R,v)),e.push(q),o>Us&&o--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function lm(s,e,n){const r=new Kr(s,e,n);return r.texture.mapping=Al,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function pl(s,e,n,r,o){s.viewport.set(e,n,r,o),s.scissor.set(e,n,r,o)}function gS(s,e,n){const r=new Float32Array(Xr),o=new Y(0,1,0);return new Mr({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Xd(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function cm(){return new Mr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xd(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function um(){return new Mr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Xd(){return`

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
	`}function xS(s){let e=new WeakMap,n=null;function r(f){if(f&&f.isTexture){const h=f.mapping,m=h===id||h===rd,x=h===zs||h===Hs;if(m||x){let _=e.get(f);const y=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==y)return n===null&&(n=new om(s)),_=m?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{const S=f.image;return m&&S&&S.height>0||x&&S&&o(S)?(n===null&&(n=new om(s)),_=m?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",c),_.texture):null}}}return f}function o(f){let h=0;const m=6;for(let x=0;x<m;x++)f[x]!==void 0&&h++;return h===m}function c(f){const h=f.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function vS(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const o=n(r);return o===null&&Da("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function _S(s,e,n,r){const o={},c=new WeakMap;function u(_){const y=_.target;y.index!==null&&e.remove(y.index);for(const w in y.attributes)e.remove(y.attributes[w]);for(const w in y.morphAttributes){const T=y.morphAttributes[w];for(let M=0,v=T.length;M<v;M++)e.remove(T[M])}y.removeEventListener("dispose",u),delete o[y.id];const S=c.get(y);S&&(e.remove(S),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function f(_,y){return o[y.id]===!0||(y.addEventListener("dispose",u),o[y.id]=!0,n.memory.geometries++),y}function h(_){const y=_.attributes;for(const w in y)e.update(y[w],s.ARRAY_BUFFER);const S=_.morphAttributes;for(const w in S){const T=S[w];for(let M=0,v=T.length;M<v;M++)e.update(T[M],s.ARRAY_BUFFER)}}function m(_){const y=[],S=_.index,w=_.attributes.position;let T=0;if(S!==null){const L=S.array;T=S.version;for(let N=0,R=L.length;N<R;N+=3){const q=L[N+0],F=L[N+1],U=L[N+2];y.push(q,F,F,U,U,q)}}else if(w!==void 0){const L=w.array;T=w.version;for(let N=0,R=L.length/3-1;N<R;N+=3){const q=N+0,F=N+1,U=N+2;y.push(q,F,F,U,U,q)}}else return;const M=new(ng(y)?cg:lg)(y,1);M.version=T;const v=c.get(_);v&&e.remove(v),c.set(_,M)}function x(_){const y=c.get(_);if(y){const S=_.index;S!==null&&y.version<S.version&&m(_)}else m(_);return c.get(_)}return{get:f,update:h,getWireframeAttribute:x}}function yS(s,e,n){let r;function o(y){r=y}let c,u;function f(y){c=y.type,u=y.bytesPerElement}function h(y,S){s.drawElements(r,S,c,y*u),n.update(S,r,1)}function m(y,S,w){w!==0&&(s.drawElementsInstanced(r,S,c,y*u,w),n.update(S,r,w))}function x(y,S,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,c,y,0,w);let M=0;for(let v=0;v<w;v++)M+=S[v];n.update(M,r,1)}function _(y,S,w,T){if(w===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let v=0;v<y.length;v++)m(y[v]/u,S[v],T[v]);else{M.multiDrawElementsInstancedWEBGL(r,S,0,c,y,0,T,0,w);let v=0;for(let L=0;L<w;L++)v+=S[L]*T[L];n.update(v,r,1)}}this.setMode=o,this.setIndex=f,this.render=h,this.renderInstances=m,this.renderMultiDraw=x,this.renderMultiDrawInstances=_}function SS(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,u,f){switch(n.calls++,u){case s.TRIANGLES:n.triangles+=f*(c/3);break;case s.LINES:n.lines+=f*(c/2);break;case s.LINE_STRIP:n.lines+=f*(c-1);break;case s.LINE_LOOP:n.lines+=f*c;break;case s.POINTS:n.points+=f*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:r}}function MS(s,e,n){const r=new WeakMap,o=new Pt;function c(u,f,h){const m=u.morphTargetInfluences,x=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=x!==void 0?x.length:0;let y=r.get(f);if(y===void 0||y.count!==_){let A=function(){H.dispose(),r.delete(f),f.removeEventListener("dispose",A)};var S=A;y!==void 0&&y.texture.dispose();const w=f.morphAttributes.position!==void 0,T=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,v=f.morphAttributes.position||[],L=f.morphAttributes.normal||[],N=f.morphAttributes.color||[];let R=0;w===!0&&(R=1),T===!0&&(R=2),M===!0&&(R=3);let q=f.attributes.position.count*R,F=1;q>e.maxTextureSize&&(F=Math.ceil(q/e.maxTextureSize),q=e.maxTextureSize);const U=new Float32Array(q*F*4*_),H=new rg(U,q,F,_);H.type=Hi,H.needsUpdate=!0;const b=R*4;for(let B=0;B<_;B++){const Z=v[B],J=L[B],de=N[B],ue=q*F*4*B;for(let oe=0;oe<Z.count;oe++){const se=oe*b;w===!0&&(o.fromBufferAttribute(Z,oe),U[ue+se+0]=o.x,U[ue+se+1]=o.y,U[ue+se+2]=o.z,U[ue+se+3]=0),T===!0&&(o.fromBufferAttribute(J,oe),U[ue+se+4]=o.x,U[ue+se+5]=o.y,U[ue+se+6]=o.z,U[ue+se+7]=0),M===!0&&(o.fromBufferAttribute(de,oe),U[ue+se+8]=o.x,U[ue+se+9]=o.y,U[ue+se+10]=o.z,U[ue+se+11]=de.itemSize===4?o.w:1)}}y={count:_,texture:H,size:new xt(q,F)},r.set(f,y),f.addEventListener("dispose",A)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,n);else{let w=0;for(let M=0;M<m.length;M++)w+=m[M];const T=f.morphTargetsRelative?1:1-w;h.getUniforms().setValue(s,"morphTargetBaseInfluence",T),h.getUniforms().setValue(s,"morphTargetInfluences",m)}h.getUniforms().setValue(s,"morphTargetsTexture",y.texture,n),h.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:c}}function ES(s,e,n,r){let o=new WeakMap;function c(h){const m=r.render.frame,x=h.geometry,_=e.get(h,x);if(o.get(_)!==m&&(e.update(_),o.set(_,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),o.get(h)!==m&&(n.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,m))),h.isSkinnedMesh){const y=h.skeleton;o.get(y)!==m&&(y.update(),o.set(y,m))}return _}function u(){o=new WeakMap}function f(h){const m=h.target;m.removeEventListener("dispose",f),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:c,dispose:u}}class mg extends Nn{constructor(e,n,r,o,c,u,f,h,m,x=Fs){if(x!==Fs&&x!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&x===Fs&&(r=$r),r===void 0&&x===Gs&&(r=Vs),super(null,o,c,u,f,h,x,r,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=f!==void 0?f:ui,this.minFilter=h!==void 0?h:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const gg=new Nn,dm=new mg(1,1),xg=new rg,vg=new cv,_g=new fg,fm=[],hm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function Ys(s,e,n){const r=s[0];if(r<=0||r>0)return s;const o=e*n;let c=fm[o];if(c===void 0&&(c=new Float32Array(o),fm[o]=c),e!==0){r.toArray(c,0);for(let u=1,f=0;u!==e;++u)f+=n,s[u].toArray(c,f)}return c}function Kt(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function Zt(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function Nl(s,e){let n=hm[e];n===void 0&&(n=new Int32Array(e),hm[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function wS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function TS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;s.uniform2fv(this.addr,e),Zt(n,e)}}function bS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Kt(n,e))return;s.uniform3fv(this.addr,e),Zt(n,e)}}function AS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;s.uniform4fv(this.addr,e),Zt(n,e)}}function CS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Kt(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(n,e)}else{if(Kt(n,r))return;gm.set(r),s.uniformMatrix2fv(this.addr,!1,gm),Zt(n,r)}}function RS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Kt(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(n,e)}else{if(Kt(n,r))return;mm.set(r),s.uniformMatrix3fv(this.addr,!1,mm),Zt(n,r)}}function PS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Kt(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(n,e)}else{if(Kt(n,r))return;pm.set(r),s.uniformMatrix4fv(this.addr,!1,pm),Zt(n,r)}}function NS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function LS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;s.uniform2iv(this.addr,e),Zt(n,e)}}function DS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kt(n,e))return;s.uniform3iv(this.addr,e),Zt(n,e)}}function IS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;s.uniform4iv(this.addr,e),Zt(n,e)}}function US(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function kS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;s.uniform2uiv(this.addr,e),Zt(n,e)}}function FS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kt(n,e))return;s.uniform3uiv(this.addr,e),Zt(n,e)}}function OS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;s.uniform4uiv(this.addr,e),Zt(n,e)}}function BS(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?(dm.compareFunction=tg,c=dm):c=gg,n.setTexture2D(e||c,o)}function zS(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture3D(e||vg,o)}function HS(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTextureCube(e||_g,o)}function VS(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture2DArray(e||xg,o)}function GS(s){switch(s){case 5126:return wS;case 35664:return TS;case 35665:return bS;case 35666:return AS;case 35674:return CS;case 35675:return RS;case 35676:return PS;case 5124:case 35670:return NS;case 35667:case 35671:return LS;case 35668:case 35672:return DS;case 35669:case 35673:return IS;case 5125:return US;case 36294:return kS;case 36295:return FS;case 36296:return OS;case 35678:case 36198:case 36298:case 36306:case 35682:return BS;case 35679:case 36299:case 36307:return zS;case 35680:case 36300:case 36308:case 36293:return HS;case 36289:case 36303:case 36311:case 36292:return VS}}function jS(s,e){s.uniform1fv(this.addr,e)}function WS(s,e){const n=Ys(e,this.size,2);s.uniform2fv(this.addr,n)}function XS(s,e){const n=Ys(e,this.size,3);s.uniform3fv(this.addr,n)}function qS(s,e){const n=Ys(e,this.size,4);s.uniform4fv(this.addr,n)}function YS(s,e){const n=Ys(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function $S(s,e){const n=Ys(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function KS(s,e){const n=Ys(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function ZS(s,e){s.uniform1iv(this.addr,e)}function QS(s,e){s.uniform2iv(this.addr,e)}function JS(s,e){s.uniform3iv(this.addr,e)}function eM(s,e){s.uniform4iv(this.addr,e)}function tM(s,e){s.uniform1uiv(this.addr,e)}function nM(s,e){s.uniform2uiv(this.addr,e)}function iM(s,e){s.uniform3uiv(this.addr,e)}function rM(s,e){s.uniform4uiv(this.addr,e)}function sM(s,e,n){const r=this.cache,o=e.length,c=Nl(n,o);Kt(r,c)||(s.uniform1iv(this.addr,c),Zt(r,c));for(let u=0;u!==o;++u)n.setTexture2D(e[u]||gg,c[u])}function aM(s,e,n){const r=this.cache,o=e.length,c=Nl(n,o);Kt(r,c)||(s.uniform1iv(this.addr,c),Zt(r,c));for(let u=0;u!==o;++u)n.setTexture3D(e[u]||vg,c[u])}function oM(s,e,n){const r=this.cache,o=e.length,c=Nl(n,o);Kt(r,c)||(s.uniform1iv(this.addr,c),Zt(r,c));for(let u=0;u!==o;++u)n.setTextureCube(e[u]||_g,c[u])}function lM(s,e,n){const r=this.cache,o=e.length,c=Nl(n,o);Kt(r,c)||(s.uniform1iv(this.addr,c),Zt(r,c));for(let u=0;u!==o;++u)n.setTexture2DArray(e[u]||xg,c[u])}function cM(s){switch(s){case 5126:return jS;case 35664:return WS;case 35665:return XS;case 35666:return qS;case 35674:return YS;case 35675:return $S;case 35676:return KS;case 5124:case 35670:return ZS;case 35667:case 35671:return QS;case 35668:case 35672:return JS;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return lM}}class uM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=GS(n.type)}}class dM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=cM(n.type)}}class fM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const f=o[c];f.setValue(e,n[f.id],r)}}}const ju=/(\w+)(\])?(\[|\.)?/g;function xm(s,e){s.seq.push(e),s.map[e.id]=e}function hM(s,e,n){const r=s.name,o=r.length;for(ju.lastIndex=0;;){const c=ju.exec(r),u=ju.lastIndex;let f=c[1];const h=c[2]==="]",m=c[3];if(h&&(f=f|0),m===void 0||m==="["&&u+2===o){xm(n,m===void 0?new uM(f,s,e):new dM(f,s,e));break}else{let _=n.map[f];_===void 0&&(_=new fM(f),xm(n,_)),n=_}}}class El{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const c=e.getActiveUniform(n,o),u=e.getUniformLocation(n,c.name);hM(c,u,this)}}setValue(e,n,r,o){const c=this.map[n];c!==void 0&&c.setValue(e,r,o)}setOptional(e,n,r){const o=n[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,n,r,o){for(let c=0,u=n.length;c!==u;++c){const f=n[c],h=r[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,o)}}static seqWithValue(e,n){const r=[];for(let o=0,c=e.length;o!==c;++o){const u=e[o];u.id in n&&r.push(u)}return r}}function vm(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const pM=37297;let mM=0;function gM(s,e){const n=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let u=o;u<c;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${n[u]}`)}return r.join(`
`)}const _m=new ot;function xM(s){yt._getMatrix(_m,yt.workingColorSpace,s);const e=`mat3( ${_m.elements.map(n=>n.toFixed(4))} )`;switch(yt.getTransfer(s)){case Cl:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ym(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const u=parseInt(c[1]);return n.toUpperCase()+`

`+o+`

`+gM(s.getShaderSource(e),u)}else return o}function vM(s,e){const n=xM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function _M(s,e){let n;switch(e){case k0:n="Linear";break;case F0:n="Reinhard";break;case O0:n="Cineon";break;case B0:n="ACESFilmic";break;case H0:n="AgX";break;case V0:n="Neutral";break;case z0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ml=new Y;function yM(){yt.getLuminanceCoefficients(ml);const s=ml.x.toFixed(4),e=ml.y.toFixed(4),n=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function MM(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function EM(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),u=c.name;let f=1;c.type===s.FLOAT_MAT2&&(f=2),c.type===s.FLOAT_MAT3&&(f=3),c.type===s.FLOAT_MAT4&&(f=4),n[u]={type:c.type,location:s.getAttribLocation(e,u),locationSize:f}}return n}function Ia(s){return s!==""}function Sm(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(s){return s.replace(wM,bM)}const TM=new Map;function bM(s,e){let n=lt[e];if(n===void 0){const r=TM.get(e);if(r!==void 0)n=lt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Id(n)}const AM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(s){return s.replace(AM,CM)}function CM(s,e,n,r){let o="";for(let c=parseInt(e);c<parseInt(n);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function wm(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function RM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hm?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===m0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function PM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case zs:case Hs:e="ENVMAP_TYPE_CUBE";break;case Al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function NM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Hs:e="ENVMAP_MODE_REFRACTION";break}return e}function LM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Vm:e="ENVMAP_BLENDING_MULTIPLY";break;case I0:e="ENVMAP_BLENDING_MIX";break;case U0:e="ENVMAP_BLENDING_ADD";break}return e}function DM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function IM(s,e,n,r){const o=s.getContext(),c=n.defines;let u=n.vertexShader,f=n.fragmentShader;const h=RM(n),m=PM(n),x=NM(n),_=LM(n),y=DM(n),S=SM(n),w=MM(c),T=o.createProgram();let M,v,L=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter(Ia).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter(Ia).join(`
`),v.length>0&&(v+=`
`)):(M=[wm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+x:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),v=[wm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+x:"",n.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==yr?"#define TONE_MAPPING":"",n.toneMapping!==yr?lt.tonemapping_pars_fragment:"",n.toneMapping!==yr?_M("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,vM("linearToOutputTexel",n.outputColorSpace),yM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ia).join(`
`)),u=Id(u),u=Sm(u,n),u=Mm(u,n),f=Id(f),f=Sm(f,n),f=Mm(f,n),u=Em(u),f=Em(f),n.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",n.glslVersion===Fp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Fp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const N=L+M+u,R=L+v+f,q=vm(o,o.VERTEX_SHADER,N),F=vm(o,o.FRAGMENT_SHADER,R);o.attachShader(T,q),o.attachShader(T,F),n.index0AttributeName!==void 0?o.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function U(B){if(s.debug.checkShaderErrors){const Z=o.getProgramInfoLog(T).trim(),J=o.getShaderInfoLog(q).trim(),de=o.getShaderInfoLog(F).trim();let ue=!0,oe=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(ue=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,T,q,F);else{const se=ym(o,q,"vertex"),O=ym(o,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Z+`
`+se+`
`+O)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(J===""||de==="")&&(oe=!1);oe&&(B.diagnostics={runnable:ue,programLog:Z,vertexShader:{log:J,prefix:M},fragmentShader:{log:de,prefix:v}})}o.deleteShader(q),o.deleteShader(F),H=new El(o,T),b=EM(o,T)}let H;this.getUniforms=function(){return H===void 0&&U(this),H};let b;this.getAttributes=function(){return b===void 0&&U(this),b};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=o.getProgramParameter(T,pM)),A},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mM++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=q,this.fragmentShader=F,this}let UM=0;class kM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(c)===!1&&(u.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new FM(e),n.set(e,r)),r}}class FM{constructor(e){this.id=UM++,this.code=e,this.usedTimes=0}}function OM(s,e,n,r,o,c,u){const f=new ag,h=new kM,m=new Set,x=[],_=o.logarithmicDepthBuffer,y=o.vertexTextures;let S=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(b){return m.add(b),b===0?"uv":`uv${b}`}function M(b,A,B,Z,J){const de=Z.fog,ue=J.geometry,oe=b.isMeshStandardMaterial?Z.environment:null,se=(b.isMeshStandardMaterial?n:e).get(b.envMap||oe),O=se&&se.mapping===Al?se.image.height:null,ce=w[b.type];b.precision!==null&&(S=o.getMaxPrecision(b.precision),S!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",S,"instead."));const ae=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,k=ae!==void 0?ae.length:0;let re=0;ue.morphAttributes.position!==void 0&&(re=1),ue.morphAttributes.normal!==void 0&&(re=2),ue.morphAttributes.color!==void 0&&(re=3);let De,ee,fe,Ee;if(ce){const vt=_i[ce];De=vt.vertexShader,ee=vt.fragmentShader}else De=b.vertexShader,ee=b.fragmentShader,h.update(b),fe=h.getVertexShaderID(b),Ee=h.getFragmentShaderID(b);const _e=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),Ie=J.isInstancedMesh===!0,Qe=J.isBatchedMesh===!0,Ct=!!b.map,pt=!!b.matcap,Lt=!!se,X=!!b.aoMap,pn=!!b.lightMap,ht=!!b.bumpMap,ut=!!b.normalMap,$e=!!b.displacementMap,bt=!!b.emissiveMap,Ye=!!b.metalnessMap,D=!!b.roughnessMap,C=b.anisotropy>0,Q=b.clearcoat>0,me=b.dispersion>0,xe=b.iridescence>0,he=b.sheen>0,Ge=b.transmission>0,Ae=C&&!!b.anisotropyMap,Ue=Q&&!!b.clearcoatMap,ct=Q&&!!b.clearcoatNormalMap,Se=Q&&!!b.clearcoatRoughnessMap,Fe=xe&&!!b.iridescenceMap,Je=xe&&!!b.iridescenceThicknessMap,et=he&&!!b.sheenColorMap,Oe=he&&!!b.sheenRoughnessMap,dt=!!b.specularMap,rt=!!b.specularColorMap,Tt=!!b.specularIntensityMap,G=Ge&&!!b.transmissionMap,Ce=Ge&&!!b.thicknessMap,le=!!b.gradientMap,pe=!!b.alphaMap,Ne=b.alphaTest>0,Pe=!!b.alphaHash,st=!!b.extensions;let It=yr;b.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(It=s.toneMapping);const Xt={shaderID:ce,shaderType:b.type,shaderName:b.name,vertexShader:De,fragmentShader:ee,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:S,batching:Qe,batchingColor:Qe&&J._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&J.instanceColor!==null,instancingMorph:Ie&&J.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Ws,alphaToCoverage:!!b.alphaToCoverage,map:Ct,matcap:pt,envMap:Lt,envMapMode:Lt&&se.mapping,envMapCubeUVHeight:O,aoMap:X,lightMap:pn,bumpMap:ht,normalMap:ut,displacementMap:y&&$e,emissiveMap:bt,normalMapObjectSpace:ut&&b.normalMapType===X0,normalMapTangentSpace:ut&&b.normalMapType===eg,metalnessMap:Ye,roughnessMap:D,anisotropy:C,anisotropyMap:Ae,clearcoat:Q,clearcoatMap:Ue,clearcoatNormalMap:ct,clearcoatRoughnessMap:Se,dispersion:me,iridescence:xe,iridescenceMap:Fe,iridescenceThicknessMap:Je,sheen:he,sheenColorMap:et,sheenRoughnessMap:Oe,specularMap:dt,specularColorMap:rt,specularIntensityMap:Tt,transmission:Ge,transmissionMap:G,thicknessMap:Ce,gradientMap:le,opaque:b.transparent===!1&&b.blending===ks&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ne,alphaHash:Pe,combine:b.combine,mapUv:Ct&&T(b.map.channel),aoMapUv:X&&T(b.aoMap.channel),lightMapUv:pn&&T(b.lightMap.channel),bumpMapUv:ht&&T(b.bumpMap.channel),normalMapUv:ut&&T(b.normalMap.channel),displacementMapUv:$e&&T(b.displacementMap.channel),emissiveMapUv:bt&&T(b.emissiveMap.channel),metalnessMapUv:Ye&&T(b.metalnessMap.channel),roughnessMapUv:D&&T(b.roughnessMap.channel),anisotropyMapUv:Ae&&T(b.anisotropyMap.channel),clearcoatMapUv:Ue&&T(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&T(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&T(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&T(b.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&T(b.iridescenceThicknessMap.channel),sheenColorMapUv:et&&T(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&T(b.sheenRoughnessMap.channel),specularMapUv:dt&&T(b.specularMap.channel),specularColorMapUv:rt&&T(b.specularColorMap.channel),specularIntensityMapUv:Tt&&T(b.specularIntensityMap.channel),transmissionMapUv:G&&T(b.transmissionMap.channel),thicknessMapUv:Ce&&T(b.thicknessMap.channel),alphaMapUv:pe&&T(b.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(ut||C),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ue.attributes.uv&&(Ct||pe),fog:!!de,useFog:b.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:be,skinning:J.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:re,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:Ct&&b.map.isVideoTexture===!0&&yt.getTransfer(b.map.colorSpace)===Rt,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&yt.getTransfer(b.emissiveMap.colorSpace)===Rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zi,flipSided:b.side===Pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:st&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&b.extensions.multiDraw===!0||Qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xt.vertexUv1s=m.has(1),Xt.vertexUv2s=m.has(2),Xt.vertexUv3s=m.has(3),m.clear(),Xt}function v(b){const A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(const B in b.defines)A.push(B),A.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(L(A,b),N(A,b),A.push(s.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function L(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function N(b,A){f.disableAll(),A.supportsVertexTextures&&f.enable(0),A.instancing&&f.enable(1),A.instancingColor&&f.enable(2),A.instancingMorph&&f.enable(3),A.matcap&&f.enable(4),A.envMap&&f.enable(5),A.normalMapObjectSpace&&f.enable(6),A.normalMapTangentSpace&&f.enable(7),A.clearcoat&&f.enable(8),A.iridescence&&f.enable(9),A.alphaTest&&f.enable(10),A.vertexColors&&f.enable(11),A.vertexAlphas&&f.enable(12),A.vertexUv1s&&f.enable(13),A.vertexUv2s&&f.enable(14),A.vertexUv3s&&f.enable(15),A.vertexTangents&&f.enable(16),A.anisotropy&&f.enable(17),A.alphaHash&&f.enable(18),A.batching&&f.enable(19),A.dispersion&&f.enable(20),A.batchingColor&&f.enable(21),b.push(f.mask),f.disableAll(),A.fog&&f.enable(0),A.useFog&&f.enable(1),A.flatShading&&f.enable(2),A.logarithmicDepthBuffer&&f.enable(3),A.reverseDepthBuffer&&f.enable(4),A.skinning&&f.enable(5),A.morphTargets&&f.enable(6),A.morphNormals&&f.enable(7),A.morphColors&&f.enable(8),A.premultipliedAlpha&&f.enable(9),A.shadowMapEnabled&&f.enable(10),A.doubleSided&&f.enable(11),A.flipSided&&f.enable(12),A.useDepthPacking&&f.enable(13),A.dithering&&f.enable(14),A.transmission&&f.enable(15),A.sheen&&f.enable(16),A.opaque&&f.enable(17),A.pointsUvs&&f.enable(18),A.decodeVideoTexture&&f.enable(19),A.decodeVideoTextureEmissive&&f.enable(20),A.alphaToCoverage&&f.enable(21),b.push(f.mask)}function R(b){const A=w[b.type];let B;if(A){const Z=_i[A];B=Sv.clone(Z.uniforms)}else B=b.uniforms;return B}function q(b,A){let B;for(let Z=0,J=x.length;Z<J;Z++){const de=x[Z];if(de.cacheKey===A){B=de,++B.usedTimes;break}}return B===void 0&&(B=new IM(s,A,b,c),x.push(B)),B}function F(b){if(--b.usedTimes===0){const A=x.indexOf(b);x[A]=x[x.length-1],x.pop(),b.destroy()}}function U(b){h.remove(b)}function H(){h.dispose()}return{getParameters:M,getProgramCacheKey:v,getUniforms:R,acquireProgram:q,releaseProgram:F,releaseShaderCache:U,programs:x,dispose:H}}function BM(){let s=new WeakMap;function e(u){return s.has(u)}function n(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function r(u){s.delete(u)}function o(u,f,h){s.get(u)[f]=h}function c(){s=new WeakMap}return{has:e,get:n,remove:r,update:o,dispose:c}}function zM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Tm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function bm(){const s=[];let e=0;const n=[],r=[],o=[];function c(){e=0,n.length=0,r.length=0,o.length=0}function u(_,y,S,w,T,M){let v=s[e];return v===void 0?(v={id:_.id,object:_,geometry:y,material:S,groupOrder:w,renderOrder:_.renderOrder,z:T,group:M},s[e]=v):(v.id=_.id,v.object=_,v.geometry=y,v.material=S,v.groupOrder=w,v.renderOrder=_.renderOrder,v.z=T,v.group=M),e++,v}function f(_,y,S,w,T,M){const v=u(_,y,S,w,T,M);S.transmission>0?r.push(v):S.transparent===!0?o.push(v):n.push(v)}function h(_,y,S,w,T,M){const v=u(_,y,S,w,T,M);S.transmission>0?r.unshift(v):S.transparent===!0?o.unshift(v):n.unshift(v)}function m(_,y){n.length>1&&n.sort(_||zM),r.length>1&&r.sort(y||Tm),o.length>1&&o.sort(y||Tm)}function x(){for(let _=e,y=s.length;_<y;_++){const S=s[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:r,transparent:o,init:c,push:f,unshift:h,finish:x,sort:m}}function HM(){let s=new WeakMap;function e(r,o){const c=s.get(r);let u;return c===void 0?(u=new bm,s.set(r,[u])):o>=c.length?(u=new bm,c.push(u)):u=c[o],u}function n(){s=new WeakMap}return{get:e,dispose:n}}function VM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Y,color:new Et};break;case"SpotLight":n={position:new Y,direction:new Y,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new Et,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":n={color:new Et,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[e.id]=n,n}}}function GM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let jM=0;function WM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function XM(s){const e=new VM,n=GM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new Y);const o=new Y,c=new Ot,u=new Ot;function f(m){let x=0,_=0,y=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let S=0,w=0,T=0,M=0,v=0,L=0,N=0,R=0,q=0,F=0,U=0;m.sort(WM);for(let b=0,A=m.length;b<A;b++){const B=m[b],Z=B.color,J=B.intensity,de=B.distance,ue=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)x+=Z.r*J,_+=Z.g*J,y+=Z.b*J;else if(B.isLightProbe){for(let oe=0;oe<9;oe++)r.probe[oe].addScaledVector(B.sh.coefficients[oe],J);U++}else if(B.isDirectionalLight){const oe=e.get(B);if(oe.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const se=B.shadow,O=n.get(B);O.shadowIntensity=se.intensity,O.shadowBias=se.bias,O.shadowNormalBias=se.normalBias,O.shadowRadius=se.radius,O.shadowMapSize=se.mapSize,r.directionalShadow[S]=O,r.directionalShadowMap[S]=ue,r.directionalShadowMatrix[S]=B.shadow.matrix,L++}r.directional[S]=oe,S++}else if(B.isSpotLight){const oe=e.get(B);oe.position.setFromMatrixPosition(B.matrixWorld),oe.color.copy(Z).multiplyScalar(J),oe.distance=de,oe.coneCos=Math.cos(B.angle),oe.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),oe.decay=B.decay,r.spot[T]=oe;const se=B.shadow;if(B.map&&(r.spotLightMap[q]=B.map,q++,se.updateMatrices(B),B.castShadow&&F++),r.spotLightMatrix[T]=se.matrix,B.castShadow){const O=n.get(B);O.shadowIntensity=se.intensity,O.shadowBias=se.bias,O.shadowNormalBias=se.normalBias,O.shadowRadius=se.radius,O.shadowMapSize=se.mapSize,r.spotShadow[T]=O,r.spotShadowMap[T]=ue,R++}T++}else if(B.isRectAreaLight){const oe=e.get(B);oe.color.copy(Z).multiplyScalar(J),oe.halfWidth.set(B.width*.5,0,0),oe.halfHeight.set(0,B.height*.5,0),r.rectArea[M]=oe,M++}else if(B.isPointLight){const oe=e.get(B);if(oe.color.copy(B.color).multiplyScalar(B.intensity),oe.distance=B.distance,oe.decay=B.decay,B.castShadow){const se=B.shadow,O=n.get(B);O.shadowIntensity=se.intensity,O.shadowBias=se.bias,O.shadowNormalBias=se.normalBias,O.shadowRadius=se.radius,O.shadowMapSize=se.mapSize,O.shadowCameraNear=se.camera.near,O.shadowCameraFar=se.camera.far,r.pointShadow[w]=O,r.pointShadowMap[w]=ue,r.pointShadowMatrix[w]=B.shadow.matrix,N++}r.point[w]=oe,w++}else if(B.isHemisphereLight){const oe=e.get(B);oe.skyColor.copy(B.color).multiplyScalar(J),oe.groundColor.copy(B.groundColor).multiplyScalar(J),r.hemi[v]=oe,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Re.LTC_FLOAT_1,r.rectAreaLTC2=Re.LTC_FLOAT_2):(r.rectAreaLTC1=Re.LTC_HALF_1,r.rectAreaLTC2=Re.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=_,r.ambient[2]=y;const H=r.hash;(H.directionalLength!==S||H.pointLength!==w||H.spotLength!==T||H.rectAreaLength!==M||H.hemiLength!==v||H.numDirectionalShadows!==L||H.numPointShadows!==N||H.numSpotShadows!==R||H.numSpotMaps!==q||H.numLightProbes!==U)&&(r.directional.length=S,r.spot.length=T,r.rectArea.length=M,r.point.length=w,r.hemi.length=v,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=R+q-F,r.spotLightMap.length=q,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=U,H.directionalLength=S,H.pointLength=w,H.spotLength=T,H.rectAreaLength=M,H.hemiLength=v,H.numDirectionalShadows=L,H.numPointShadows=N,H.numSpotShadows=R,H.numSpotMaps=q,H.numLightProbes=U,r.version=jM++)}function h(m,x){let _=0,y=0,S=0,w=0,T=0;const M=x.matrixWorldInverse;for(let v=0,L=m.length;v<L;v++){const N=m[v];if(N.isDirectionalLight){const R=r.directional[_];R.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(M),_++}else if(N.isSpotLight){const R=r.spot[S];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(M),R.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(M),S++}else if(N.isRectAreaLight){const R=r.rectArea[w];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(M),u.identity(),c.copy(N.matrixWorld),c.premultiply(M),u.extractRotation(c),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),w++}else if(N.isPointLight){const R=r.point[y];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(M),y++}else if(N.isHemisphereLight){const R=r.hemi[T];R.direction.setFromMatrixPosition(N.matrixWorld),R.direction.transformDirection(M),T++}}}return{setup:f,setupView:h,state:r}}function Am(s){const e=new XM(s),n=[],r=[];function o(x){m.camera=x,n.length=0,r.length=0}function c(x){n.push(x)}function u(x){r.push(x)}function f(){e.setup(n)}function h(x){e.setupView(n,x)}const m={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:f,setupLightsView:h,pushLight:c,pushShadow:u}}function qM(s){let e=new WeakMap;function n(o,c=0){const u=e.get(o);let f;return u===void 0?(f=new Am(s),e.set(o,[f])):c>=u.length?(f=new Am(s),u.push(f)):f=u[c],f}function r(){e=new WeakMap}return{get:n,dispose:r}}class YM extends qs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=j0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $M extends qs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const KM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
}`;function QM(s,e,n){let r=new Wd;const o=new xt,c=new xt,u=new Pt,f=new YM({depthPacking:W0}),h=new $M,m={},x=n.maxTextureSize,_={[Sr]:Pn,[Pn]:Sr,[zi]:zi},y=new Mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:KM,fragmentShader:ZM}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const w=new fi;w.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Kn(w,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hm;let v=this.type;this.render=function(F,U,H){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||F.length===0)return;const b=s.getRenderTarget(),A=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(_r),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const J=v!==Bi&&this.type===Bi,de=v===Bi&&this.type!==Bi;for(let ue=0,oe=F.length;ue<oe;ue++){const se=F[ue],O=se.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;o.copy(O.mapSize);const ce=O.getFrameExtents();if(o.multiply(ce),c.copy(O.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(c.x=Math.floor(x/ce.x),o.x=c.x*ce.x,O.mapSize.x=c.x),o.y>x&&(c.y=Math.floor(x/ce.y),o.y=c.y*ce.y,O.mapSize.y=c.y)),O.map===null||J===!0||de===!0){const k=this.type!==Bi?{minFilter:ui,magFilter:ui}:{};O.map!==null&&O.map.dispose(),O.map=new Kr(o.x,o.y,k),O.map.texture.name=se.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const ae=O.getViewportCount();for(let k=0;k<ae;k++){const re=O.getViewport(k);u.set(c.x*re.x,c.y*re.y,c.x*re.z,c.y*re.w),Z.viewport(u),O.updateMatrices(se,k),r=O.getFrustum(),R(U,H,O.camera,se,this.type)}O.isPointLightShadow!==!0&&this.type===Bi&&L(O,H),O.needsUpdate=!1}v=this.type,M.needsUpdate=!1,s.setRenderTarget(b,A,B)};function L(F,U){const H=e.update(T);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,S.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Kr(o.x,o.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,s.setRenderTarget(F.mapPass),s.clear(),s.renderBufferDirect(U,null,H,y,T,null),S.uniforms.shadow_pass.value=F.mapPass.texture,S.uniforms.resolution.value=F.mapSize,S.uniforms.radius.value=F.radius,s.setRenderTarget(F.map),s.clear(),s.renderBufferDirect(U,null,H,S,T,null)}function N(F,U,H,b){let A=null;const B=H.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(B!==void 0)A=B;else if(A=H.isPointLight===!0?h:f,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const Z=A.uuid,J=U.uuid;let de=m[Z];de===void 0&&(de={},m[Z]=de);let ue=de[J];ue===void 0&&(ue=A.clone(),de[J]=ue,U.addEventListener("dispose",q)),A=ue}if(A.visible=U.visible,A.wireframe=U.wireframe,b===Bi?A.side=U.shadowSide!==null?U.shadowSide:U.side:A.side=U.shadowSide!==null?U.shadowSide:_[U.side],A.alphaMap=U.alphaMap,A.alphaTest=U.alphaTest,A.map=U.map,A.clipShadows=U.clipShadows,A.clippingPlanes=U.clippingPlanes,A.clipIntersection=U.clipIntersection,A.displacementMap=U.displacementMap,A.displacementScale=U.displacementScale,A.displacementBias=U.displacementBias,A.wireframeLinewidth=U.wireframeLinewidth,A.linewidth=U.linewidth,H.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const Z=s.properties.get(A);Z.light=H}return A}function R(F,U,H,b,A){if(F.visible===!1)return;if(F.layers.test(U.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&A===Bi)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,F.matrixWorld);const J=e.update(F),de=F.material;if(Array.isArray(de)){const ue=J.groups;for(let oe=0,se=ue.length;oe<se;oe++){const O=ue[oe],ce=de[O.materialIndex];if(ce&&ce.visible){const ae=N(F,ce,b,A);F.onBeforeShadow(s,F,U,H,J,ae,O),s.renderBufferDirect(H,null,J,ae,F,O),F.onAfterShadow(s,F,U,H,J,ae,O)}}}else if(de.visible){const ue=N(F,de,b,A);F.onBeforeShadow(s,F,U,H,J,ue,null),s.renderBufferDirect(H,null,J,ue,F,null),F.onAfterShadow(s,F,U,H,J,ue,null)}}const Z=F.children;for(let J=0,de=Z.length;J<de;J++)R(Z[J],U,H,b,A)}function q(F){F.target.removeEventListener("dispose",q);for(const H in m){const b=m[H],A=F.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}const JM={[Ku]:Zu,[Qu]:td,[Ju]:nd,[Bs]:ed,[Zu]:Ku,[td]:Qu,[nd]:Ju,[ed]:Bs};function eE(s,e){function n(){let G=!1;const Ce=new Pt;let le=null;const pe=new Pt(0,0,0,0);return{setMask:function(Ne){le!==Ne&&!G&&(s.colorMask(Ne,Ne,Ne,Ne),le=Ne)},setLocked:function(Ne){G=Ne},setClear:function(Ne,Pe,st,It,Xt){Xt===!0&&(Ne*=It,Pe*=It,st*=It),Ce.set(Ne,Pe,st,It),pe.equals(Ce)===!1&&(s.clearColor(Ne,Pe,st,It),pe.copy(Ce))},reset:function(){G=!1,le=null,pe.set(-1,0,0,0)}}}function r(){let G=!1,Ce=!1,le=null,pe=null,Ne=null;return{setReversed:function(Pe){if(Ce!==Pe){const st=e.get("EXT_clip_control");Ce?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);const It=Ne;Ne=null,this.setClear(It)}Ce=Pe},getReversed:function(){return Ce},setTest:function(Pe){Pe?_e(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function(Pe){le!==Pe&&!G&&(s.depthMask(Pe),le=Pe)},setFunc:function(Pe){if(Ce&&(Pe=JM[Pe]),pe!==Pe){switch(Pe){case Ku:s.depthFunc(s.NEVER);break;case Zu:s.depthFunc(s.ALWAYS);break;case Qu:s.depthFunc(s.LESS);break;case Bs:s.depthFunc(s.LEQUAL);break;case Ju:s.depthFunc(s.EQUAL);break;case ed:s.depthFunc(s.GEQUAL);break;case td:s.depthFunc(s.GREATER);break;case nd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Pe}},setLocked:function(Pe){G=Pe},setClear:function(Pe){Ne!==Pe&&(Ce&&(Pe=1-Pe),s.clearDepth(Pe),Ne=Pe)},reset:function(){G=!1,le=null,pe=null,Ne=null,Ce=!1}}}function o(){let G=!1,Ce=null,le=null,pe=null,Ne=null,Pe=null,st=null,It=null,Xt=null;return{setTest:function(vt){G||(vt?_e(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function(vt){Ce!==vt&&!G&&(s.stencilMask(vt),Ce=vt)},setFunc:function(vt,yn,mn){(le!==vt||pe!==yn||Ne!==mn)&&(s.stencilFunc(vt,yn,mn),le=vt,pe=yn,Ne=mn)},setOp:function(vt,yn,mn){(Pe!==vt||st!==yn||It!==mn)&&(s.stencilOp(vt,yn,mn),Pe=vt,st=yn,It=mn)},setLocked:function(vt){G=vt},setClear:function(vt){Xt!==vt&&(s.clearStencil(vt),Xt=vt)},reset:function(){G=!1,Ce=null,le=null,pe=null,Ne=null,Pe=null,st=null,It=null,Xt=null}}}const c=new n,u=new r,f=new o,h=new WeakMap,m=new WeakMap;let x={},_={},y=new WeakMap,S=[],w=null,T=!1,M=null,v=null,L=null,N=null,R=null,q=null,F=null,U=new Et(0,0,0),H=0,b=!1,A=null,B=null,Z=null,J=null,de=null;const ue=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let oe=!1,se=0;const O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(O)[1]),oe=se>=1):O.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),oe=se>=2);let ce=null,ae={};const k=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),De=new Pt().fromArray(k),ee=new Pt().fromArray(re);function fe(G,Ce,le,pe){const Ne=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(G,Pe),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let st=0;st<le;st++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(Ce,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(Ce+st,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return Pe}const Ee={};Ee[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),f.setClear(0),_e(s.DEPTH_TEST),u.setFunc(Bs),ht(!1),ut(Np),_e(s.CULL_FACE),X(_r);function _e(G){x[G]!==!0&&(s.enable(G),x[G]=!0)}function be(G){x[G]!==!1&&(s.disable(G),x[G]=!1)}function Ie(G,Ce){return _[G]!==Ce?(s.bindFramebuffer(G,Ce),_[G]=Ce,G===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=Ce),G===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Qe(G,Ce){let le=S,pe=!1;if(G){le=y.get(Ce),le===void 0&&(le=[],y.set(Ce,le));const Ne=G.textures;if(le.length!==Ne.length||le[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,st=Ne.length;Pe<st;Pe++)le[Pe]=s.COLOR_ATTACHMENT0+Pe;le.length=Ne.length,pe=!0}}else le[0]!==s.BACK&&(le[0]=s.BACK,pe=!0);pe&&s.drawBuffers(le)}function Ct(G){return w!==G?(s.useProgram(G),w=G,!0):!1}const pt={[Wr]:s.FUNC_ADD,[x0]:s.FUNC_SUBTRACT,[v0]:s.FUNC_REVERSE_SUBTRACT};pt[_0]=s.MIN,pt[y0]=s.MAX;const Lt={[S0]:s.ZERO,[M0]:s.ONE,[E0]:s.SRC_COLOR,[Yu]:s.SRC_ALPHA,[R0]:s.SRC_ALPHA_SATURATE,[A0]:s.DST_COLOR,[T0]:s.DST_ALPHA,[w0]:s.ONE_MINUS_SRC_COLOR,[$u]:s.ONE_MINUS_SRC_ALPHA,[C0]:s.ONE_MINUS_DST_COLOR,[b0]:s.ONE_MINUS_DST_ALPHA,[P0]:s.CONSTANT_COLOR,[N0]:s.ONE_MINUS_CONSTANT_COLOR,[L0]:s.CONSTANT_ALPHA,[D0]:s.ONE_MINUS_CONSTANT_ALPHA};function X(G,Ce,le,pe,Ne,Pe,st,It,Xt,vt){if(G===_r){T===!0&&(be(s.BLEND),T=!1);return}if(T===!1&&(_e(s.BLEND),T=!0),G!==g0){if(G!==M||vt!==b){if((v!==Wr||R!==Wr)&&(s.blendEquation(s.FUNC_ADD),v=Wr,R=Wr),vt)switch(G){case ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lp:s.blendFunc(s.ONE,s.ONE);break;case Dp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ip:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lp:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Dp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ip:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}L=null,N=null,q=null,F=null,U.set(0,0,0),H=0,M=G,b=vt}return}Ne=Ne||Ce,Pe=Pe||le,st=st||pe,(Ce!==v||Ne!==R)&&(s.blendEquationSeparate(pt[Ce],pt[Ne]),v=Ce,R=Ne),(le!==L||pe!==N||Pe!==q||st!==F)&&(s.blendFuncSeparate(Lt[le],Lt[pe],Lt[Pe],Lt[st]),L=le,N=pe,q=Pe,F=st),(It.equals(U)===!1||Xt!==H)&&(s.blendColor(It.r,It.g,It.b,Xt),U.copy(It),H=Xt),M=G,b=!1}function pn(G,Ce){G.side===zi?be(s.CULL_FACE):_e(s.CULL_FACE);let le=G.side===Pn;Ce&&(le=!le),ht(le),G.blending===ks&&G.transparent===!1?X(_r):X(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),u.setFunc(G.depthFunc),u.setTest(G.depthTest),u.setMask(G.depthWrite),c.setMask(G.colorWrite);const pe=G.stencilWrite;f.setTest(pe),pe&&(f.setMask(G.stencilWriteMask),f.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),f.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),bt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(G){A!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),A=G)}function ut(G){G!==h0?(_e(s.CULL_FACE),G!==B&&(G===Np?s.cullFace(s.BACK):G===p0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),B=G}function $e(G){G!==Z&&(oe&&s.lineWidth(G),Z=G)}function bt(G,Ce,le){G?(_e(s.POLYGON_OFFSET_FILL),(J!==Ce||de!==le)&&(s.polygonOffset(Ce,le),J=Ce,de=le)):be(s.POLYGON_OFFSET_FILL)}function Ye(G){G?_e(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function D(G){G===void 0&&(G=s.TEXTURE0+ue-1),ce!==G&&(s.activeTexture(G),ce=G)}function C(G,Ce,le){le===void 0&&(ce===null?le=s.TEXTURE0+ue-1:le=ce);let pe=ae[le];pe===void 0&&(pe={type:void 0,texture:void 0},ae[le]=pe),(pe.type!==G||pe.texture!==Ce)&&(ce!==le&&(s.activeTexture(le),ce=le),s.bindTexture(G,Ce||Ee[G]),pe.type=G,pe.texture=Ce)}function Q(){const G=ae[ce];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ge(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Je(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(G){De.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),De.copy(G))}function Oe(G){ee.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),ee.copy(G))}function dt(G,Ce){let le=m.get(Ce);le===void 0&&(le=new WeakMap,m.set(Ce,le));let pe=le.get(G);pe===void 0&&(pe=s.getUniformBlockIndex(Ce,G.name),le.set(G,pe))}function rt(G,Ce){const pe=m.get(Ce).get(G);h.get(Ce)!==pe&&(s.uniformBlockBinding(Ce,pe,G.__bindingPointIndex),h.set(Ce,pe))}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),x={},ce=null,ae={},_={},y=new WeakMap,S=[],w=null,T=!1,M=null,v=null,L=null,N=null,R=null,q=null,F=null,U=new Et(0,0,0),H=0,b=!1,A=null,B=null,Z=null,J=null,de=null,De.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),f.reset()}return{buffers:{color:c,depth:u,stencil:f},enable:_e,disable:be,bindFramebuffer:Ie,drawBuffers:Qe,useProgram:Ct,setBlending:X,setMaterial:pn,setFlipSided:ht,setCullFace:ut,setLineWidth:$e,setPolygonOffset:bt,setScissorTest:Ye,activeTexture:D,bindTexture:C,unbindTexture:Q,compressedTexImage2D:me,compressedTexImage3D:xe,texImage2D:Fe,texImage3D:Je,updateUBOMapping:dt,uniformBlockBinding:rt,texStorage2D:ct,texStorage3D:Se,texSubImage2D:he,texSubImage3D:Ge,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Ue,scissor:et,viewport:Oe,reset:Tt}}function Cm(s,e,n,r){const o=tE(r);switch(n){case qm:return s*e;case $m:return s*e;case Km:return s*e*2;case Zm:return s*e/o.components*o.byteLength;case Hd:return s*e/o.components*o.byteLength;case Qm:return s*e*2/o.components*o.byteLength;case Vd:return s*e*2/o.components*o.byteLength;case Ym:return s*e*3/o.components*o.byteLength;case ci:return s*e*4/o.components*o.byteLength;case Gd:return s*e*4/o.components*o.byteLength;case vl:case _l:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yl:case Sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ld:case ud:return Math.max(s,16)*Math.max(e,8)/4;case od:case cd:return Math.max(s,8)*Math.max(e,8)/2;case dd:case fd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case md:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case gd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case vd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case _d:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case yd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Sd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Md:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case wd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Td:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case bd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ad:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ml:case Cd:case Rd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Jm:case Pd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Nd:case Ld:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function tE(s){switch(s){case ji:case jm:return{byteLength:1,components:1};case ka:case Wm:case Fa:return{byteLength:2,components:1};case Bd:case zd:return{byteLength:2,components:4};case $r:case Od:case Hi:return{byteLength:4,components:1};case Xm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function nE(s,e,n,r,o,c,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new xt,x=new WeakMap;let _;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(D,C){return S?new OffscreenCanvas(D,C):Tl("canvas")}function T(D,C,Q){let me=1;const xe=Ye(D);if((xe.width>Q||xe.height>Q)&&(me=Q/Math.max(xe.width,xe.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const he=Math.floor(me*xe.width),Ge=Math.floor(me*xe.height);_===void 0&&(_=w(he,Ge));const Ae=C?w(he,Ge):_;return Ae.width=he,Ae.height=Ge,Ae.getContext("2d").drawImage(D,0,0,he,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+he+"x"+Ge+")."),Ae}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),D;return D}function M(D){return D.generateMipmaps}function v(D){s.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(D,C,Q,me,xe=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let he=C;if(C===s.RED&&(Q===s.FLOAT&&(he=s.R32F),Q===s.HALF_FLOAT&&(he=s.R16F),Q===s.UNSIGNED_BYTE&&(he=s.R8)),C===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.R8UI),Q===s.UNSIGNED_SHORT&&(he=s.R16UI),Q===s.UNSIGNED_INT&&(he=s.R32UI),Q===s.BYTE&&(he=s.R8I),Q===s.SHORT&&(he=s.R16I),Q===s.INT&&(he=s.R32I)),C===s.RG&&(Q===s.FLOAT&&(he=s.RG32F),Q===s.HALF_FLOAT&&(he=s.RG16F),Q===s.UNSIGNED_BYTE&&(he=s.RG8)),C===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.RG8UI),Q===s.UNSIGNED_SHORT&&(he=s.RG16UI),Q===s.UNSIGNED_INT&&(he=s.RG32UI),Q===s.BYTE&&(he=s.RG8I),Q===s.SHORT&&(he=s.RG16I),Q===s.INT&&(he=s.RG32I)),C===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(he=s.RGB16UI),Q===s.UNSIGNED_INT&&(he=s.RGB32UI),Q===s.BYTE&&(he=s.RGB8I),Q===s.SHORT&&(he=s.RGB16I),Q===s.INT&&(he=s.RGB32I)),C===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(he=s.RGBA16UI),Q===s.UNSIGNED_INT&&(he=s.RGBA32UI),Q===s.BYTE&&(he=s.RGBA8I),Q===s.SHORT&&(he=s.RGBA16I),Q===s.INT&&(he=s.RGBA32I)),C===s.RGB&&Q===s.UNSIGNED_INT_5_9_9_9_REV&&(he=s.RGB9_E5),C===s.RGBA){const Ge=xe?Cl:yt.getTransfer(me);Q===s.FLOAT&&(he=s.RGBA32F),Q===s.HALF_FLOAT&&(he=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(he=Ge===Rt?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(he=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(he=s.RGB5_A1)}return(he===s.R16F||he===s.R32F||he===s.RG16F||he===s.RG32F||he===s.RGBA16F||he===s.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function R(D,C){let Q;return D?C===null||C===$r||C===Vs?Q=s.DEPTH24_STENCIL8:C===Hi?Q=s.DEPTH32F_STENCIL8:C===ka&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===$r||C===Vs?Q=s.DEPTH_COMPONENT24:C===Hi?Q=s.DEPTH_COMPONENT32F:C===ka&&(Q=s.DEPTH_COMPONENT16),Q}function q(D,C){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==ui&&D.minFilter!==yi?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function F(D){const C=D.target;C.removeEventListener("dispose",F),H(C),C.isVideoTexture&&x.delete(C)}function U(D){const C=D.target;C.removeEventListener("dispose",U),A(C)}function H(D){const C=r.get(D);if(C.__webglInit===void 0)return;const Q=D.source,me=y.get(Q);if(me){const xe=me[C.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&b(D),Object.keys(me).length===0&&y.delete(Q)}r.remove(D)}function b(D){const C=r.get(D);s.deleteTexture(C.__webglTexture);const Q=D.source,me=y.get(Q);delete me[C.__cacheKey],u.memory.textures--}function A(D){const C=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(C.__webglFramebuffer[me]))for(let xe=0;xe<C.__webglFramebuffer[me].length;xe++)s.deleteFramebuffer(C.__webglFramebuffer[me][xe]);else s.deleteFramebuffer(C.__webglFramebuffer[me]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[me])}else{if(Array.isArray(C.__webglFramebuffer))for(let me=0;me<C.__webglFramebuffer.length;me++)s.deleteFramebuffer(C.__webglFramebuffer[me]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let me=0;me<C.__webglColorRenderbuffer.length;me++)C.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[me]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Q=D.textures;for(let me=0,xe=Q.length;me<xe;me++){const he=r.get(Q[me]);he.__webglTexture&&(s.deleteTexture(he.__webglTexture),u.memory.textures--),r.remove(Q[me])}r.remove(D)}let B=0;function Z(){B=0}function J(){const D=B;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),B+=1,D}function de(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function ue(D,C){const Q=r.get(D);if(D.isVideoTexture&&$e(D),D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){const me=D.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(Q,D,C);return}}n.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+C)}function oe(D,C){const Q=r.get(D);if(D.version>0&&Q.__version!==D.version){ee(Q,D,C);return}n.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+C)}function se(D,C){const Q=r.get(D);if(D.version>0&&Q.__version!==D.version){ee(Q,D,C);return}n.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+C)}function O(D,C){const Q=r.get(D);if(D.version>0&&Q.__version!==D.version){fe(Q,D,C);return}n.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+C)}const ce={[sd]:s.REPEAT,[qr]:s.CLAMP_TO_EDGE,[ad]:s.MIRRORED_REPEAT},ae={[ui]:s.NEAREST,[G0]:s.NEAREST_MIPMAP_NEAREST,[$o]:s.NEAREST_MIPMAP_LINEAR,[yi]:s.LINEAR,[gu]:s.LINEAR_MIPMAP_NEAREST,[Yr]:s.LINEAR_MIPMAP_LINEAR},k={[q0]:s.NEVER,[J0]:s.ALWAYS,[Y0]:s.LESS,[tg]:s.LEQUAL,[$0]:s.EQUAL,[Q0]:s.GEQUAL,[K0]:s.GREATER,[Z0]:s.NOTEQUAL};function re(D,C){if(C.type===Hi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===yi||C.magFilter===gu||C.magFilter===$o||C.magFilter===Yr||C.minFilter===yi||C.minFilter===gu||C.minFilter===$o||C.minFilter===Yr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ce[C.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ce[C.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ce[C.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ae[C.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ae[C.minFilter]),C.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,k[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ui||C.minFilter!==$o&&C.minFilter!==Yr||C.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||r.get(C).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),r.get(C).__currentAnisotropy=C.anisotropy}}}function De(D,C){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",F));const me=C.source;let xe=y.get(me);xe===void 0&&(xe={},y.set(me,xe));const he=de(C);if(he!==D.__cacheKey){xe[he]===void 0&&(xe[he]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,Q=!0),xe[he].usedTimes++;const Ge=xe[D.__cacheKey];Ge!==void 0&&(xe[D.__cacheKey].usedTimes--,Ge.usedTimes===0&&b(C)),D.__cacheKey=he,D.__webglTexture=xe[he].texture}return Q}function ee(D,C,Q){let me=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(me=s.TEXTURE_3D);const xe=De(D,C),he=C.source;n.bindTexture(me,D.__webglTexture,s.TEXTURE0+Q);const Ge=r.get(he);if(he.version!==Ge.__version||xe===!0){n.activeTexture(s.TEXTURE0+Q);const Ae=yt.getPrimaries(yt.workingColorSpace),Ue=C.colorSpace===vr?null:yt.getPrimaries(C.colorSpace),ct=C.colorSpace===vr||Ae===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Se=T(C.image,!1,o.maxTextureSize);Se=bt(C,Se);const Fe=c.convert(C.format,C.colorSpace),Je=c.convert(C.type);let et=N(C.internalFormat,Fe,Je,C.colorSpace,C.isVideoTexture);re(me,C);let Oe;const dt=C.mipmaps,rt=C.isVideoTexture!==!0,Tt=Ge.__version===void 0||xe===!0,G=he.dataReady,Ce=q(C,Se);if(C.isDepthTexture)et=R(C.format===Gs,C.type),Tt&&(rt?n.texStorage2D(s.TEXTURE_2D,1,et,Se.width,Se.height):n.texImage2D(s.TEXTURE_2D,0,et,Se.width,Se.height,0,Fe,Je,null));else if(C.isDataTexture)if(dt.length>0){rt&&Tt&&n.texStorage2D(s.TEXTURE_2D,Ce,et,dt[0].width,dt[0].height);for(let le=0,pe=dt.length;le<pe;le++)Oe=dt[le],rt?G&&n.texSubImage2D(s.TEXTURE_2D,le,0,0,Oe.width,Oe.height,Fe,Je,Oe.data):n.texImage2D(s.TEXTURE_2D,le,et,Oe.width,Oe.height,0,Fe,Je,Oe.data);C.generateMipmaps=!1}else rt?(Tt&&n.texStorage2D(s.TEXTURE_2D,Ce,et,Se.width,Se.height),G&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Se.width,Se.height,Fe,Je,Se.data)):n.texImage2D(s.TEXTURE_2D,0,et,Se.width,Se.height,0,Fe,Je,Se.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){rt&&Tt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,et,dt[0].width,dt[0].height,Se.depth);for(let le=0,pe=dt.length;le<pe;le++)if(Oe=dt[le],C.format!==ci)if(Fe!==null)if(rt){if(G)if(C.layerUpdates.size>0){const Ne=Cm(Oe.width,Oe.height,C.format,C.type);for(const Pe of C.layerUpdates){const st=Oe.data.subarray(Pe*Ne/Oe.data.BYTES_PER_ELEMENT,(Pe+1)*Ne/Oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,Pe,Oe.width,Oe.height,1,Fe,st)}C.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,Oe.width,Oe.height,Se.depth,Fe,Oe.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,et,Oe.width,Oe.height,Se.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?G&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,Oe.width,Oe.height,Se.depth,Fe,Je,Oe.data):n.texImage3D(s.TEXTURE_2D_ARRAY,le,et,Oe.width,Oe.height,Se.depth,0,Fe,Je,Oe.data)}else{rt&&Tt&&n.texStorage2D(s.TEXTURE_2D,Ce,et,dt[0].width,dt[0].height);for(let le=0,pe=dt.length;le<pe;le++)Oe=dt[le],C.format!==ci?Fe!==null?rt?G&&n.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,Oe.width,Oe.height,Fe,Oe.data):n.compressedTexImage2D(s.TEXTURE_2D,le,et,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?G&&n.texSubImage2D(s.TEXTURE_2D,le,0,0,Oe.width,Oe.height,Fe,Je,Oe.data):n.texImage2D(s.TEXTURE_2D,le,et,Oe.width,Oe.height,0,Fe,Je,Oe.data)}else if(C.isDataArrayTexture)if(rt){if(Tt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,et,Se.width,Se.height,Se.depth),G)if(C.layerUpdates.size>0){const le=Cm(Se.width,Se.height,C.format,C.type);for(const pe of C.layerUpdates){const Ne=Se.data.subarray(pe*le/Se.data.BYTES_PER_ELEMENT,(pe+1)*le/Se.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,Se.width,Se.height,1,Fe,Je,Ne)}C.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Fe,Je,Se.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,et,Se.width,Se.height,Se.depth,0,Fe,Je,Se.data);else if(C.isData3DTexture)rt?(Tt&&n.texStorage3D(s.TEXTURE_3D,Ce,et,Se.width,Se.height,Se.depth),G&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Fe,Je,Se.data)):n.texImage3D(s.TEXTURE_3D,0,et,Se.width,Se.height,Se.depth,0,Fe,Je,Se.data);else if(C.isFramebufferTexture){if(Tt)if(rt)n.texStorage2D(s.TEXTURE_2D,Ce,et,Se.width,Se.height);else{let le=Se.width,pe=Se.height;for(let Ne=0;Ne<Ce;Ne++)n.texImage2D(s.TEXTURE_2D,Ne,et,le,pe,0,Fe,Je,null),le>>=1,pe>>=1}}else if(dt.length>0){if(rt&&Tt){const le=Ye(dt[0]);n.texStorage2D(s.TEXTURE_2D,Ce,et,le.width,le.height)}for(let le=0,pe=dt.length;le<pe;le++)Oe=dt[le],rt?G&&n.texSubImage2D(s.TEXTURE_2D,le,0,0,Fe,Je,Oe):n.texImage2D(s.TEXTURE_2D,le,et,Fe,Je,Oe);C.generateMipmaps=!1}else if(rt){if(Tt){const le=Ye(Se);n.texStorage2D(s.TEXTURE_2D,Ce,et,le.width,le.height)}G&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Fe,Je,Se)}else n.texImage2D(s.TEXTURE_2D,0,et,Fe,Je,Se);M(C)&&v(me),Ge.__version=he.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function fe(D,C,Q){if(C.image.length!==6)return;const me=De(D,C),xe=C.source;n.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+Q);const he=r.get(xe);if(xe.version!==he.__version||me===!0){n.activeTexture(s.TEXTURE0+Q);const Ge=yt.getPrimaries(yt.workingColorSpace),Ae=C.colorSpace===vr?null:yt.getPrimaries(C.colorSpace),Ue=C.colorSpace===vr||Ge===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const ct=C.isCompressedTexture||C.image[0].isCompressedTexture,Se=C.image[0]&&C.image[0].isDataTexture,Fe=[];for(let pe=0;pe<6;pe++)!ct&&!Se?Fe[pe]=T(C.image[pe],!0,o.maxCubemapSize):Fe[pe]=Se?C.image[pe].image:C.image[pe],Fe[pe]=bt(C,Fe[pe]);const Je=Fe[0],et=c.convert(C.format,C.colorSpace),Oe=c.convert(C.type),dt=N(C.internalFormat,et,Oe,C.colorSpace),rt=C.isVideoTexture!==!0,Tt=he.__version===void 0||me===!0,G=xe.dataReady;let Ce=q(C,Je);re(s.TEXTURE_CUBE_MAP,C);let le;if(ct){rt&&Tt&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,dt,Je.width,Je.height);for(let pe=0;pe<6;pe++){le=Fe[pe].mipmaps;for(let Ne=0;Ne<le.length;Ne++){const Pe=le[Ne];C.format!==ci?et!==null?rt?G&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,Pe.width,Pe.height,et,Pe.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,dt,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,Pe.width,Pe.height,et,Oe,Pe.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,dt,Pe.width,Pe.height,0,et,Oe,Pe.data)}}}else{if(le=C.mipmaps,rt&&Tt){le.length>0&&Ce++;const pe=Ye(Fe[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,dt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Se){rt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Fe[pe].width,Fe[pe].height,et,Oe,Fe[pe].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,dt,Fe[pe].width,Fe[pe].height,0,et,Oe,Fe[pe].data);for(let Ne=0;Ne<le.length;Ne++){const st=le[Ne].image[pe].image;rt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,st.width,st.height,et,Oe,st.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,dt,st.width,st.height,0,et,Oe,st.data)}}else{rt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,et,Oe,Fe[pe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,dt,et,Oe,Fe[pe]);for(let Ne=0;Ne<le.length;Ne++){const Pe=le[Ne];rt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,et,Oe,Pe.image[pe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,dt,et,Oe,Pe.image[pe])}}}M(C)&&v(s.TEXTURE_CUBE_MAP),he.__version=xe.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Ee(D,C,Q,me,xe,he){const Ge=c.convert(Q.format,Q.colorSpace),Ae=c.convert(Q.type),Ue=N(Q.internalFormat,Ge,Ae,Q.colorSpace),ct=r.get(C),Se=r.get(Q);if(Se.__renderTarget=C,!ct.__hasExternalTextures){const Fe=Math.max(1,C.width>>he),Je=Math.max(1,C.height>>he);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?n.texImage3D(xe,he,Ue,Fe,Je,C.depth,0,Ge,Ae,null):n.texImage2D(xe,he,Ue,Fe,Je,0,Ge,Ae,null)}n.bindFramebuffer(s.FRAMEBUFFER,D),ut(C)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,xe,Se.__webglTexture,0,ht(C)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,xe,Se.__webglTexture,he),n.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(D,C,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,D),C.depthBuffer){const me=C.depthTexture,xe=me&&me.isDepthTexture?me.type:null,he=R(C.stencilBuffer,xe),Ge=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=ht(C);ut(C)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,he,C.width,C.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,he,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,he,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ge,s.RENDERBUFFER,D)}else{const me=C.textures;for(let xe=0;xe<me.length;xe++){const he=me[xe],Ge=c.convert(he.format,he.colorSpace),Ae=c.convert(he.type),Ue=N(he.internalFormat,Ge,Ae,he.colorSpace),ct=ht(C);Q&&ut(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Ue,C.width,C.height):ut(C)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Ue,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(C.depthTexture);me.__renderTarget=C,(!me.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ue(C.depthTexture,0);const xe=me.__webglTexture,he=ht(C);if(C.depthTexture.format===Fs)ut(C)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(C.depthTexture.format===Gs)ut(C)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Ie(D){const C=r.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const me=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),me){const xe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,me.removeEventListener("dispose",xe)};me.addEventListener("dispose",xe),C.__depthDisposeCallback=xe}C.__boundDepthTexture=me}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");be(C.__webglFramebuffer,D)}else if(Q){C.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(n.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[me]),C.__webglDepthbuffer[me]===void 0)C.__webglDepthbuffer[me]=s.createRenderbuffer(),_e(C.__webglDepthbuffer[me],D,!1);else{const xe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,he)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),_e(C.__webglDepthbuffer,D,!1);else{const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,xe)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(D,C,Q){const me=r.get(D);C!==void 0&&Ee(me.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Ie(D)}function Ct(D){const C=D.texture,Q=r.get(D),me=r.get(C);D.addEventListener("dispose",U);const xe=D.textures,he=D.isWebGLCubeRenderTarget===!0,Ge=xe.length>1;if(Ge||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=C.version,u.memory.textures++),he){Q.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer[Ae]=[];for(let Ue=0;Ue<C.mipmaps.length;Ue++)Q.__webglFramebuffer[Ae][Ue]=s.createFramebuffer()}else Q.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Ae=0;Ae<C.mipmaps.length;Ae++)Q.__webglFramebuffer[Ae]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Ge)for(let Ae=0,Ue=xe.length;Ae<Ue;Ae++){const ct=r.get(xe[Ae]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&ut(D)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ae=0;Ae<xe.length;Ae++){const Ue=xe[Ae];Q.__webglColorRenderbuffer[Ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[Ae]);const ct=c.convert(Ue.format,Ue.colorSpace),Se=c.convert(Ue.type),Fe=N(Ue.internalFormat,ct,Se,Ue.colorSpace,D.isXRRenderTarget===!0),Je=ht(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Je,Fe,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,Q.__webglColorRenderbuffer[Ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(Q.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){n.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),re(s.TEXTURE_CUBE_MAP,C);for(let Ae=0;Ae<6;Ae++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ue=0;Ue<C.mipmaps.length;Ue++)Ee(Q.__webglFramebuffer[Ae][Ue],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ue);else Ee(Q.__webglFramebuffer[Ae],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);M(C)&&v(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ge){for(let Ae=0,Ue=xe.length;Ae<Ue;Ae++){const ct=xe[Ae],Se=r.get(ct);n.bindTexture(s.TEXTURE_2D,Se.__webglTexture),re(s.TEXTURE_2D,ct),Ee(Q.__webglFramebuffer,D,ct,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,0),M(ct)&&v(s.TEXTURE_2D)}n.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ae=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Ae,me.__webglTexture),re(Ae,C),C.mipmaps&&C.mipmaps.length>0)for(let Ue=0;Ue<C.mipmaps.length;Ue++)Ee(Q.__webglFramebuffer[Ue],D,C,s.COLOR_ATTACHMENT0,Ae,Ue);else Ee(Q.__webglFramebuffer,D,C,s.COLOR_ATTACHMENT0,Ae,0);M(C)&&v(Ae),n.unbindTexture()}D.depthBuffer&&Ie(D)}function pt(D){const C=D.textures;for(let Q=0,me=C.length;Q<me;Q++){const xe=C[Q];if(M(xe)){const he=L(D),Ge=r.get(xe).__webglTexture;n.bindTexture(he,Ge),v(he),n.unbindTexture()}}}const Lt=[],X=[];function pn(D){if(D.samples>0){if(ut(D)===!1){const C=D.textures,Q=D.width,me=D.height;let xe=s.COLOR_BUFFER_BIT;const he=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ge=r.get(D),Ae=C.length>1;if(Ae)for(let Ue=0;Ue<C.length;Ue++)n.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Ue=0;Ue<C.length;Ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ue]);const ct=r.get(C[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,Q,me,0,0,Q,me,xe,s.NEAREST),h===!0&&(Lt.length=0,X.length=0,Lt.push(s.COLOR_ATTACHMENT0+Ue),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Lt.push(he),X.push(he),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ae)for(let Ue=0;Ue<C.length;Ue++){n.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ue]);const ct=r.get(C[Ue]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,ct,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const C=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function ht(D){return Math.min(o.maxSamples,D.samples)}function ut(D){const C=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function $e(D){const C=u.render.frame;x.get(D)!==C&&(x.set(D,C),D.update())}function bt(D,C){const Q=D.colorSpace,me=D.format,xe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==Ws&&Q!==vr&&(yt.getTransfer(Q)===Rt?(me!==ci||xe!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),C}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=J,this.resetTextureUnits=Z,this.setTexture2D=ue,this.setTexture2DArray=oe,this.setTexture3D=se,this.setTextureCube=O,this.rebindTextures=Qe,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ut}function iE(s,e){function n(r,o=vr){let c;const u=yt.getTransfer(o);if(r===ji)return s.UNSIGNED_BYTE;if(r===Bd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===zd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Xm)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===jm)return s.BYTE;if(r===Wm)return s.SHORT;if(r===ka)return s.UNSIGNED_SHORT;if(r===Od)return s.INT;if(r===$r)return s.UNSIGNED_INT;if(r===Hi)return s.FLOAT;if(r===Fa)return s.HALF_FLOAT;if(r===qm)return s.ALPHA;if(r===Ym)return s.RGB;if(r===ci)return s.RGBA;if(r===$m)return s.LUMINANCE;if(r===Km)return s.LUMINANCE_ALPHA;if(r===Fs)return s.DEPTH_COMPONENT;if(r===Gs)return s.DEPTH_STENCIL;if(r===Zm)return s.RED;if(r===Hd)return s.RED_INTEGER;if(r===Qm)return s.RG;if(r===Vd)return s.RG_INTEGER;if(r===Gd)return s.RGBA_INTEGER;if(r===vl||r===_l||r===yl||r===Sl)if(u===Rt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===vl)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_l)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===yl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Sl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===vl)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_l)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===yl)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Sl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===od||r===ld||r===cd||r===ud)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===od)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ld)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===cd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ud)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===dd||r===fd||r===hd)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===dd||r===fd)return u===Rt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===hd)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===pd||r===md||r===gd||r===xd||r===vd||r===_d||r===yd||r===Sd||r===Md||r===Ed||r===wd||r===Td||r===bd||r===Ad)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===pd)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===md)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gd)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xd)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vd)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_d)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===yd)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Sd)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Md)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ed)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===wd)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Td)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bd)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ad)return u===Rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ml||r===Cd||r===Rd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Ml)return u===Rt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Cd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Rd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Jm||r===Pd||r===Nd||r===Ld)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Ml)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Pd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Nd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ld)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Vs?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class rE extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ua extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sE={type:"move"};class Wu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ua,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ua,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ua,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let o=null,c=null,u=null;const f=this._targetRay,h=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const T of e.hand.values()){const M=n.getJointPose(T,r),v=this._getHandJoint(m,T);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}const x=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],y=x.position.distanceTo(_.position),S=.02,w=.005;m.inputState.pinching&&y>S+w?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-w&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,r),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1));f!==null&&(o=n.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(sE)))}return f!==null&&(f.visible=o!==null),h!==null&&(h.visible=c!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new Ua;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const aE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oE=`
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

}`;class lE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const o=new Nn,c=e.properties.get(o);c.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Mr({vertexShader:aE,fragmentShader:oE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Kn(new Pl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cE extends Xs{constructor(e,n){super();const r=this;let o=null,c=1,u=null,f="local-floor",h=1,m=null,x=null,_=null,y=null,S=null,w=null;const T=new lE,M=n.getContextAttributes();let v=null,L=null;const N=[],R=[],q=new xt;let F=null;const U=new On;U.viewport=new Pt;const H=new On;H.viewport=new Pt;const b=[U,H],A=new rE;let B=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let fe=N[ee];return fe===void 0&&(fe=new Wu,N[ee]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ee){let fe=N[ee];return fe===void 0&&(fe=new Wu,N[ee]=fe),fe.getGripSpace()},this.getHand=function(ee){let fe=N[ee];return fe===void 0&&(fe=new Wu,N[ee]=fe),fe.getHandSpace()};function J(ee){const fe=R.indexOf(ee.inputSource);if(fe===-1)return;const Ee=N[fe];Ee!==void 0&&(Ee.update(ee.inputSource,ee.frame,m||u),Ee.dispatchEvent({type:ee.type,data:ee.inputSource}))}function de(){o.removeEventListener("select",J),o.removeEventListener("selectstart",J),o.removeEventListener("selectend",J),o.removeEventListener("squeeze",J),o.removeEventListener("squeezestart",J),o.removeEventListener("squeezeend",J),o.removeEventListener("end",de),o.removeEventListener("inputsourceschange",ue);for(let ee=0;ee<N.length;ee++){const fe=R[ee];fe!==null&&(R[ee]=null,N[ee].disconnect(fe))}B=null,Z=null,T.reset(),e.setRenderTarget(v),S=null,y=null,_=null,o=null,L=null,De.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(q.width,q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){c=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){f=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(ee){m=ee},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return _},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(v=e.getRenderTarget(),o.addEventListener("select",J),o.addEventListener("selectstart",J),o.addEventListener("selectend",J),o.addEventListener("squeeze",J),o.addEventListener("squeezestart",J),o.addEventListener("squeezeend",J),o.addEventListener("end",de),o.addEventListener("inputsourceschange",ue),M.xrCompatible!==!0&&await n.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(q),o.renderState.layers===void 0){const fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(o,n,fe),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),L=new Kr(S.framebufferWidth,S.framebufferHeight,{format:ci,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let fe=null,Ee=null,_e=null;M.depth&&(_e=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,fe=M.stencil?Gs:Fs,Ee=M.stencil?Vs:$r);const be={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:c};_=new XRWebGLBinding(o,n),y=_.createProjectionLayer(be),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new Kr(y.textureWidth,y.textureHeight,{format:ci,type:ji,depthTexture:new mg(y.textureWidth,y.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),m=null,u=await o.requestReferenceSpace(f),De.setContext(o),De.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ue(ee){for(let fe=0;fe<ee.removed.length;fe++){const Ee=ee.removed[fe],_e=R.indexOf(Ee);_e>=0&&(R[_e]=null,N[_e].disconnect(Ee))}for(let fe=0;fe<ee.added.length;fe++){const Ee=ee.added[fe];let _e=R.indexOf(Ee);if(_e===-1){for(let Ie=0;Ie<N.length;Ie++)if(Ie>=R.length){R.push(Ee),_e=Ie;break}else if(R[Ie]===null){R[Ie]=Ee,_e=Ie;break}if(_e===-1)break}const be=N[_e];be&&be.connect(Ee)}}const oe=new Y,se=new Y;function O(ee,fe,Ee){oe.setFromMatrixPosition(fe.matrixWorld),se.setFromMatrixPosition(Ee.matrixWorld);const _e=oe.distanceTo(se),be=fe.projectionMatrix.elements,Ie=Ee.projectionMatrix.elements,Qe=be[14]/(be[10]-1),Ct=be[14]/(be[10]+1),pt=(be[9]+1)/be[5],Lt=(be[9]-1)/be[5],X=(be[8]-1)/be[0],pn=(Ie[8]+1)/Ie[0],ht=Qe*X,ut=Qe*pn,$e=_e/(-X+pn),bt=$e*-X;if(fe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(bt),ee.translateZ($e),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),be[10]===-1)ee.projectionMatrix.copy(fe.projectionMatrix),ee.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Ye=Qe+$e,D=Ct+$e,C=ht-bt,Q=ut+(_e-bt),me=pt*Ct/D*Ye,xe=Lt*Ct/D*Ye;ee.projectionMatrix.makePerspective(C,Q,me,xe,Ye,D),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ce(ee,fe){fe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(fe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let fe=ee.near,Ee=ee.far;T.texture!==null&&(T.depthNear>0&&(fe=T.depthNear),T.depthFar>0&&(Ee=T.depthFar)),A.near=H.near=U.near=fe,A.far=H.far=U.far=Ee,(B!==A.near||Z!==A.far)&&(o.updateRenderState({depthNear:A.near,depthFar:A.far}),B=A.near,Z=A.far),U.layers.mask=ee.layers.mask|2,H.layers.mask=ee.layers.mask|4,A.layers.mask=U.layers.mask|H.layers.mask;const _e=ee.parent,be=A.cameras;ce(A,_e);for(let Ie=0;Ie<be.length;Ie++)ce(be[Ie],_e);be.length===2?O(A,U,H):A.projectionMatrix.copy(U.projectionMatrix),ae(ee,A,_e)};function ae(ee,fe,Ee){Ee===null?ee.matrix.copy(fe.matrixWorld):(ee.matrix.copy(Ee.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(fe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(fe.projectionMatrix),ee.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Dd*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(y===null&&S===null))return h},this.setFoveation=function(ee){h=ee,y!==null&&(y.fixedFoveation=ee),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=ee)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(A)};let k=null;function re(ee,fe){if(x=fe.getViewerPose(m||u),w=fe,x!==null){const Ee=x.views;S!==null&&(e.setRenderTargetFramebuffer(L,S.framebuffer),e.setRenderTarget(L));let _e=!1;Ee.length!==A.cameras.length&&(A.cameras.length=0,_e=!0);for(let Ie=0;Ie<Ee.length;Ie++){const Qe=Ee[Ie];let Ct=null;if(S!==null)Ct=S.getViewport(Qe);else{const Lt=_.getViewSubImage(y,Qe);Ct=Lt.viewport,Ie===0&&(e.setRenderTargetTextures(L,Lt.colorTexture,y.ignoreDepthValues?void 0:Lt.depthStencilTexture),e.setRenderTarget(L))}let pt=b[Ie];pt===void 0&&(pt=new On,pt.layers.enable(Ie),pt.viewport=new Pt,b[Ie]=pt),pt.matrix.fromArray(Qe.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Qe.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Ie===0&&(A.matrix.copy(pt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),_e===!0&&A.cameras.push(pt)}const be=o.enabledFeatures;if(be&&be.includes("depth-sensing")){const Ie=_.getDepthInformation(Ee[0]);Ie&&Ie.isValid&&Ie.texture&&T.init(e,Ie,o.renderState)}}for(let Ee=0;Ee<N.length;Ee++){const _e=R[Ee],be=N[Ee];_e!==null&&be!==void 0&&be.update(_e,fe,m||u)}k&&k(ee,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),w=null}const De=new hg;De.setAnimationLoop(re),this.setAnimationLoop=function(ee){k=ee},this.dispose=function(){}}}const Vr=new Si,uE=new Ot;function dE(s,e){function n(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function r(M,v){v.color.getRGB(M.fogColor.value,ug(s)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function o(M,v,L,N,R){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(M,v):v.isMeshToonMaterial?(c(M,v),_(M,v)):v.isMeshPhongMaterial?(c(M,v),x(M,v)):v.isMeshStandardMaterial?(c(M,v),y(M,v),v.isMeshPhysicalMaterial&&S(M,v,R)):v.isMeshMatcapMaterial?(c(M,v),w(M,v)):v.isMeshDepthMaterial?c(M,v):v.isMeshDistanceMaterial?(c(M,v),T(M,v)):v.isMeshNormalMaterial?c(M,v):v.isLineBasicMaterial?(u(M,v),v.isLineDashedMaterial&&f(M,v)):v.isPointsMaterial?h(M,v,L,N):v.isSpriteMaterial?m(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,n(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,n(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,n(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===Pn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,n(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===Pn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,n(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,n(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,n(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);const L=e.get(v),N=L.envMap,R=L.envMapRotation;N&&(M.envMap.value=N,Vr.copy(R),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),M.envMapRotation.value.setFromMatrix4(uE.makeRotationFromEuler(Vr)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap&&(M.lightMap.value=v.lightMap,M.lightMapIntensity.value=v.lightMapIntensity,n(v.lightMap,M.lightMapTransform)),v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,n(v.aoMap,M.aoMapTransform))}function u(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,n(v.map,M.mapTransform))}function f(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function h(M,v,L,N){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*L,M.scale.value=N*.5,v.map&&(M.map.value=v.map,n(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,n(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function m(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,n(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,n(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function x(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function _(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function y(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,n(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,n(v.roughnessMap,M.roughnessMapTransform)),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function S(M,v,L){M.ior.value=v.ior,v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,n(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,n(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,n(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,n(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,n(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Pn&&M.clearcoatNormalScale.value.negate())),v.dispersion>0&&(M.dispersion.value=v.dispersion),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,n(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,n(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,n(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,n(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,n(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,n(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,n(v.specularIntensityMap,M.specularIntensityMapTransform))}function w(M,v){v.matcap&&(M.matcap.value=v.matcap)}function T(M,v){const L=e.get(v).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function fE(s,e,n,r){let o={},c={},u=[];const f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,N){const R=N.program;r.uniformBlockBinding(L,R)}function m(L,N){let R=o[L.id];R===void 0&&(w(L),R=x(L),o[L.id]=R,L.addEventListener("dispose",M));const q=N.program;r.updateUBOMapping(L,q);const F=e.render.frame;c[L.id]!==F&&(y(L),c[L.id]=F)}function x(L){const N=_();L.__bindingPointIndex=N;const R=s.createBuffer(),q=L.__size,F=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,q,F),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,R),R}function _(){for(let L=0;L<f;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const N=o[L.id],R=L.uniforms,q=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let F=0,U=R.length;F<U;F++){const H=Array.isArray(R[F])?R[F]:[R[F]];for(let b=0,A=H.length;b<A;b++){const B=H[b];if(S(B,F,b,q)===!0){const Z=B.__offset,J=Array.isArray(B.value)?B.value:[B.value];let de=0;for(let ue=0;ue<J.length;ue++){const oe=J[ue],se=T(oe);typeof oe=="number"||typeof oe=="boolean"?(B.__data[0]=oe,s.bufferSubData(s.UNIFORM_BUFFER,Z+de,B.__data)):oe.isMatrix3?(B.__data[0]=oe.elements[0],B.__data[1]=oe.elements[1],B.__data[2]=oe.elements[2],B.__data[3]=0,B.__data[4]=oe.elements[3],B.__data[5]=oe.elements[4],B.__data[6]=oe.elements[5],B.__data[7]=0,B.__data[8]=oe.elements[6],B.__data[9]=oe.elements[7],B.__data[10]=oe.elements[8],B.__data[11]=0):(oe.toArray(B.__data,de),de+=se.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Z,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(L,N,R,q){const F=L.value,U=N+"_"+R;if(q[U]===void 0)return typeof F=="number"||typeof F=="boolean"?q[U]=F:q[U]=F.clone(),!0;{const H=q[U];if(typeof F=="number"||typeof F=="boolean"){if(H!==F)return q[U]=F,!0}else if(H.equals(F)===!1)return H.copy(F),!0}return!1}function w(L){const N=L.uniforms;let R=0;const q=16;for(let U=0,H=N.length;U<H;U++){const b=Array.isArray(N[U])?N[U]:[N[U]];for(let A=0,B=b.length;A<B;A++){const Z=b[A],J=Array.isArray(Z.value)?Z.value:[Z.value];for(let de=0,ue=J.length;de<ue;de++){const oe=J[de],se=T(oe),O=R%q,ce=O%se.boundary,ae=O+ce;R+=ce,ae!==0&&q-ae<se.storage&&(R+=q-ae),Z.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=R,R+=se.storage}}}const F=R%q;return F>0&&(R+=q-F),L.__size=R,L.__cache={},this}function T(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function M(L){const N=L.target;N.removeEventListener("dispose",M);const R=u.indexOf(N.__bindingPointIndex);u.splice(R,1),s.deleteBuffer(o[N.id]),delete o[N.id],delete c[N.id]}function v(){for(const L in o)s.deleteBuffer(o[L]);u=[],o={},c={}}return{bind:h,update:m,dispose:v}}class hE{constructor(e={}){const{canvas:n=tv(),context:r=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const w=new Uint32Array(4),T=new Int32Array(4);let M=null,v=null;const L=[],N=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$n,this.toneMapping=yr,this.toneMappingExposure=1;const R=this;let q=!1,F=0,U=0,H=null,b=-1,A=null;const B=new Pt,Z=new Pt;let J=null;const de=new Et(0);let ue=0,oe=n.width,se=n.height,O=1,ce=null,ae=null;const k=new Pt(0,0,oe,se),re=new Pt(0,0,oe,se);let De=!1;const ee=new Wd;let fe=!1,Ee=!1;const _e=new Ot,be=new Ot,Ie=new Y,Qe=new Pt,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function Lt(){return H===null?O:1}let X=r;function pn(P,j){return n.getContext(P,j)}try{const P={alpha:!0,depth:o,stencil:c,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Fd}`),n.addEventListener("webglcontextlost",pe,!1),n.addEventListener("webglcontextrestored",Ne,!1),n.addEventListener("webglcontextcreationerror",Pe,!1),X===null){const j="webgl2";if(X=pn(j,P),X===null)throw pn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ht,ut,$e,bt,Ye,D,C,Q,me,xe,he,Ge,Ae,Ue,ct,Se,Fe,Je,et,Oe,dt,rt,Tt,G;function Ce(){ht=new vS(X),ht.init(),rt=new iE(X,ht),ut=new fS(X,ht,e,rt),$e=new eE(X,ht),ut.reverseDepthBuffer&&y&&$e.buffers.depth.setReversed(!0),bt=new SS(X),Ye=new BM,D=new nE(X,ht,$e,Ye,ut,rt,bt),C=new pS(R),Q=new xS(R),me=new Cv(X),Tt=new uS(X,me),xe=new _S(X,me,bt,Tt),he=new ES(X,xe,me,bt),et=new MS(X,ut,D),Se=new hS(Ye),Ge=new OM(R,C,Q,ht,ut,Tt,Se),Ae=new dE(R,Ye),Ue=new HM,ct=new qM(ht),Je=new cS(R,C,Q,$e,he,S,h),Fe=new QM(R,he,ut),G=new fE(X,bt,ut,$e),Oe=new dS(X,ht,bt),dt=new yS(X,ht,bt),bt.programs=Ge.programs,R.capabilities=ut,R.extensions=ht,R.properties=Ye,R.renderLists=Ue,R.shadowMap=Fe,R.state=$e,R.info=bt}Ce();const le=new cE(R,X);this.xr=le,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const P=ht.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ht.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(oe,se,!1))},this.getSize=function(P){return P.set(oe,se)},this.setSize=function(P,j,ne=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=P,se=j,n.width=Math.floor(P*O),n.height=Math.floor(j*O),ne===!0&&(n.style.width=P+"px",n.style.height=j+"px"),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(oe*O,se*O).floor()},this.setDrawingBufferSize=function(P,j,ne){oe=P,se=j,O=ne,n.width=Math.floor(P*ne),n.height=Math.floor(j*ne),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(B)},this.getViewport=function(P){return P.copy(k)},this.setViewport=function(P,j,ne,ie){P.isVector4?k.set(P.x,P.y,P.z,P.w):k.set(P,j,ne,ie),$e.viewport(B.copy(k).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(re)},this.setScissor=function(P,j,ne,ie){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,j,ne,ie),$e.scissor(Z.copy(re).multiplyScalar(O).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(P){$e.setScissorTest(De=P)},this.setOpaqueSort=function(P){ce=P},this.setTransparentSort=function(P){ae=P},this.getClearColor=function(P){return P.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(P=!0,j=!0,ne=!0){let ie=0;if(P){let W=!1;if(H!==null){const Te=H.texture.format;W=Te===Gd||Te===Vd||Te===Hd}if(W){const Te=H.texture.type,Me=Te===ji||Te===$r||Te===ka||Te===Vs||Te===Bd||Te===zd,je=Je.getClearColor(),He=Je.getClearAlpha(),tt=je.r,it=je.g,We=je.b;Me?(w[0]=tt,w[1]=it,w[2]=We,w[3]=He,X.clearBufferuiv(X.COLOR,0,w)):(T[0]=tt,T[1]=it,T[2]=We,T[3]=He,X.clearBufferiv(X.COLOR,0,T))}else ie|=X.COLOR_BUFFER_BIT}j&&(ie|=X.DEPTH_BUFFER_BIT),ne&&(ie|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",pe,!1),n.removeEventListener("webglcontextrestored",Ne,!1),n.removeEventListener("webglcontextcreationerror",Pe,!1),Ue.dispose(),ct.dispose(),Ye.dispose(),C.dispose(),Q.dispose(),he.dispose(),Tt.dispose(),G.dispose(),Ge.dispose(),le.dispose(),le.removeEventListener("sessionstart",Zr),le.removeEventListener("sessionend",Wi),Ei.stop()};function pe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const P=bt.autoReset,j=Fe.enabled,ne=Fe.autoUpdate,ie=Fe.needsUpdate,W=Fe.type;Ce(),bt.autoReset=P,Fe.enabled=j,Fe.autoUpdate=ne,Fe.needsUpdate=ie,Fe.type=W}function Pe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function st(P){const j=P.target;j.removeEventListener("dispose",st),It(j)}function It(P){Xt(P),Ye.remove(P)}function Xt(P){const j=Ye.get(P).programs;j!==void 0&&(j.forEach(function(ne){Ge.releaseProgram(ne)}),P.isShaderMaterial&&Ge.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,ne,ie,W,Te){j===null&&(j=Ct);const Me=W.isMesh&&W.matrixWorld.determinant()<0,je=ja(P,j,ne,ie,W);$e.setMaterial(ie,Me);let He=ne.index,tt=1;if(ie.wireframe===!0){if(He=xe.getWireframeAttribute(ne),He===void 0)return;tt=2}const it=ne.drawRange,We=ne.attributes.position;let gt=it.start*tt,wt=(it.start+it.count)*tt;Te!==null&&(gt=Math.max(gt,Te.start*tt),wt=Math.min(wt,(Te.start+Te.count)*tt)),He!==null?(gt=Math.max(gt,0),wt=Math.min(wt,He.count)):We!=null&&(gt=Math.max(gt,0),wt=Math.min(wt,We.count));const mt=wt-gt;if(mt<0||mt===1/0)return;Tt.setup(W,ie,je,ne,He);let an,at=Oe;if(He!==null&&(an=me.get(He),at=dt,at.setIndex(an)),W.isMesh)ie.wireframe===!0?($e.setLineWidth(ie.wireframeLinewidth*Lt()),at.setMode(X.LINES)):at.setMode(X.TRIANGLES);else if(W.isLine){let qe=ie.linewidth;qe===void 0&&(qe=1),$e.setLineWidth(qe*Lt()),W.isLineSegments?at.setMode(X.LINES):W.isLineLoop?at.setMode(X.LINE_LOOP):at.setMode(X.LINE_STRIP)}else W.isPoints?at.setMode(X.POINTS):W.isSprite&&at.setMode(X.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)at.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))at.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const qe=W._multiDrawStarts,Zn=W._multiDrawCounts,St=W._multiDrawCount,on=He?me.get(He).bytesPerElement:1,Qn=Ye.get(ie).currentProgram.getUniforms();for(let qt=0;qt<St;qt++)Qn.setValue(X,"_gl_DrawID",qt),at.render(qe[qt]/on,Zn[qt])}else if(W.isInstancedMesh)at.renderInstances(gt,mt,W.count);else if(ne.isInstancedBufferGeometry){const qe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Zn=Math.min(ne.instanceCount,qe);at.renderInstances(gt,mt,Zn)}else at.render(gt,mt)};function vt(P,j,ne){P.transparent===!0&&P.side===zi&&P.forceSinglePass===!1?(P.side=Pn,P.needsUpdate=!0,Qr(P,j,ne),P.side=Sr,P.needsUpdate=!0,Qr(P,j,ne),P.side=zi):Qr(P,j,ne)}this.compile=function(P,j,ne=null){ne===null&&(ne=P),v=ct.get(ne),v.init(j),N.push(v),ne.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),P!==ne&&P.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();const ie=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Te=W.material;if(Te)if(Array.isArray(Te))for(let Me=0;Me<Te.length;Me++){const je=Te[Me];vt(je,ne,W),ie.add(je)}else vt(Te,ne,W),ie.add(Te)}),N.pop(),v=null,ie},this.compileAsync=function(P,j,ne=null){const ie=this.compile(P,j,ne);return new Promise(W=>{function Te(){if(ie.forEach(function(Me){Ye.get(Me).currentProgram.isReady()&&ie.delete(Me)}),ie.size===0){W(P);return}setTimeout(Te,10)}ht.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let yn=null;function mn(P){yn&&yn(P)}function Zr(){Ei.stop()}function Wi(){Ei.start()}const Ei=new hg;Ei.setAnimationLoop(mn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(P){yn=P,le.setAnimationLoop(P),P===null?Ei.stop():Ei.start()},le.addEventListener("sessionstart",Zr),le.addEventListener("sessionend",Wi),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(j),j=le.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,j,H),v=ct.get(P,N.length),v.init(j),N.push(v),be.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ee.setFromProjectionMatrix(be),Ee=this.localClippingEnabled,fe=Se.init(this.clippingPlanes,Ee),M=Ue.get(P,L.length),M.init(),L.push(M),le.enabled===!0&&le.isPresenting===!0){const Te=R.xr.getDepthSensingMesh();Te!==null&&wi(Te,j,-1/0,R.sortObjects)}wi(P,j,0,R.sortObjects),M.finish(),R.sortObjects===!0&&M.sort(ce,ae),pt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,pt&&Je.addToRenderList(M,P),this.info.render.frame++,fe===!0&&Se.beginShadows();const ne=v.state.shadowsArray;Fe.render(ne,P,j),fe===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=M.opaque,W=M.transmissive;if(v.setupLights(),j.isArrayCamera){const Te=j.cameras;if(W.length>0)for(let Me=0,je=Te.length;Me<je;Me++){const He=Te[Me];wr(ie,W,P,He)}pt&&Je.render(P);for(let Me=0,je=Te.length;Me<je;Me++){const He=Te[Me];Er(M,P,He,He.viewport)}}else W.length>0&&wr(ie,W,P,j),pt&&Je.render(P),Er(M,P,j);H!==null&&(D.updateMultisampleRenderTarget(H),D.updateRenderTargetMipmap(H)),P.isScene===!0&&P.onAfterRender(R,P,j),Tt.resetDefaultState(),b=-1,A=null,N.pop(),N.length>0?(v=N[N.length-1],fe===!0&&Se.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function wi(P,j,ne,ie){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ee.intersectsSprite(P)){ie&&Qe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(be);const Me=he.update(P),je=P.material;je.visible&&M.push(P,Me,je,ne,Qe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ee.intersectsObject(P))){const Me=he.update(P),je=P.material;if(ie&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Qe.copy(P.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Qe.copy(Me.boundingSphere.center)),Qe.applyMatrix4(P.matrixWorld).applyMatrix4(be)),Array.isArray(je)){const He=Me.groups;for(let tt=0,it=He.length;tt<it;tt++){const We=He[tt],gt=je[We.materialIndex];gt&&gt.visible&&M.push(P,Me,gt,ne,Qe.z,We)}}else je.visible&&M.push(P,Me,je,ne,Qe.z,null)}}const Te=P.children;for(let Me=0,je=Te.length;Me<je;Me++)wi(Te[Me],j,ne,ie)}function Er(P,j,ne,ie){const W=P.opaque,Te=P.transmissive,Me=P.transparent;v.setupLightsView(ne),fe===!0&&Se.setGlobalState(R.clippingPlanes,ne),ie&&$e.viewport(B.copy(ie)),W.length>0&&Xi(W,j,ne),Te.length>0&&Xi(Te,j,ne),Me.length>0&&Xi(Me,j,ne),$e.buffers.depth.setTest(!0),$e.buffers.depth.setMask(!0),$e.buffers.color.setMask(!0),$e.setPolygonOffset(!1)}function wr(P,j,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ie.id]===void 0&&(v.state.transmissionRenderTarget[ie.id]=new Kr(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Fa:ji,minFilter:Yr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));const Te=v.state.transmissionRenderTarget[ie.id],Me=ie.viewport||B;Te.setSize(Me.z,Me.w);const je=R.getRenderTarget();R.setRenderTarget(Te),R.getClearColor(de),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),pt&&Je.render(ne);const He=R.toneMapping;R.toneMapping=yr;const tt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),v.setupLightsView(ie),fe===!0&&Se.setGlobalState(R.clippingPlanes,ie),Xi(P,ne,ie),D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te),ht.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let We=0,gt=j.length;We<gt;We++){const wt=j[We],mt=wt.object,an=wt.geometry,at=wt.material,qe=wt.group;if(at.side===zi&&mt.layers.test(ie.layers)){const Zn=at.side;at.side=Pn,at.needsUpdate=!0,Va(mt,ne,ie,an,at,qe),at.side=Zn,at.needsUpdate=!0,it=!0}}it===!0&&(D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te))}R.setRenderTarget(je),R.setClearColor(de,ue),tt!==void 0&&(ie.viewport=tt),R.toneMapping=He}function Xi(P,j,ne){const ie=j.isScene===!0?j.overrideMaterial:null;for(let W=0,Te=P.length;W<Te;W++){const Me=P[W],je=Me.object,He=Me.geometry,tt=ie===null?Me.material:ie,it=Me.group;je.layers.test(ne.layers)&&Va(je,j,ne,He,tt,it)}}function Va(P,j,ne,ie,W,Te){P.onBeforeRender(R,j,ne,ie,W,Te),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(R,j,ne,ie,P,Te),W.transparent===!0&&W.side===zi&&W.forceSinglePass===!1?(W.side=Pn,W.needsUpdate=!0,R.renderBufferDirect(ne,j,ie,W,P,Te),W.side=Sr,W.needsUpdate=!0,R.renderBufferDirect(ne,j,ie,W,P,Te),W.side=zi):R.renderBufferDirect(ne,j,ie,W,P,Te),P.onAfterRender(R,j,ne,ie,W,Te)}function Qr(P,j,ne){j.isScene!==!0&&(j=Ct);const ie=Ye.get(P),W=v.state.lights,Te=v.state.shadowsArray,Me=W.state.version,je=Ge.getParameters(P,W.state,Te,j,ne),He=Ge.getProgramCacheKey(je);let tt=ie.programs;ie.environment=P.isMeshStandardMaterial?j.environment:null,ie.fog=j.fog,ie.envMap=(P.isMeshStandardMaterial?Q:C).get(P.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,tt===void 0&&(P.addEventListener("dispose",st),tt=new Map,ie.programs=tt);let it=tt.get(He);if(it!==void 0){if(ie.currentProgram===it&&ie.lightsStateVersion===Me)return hi(P,je),it}else je.uniforms=Ge.getUniforms(P),P.onBeforeCompile(je,R),it=Ge.acquireProgram(je,He),tt.set(He,it),ie.uniforms=je.uniforms;const We=ie.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(We.clippingPlanes=Se.uniform),hi(P,je),ie.needsLights=Dl(P),ie.lightsStateVersion=Me,ie.needsLights&&(We.ambientLightColor.value=W.state.ambient,We.lightProbe.value=W.state.probe,We.directionalLights.value=W.state.directional,We.directionalLightShadows.value=W.state.directionalShadow,We.spotLights.value=W.state.spot,We.spotLightShadows.value=W.state.spotShadow,We.rectAreaLights.value=W.state.rectArea,We.ltc_1.value=W.state.rectAreaLTC1,We.ltc_2.value=W.state.rectAreaLTC2,We.pointLights.value=W.state.point,We.pointLightShadows.value=W.state.pointShadow,We.hemisphereLights.value=W.state.hemi,We.directionalShadowMap.value=W.state.directionalShadowMap,We.directionalShadowMatrix.value=W.state.directionalShadowMatrix,We.spotShadowMap.value=W.state.spotShadowMap,We.spotLightMatrix.value=W.state.spotLightMatrix,We.spotLightMap.value=W.state.spotLightMap,We.pointShadowMap.value=W.state.pointShadowMap,We.pointShadowMatrix.value=W.state.pointShadowMatrix),ie.currentProgram=it,ie.uniformsList=null,it}function Ga(P){if(P.uniformsList===null){const j=P.currentProgram.getUniforms();P.uniformsList=El.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function hi(P,j){const ne=Ye.get(P);ne.outputColorSpace=j.outputColorSpace,ne.batching=j.batching,ne.batchingColor=j.batchingColor,ne.instancing=j.instancing,ne.instancingColor=j.instancingColor,ne.instancingMorph=j.instancingMorph,ne.skinning=j.skinning,ne.morphTargets=j.morphTargets,ne.morphNormals=j.morphNormals,ne.morphColors=j.morphColors,ne.morphTargetsCount=j.morphTargetsCount,ne.numClippingPlanes=j.numClippingPlanes,ne.numIntersection=j.numClipIntersection,ne.vertexAlphas=j.vertexAlphas,ne.vertexTangents=j.vertexTangents,ne.toneMapping=j.toneMapping}function ja(P,j,ne,ie,W){j.isScene!==!0&&(j=Ct),D.resetTextureUnits();const Te=j.fog,Me=ie.isMeshStandardMaterial?j.environment:null,je=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ws,He=(ie.isMeshStandardMaterial?Q:C).get(ie.envMap||Me),tt=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,it=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),We=!!ne.morphAttributes.position,gt=!!ne.morphAttributes.normal,wt=!!ne.morphAttributes.color;let mt=yr;ie.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(mt=R.toneMapping);const an=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,at=an!==void 0?an.length:0,qe=Ye.get(ie),Zn=v.state.lights;if(fe===!0&&(Ee===!0||P!==A)){const gn=P===A&&ie.id===b;Se.setState(ie,P,gn)}let St=!1;ie.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Zn.state.version||qe.outputColorSpace!==je||W.isBatchedMesh&&qe.batching===!1||!W.isBatchedMesh&&qe.batching===!0||W.isBatchedMesh&&qe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&qe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&qe.instancing===!1||!W.isInstancedMesh&&qe.instancing===!0||W.isSkinnedMesh&&qe.skinning===!1||!W.isSkinnedMesh&&qe.skinning===!0||W.isInstancedMesh&&qe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&qe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&qe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&qe.instancingMorph===!1&&W.morphTexture!==null||qe.envMap!==He||ie.fog===!0&&qe.fog!==Te||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Se.numPlanes||qe.numIntersection!==Se.numIntersection)||qe.vertexAlphas!==tt||qe.vertexTangents!==it||qe.morphTargets!==We||qe.morphNormals!==gt||qe.morphColors!==wt||qe.toneMapping!==mt||qe.morphTargetsCount!==at)&&(St=!0):(St=!0,qe.__version=ie.version);let on=qe.currentProgram;St===!0&&(on=Qr(ie,j,W));let Qn=!1,qt=!1,pi=!1;const Nt=on.getUniforms(),zn=qe.uniforms;if($e.useProgram(on.program)&&(Qn=!0,qt=!0,pi=!0),ie.id!==b&&(b=ie.id,qt=!0),Qn||A!==P){$e.buffers.depth.getReversed()?(_e.copy(P.projectionMatrix),iv(_e),rv(_e),Nt.setValue(X,"projectionMatrix",_e)):Nt.setValue(X,"projectionMatrix",P.projectionMatrix),Nt.setValue(X,"viewMatrix",P.matrixWorldInverse);const Hn=Nt.map.cameraPosition;Hn!==void 0&&Hn.setValue(X,Ie.setFromMatrixPosition(P.matrixWorld)),ut.logarithmicDepthBuffer&&Nt.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Nt.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,qt=!0,pi=!0)}if(W.isSkinnedMesh){Nt.setOptional(X,W,"bindMatrix"),Nt.setOptional(X,W,"bindMatrixInverse");const gn=W.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Nt.setValue(X,"boneTexture",gn.boneTexture,D))}W.isBatchedMesh&&(Nt.setOptional(X,W,"batchingTexture"),Nt.setValue(X,"batchingTexture",W._matricesTexture,D),Nt.setOptional(X,W,"batchingIdTexture"),Nt.setValue(X,"batchingIdTexture",W._indirectTexture,D),Nt.setOptional(X,W,"batchingColorTexture"),W._colorsTexture!==null&&Nt.setValue(X,"batchingColorTexture",W._colorsTexture,D));const Ti=ne.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&et.update(W,ne,on),(qt||qe.receiveShadow!==W.receiveShadow)&&(qe.receiveShadow=W.receiveShadow,Nt.setValue(X,"receiveShadow",W.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(zn.envMap.value=He,zn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&j.environment!==null&&(zn.envMapIntensity.value=j.environmentIntensity),qt&&(Nt.setValue(X,"toneMappingExposure",R.toneMappingExposure),qe.needsLights&&Wa(zn,pi),Te&&ie.fog===!0&&Ae.refreshFogUniforms(zn,Te),Ae.refreshMaterialUniforms(zn,ie,O,se,v.state.transmissionRenderTarget[P.id]),El.upload(X,Ga(qe),zn,D)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(El.upload(X,Ga(qe),zn,D),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Nt.setValue(X,"center",W.center),Nt.setValue(X,"modelViewMatrix",W.modelViewMatrix),Nt.setValue(X,"normalMatrix",W.normalMatrix),Nt.setValue(X,"modelMatrix",W.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const gn=ie.uniformsGroups;for(let Hn=0,Sn=gn.length;Hn<Sn;Hn++){const Xa=gn[Hn];G.update(Xa,on),G.bind(Xa,on)}}return on}function Wa(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function Dl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(P,j,ne){Ye.get(P.texture).__webglTexture=j,Ye.get(P.depthTexture).__webglTexture=ne;const ie=Ye.get(P);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=ne===void 0,ie.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,j){const ne=Ye.get(P);ne.__webglFramebuffer=j,ne.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,ne=0){H=P,F=j,U=ne;let ie=!0,W=null,Te=!1,Me=!1;if(P){const He=Ye.get(P);if(He.__useDefaultFramebuffer!==void 0)$e.bindFramebuffer(X.FRAMEBUFFER,null),ie=!1;else if(He.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(He.__hasExternalTextures)D.rebindTextures(P,Ye.get(P.texture).__webglTexture,Ye.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const We=P.depthTexture;if(He.__boundDepthTexture!==We){if(We!==null&&Ye.has(We)&&(P.width!==We.image.width||P.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const tt=P.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Me=!0);const it=Ye.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(it[j])?W=it[j][ne]:W=it[j],Te=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?W=Ye.get(P).__webglMultisampledFramebuffer:Array.isArray(it)?W=it[ne]:W=it,B.copy(P.viewport),Z.copy(P.scissor),J=P.scissorTest}else B.copy(k).multiplyScalar(O).floor(),Z.copy(re).multiplyScalar(O).floor(),J=De;if($e.bindFramebuffer(X.FRAMEBUFFER,W)&&ie&&$e.drawBuffers(P,W),$e.viewport(B),$e.scissor(Z),$e.setScissorTest(J),Te){const He=Ye.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+j,He.__webglTexture,ne)}else if(Me){const He=Ye.get(P.texture),tt=j||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,He.__webglTexture,ne||0,tt)}b=-1},this.readRenderTargetPixels=function(P,j,ne,ie,W,Te,Me){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ye.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Me!==void 0&&(je=je[Me]),je){$e.bindFramebuffer(X.FRAMEBUFFER,je);try{const He=P.texture,tt=He.format,it=He.type;if(!ut.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-ie&&ne>=0&&ne<=P.height-W&&X.readPixels(j,ne,ie,W,rt.convert(tt),rt.convert(it),Te)}finally{const He=H!==null?Ye.get(H).__webglFramebuffer:null;$e.bindFramebuffer(X.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(P,j,ne,ie,W,Te,Me){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Ye.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Me!==void 0&&(je=je[Me]),je){const He=P.texture,tt=He.format,it=He.type;if(!ut.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=P.width-ie&&ne>=0&&ne<=P.height-W){$e.bindFramebuffer(X.FRAMEBUFFER,je);const We=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,We),X.bufferData(X.PIXEL_PACK_BUFFER,Te.byteLength,X.STREAM_READ),X.readPixels(j,ne,ie,W,rt.convert(tt),rt.convert(it),0);const gt=H!==null?Ye.get(H).__webglFramebuffer:null;$e.bindFramebuffer(X.FRAMEBUFFER,gt);const wt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await nv(X,wt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,We),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Te),X.deleteBuffer(We),X.deleteSync(wt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,j=null,ne=0){P.isTexture!==!0&&(Da("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1]);const ie=Math.pow(2,-ne),W=Math.floor(P.image.width*ie),Te=Math.floor(P.image.height*ie),Me=j!==null?j.x:0,je=j!==null?j.y:0;D.setTexture2D(P,0),X.copyTexSubImage2D(X.TEXTURE_2D,ne,0,0,Me,je,W,Te),$e.unbindTexture()},this.copyTextureToTexture=function(P,j,ne=null,ie=null,W=0){P.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,P=arguments[1],j=arguments[2],W=arguments[3]||0,ne=null);let Te,Me,je,He,tt,it,We,gt,wt;const mt=P.isCompressedTexture?P.mipmaps[W]:P.image;ne!==null?(Te=ne.max.x-ne.min.x,Me=ne.max.y-ne.min.y,je=ne.isBox3?ne.max.z-ne.min.z:1,He=ne.min.x,tt=ne.min.y,it=ne.isBox3?ne.min.z:0):(Te=mt.width,Me=mt.height,je=mt.depth||1,He=0,tt=0,it=0),ie!==null?(We=ie.x,gt=ie.y,wt=ie.z):(We=0,gt=0,wt=0);const an=rt.convert(j.format),at=rt.convert(j.type);let qe;j.isData3DTexture?(D.setTexture3D(j,0),qe=X.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(D.setTexture2DArray(j,0),qe=X.TEXTURE_2D_ARRAY):(D.setTexture2D(j,0),qe=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,j.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,j.unpackAlignment);const Zn=X.getParameter(X.UNPACK_ROW_LENGTH),St=X.getParameter(X.UNPACK_IMAGE_HEIGHT),on=X.getParameter(X.UNPACK_SKIP_PIXELS),Qn=X.getParameter(X.UNPACK_SKIP_ROWS),qt=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,mt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,mt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,He),X.pixelStorei(X.UNPACK_SKIP_ROWS,tt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,it);const pi=P.isDataArrayTexture||P.isData3DTexture,Nt=j.isDataArrayTexture||j.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const zn=Ye.get(P),Ti=Ye.get(j),gn=Ye.get(zn.__renderTarget),Hn=Ye.get(Ti.__renderTarget);$e.bindFramebuffer(X.READ_FRAMEBUFFER,gn.__webglFramebuffer),$e.bindFramebuffer(X.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Sn=0;Sn<je;Sn++)pi&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ye.get(P).__webglTexture,W,it+Sn),P.isDepthTexture?(Nt&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ye.get(j).__webglTexture,W,wt+Sn),X.blitFramebuffer(He,tt,Te,Me,We,gt,Te,Me,X.DEPTH_BUFFER_BIT,X.NEAREST)):Nt?X.copyTexSubImage3D(qe,W,We,gt,wt+Sn,He,tt,Te,Me):X.copyTexSubImage2D(qe,W,We,gt,wt+Sn,He,tt,Te,Me);$e.bindFramebuffer(X.READ_FRAMEBUFFER,null),$e.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Nt?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(qe,W,We,gt,wt,Te,Me,je,an,at,mt.data):j.isCompressedArrayTexture?X.compressedTexSubImage3D(qe,W,We,gt,wt,Te,Me,je,an,mt.data):X.texSubImage3D(qe,W,We,gt,wt,Te,Me,je,an,at,mt):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,W,We,gt,Te,Me,an,at,mt.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,W,We,gt,mt.width,mt.height,an,mt.data):X.texSubImage2D(X.TEXTURE_2D,W,We,gt,Te,Me,an,at,mt);X.pixelStorei(X.UNPACK_ROW_LENGTH,Zn),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,St),X.pixelStorei(X.UNPACK_SKIP_PIXELS,on),X.pixelStorei(X.UNPACK_SKIP_ROWS,Qn),X.pixelStorei(X.UNPACK_SKIP_IMAGES,qt),W===0&&j.generateMipmaps&&X.generateMipmap(qe),$e.unbindTexture()},this.copyTextureToTexture3D=function(P,j,ne=null,ie=null,W=0){return P.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,ie=arguments[1]||null,P=arguments[2],j=arguments[3],W=arguments[4]||0),Da('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,j,ne,ie,W)},this.initRenderTarget=function(P){Ye.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),$e.unbindTexture()},this.resetState=function(){F=0,U=0,H=null,$e.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=yt._getDrawingBufferColorSpace(e),n.unpackColorSpace=yt._getUnpackColorSpace()}}class pE extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class yg extends qs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Rm=new Ot,Ud=new sg,gl=new Rl,xl=new Y;class mE extends sn{constructor(e=new fi,n=new yg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const r=this.geometry,o=this.matrixWorld,c=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),gl.copy(r.boundingSphere),gl.applyMatrix4(o),gl.radius+=c,e.ray.intersectsSphere(gl)===!1)return;Rm.copy(o).invert(),Ud.copy(e.ray).applyMatrix4(Rm);const f=c/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,m=r.index,_=r.attributes.position;if(m!==null){const y=Math.max(0,u.start),S=Math.min(m.count,u.start+u.count);for(let w=y,T=S;w<T;w++){const M=m.getX(w);xl.fromBufferAttribute(_,M),Pm(xl,M,h,o,e,n,this)}}else{const y=Math.max(0,u.start),S=Math.min(_.count,u.start+u.count);for(let w=y,T=S;w<T;w++)xl.fromBufferAttribute(_,w),Pm(xl,w,h,o,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const f=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}}function Pm(s,e,n,r,o,c,u){const f=Ud.distanceSqToPoint(s);if(f<n){const h=new Y;Ud.closestPointToPoint(s,h),h.applyMatrix4(r);const m=o.ray.origin.distanceTo(h);if(m<o.near||m>o.far)return;c.push({distance:m,distanceToRay:Math.sqrt(f),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class qd extends fi{constructor(e=[],n=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:r,detail:o};const c=[],u=[];f(o),m(r),x(),this.setAttribute("position",new Bn(c,3)),this.setAttribute("normal",new Bn(c.slice(),3)),this.setAttribute("uv",new Bn(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function f(L){const N=new Y,R=new Y,q=new Y;for(let F=0;F<n.length;F+=3)S(n[F+0],N),S(n[F+1],R),S(n[F+2],q),h(N,R,q,L)}function h(L,N,R,q){const F=q+1,U=[];for(let H=0;H<=F;H++){U[H]=[];const b=L.clone().lerp(R,H/F),A=N.clone().lerp(R,H/F),B=F-H;for(let Z=0;Z<=B;Z++)Z===0&&H===F?U[H][Z]=b:U[H][Z]=b.clone().lerp(A,Z/B)}for(let H=0;H<F;H++)for(let b=0;b<2*(F-H)-1;b++){const A=Math.floor(b/2);b%2===0?(y(U[H][A+1]),y(U[H+1][A]),y(U[H][A])):(y(U[H][A+1]),y(U[H+1][A+1]),y(U[H+1][A]))}}function m(L){const N=new Y;for(let R=0;R<c.length;R+=3)N.x=c[R+0],N.y=c[R+1],N.z=c[R+2],N.normalize().multiplyScalar(L),c[R+0]=N.x,c[R+1]=N.y,c[R+2]=N.z}function x(){const L=new Y;for(let N=0;N<c.length;N+=3){L.x=c[N+0],L.y=c[N+1],L.z=c[N+2];const R=M(L)/2/Math.PI+.5,q=v(L)/Math.PI+.5;u.push(R,1-q)}w(),_()}function _(){for(let L=0;L<u.length;L+=6){const N=u[L+0],R=u[L+2],q=u[L+4],F=Math.max(N,R,q),U=Math.min(N,R,q);F>.9&&U<.1&&(N<.2&&(u[L+0]+=1),R<.2&&(u[L+2]+=1),q<.2&&(u[L+4]+=1))}}function y(L){c.push(L.x,L.y,L.z)}function S(L,N){const R=L*3;N.x=e[R+0],N.y=e[R+1],N.z=e[R+2]}function w(){const L=new Y,N=new Y,R=new Y,q=new Y,F=new xt,U=new xt,H=new xt;for(let b=0,A=0;b<c.length;b+=9,A+=6){L.set(c[b+0],c[b+1],c[b+2]),N.set(c[b+3],c[b+4],c[b+5]),R.set(c[b+6],c[b+7],c[b+8]),F.set(u[A+0],u[A+1]),U.set(u[A+2],u[A+3]),H.set(u[A+4],u[A+5]),q.copy(L).add(N).add(R).divideScalar(3);const B=M(q);T(F,A+0,L,B),T(U,A+2,N,B),T(H,A+4,R,B)}}function T(L,N,R,q){q<0&&L.x===1&&(u[N]=L.x-1),R.x===0&&R.z===0&&(u[N]=q/2/Math.PI+.5)}function M(L){return Math.atan2(L.z,-L.x)}function v(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qd(e.vertices,e.indices,e.radius,e.details)}}class bl extends qd{constructor(e=1,n=0){const r=(1+Math.sqrt(5))/2,o=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,c,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new bl(e.radius,e.detail)}}class Yd extends fi{constructor(e=1,n=.4,r=12,o=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:o,arc:c},r=Math.floor(r),o=Math.floor(o);const u=[],f=[],h=[],m=[],x=new Y,_=new Y,y=new Y;for(let S=0;S<=r;S++)for(let w=0;w<=o;w++){const T=w/o*c,M=S/r*Math.PI*2;_.x=(e+n*Math.cos(M))*Math.cos(T),_.y=(e+n*Math.cos(M))*Math.sin(T),_.z=n*Math.sin(M),f.push(_.x,_.y,_.z),x.x=e*Math.cos(T),x.y=e*Math.sin(T),y.subVectors(_,x).normalize(),h.push(y.x,y.y,y.z),m.push(w/o),m.push(S/r)}for(let S=1;S<=r;S++)for(let w=1;w<=o;w++){const T=(o+1)*S+w-1,M=(o+1)*(S-1)+w-1,v=(o+1)*(S-1)+w,L=(o+1)*S+w;u.push(T,M,L),u.push(M,v,L)}this.setIndex(u),this.setAttribute("position",new Bn(f,3)),this.setAttribute("normal",new Bn(h,3)),this.setAttribute("uv",new Bn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yd(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Nm extends qs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eg,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $d extends sn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const Xu=new Ot,Lm=new Y,Dm=new Y;class Sg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wd,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;Lm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lm),Dm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Dm),n.updateMatrixWorld(),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Im=new Ot,La=new Y,qu=new Y;class gE extends Sg{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new Pt(2,1,1,1),new Pt(0,1,1,1),new Pt(3,1,1,1),new Pt(1,1,1,1),new Pt(3,0,1,1),new Pt(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(e,n=0){const r=this.camera,o=this.matrix,c=e.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),La.setFromMatrixPosition(e.matrixWorld),r.position.copy(La),qu.copy(r.position),qu.add(this._cubeDirections[n]),r.up.copy(this._cubeUps[n]),r.lookAt(qu),r.updateMatrixWorld(),o.makeTranslation(-La.x,-La.y,-La.z),Im.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Im)}}class xE extends $d{constructor(e,n,r=0,o=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new gE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class vE extends Sg{constructor(){super(new pg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _E extends $d{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new vE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class yE extends $d{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fd);function SE(){const s=Be.useRef(null);return Be.useEffect(()=>{const e=s.current;if(!e)return;const n=new pE,r=e.clientWidth||400,o=e.clientHeight||300,c=new On(45,r/o,.1,100);c.position.set(0,0,5.5);const u=new hE({alpha:!0,antialias:!0});u.setSize(r,o),u.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.appendChild(u.domElement);const f=new yE(16777215,.8);n.add(f);const h=new _E(1414271,2.2);h.position.set(4,5,6),n.add(h);const m=new xE(1078627,2,15);m.position.set(-4,-3,3),n.add(m);const x=new Ua,_=new bl(1.35,0),y=new Nm({color:1414271,roughness:.25,metalness:.45,transparent:!0,opacity:.88}),S=new Kn(_,y);x.add(S);const w=new bl(1.65,1),T=new jd({color:1078627,wireframe:!0,transparent:!0,opacity:.22}),M=new Kn(w,T);x.add(M);const v=new Yd(2.15,.035,16,80),L=new Nm({color:1414271,roughness:.2,metalness:.6}),N=new Kn(v,L);N.rotation.x=Math.PI/2.6,x.add(N);const R=48,q=new Float32Array(R*3);for(let ue=0;ue<R;ue++)q[ue*3]=(Math.random()-.5)*7,q[ue*3+1]=(Math.random()-.5)*4.5,q[ue*3+2]=(Math.random()-.5)*3;const F=new fi;F.setAttribute("position",new di(q,3));const U=new yg({color:1414271,size:.07,transparent:!0,opacity:.65}),H=new mE(F,U);n.add(H),n.add(x);let b=0,A=0;const B=ue=>{const oe=e.getBoundingClientRect();b=((ue.clientX-oe.left)/oe.width-.5)*.8,A=((ue.clientY-oe.top)/oe.height-.5)*.8};window.addEventListener("pointermove",B);const Z=()=>{if(!e)return;const ue=e.clientWidth||400,oe=e.clientHeight||300;c.aspect=ue/oe,c.updateProjectionMatrix(),u.setSize(ue,oe)};window.addEventListener("resize",Z);let J=0;const de=()=>{J=requestAnimationFrame(de),S.rotation.y+=.005,S.rotation.x+=.0025,M.rotation.y-=.003,N.rotation.z+=.004,H.rotation.y+=.0012,x.rotation.y+=(b-x.rotation.y)*.04,x.rotation.x+=(A-x.rotation.x)*.04,u.render(n,c)};return de(),()=>{cancelAnimationFrame(J),window.removeEventListener("pointermove",B),window.removeEventListener("resize",Z),_.dispose(),y.dispose(),w.dispose(),T.dispose(),v.dispose(),L.dispose(),F.dispose(),U.dispose(),u.dispose(),u.domElement.parentNode===e&&e.removeChild(u.domElement)}},[]),g.jsx("div",{ref:s,"aria-hidden":"true",className:"pointer-events-none absolute inset-0 h-full w-full opacity-55"})}function ME({user:s,onNavigate:e}){return g.jsxs("section",{className:"relative overflow-hidden border-b border-gray-200/70 bg-gradient-to-b from-white via-primary-light/30 to-canvas py-14 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 md:py-24",children:[g.jsx(SE,{}),g.jsxs("div",{className:"relative z-10 mx-auto max-w-4xl px-4 text-center",children:[g.jsx("span",{className:"mb-4 inline-block rounded-full bg-primary-light/90 px-4 py-1.5 text-xs font-bold text-primary-dark shadow-sm backdrop-blur-sm dark:bg-primary/20 dark:text-emerald-300 sm:text-sm",children:"سوق الخدمات الرقمية العربية"}),g.jsx("h1",{className:"mb-4 text-2xl font-extrabold leading-tight text-ink dark:text-white sm:text-4xl md:text-5xl",children:"اطلب خدمتك أو ابدأ بيع مهارتك"}),g.jsx("p",{className:"mx-auto mb-8 max-w-2xl text-sm text-ink-soft dark:text-slate-300 sm:text-lg",children:"اكتشف خدمات رقمية من مجالات مختلفة، قارن بين مقدمي الخدمات، وابدأ طلبك بسهولة."}),g.jsxs("div",{className:"mb-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center",children:[g.jsxs("button",{type:"button",onClick:()=>e("/",{scrollToId:"services"}),className:"inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-primary-dark",children:[g.jsx("i",{className:"fa-solid fa-compass"}),"اكتشف الخدمات"]}),g.jsxs("button",{type:"button",onClick:()=>s?e("/add-service"):e("/login",{redirectAfterLogin:"/add-service"}),className:"inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white/95 px-6 py-3 text-sm font-bold text-ink shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800/95 dark:text-slate-100",children:[g.jsx("i",{className:"fa-solid fa-plus"}),"ابدأ بيع خدماتك"]}),g.jsxs("button",{type:"button",onClick:()=>e("/download"),className:"inline-flex items-center justify-center gap-2 rounded-xl bg-darkbtn px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-ink dark:bg-slate-700 dark:hover:bg-slate-600",children:[g.jsx("i",{className:"fa-solid fa-download"}),"حمّل تطبيق العوامي"]})]}),!s&&g.jsxs("p",{className:"text-sm text-ink-soft dark:text-slate-400",children:["لديك حساب؟"," ",g.jsx("button",{type:"button",onClick:()=>e("/login"),className:"font-bold text-primary underline-offset-4 hover:underline",children:"سجل الدخول الآن"})]})]})]})}const EE="https://github.com/mhmdalwamy957-bit/Elawamy/releases/download/v1.0.0/elawamy-android.apk",Ll=[{id:"تصميم",label:"تصميم",iconClass:"fa-solid fa-palette"},{id:"برمجة",label:"برمجة",iconClass:"fa-solid fa-code"},{id:"كتابة وترجمة",label:"كتابة وترجمة",iconClass:"fa-solid fa-pen-nib"},{id:"تسويق",label:"تسويق",iconClass:"fa-solid fa-bullhorn"},{id:"فيديو وصوت",label:"فيديو وصوت",iconClass:"fa-solid fa-film"},{id:"أعمال",label:"أعمال",iconClass:"fa-solid fa-briefcase"},{id:"تعليم وتدريب",label:"تعليم وتدريب",iconClass:"fa-solid fa-graduation-cap"}],wE=[{id:"PnD9fxSM1G5GWrrbjyTh",title:"احمد محمد",description:"طريقه عمل البيتزا",category:"تعليم وتدريب",deliveryDays:6,rating:4,reviewsCount:3,priceEgp:1e3,sellerName:"بائع ElaWamy",sellerId:"0Hreaq9WK2WCtGPYGKnt3qaxbnh2",createdAt:"2026-12-01"},{id:"M6n1dPB6msAJmqvLYepb",title:"Mohammed Elawamy",description:"من رؤى رؤى رذ",category:"تعليم وتدريب",deliveryDays:3,rating:3,reviewsCount:1,priceEgp:400,sellerName:"بائع ElaWamy",sellerId:"pf7EecdX5PcK729Et5kSxUxaEX13",createdAt:"2026-12-05"},{id:"aWmNoQ6mXafpSLuwv2kB",title:"محمد العوامي",description:"أنا عنعمل موقع جديد",category:"برمجة",deliveryDays:3,rating:0,reviewsCount:0,priceEgp:50,sellerName:"بائع ElaWamy",sellerId:"pf7EecdX5PcK729Et5kSxUxaEX13",createdAt:"2026-12-10"}],TE=[{step:1,title:"ابحث",description:"ابحث عن الخدمة التي تحتاجها واستخدم التصنيفات للوصول إليها بسرعة."},{step:2,title:"اطلب",description:"افتح الخدمة وراجع السعر ومدة التسليم ثم ابدأ طلبك."},{step:3,title:"استلم",description:"تابع الطلب والتواصل مع مقدم الخدمة حتى استلام العمل."},{step:4,title:"قيّم",description:"بعد اكتمال الطلب يمكنك تقييم تجربتك."}],bE=[{id:"salon-1",name:"محمد العوامي",city:"دمنهور",hours:"١٠:٠٠ ص - ١١:٠٠ م",phone:"01000000001",services:["قص شعر","تهذيب ذقن","باقة كاملة"],barbers:["محمد العوامي","كريم أحمد"],slots:["04:00 م","05:30 م","07:00 م","08:30 م"]},{id:"salon-2",name:"محمد العوامي",city:"القاهرة",hours:"١١:٠٠ ص - ١٢:٠٠ م",phone:"01000000002",services:["قص شعر كلاسيك","عناية بالبشرة","استشوار"],barbers:["محمد العوامي","يوسف سامي"],slots:["03:00 م","06:00 م","09:00 م"]}],AE=[{id:"post-1",title:"Asw",content:"Faset",author:"عضو ElaWamy",date:"٢٠٢٦/١٢/١٤"}],CE=[{id:"req-1",title:"تصميم شعار وهوية بصرية",category:"تصميم",maxBudgetEgp:500,maxDays:5,details:"مطلوب تصميم شعار احترافي لمشروع جديد.",createdAt:"٢٠٢٦/١٢/١٤"}];function Um({selectedCategory:s,onSelectCategory:e}){return g.jsx("section",{className:"py-8 sm:py-10",children:g.jsxs("div",{className:"mx-auto max-w-7xl px-4",children:[g.jsxs("div",{className:"mb-5",children:[g.jsx("h2",{className:"text-xl font-extrabold text-ink dark:text-white sm:text-2xl",children:"تصفح حسب المجال"}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-400",children:"اختر المجال الذي تبحث عنه"})]}),g.jsx("div",{className:"grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7",children:Ll.map(n=>{const r=s===n.id;return g.jsxs("button",{type:"button",onClick:()=>e(n.id),className:`group flex flex-col items-center gap-2.5 rounded-2xl border p-4 text-center transition ${r?"border-primary bg-primary-light shadow-card dark:bg-primary/20":"border-gray-200 bg-white hover:-translate-y-0.5 hover:border-primary hover:shadow-card dark:border-slate-800 dark:bg-slate-900"}`,children:[g.jsx("span",{className:"flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-lg text-primary-dark transition group-hover:scale-110 dark:bg-primary/20 dark:text-emerald-300",children:g.jsx("i",{className:n.iconClass})}),g.jsx("span",{className:"text-xs font-bold text-ink dark:text-slate-200 sm:text-sm",children:n.label})]},n.id)})})]})})}function km({filters:s,onUpdateFilter:e,onReset:n,heading:r="ماذا تحتاج؟",subheading:o="ابحث عن الخدمة المناسبة لك"}){const c="h-11 w-full rounded-xl border border-gray-200 bg-canvas px-3.5 text-sm text-ink outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800";return g.jsx("section",{className:"py-4",children:g.jsx("div",{className:"mx-auto max-w-7xl px-4",children:g.jsxs("div",{className:"rounded-2xl border border-gray-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-6",children:[g.jsx("h2",{className:"text-xl font-extrabold text-ink dark:text-white sm:text-2xl",children:r}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-400",children:o}),g.jsxs("div",{className:"mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6",children:[g.jsxs("div",{className:"relative sm:col-span-2 lg:col-span-6",children:[g.jsx("i",{className:"fa-solid fa-magnifying-glass pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-slate-400"}),g.jsx("input",{type:"search",className:`${c} pr-10`,placeholder:"مثال: تصميم شعار، برمجة موقع، ترجمة...",value:s.query,onChange:u=>e("query",u.target.value)})]}),g.jsxs("div",{className:"relative",children:[g.jsxs("select",{className:`${c} appearance-none pl-10`,"aria-label":"التصنيف",value:s.category,onChange:u=>e("category",u.target.value),children:[g.jsx("option",{value:"all",children:"كل التصنيفات"}),Ll.map(u=>g.jsx("option",{value:u.id,children:u.label},u.id))]}),g.jsx("i",{className:"fa-solid fa-chevron-down pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-soft dark:text-slate-400"})]}),g.jsxs("div",{className:"relative",children:[g.jsxs("select",{className:`${c} appearance-none pl-10`,"aria-label":"الترتيب",value:s.sortBy,onChange:u=>e("sortBy",u.target.value),children:[g.jsx("option",{value:"newest",children:"الأحدث"}),g.jsx("option",{value:"rating-desc",children:"الأعلى تقييمًا"}),g.jsx("option",{value:"price-asc",children:"السعر من الأقل للأعلى"}),g.jsx("option",{value:"price-desc",children:"السعر من الأعلى للأقل"}),g.jsx("option",{value:"delivery-asc",children:"الأسرع تسليمًا"})]}),g.jsx("i",{className:"fa-solid fa-chevron-down pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-soft dark:text-slate-400"})]}),g.jsx("input",{type:"number",min:0,className:c,placeholder:"أقل سعر (مثال: 50)",value:s.minPrice,onChange:u=>e("minPrice",u.target.value)}),g.jsx("input",{type:"number",min:0,className:c,placeholder:"أعلى سعر (مثال: 500)",value:s.maxPrice,onChange:u=>e("maxPrice",u.target.value)}),g.jsxs("div",{className:"relative",children:[g.jsxs("select",{className:`${c} appearance-none pl-10`,"aria-label":"مدة التسليم",value:s.maxDeliveryDays,onChange:u=>e("maxDeliveryDays",u.target.value),children:[g.jsx("option",{value:"",children:"أي مدة"}),g.jsx("option",{value:"1",children:"يوم واحد"}),g.jsx("option",{value:"3",children:"حتى 3 أيام"}),g.jsx("option",{value:"7",children:"حتى أسبوع"}),g.jsx("option",{value:"14",children:"حتى أسبوعين"}),g.jsx("option",{value:"30",children:"حتى 30 يومًا"})]}),g.jsx("i",{className:"fa-solid fa-chevron-down pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-soft dark:text-slate-400"})]}),g.jsxs("div",{className:"relative",children:[g.jsxs("select",{className:`${c} appearance-none pl-10`,"aria-label":"التقييم",value:s.minRating,onChange:u=>e("minRating",u.target.value),children:[g.jsx("option",{value:"",children:"أي تقييم"}),g.jsx("option",{value:"4",children:"4 نجوم فأعلى"}),g.jsx("option",{value:"4.5",children:"4.5 نجوم فأعلى"}),g.jsx("option",{value:"5",children:"5 نجوم"})]}),g.jsx("i",{className:"fa-solid fa-chevron-down pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-soft dark:text-slate-400"})]})]}),g.jsxs("div",{className:"mt-4 flex flex-wrap items-center justify-between gap-3",children:[g.jsx("span",{className:"text-xs font-semibold text-ink-soft dark:text-slate-400",children:s.query||s.category!=="all"||s.minPrice||s.maxPrice||s.maxDeliveryDays||s.minRating?"تم تطبيق فلاتر البحث":"بدون فلاتر إضافية"}),g.jsxs("button",{type:"button",onClick:n,className:"inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-ink-soft transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",children:[g.jsx("i",{className:"fa-solid fa-rotate-left text-xs"}),"مسح الفلاتر"]})]})]})})})}const RE=[{iconClass:"fa-solid fa-bag-shopping",title:"خدمات متنوعة",description:"اكتشف مهارات وخدمات من مجالات مختلفة"},{iconClass:"fa-solid fa-wallet",title:"أسعار واضحة",description:"اعرف السعر ومدة التسليم قبل الطلب"},{iconClass:"fa-solid fa-lock",title:"تجربة سهلة",description:"ابحث واطلب وتابع طلبك من مكان واحد"}];function PE(){return g.jsx("section",{className:"py-6 sm:py-8",children:g.jsx("div",{className:"mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 md:grid-cols-3",children:RE.map(s=>g.jsxs("div",{className:"flex items-start gap-3.5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsx("span",{className:"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-lg text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:g.jsx("i",{className:s.iconClass})}),g.jsxs("div",{children:[g.jsx("h3",{className:"text-base font-extrabold text-ink dark:text-white",children:s.title}),g.jsx("p",{className:"mt-0.5 text-sm text-ink-soft dark:text-slate-400",children:s.description})]})]},s.title))})})}function NE(s){const e=Math.round(s);return"★".repeat(e)+"☆".repeat(5-e)}function LE({service:s,isFavorite:e,onToggleFavorite:n,onOpenService:r}){return g.jsxs("article",{className:"flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("div",{children:[g.jsxs("div",{className:"mb-3 flex items-center justify-between gap-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[g.jsx("span",{className:"rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:s.category}),g.jsxs("span",{className:"text-xs font-semibold text-ink-soft dark:text-slate-400",children:[g.jsx("i",{className:"fa-regular fa-clock ml-1"}),s.deliveryDays," أيام"]})]}),g.jsx("button",{type:"button","aria-label":e?"إزالة من المفضلة":"إضافة للمفضلة",onClick:()=>n(s.id),className:`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${e?"border-red-500 bg-red-50 text-red-600 dark:bg-red-950/40":"border-gray-200 bg-white text-ink-soft hover:border-red-300 hover:text-red-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"}`,children:g.jsx("i",{className:`${e?"fa-solid":"fa-regular"} fa-heart text-sm`})})]}),g.jsx("h3",{className:"text-lg font-extrabold text-ink dark:text-white",children:s.title}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-300",children:s.description}),g.jsxs("div",{className:"mt-4 flex items-center gap-2 text-xs font-semibold text-amber-500",children:[g.jsx("span",{children:NE(s.rating)}),g.jsxs("span",{className:"text-ink-soft dark:text-slate-400",children:[s.rating.toFixed(1)," (",s.reviewsCount," تقييم)"]})]}),g.jsxs("div",{className:"mt-3 flex items-center gap-2 text-xs text-ink-soft dark:text-slate-400",children:[g.jsx("span",{className:"inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-light font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:"ب"}),g.jsx("span",{children:"مقدم الخدمة:"}),g.jsx("span",{className:"font-bold text-ink dark:text-slate-200",children:s.sellerName})]})]}),g.jsxs("div",{className:"mt-5 flex items-center justify-between gap-2 border-t border-gray-100 pt-4 dark:border-slate-800",children:[g.jsxs("span",{className:"text-sm font-extrabold text-primary-dark dark:text-emerald-400",children:["يبدأ من ",s.priceEgp.toLocaleString("ar-EG")," ج.م"]}),g.jsx("button",{type:"button",onClick:()=>r(s),className:"rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-dark",children:"عرض الخدمة"})]})]})}function Fm({services:s,isFavorite:e,onToggleFavorite:n,onOpenService:r,onResetFilters:o,subtitle:c="اختر الخدمة المناسبة لاحتياجك"}){return g.jsx("section",{id:"services",className:"py-8 sm:py-10",children:g.jsxs("div",{className:"mx-auto max-w-7xl px-4",children:[g.jsxs("div",{className:"mb-6 flex flex-wrap items-end justify-between gap-3",children:[g.jsxs("div",{children:[g.jsx("h2",{className:"text-xl font-extrabold text-ink dark:text-white sm:text-2xl",children:"الخدمات"}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-400",children:c})]}),g.jsxs("span",{className:"rounded-full bg-primary-light px-3.5 py-1 text-sm font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:[s.length.toLocaleString("ar-EG")," خدمة"]})]}),s.length===0?g.jsxs("div",{className:"rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900",children:[g.jsx("p",{className:"text-sm font-semibold text-ink-soft dark:text-slate-400",children:"لا توجد خدمات مطابقة لمعايير البحث الحالية."}),g.jsx("button",{type:"button",onClick:o,className:"mt-4 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-primary transition hover:border-primary dark:border-slate-700 dark:bg-slate-800",children:"مسح الفلاتر"})]}):g.jsx("div",{className:"grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3",children:s.map(u=>g.jsx(LE,{service:u,isFavorite:e(u.id),onToggleFavorite:n,onOpenService:r},u.id))})]})})}function DE(){return g.jsx("section",{className:"py-8 sm:py-10",children:g.jsxs("div",{className:"mx-auto max-w-7xl px-4",children:[g.jsxs("div",{className:"mb-6",children:[g.jsx("h2",{className:"text-xl font-extrabold text-ink dark:text-white sm:text-2xl",children:"كيف تعمل ElaWamy؟"}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-400",children:"خطوات بسيطة للشراء والبيع"})]}),g.jsx("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",children:TE.map(s=>g.jsxs("div",{className:"rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsx("span",{className:"mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-white",children:s.step}),g.jsx("h3",{className:"text-base font-extrabold text-ink dark:text-white",children:s.title}),g.jsx("p",{className:"mt-1.5 text-sm leading-relaxed text-ink-soft dark:text-slate-400",children:s.description})]},s.step))})]})})}function IE({user:s,onNavigate:e}){return g.jsx("section",{className:"py-8 sm:py-10",children:g.jsx("div",{className:"mx-auto max-w-7xl px-4",children:g.jsxs("div",{className:"rounded-3xl border border-primary/20 bg-primary/10 px-6 py-10 text-center dark:bg-primary/15 sm:py-12",children:[g.jsx("p",{className:"text-sm font-bold text-primary-dark dark:text-emerald-300",children:"للمستقلين وأصحاب المهارات"}),g.jsx("h2",{className:"mt-2 text-2xl font-extrabold text-ink dark:text-white sm:text-3xl",children:"حوّل مهارتك إلى مصدر دخل"}),g.jsx("p",{className:"mx-auto mt-2.5 max-w-xl text-sm text-ink-soft dark:text-slate-300 sm:text-base",children:"أضف خدمتك، اعرض مهاراتك، واستقبل طلبات العملاء من خلال ElaWamy."}),g.jsx("button",{type:"button",onClick:()=>s?e("/add-service"):e("/login",{redirectAfterLogin:"/add-service"}),className:"mt-6 rounded-xl bg-primary px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark",children:"أضف خدمتك الآن"})]})})})}function UE({redirectTarget:s,onLoginSuccess:e,onBackHome:n}){const[r,o]=Be.useState("login"),[c,u]=Be.useState(""),[f,h]=Be.useState(""),[m,x]=Be.useState(""),[_,y]=Be.useState("فودافون كاش"),[S,w]=Be.useState(""),[T,M]=Be.useState(""),[v,L]=Be.useState(!1),[N,R]=Be.useState(""),[q,F]=Be.useState(!1),U=A=>{if(A.preventDefault(),F(!1),!S.trim()||!T.trim()){R("من فضلك أدخل البريد الإلكتروني وكلمة المرور.");return}if(r==="register"&&!c.trim()){R("من فضلك أدخل الاسم الظاهر على الموقع.");return}R("");const B=r==="register"?c.trim():S.split("@")[0]||"مستخدم ElaWamy";e({name:B,fullName:f.trim()||void 0,email:S.trim(),birthDate:m||void 0,payoutMethod:r==="register"?_:void 0})},H=()=>{e({name:"مستخدم Google",email:"google.user@elawamy.app"})},b="h-11 w-full rounded-xl border border-gray-200 bg-canvas px-3.5 text-sm text-ink outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100";return g.jsx("section",{className:"flex min-h-[calc(100vh-160px)] items-center justify-center px-4 py-10",children:g.jsxs("div",{className:"w-full max-w-md overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("div",{className:"bg-gradient-to-l from-primary to-primary-dark px-6 py-7 text-center text-white",children:[g.jsx("div",{className:"mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm",children:g.jsx("i",{className:"fa-solid fa-shield-halved text-xl"})}),g.jsx("h1",{className:"text-2xl font-extrabold",children:"ElaWamy"}),g.jsx("p",{className:"mt-1 text-sm text-white/90",children:s?"سجّل دخولك للمتابعة إلى الصفحة المطلوبة":"سجّل دخولك للوصول إلى حسابك وطلباتك وخدماتك"})]}),g.jsxs("div",{className:"grid grid-cols-2 border-b border-gray-200 bg-canvas p-1.5 dark:border-slate-800 dark:bg-slate-950",children:[g.jsx("button",{type:"button",onClick:()=>{o("login"),R("")},className:`rounded-xl py-2.5 text-sm font-bold transition ${r==="login"?"bg-white text-primary-dark shadow-sm dark:bg-slate-800 dark:text-emerald-300":"text-ink-soft hover:text-ink dark:text-slate-400"}`,children:"تسجيل الدخول"}),g.jsx("button",{type:"button",onClick:()=>{o("register"),R("")},className:`rounded-xl py-2.5 text-sm font-bold transition ${r==="register"?"bg-white text-primary-dark shadow-sm dark:bg-slate-800 dark:text-emerald-300":"text-ink-soft hover:text-ink dark:text-slate-400"}`,children:"إنشاء حساب جديد"})]}),g.jsxs("form",{onSubmit:U,className:"space-y-4 p-5 sm:p-6",children:[N&&g.jsx("div",{className:"rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300",children:N}),q&&g.jsx("div",{className:"rounded-xl border border-primary/30 bg-primary-light px-3.5 py-2.5 text-xs font-semibold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:"تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني."}),r==="register"&&g.jsxs(g.Fragment,{children:[g.jsxs("div",{children:[g.jsx("label",{className:"mb-1.5 block text-xs font-bold text-ink dark:text-slate-200",children:"الاسم الظاهر على الموقع"}),g.jsx("input",{type:"text",value:c,onChange:A=>u(A.target.value),placeholder:"الاسم الذي يظهر للعملاء",className:b})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1.5 block text-xs font-bold text-ink dark:text-slate-200",children:"الاسم الرباعي الكامل"}),g.jsx("input",{type:"text",value:f,onChange:A=>h(A.target.value),placeholder:"الاسم الرباعي الكامل",className:b})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1.5 block text-xs font-bold text-ink dark:text-slate-200",children:"تاريخ الميلاد (بالتقويم الميلادي)"}),g.jsx("input",{type:"date",value:m,onChange:A=>x(A.target.value),className:b})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1.5 block text-xs font-bold text-ink dark:text-slate-200",children:"وسيلة الدفع أو استلام الأرباح المفضلة"}),g.jsxs("select",{value:_,onChange:A=>y(A.target.value),className:b,children:[g.jsx("option",{value:"فودافون كاش",children:"فودافون كاش"}),g.jsx("option",{value:"إنستاباي",children:"إنستاباي (InstaPay)"}),g.jsx("option",{value:"تحويل بنكي",children:"تحويل بنكي"})]})]})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1.5 block text-xs font-bold text-ink dark:text-slate-200",children:"البريد الإلكتروني"}),g.jsxs("div",{className:"relative",children:[g.jsx("i",{className:"fa-regular fa-envelope pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-slate-400"}),g.jsx("input",{type:"email",value:S,onChange:A=>w(A.target.value),placeholder:"example@email.com",className:`${b} pr-10`})]})]}),g.jsxs("div",{children:[g.jsxs("div",{className:"mb-1.5 flex items-center justify-between",children:[g.jsx("label",{className:"text-xs font-bold text-ink dark:text-slate-200",children:"كلمة المرور"}),r==="login"&&g.jsx("button",{type:"button",onClick:()=>F(!0),className:"text-xs font-semibold text-primary hover:underline",children:"نسيت كلمة المرور؟"})]}),g.jsxs("div",{className:"relative",children:[g.jsx("i",{className:"fa-solid fa-lock pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-slate-400"}),g.jsx("input",{type:v?"text":"password",value:T,onChange:A=>M(A.target.value),placeholder:"اكتب كلمة المرور",className:`${b} pr-10 pl-10`}),g.jsx("button",{type:"button",onClick:()=>L(A=>!A),"aria-label":"إظهار أو إخفاء كلمة المرور",className:"absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft hover:text-ink dark:text-slate-400",children:g.jsx("i",{className:`fa-regular ${v?"fa-eye-slash":"fa-eye"}`})})]})]}),g.jsx("button",{type:"submit",className:"h-11 w-full rounded-xl bg-primary text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark",children:r==="login"?"تسجيل الدخول":"إنشاء حساب جديد"}),g.jsx("div",{className:"relative py-1 text-center text-xs text-ink-soft dark:text-slate-400",children:g.jsx("span",{className:"bg-white px-2 dark:bg-slate-900",children:"أو"})}),g.jsxs("button",{type:"button",onClick:H,className:"flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white text-sm font-bold text-ink transition hover:border-primary hover:bg-canvas dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100",children:[g.jsx("i",{className:"fa-brands fa-google text-primary"}),g.jsx("span",{children:"المتابعة باستخدام Google"})]}),g.jsxs("button",{type:"button",onClick:n,className:"flex w-full items-center justify-center gap-1.5 pt-2 text-xs font-bold text-ink-soft transition hover:text-primary dark:text-slate-400",children:[g.jsx("i",{className:"fa-solid fa-arrow-right"}),"العودة إلى الخدمات"]})]})]})})}function Mi({title:s,subtitle:e,onBack:n}){return g.jsxs("div",{className:"mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4 dark:border-slate-800",children:[g.jsxs("div",{children:[g.jsx("h1",{className:"text-xl font-extrabold text-ink dark:text-white sm:text-2xl",children:s}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-400",children:e})]}),g.jsxs("button",{type:"button",onClick:n,className:"inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-ink transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100",children:[g.jsx("i",{className:"fa-solid fa-arrow-right"}),"العودة للرئيسية"]})]})}const Gt="h-11 w-full rounded-xl border border-gray-200 bg-canvas px-3.5 text-sm text-ink outline-none focus:border-primary focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100",Kd="w-full rounded-xl border border-gray-200 bg-canvas p-3.5 text-sm text-ink outline-none focus:border-primary focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100";function kE({service:s,onAddToCart:e,onBack:n}){return s?g.jsxs("div",{className:"mx-auto max-w-4xl px-4 py-10",children:[g.jsx(Mi,{title:s.title,subtitle:`التصنيف: ${s.category} • مقدم الخدمة: ${s.sellerName}`,onBack:n}),g.jsxs("div",{className:"rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsx("p",{className:"text-base leading-relaxed text-ink dark:text-slate-200",children:s.description}),g.jsxs("div",{className:"mt-6 flex flex-wrap items-center gap-4 text-sm text-ink-soft dark:text-slate-400",children:[g.jsxs("span",{children:[g.jsx("i",{className:"fa-regular fa-clock ml-1 text-primary"}),"مدة التسليم: ",s.deliveryDays," أيام"]}),g.jsxs("span",{children:[g.jsx("i",{className:"fa-solid fa-star ml-1 text-amber-500"}),"التقييم: ",s.rating.toFixed(1)," (",s.reviewsCount," تقييم)"]}),g.jsxs("span",{className:"font-extrabold text-primary-dark dark:text-emerald-400",children:["يبدأ من ",s.priceEgp.toLocaleString("ar-EG")," ج.م"]})]}),g.jsx("div",{className:"mt-6",children:g.jsxs("button",{type:"button",onClick:()=>e(s),className:"inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary-dark",children:[g.jsx("i",{className:"fa-solid fa-cart-plus"}),"أضف إلى السلة"]})})]})]}):g.jsx("div",{className:"mx-auto max-w-4xl px-4 py-10",children:g.jsx(Mi,{title:"تفاصيل الخدمة",subtitle:"الخدمة غير موجودة",onBack:n})})}function FE({items:s,onRemove:e,onClear:n,onBack:r}){const[o,c]=Be.useState(!1),u=s.reduce((f,h)=>f+h.priceEgp,0);return g.jsxs("div",{className:"mx-auto max-w-4xl px-4 py-10",children:[g.jsx(Mi,{title:"🛒 سلة الخدمات",subtitle:"احتفظ بالخدمات التي تريد العودة إليها قبل الشراء.",onBack:r}),o&&g.jsxs("div",{className:"mb-6 flex items-center gap-2 rounded-2xl border border-primary/30 bg-primary-light p-4 text-sm font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:[g.jsx("i",{className:"fa-solid fa-circle-check"}),"تم تأكيد طلبك بنجاح!"]}),s.length===0?g.jsx("div",{className:"rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center text-sm text-ink-soft dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400",children:"السلة فارغة حاليًا."}):g.jsxs("div",{className:"space-y-4",children:[s.map((f,h)=>g.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("div",{children:[g.jsx("h3",{className:"font-extrabold text-ink dark:text-white",children:f.title}),g.jsx("p",{className:"text-xs text-ink-soft dark:text-slate-400",children:f.description})]}),g.jsxs("div",{className:"flex items-center gap-4",children:[g.jsxs("span",{className:"font-bold text-primary-dark dark:text-emerald-400",children:[f.priceEgp.toLocaleString("ar-EG")," ج.م"]}),g.jsx("button",{type:"button",onClick:()=>e(h),"aria-label":"حذف",className:"text-red-500 hover:text-red-700",children:g.jsx("i",{className:"fa-solid fa-trash"})})]})]},`${f.id}-${h}`)),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("span",{className:"text-lg font-extrabold text-ink dark:text-white",children:["الإجمالي: ",u.toLocaleString("ar-EG")," ج.م"]}),g.jsx("button",{type:"button",onClick:()=>{n(),c(!0)},className:"rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark",children:"إتمام الطلب"})]})]})]})}function OE({user:s,onNavigate:e}){const[n,r]=Be.useState(""),[o,c]=Be.useState(null),[u,f]=Be.useState(""),[h,m]=Be.useState(""),[x,_]=Be.useState(""),[y,S]=Be.useState(""),[w,T]=Be.useState((s==null?void 0:s.name)??""),[M,v]=Be.useState(""),[L,N]=Be.useState("الدفع في الصالون"),[R,q]=Be.useState(""),F=bE.filter(b=>!n.trim()||b.name.includes(n.trim())||b.city.includes(n.trim())),U=b=>{c(b),f(b.services[0]),m(b.barbers[0]),S(b.slots[0]),q("")},H=b=>{b.preventDefault(),!(!o||!w.trim()||!M.trim())&&q(`تم تأكيد الحجز ✅ في صالون ${o.name} (${y}) - ${u}`)};return g.jsxs("div",{className:"mx-auto max-w-7xl px-4 py-8 sm:py-10",children:[g.jsxs("div",{className:"mb-8 rounded-3xl border border-primary/20 bg-gradient-to-l from-primary-light to-white p-6 text-center shadow-sm dark:from-slate-900 dark:to-slate-900 sm:p-8",children:[g.jsx("span",{className:"inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-sm",children:g.jsx("i",{className:"fa-solid fa-scissors text-xl"})}),g.jsx("h1",{className:"mt-4 text-2xl font-extrabold text-ink dark:text-white sm:text-3xl",children:"احجز حلاقتك من غير انتظار"}),g.jsx("p",{className:"mx-auto mt-2 max-w-2xl text-sm text-ink-soft dark:text-slate-300 sm:text-base",children:"اختار صالون الحلاقة، الخدمة، الحلاق، والوقت المناسب. الموعد بيتقفل تلقائيًا بمجرد نجاح الحجز."}),g.jsx("a",{href:"#salons-list",className:"mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark",children:"استكشف الصالونات"})]}),g.jsxs("div",{id:"salons-list",className:"mb-6 flex flex-wrap items-center justify-between gap-4",children:[g.jsx("h2",{className:"text-xl font-extrabold text-ink dark:text-white sm:text-2xl",children:"صالونات الحلاقة الرجالي"}),g.jsxs("div",{className:"relative w-full sm:w-80",children:[g.jsx("i",{className:"fa-solid fa-magnifying-glass pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-slate-400"}),g.jsx("input",{type:"search",value:n,onChange:b=>r(b.target.value),placeholder:"بحث بالاسم أو المدينة (مثال: دمنهور)",className:`${Gt} pr-10 bg-white dark:bg-slate-900`})]})]}),g.jsx("div",{className:"grid grid-cols-1 gap-5 md:grid-cols-2",children:F.map(b=>g.jsxs("div",{className:"flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("div",{children:[g.jsxs("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-2",children:[g.jsxs("span",{className:"inline-flex items-center gap-2 rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:[g.jsx("i",{className:"fa-solid fa-location-dot"}),b.city]}),g.jsxs("span",{className:"text-xs font-semibold text-ink-soft dark:text-slate-400",children:[g.jsx("i",{className:"fa-regular fa-clock ml-1 text-primary"}),b.hours]})]}),g.jsx("h3",{className:"text-xl font-extrabold text-ink dark:text-white",children:b.name}),g.jsxs("p",{className:"mt-1 text-xs text-ink-soft dark:text-slate-400",children:[g.jsx("i",{className:"fa-solid fa-phone ml-1 text-primary"}),b.phone]})]}),g.jsx("button",{type:"button",onClick:()=>U(b),className:"mt-5 w-full rounded-xl bg-primary py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark",children:"اختار واحجز"})]},b.id))}),o&&g.jsxs("div",{className:"mt-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-6",children:[g.jsxs("h3",{className:"text-xl font-extrabold text-ink dark:text-white",children:["احجز موعدك — ",o.name," (",o.city,")"]}),R&&g.jsx("div",{className:"mt-4 rounded-xl border border-primary/30 bg-primary-light p-3.5 text-sm font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:R}),g.jsxs("form",{onSubmit:H,className:"mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2",children:[g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"الخدمة"}),g.jsx("select",{value:u,onChange:b=>f(b.target.value),className:Gt,children:o.services.map(b=>g.jsx("option",{value:b,children:b},b))})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"الحلاق"}),g.jsx("select",{value:h,onChange:b=>m(b.target.value),className:Gt,children:o.barbers.map(b=>g.jsx("option",{value:b,children:b},b))})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"اليوم"}),g.jsx("input",{type:"date",required:!0,value:x,onChange:b=>_(b.target.value),className:Gt})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"المواعيد المتاحة"}),g.jsx("select",{value:y,onChange:b=>S(b.target.value),className:Gt,children:o.slots.map(b=>g.jsx("option",{value:b,children:b},b))})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"اسم العميل"}),g.jsx("input",{type:"text",required:!0,value:w,onChange:b=>T(b.target.value),placeholder:"اكتب اسمك",className:Gt})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"رقم الهاتف"}),g.jsx("input",{type:"tel",required:!0,value:M,onChange:b=>v(b.target.value),placeholder:"010xxxxxxxx",className:Gt})]}),g.jsxs("div",{className:"sm:col-span-2",children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"طريقة الدفع"}),g.jsxs("select",{value:L,onChange:b=>N(b.target.value),className:Gt,children:[g.jsx("option",{value:"الدفع في الصالون",children:"الدفع في الصالون"}),g.jsxs("option",{value:"الدفع أونلاين",disabled:!s,children:["الدفع أونلاين ",s?"":"(سجّل الدخول أولًا)"]})]})]}),g.jsx("div",{className:"sm:col-span-2",children:g.jsx("button",{type:"submit",className:"h-11 w-full rounded-xl bg-primary text-sm font-bold text-white transition hover:bg-primary-dark",children:"أكد الحجز"})})]})]}),!s&&g.jsxs("div",{className:"mt-8 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900",children:[g.jsx("h3",{className:"text-lg font-extrabold text-ink dark:text-white",children:"عندك صالون؟ أو عايز تتابع حجوزاتك؟"}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-400",children:"سجّل دخولك لإتمام الحجز أو إضافة صالون وإدارة مواعيده."}),g.jsx("button",{type:"button",onClick:()=>e("/login",{redirectAfterLogin:"/barbers"}),className:"mt-4 rounded-xl border-2 border-primary px-5 py-2 text-sm font-bold text-primary transition hover:bg-primary hover:text-white",children:"دخول / تسجيل"})]})]})}function BE({onBack:s}){const e=["اضغط على زر «تنزيل تطبيق العوامي» لبدء تحميل ملف APK.","افتح الملف بعد اكتمال التحميل من شريط الإشعارات أو مجلد التنزيلات.","اسمح بالتثبيت من مصادر غير معروفة إذا طلب جهازك ذلك.","أكمل التثبيت وافتح تطبيق ElaWamy."];return g.jsx("div",{className:"mx-auto max-w-4xl px-4 py-8 sm:py-10",children:g.jsxs("div",{className:"rounded-3xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-8",children:[g.jsxs("span",{className:"inline-flex items-center gap-2 rounded-full bg-primary-light px-3.5 py-1 text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:[g.jsx("i",{className:"fa-brands fa-android text-base"}),"تطبيق العوامي لأجهزة Android"]}),g.jsx("h1",{className:"mt-4 text-2xl font-extrabold text-ink dark:text-white sm:text-3xl",children:"حمّل تطبيق العوامي"}),g.jsx("p",{className:"mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-300 sm:text-base",children:"استخدم العوامي من هاتفك للوصول إلى سوق الخدمات الرقمية ومتابعة تجربتك بسهولة."}),g.jsxs("div",{className:"mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-gray-100 bg-canvas p-4 dark:border-slate-800 dark:bg-slate-800/60 sm:grid-cols-3",children:[g.jsxs("div",{children:[g.jsx("span",{className:"text-xs text-ink-soft dark:text-slate-400",children:"النظام"}),g.jsx("p",{className:"font-bold text-ink dark:text-white",children:"نظام Android"})]}),g.jsxs("div",{children:[g.jsx("span",{className:"text-xs text-ink-soft dark:text-slate-400",children:"الصيغة"}),g.jsx("p",{className:"font-bold text-ink dark:text-white",children:"ملف APK"})]}),g.jsxs("div",{children:[g.jsx("span",{className:"text-xs text-ink-soft dark:text-slate-400",children:"الحجم"}),g.jsx("p",{className:"font-bold text-ink dark:text-white",children:"الحجم التقريبي: 66 ميجابايت"})]})]}),g.jsxs("div",{className:"mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap",children:[g.jsxs("a",{href:EE,download:"elawamy-android.apk",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark",children:[g.jsx("i",{className:"fa-solid fa-download"}),"تنزيل تطبيق العوامي"]}),g.jsxs("button",{type:"button",onClick:s,className:"inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-ink transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100",children:[g.jsx("i",{className:"fa-solid fa-arrow-right"}),"العودة إلى موقع العوامي"]})]}),g.jsxs("div",{className:"mt-8 border-t border-gray-100 pt-6 dark:border-slate-800",children:[g.jsx("h2",{className:"text-lg font-extrabold text-ink dark:text-white",children:"طريقة التثبيت"}),g.jsx("ol",{className:"mt-3 space-y-2.5 text-sm text-ink-soft dark:text-slate-300",children:e.map((n,r)=>g.jsxs("li",{className:"flex items-start gap-2.5",children:[g.jsx("span",{className:"inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-light text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:r+1}),g.jsx("span",{children:n})]},n))}),g.jsx("p",{className:"mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300",children:"تنبيه: هذا الملف للتثبيت المباشر (APK) وليس عبر متجر Google Play."})]})]})})}function zE({user:s,onNavigate:e}){const[n,r]=Be.useState("الحساب"),[o,c]=Be.useState(""),[u,f]=Be.useState(""),[h,m]=Be.useState([]),x=_=>{_.preventDefault(),!(!s||!o.trim()||!u.trim())&&(m(y=>[{id:`t-${Date.now()}`,issueType:n,title:o.trim(),details:u.trim(),status:"قيد المراجعة",createdAt:"الآن"},...y]),c(""),f(""))};return g.jsxs("div",{className:"mx-auto max-w-4xl px-4 py-10",children:[g.jsx(Mi,{title:"الدعم الفني",subtitle:"لو عندك مشكلة أو استفسار، افتح تذكرة وسنساعدك.",onBack:()=>e("/")}),g.jsxs("div",{className:"grid grid-cols-1 gap-6 lg:grid-cols-2",children:[g.jsxs("form",{onSubmit:x,className:"space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"نوع المشكلة"}),g.jsxs("select",{value:n,onChange:_=>r(_.target.value),className:Gt,children:[g.jsx("option",{value:"الحساب",children:"الحساب"}),g.jsx("option",{value:"طلب أو خدمة",children:"طلب أو خدمة"}),g.jsx("option",{value:"الدفع",children:"الدفع"}),g.jsx("option",{value:"مشكلة تقنية",children:"مشكلة تقنية"}),g.jsx("option",{value:"أخرى",children:"أخرى"})]})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"عنوان المشكلة"}),g.jsx("input",{type:"text",required:!0,value:o,onChange:_=>c(_.target.value),placeholder:"اكتب عنوانًا مختصرًا",className:Gt})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"شرح المشكلة"}),g.jsx("textarea",{rows:4,required:!0,value:u,onChange:_=>f(_.target.value),placeholder:"اشرح التفاصيل هنا...",className:Kd})]}),s?g.jsx("button",{type:"submit",className:"h-11 w-full rounded-xl bg-primary text-sm font-bold text-white transition hover:bg-primary-dark",children:"إرسال التذكرة"}):g.jsxs("div",{className:"rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300",children:["يجب تسجيل الدخول أولًا لاستخدام الدعم الفني."," ",g.jsx("button",{type:"button",onClick:()=>e("/login",{redirectAfterLogin:"/support"}),className:"font-bold text-primary underline",children:"تسجيل الدخول"})]})]}),g.jsxs("div",{className:"rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsx("h2",{className:"text-lg font-extrabold text-ink dark:text-white",children:"تذاكري"}),s?h.length===0?g.jsx("p",{className:"mt-3 text-sm text-ink-soft dark:text-slate-400",children:"لا توجد تذاكر دعم مفتوحة حاليًا."}):g.jsx("div",{className:"mt-4 space-y-3",children:h.map(_=>g.jsxs("div",{className:"rounded-xl border border-gray-100 bg-canvas p-3.5 dark:border-slate-800 dark:bg-slate-800",children:[g.jsxs("div",{className:"flex items-center justify-between text-xs",children:[g.jsx("span",{className:"font-bold text-primary-dark dark:text-emerald-300",children:_.issueType}),g.jsx("span",{className:"text-ink-soft dark:text-slate-400",children:_.status})]}),g.jsx("h3",{className:"mt-1 font-bold text-ink dark:text-white",children:_.title}),g.jsx("p",{className:"mt-0.5 text-xs text-ink-soft dark:text-slate-300",children:_.details})]},_.id))}):g.jsx("p",{className:"mt-3 text-sm text-ink-soft dark:text-slate-400",children:"سجّل الدخول لعرض تذاكر الدعم."})]})]})]})}function HE({onBack:s}){const[e,n]=Be.useState(AE),[r,o]=Be.useState(""),[c,u]=Be.useState(""),f=h=>{h.preventDefault(),!(!r.trim()||!c.trim())&&(n(m=>[{id:`post-${Date.now()}`,title:r.trim(),content:c.trim(),author:"عضو ElaWamy",date:"الآن"},...m]),o(""),u(""))};return g.jsxs("div",{className:"mx-auto max-w-4xl px-4 py-10",children:[g.jsx(Mi,{title:"👥 مجتمع ElaWamy",subtitle:"شارك نصيحة أو خبرة أو سؤالًا مع المجتمع",onBack:s}),g.jsxs("form",{onSubmit:f,className:"mb-6 space-y-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsx("input",{type:"text",required:!0,value:r,onChange:h=>o(h.target.value),placeholder:"عنوان المنشور",className:Gt}),g.jsx("textarea",{rows:3,required:!0,value:c,onChange:h=>u(h.target.value),placeholder:"شارك نصيحة أو خبرة أو سؤالًا",className:Kd}),g.jsx("div",{className:"flex justify-end",children:g.jsx("button",{type:"submit",className:"rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark",children:"نشر"})})]}),g.jsx("div",{className:"space-y-4",children:e.map(h=>g.jsxs("div",{className:"rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("div",{className:"flex items-center justify-between text-xs text-ink-soft dark:text-slate-400",children:[g.jsx("span",{className:"font-bold text-primary-dark dark:text-emerald-300",children:h.author}),g.jsx("span",{children:h.date})]}),g.jsx("h3",{className:"mt-1.5 text-base font-extrabold text-ink dark:text-white",children:h.title}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-300",children:h.content})]},h.id))})]})}function VE({user:s,onNavigate:e}){const[n,r]=Be.useState(CE),[o,c]=Be.useState(""),[u,f]=Be.useState("برمجة"),[h,m]=Be.useState("500"),[x,_]=Be.useState("5"),[y,S]=Be.useState(""),w=T=>{T.preventDefault(),!(!o.trim()||!y.trim())&&(r(M=>[{id:`req-${Date.now()}`,title:o.trim(),category:u,maxBudgetEgp:Number(h)||500,maxDays:Number(x)||5,details:y.trim(),createdAt:"الآن"},...M]),c(""),S(""))};return g.jsxs("div",{className:"mx-auto max-w-5xl px-4 py-10",children:[g.jsx(Mi,{title:"📌 طلبات الخدمات غير الموجودة",subtitle:"اطلب ما تحتاجه واستقبل عروض البائعين",onBack:()=>e("/")}),g.jsxs("form",{onSubmit:w,className:"mb-8 space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2",children:[g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"ما الخدمة التي تبحث عنها؟"}),g.jsx("input",{type:"text",required:!0,value:o,onChange:T=>c(T.target.value),placeholder:"مثال: برمجة تطبيق متجر",className:Gt})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"التصنيف"}),g.jsx("select",{value:u,onChange:T=>f(T.target.value),className:Gt,children:Ll.map(T=>g.jsx("option",{value:T.id,children:T.label},T.id))})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"أعلى ميزانية (ج.م)"}),g.jsx("input",{type:"number",min:10,value:h,onChange:T=>m(T.target.value),className:Gt})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"أقصى مدة بالأيام"}),g.jsx("input",{type:"number",min:1,value:x,onChange:T=>_(T.target.value),className:Gt})]})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"اشرح ما تحتاجه"}),g.jsx("textarea",{rows:3,required:!0,value:y,onChange:T=>S(T.target.value),placeholder:"اكتب تفاصيل الخدمة المطلوبة...",className:Kd})]}),g.jsx("button",{type:"submit",className:"rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark",children:"نشر طلب"})]}),g.jsx("h2",{className:"mb-4 text-xl font-extrabold text-ink dark:text-white",children:"الطلبات المفتوحة"}),s?g.jsx("div",{className:"space-y-4",children:n.map(T=>g.jsxs("div",{className:"rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[g.jsx("h3",{className:"text-base font-extrabold text-ink dark:text-white",children:T.title}),g.jsxs("span",{className:"rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:["أعلى ميزانية: ",T.maxBudgetEgp.toLocaleString("ar-EG")," ج.م • ",T.maxDays," أيام"]})]}),g.jsx("p",{className:"mt-1.5 text-sm text-ink-soft dark:text-slate-300",children:T.details})]},T.id))}):g.jsxs("div",{className:"rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm font-semibold text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300",children:["سجّل الدخول لعرض الطلبات المفتوحة والتقديم عليها."," ",g.jsx("button",{type:"button",onClick:()=>e("/login",{redirectAfterLogin:"/service-requests"}),className:"font-bold text-primary underline",children:"دخول / تسجيل"})]})]})}function GE({user:s,onAddService:e,onBack:n}){const[r,o]=Be.useState(s.name),[c,u]=Be.useState(""),[f,h]=Be.useState("برمجة"),[m,x]=Be.useState("150"),[_,y]=Be.useState("3"),S=w=>{w.preventDefault(),c.trim()&&e({id:`srv-${Date.now()}`,title:r.trim()||s.name,description:c.trim(),category:f,deliveryDays:Number(_)||3,rating:0,reviewsCount:0,priceEgp:Number(m)||50,sellerName:s.name,sellerId:"local-user",createdAt:new Date().toISOString().slice(0,10)})};return g.jsxs("div",{className:"mx-auto max-w-2xl px-4 py-10",children:[g.jsx(Mi,{title:"أضف خدمة",subtitle:"اعرض مهارتك للعملاء على ElaWamy",onBack:n}),g.jsxs("form",{onSubmit:S,className:"space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"اسم البائع / العنوان"}),g.jsx("input",{type:"text",value:r,onChange:w=>o(w.target.value),className:Gt})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"وصف الخدمة"}),g.jsx("input",{type:"text",required:!0,value:c,onChange:w=>u(w.target.value),placeholder:"مثال: تصميم شعار احترافي",className:Gt})]}),g.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-3",children:[g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"التصنيف"}),g.jsx("select",{value:f,onChange:w=>h(w.target.value),className:Gt,children:Ll.map(w=>g.jsx("option",{value:w.id,children:w.label},w.id))})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"السعر (ج.م)"}),g.jsx("input",{type:"number",min:10,value:m,onChange:w=>x(w.target.value),className:Gt})]}),g.jsxs("div",{children:[g.jsx("label",{className:"mb-1 block text-xs font-bold text-ink dark:text-slate-200",children:"مدة التسليم (أيام)"}),g.jsx("input",{type:"number",min:1,value:_,onChange:w=>y(w.target.value),className:Gt})]})]}),g.jsx("button",{type:"submit",className:"h-11 w-full rounded-xl bg-primary text-sm font-bold text-white transition hover:bg-primary-dark",children:"نشر الخدمة"})]})]})}function jE({onBack:s}){const[e,n]=Be.useState([{id:1,sender:"أحمد محمد",text:"مرحبًا، متاح لتنفيذ طلبك خلال 3 أيام."},{id:2,sender:"محمد العوامي",text:"تم استلام تفاصيل الموقع الجديد."}]),[r,o]=Be.useState(""),c=u=>{u.preventDefault(),r.trim()&&(n(f=>[...f,{id:Date.now(),sender:"أنت",text:r.trim()}]),o(""))};return g.jsxs("div",{className:"mx-auto max-w-4xl px-4 py-10",children:[g.jsx(Mi,{title:"الرسائل",subtitle:"تواصل مباشر مع مقدمي الخدمات",onBack:s}),g.jsxs("div",{className:"rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900",children:[g.jsx("div",{className:"space-y-3",children:e.map(u=>g.jsxs("div",{className:"flex items-start gap-3 rounded-xl border border-gray-100 bg-canvas p-3.5 dark:border-slate-800 dark:bg-slate-800",children:[g.jsx("i",{className:"fa-solid fa-message mt-1 text-primary"}),g.jsxs("div",{children:[g.jsx("p",{className:"text-xs font-extrabold text-ink dark:text-white",children:u.sender}),g.jsx("p",{className:"text-sm text-ink-soft dark:text-slate-300",children:u.text})]})]},u.id))}),g.jsxs("form",{onSubmit:c,className:"mt-4 flex gap-2",children:[g.jsx("input",{type:"text",value:r,onChange:u=>o(u.target.value),placeholder:"اكتب رسالتك...",className:`${Gt} flex-1`}),g.jsx("button",{type:"submit",className:"rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark",children:"إرسال"})]})]})]})}function WE({services:s,onOpenService:e,onBack:n}){return g.jsxs("div",{className:"mx-auto max-w-6xl px-4 py-10",children:[g.jsx(Mi,{title:"العروض",subtitle:"أفضل العروض والخصومات المتاحة على الخدمات",onBack:n}),g.jsx("div",{className:"grid grid-cols-1 gap-5 md:grid-cols-3",children:s.map(r=>g.jsxs("div",{className:"rounded-2xl border border-primary/25 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900",children:[g.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300",children:[g.jsx("i",{className:"fa-solid fa-tag"})," خصم 15%"]}),g.jsx("h3",{className:"mt-3 text-lg font-extrabold text-ink dark:text-white",children:r.title}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-300",children:r.description}),g.jsxs("div",{className:"mt-4 flex items-center justify-between",children:[g.jsxs("span",{className:"text-sm font-extrabold text-primary-dark dark:text-emerald-400",children:[Math.round(r.priceEgp*.85).toLocaleString("ar-EG")," ج.م"]}),g.jsx("button",{type:"button",onClick:()=>e(r),className:"rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-primary-dark",children:"عرض الخدمة"})]})]},r.id))})]})}function XE({route:s,onBack:e}){const r={"/orders":{title:"الطلبات",subtitle:"متابعة حالة طلباتك",body:"جميع طلباتك الحالية والمكتملة تظهر هنا."},"/profile":{title:"حسابي",subtitle:"إدارة الحساب الشخصي",body:"أهلاً بك في ملفك الشخصي على ElaWamy."},"/favorites":{title:"المفضلة ♥",subtitle:"الخدمات المحفوظة",body:"ارجع إلى خدماتك المفضلة في أي وقت."},"/seller-dashboard":{title:"لوحة البائع",subtitle:"إدارة خدماتك وطلباتك",body:"راقب أداء خدماتك وطلبات العملاء."},"/creator":{title:"من عمل الموقع",subtitle:"ElaWamy | سوق الخدمات الرقمية العربية",body:"مبني بـ React + Vite + TypeScript + Tailwind CSS + Three.js + FontAwesome."}}[s];return g.jsxs("div",{className:"mx-auto max-w-5xl px-4 py-10",children:[g.jsx(Mi,{title:r.title,subtitle:r.subtitle,onBack:e}),g.jsx("div",{className:"rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900",children:g.jsx("p",{className:"text-sm text-ink-soft dark:text-slate-300",children:r.body})})]})}const Om={query:"",category:"all",sortBy:"newest",minPrice:"",maxPrice:"",maxDeliveryDays:"",minRating:""};function qE(s){const[e,n]=Be.useState(Om),r=(f,h)=>{n(m=>({...m,[f]:h}))},o=f=>{n(h=>({...h,category:h.category===f?"all":f}))},c=()=>n(Om),u=Be.useMemo(()=>{const f=e.query.trim().toLowerCase(),h=e.minPrice?Number(e.minPrice):null,m=e.maxPrice?Number(e.maxPrice):null,x=e.maxDeliveryDays?Number(e.maxDeliveryDays):null,_=e.minRating?Number(e.minRating):null;return[...s.filter(S=>!(e.category!=="all"&&S.category!==e.category||f&&!S.title.toLowerCase().includes(f)&&!S.description.toLowerCase().includes(f)&&!S.category.toLowerCase().includes(f)||h!==null&&S.priceEgp<h||m!==null&&S.priceEgp>m||x!==null&&S.deliveryDays>x||_!==null&&S.rating<_))].sort((S,w)=>{switch(e.sortBy){case"rating-desc":return w.rating-S.rating;case"price-asc":return S.priceEgp-w.priceEgp;case"price-desc":return w.priceEgp-S.priceEgp;case"delivery-asc":return S.deliveryDays-w.deliveryDays;case"newest":default:return w.createdAt.localeCompare(S.createdAt)}})},[s,e]);return{filters:e,filteredServices:u,updateFilter:r,selectCategory:o,resetFilters:c}}const Bm="elawamy_favorites";function YE(){const[s,e]=Be.useState(()=>{try{const o=localStorage.getItem(Bm);return o?JSON.parse(o):[]}catch{return[]}});return Be.useEffect(()=>{try{localStorage.setItem(Bm,JSON.stringify(s))}catch{}},[s]),{favoriteIds:s,toggleFavorite:o=>{e(c=>c.includes(o)?c.filter(u=>u!==o):[...c,o])},isFavorite:o=>s.includes(o)}}const zm="elawamy_theme";function $E(){const[s,e]=Be.useState(()=>{try{return localStorage.getItem(zm)==="dark"}catch{return!1}});return Be.useEffect(()=>{document.documentElement.classList.toggle("dark",s);try{localStorage.setItem(zm,s?"dark":"light")}catch{}},[s]),{isDark:s,toggleTheme:()=>e(r=>!r)}}function KE(){const[s,e]=Be.useState(wE),[n,r]=Be.useState("/"),[o,c]=Be.useState(null),[u,f]=Be.useState(null),[h,m]=Be.useState([]),[x,_]=Be.useState(null),{isDark:y,toggleTheme:S}=$E(),[w,T]=Be.useState(0),[M,v]=Be.useState(!1),L=Be.useRef([]),N=()=>{L.current.forEach(se=>window.clearTimeout(se)),L.current=[]},R=Be.useCallback(se=>{N(),v(!0),T(0);const O=window.setTimeout(()=>T(30),20),ce=window.setTimeout(()=>T(75),180),ae=window.setTimeout(()=>{se==null||se(),T(100)},450),k=window.setTimeout(()=>{v(!1),T(0)},750);L.current=[O,ce,ae,k]},[]);Be.useEffect(()=>(R(),()=>N()),[R]);const{filters:q,filteredServices:F,updateFilter:U,selectCategory:H,resetFilters:b}=qE(s),{toggleFavorite:A,isFavorite:B}=YE(),Z=(se,O)=>{R(()=>{r(se),c((O==null?void 0:O.redirectAfterLogin)??null),O!=null&&O.scrollToId?window.setTimeout(()=>{var ce;(ce=document.getElementById(O.scrollToId))==null||ce.scrollIntoView({behavior:"smooth"})},60):window.scrollTo({top:0,behavior:"smooth"})})},J=se=>{f(se),Z("/service")},de=se=>{m(O=>[...O,se]),Z("/cart")},ue=se=>{_(se);const O=o??"/";c(null),Z(O)},oe=se=>{e(O=>[se,...O]),Z("/",{scrollToId:"services"})};return g.jsxs("div",{className:"flex min-h-screen flex-col overflow-x-hidden bg-canvas text-ink transition-colors dark:bg-slate-950 dark:text-slate-100",children:[g.jsx(f0,{progress:w,visible:M}),g.jsx(c0,{currentRoute:n,cartCount:h.length,user:x,isDark:y,onToggleTheme:S,onNavigate:Z,onLogout:()=>{_(null),Z("/")}}),g.jsxs("main",{className:"flex-1",children:[n==="/"&&g.jsxs(g.Fragment,{children:[g.jsx(ME,{user:x,onNavigate:Z}),g.jsx(Um,{selectedCategory:q.category,onSelectCategory:H}),g.jsx(km,{filters:q,onUpdateFilter:U,onReset:b}),g.jsx(PE,{}),g.jsx(Fm,{services:F,isFavorite:B,onToggleFavorite:A,onOpenService:J,onResetFilters:b}),g.jsx(DE,{}),g.jsx(IE,{user:x,onNavigate:Z})]}),n==="/category"&&g.jsxs("div",{className:"py-8",children:[g.jsxs("div",{className:"mx-auto max-w-7xl px-4 pb-4",children:[g.jsx("h1",{className:"text-2xl font-extrabold text-ink dark:text-white sm:text-3xl",children:"تصفح الخدمات"}),g.jsx("p",{className:"mt-1 text-sm text-ink-soft dark:text-slate-400",children:"اكتشف خدمات موثوقة، وقارن السعر والتقييم ومدة التسليم قبل الطلب."})]}),g.jsx(Um,{selectedCategory:q.category,onSelectCategory:H}),g.jsx(km,{filters:q,onUpdateFilter:U,onReset:b,heading:"ابحث داخل الخدمات",subheading:"استخدم البحث والفلاتر للوصول للخدمة المناسبة."}),g.jsx(Fm,{services:F,isFavorite:B,onToggleFavorite:A,onOpenService:J,onResetFilters:b,subtitle:"خدمات متاحة للطلب في هذا التصنيف"})]}),n==="/login"&&g.jsx(UE,{redirectTarget:o,onLoginSuccess:ue,onBackHome:()=>Z("/")}),n==="/service"&&g.jsx(kE,{service:u,onAddToCart:de,onBack:()=>Z("/")}),n==="/cart"&&g.jsx(FE,{items:h,onRemove:se=>m(O=>O.filter((ce,ae)=>ae!==se)),onClear:()=>m([]),onBack:()=>Z("/")}),n==="/add-service"&&x&&g.jsx(GE,{user:x,onAddService:oe,onBack:()=>Z("/")}),n==="/barbers"&&g.jsx(OE,{user:x,onNavigate:Z}),n==="/download"&&g.jsx(BE,{onBack:()=>Z("/")}),n==="/support"&&g.jsx(zE,{user:x,onNavigate:Z}),n==="/messages"&&g.jsx(jE,{onBack:()=>Z("/")}),n==="/offers"&&g.jsx(WE,{services:s,onOpenService:J,onBack:()=>Z("/")}),n==="/community"&&g.jsx(HE,{onBack:()=>Z("/")}),n==="/service-requests"&&g.jsx(VE,{user:x,onNavigate:Z}),(n==="/orders"||n==="/profile"||n==="/favorites"||n==="/seller-dashboard"||n==="/creator")&&g.jsx(XE,{route:n,onBack:()=>Z("/")})]}),g.jsx(d0,{user:x,onNavigate:Z})]})}l0.createRoot(document.getElementById("root")).render(g.jsx(Be.StrictMode,{children:g.jsx(KE,{})}));
