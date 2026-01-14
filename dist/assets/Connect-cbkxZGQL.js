import{j as y}from"./index-Ld15MIa9.js";import{r as B,R as Bn,L as ic,u as Ku}from"./vendor-CC7-FCTy.js";import{X as Ls,P as Wu,$ as Qu,j as Xu}from"./ui-BCwMK-RQ.js";import{G as Yu}from"./iconBase-D0kd9Ez7.js";function Ju({title:n,titleId:t,...e},r){return B.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true","data-slot":"icon",ref:r,"aria-labelledby":t},e),n?B.createElement("title",{id:t},n):null,B.createElement("path",{fillRule:"evenodd",d:"M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z",clipRule:"evenodd"}))}const Zu=B.forwardRef(Ju);var Yo={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oc=function(n){const t=[];let e=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?t[e++]=i:i<2048?(t[e++]=i>>6|192,t[e++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),t[e++]=i>>18|240,t[e++]=i>>12&63|128,t[e++]=i>>6&63|128,t[e++]=i&63|128):(t[e++]=i>>12|224,t[e++]=i>>6&63|128,t[e++]=i&63|128)}return t},th=function(n){const t=[];let e=0,r=0;for(;e<n.length;){const i=n[e++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){const o=n[e++];t[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){const o=n[e++],c=n[e++],u=n[e++],h=((i&7)<<18|(o&63)<<12|(c&63)<<6|u&63)-65536;t[r++]=String.fromCharCode(55296+(h>>10)),t[r++]=String.fromCharCode(56320+(h&1023))}else{const o=n[e++],c=n[e++];t[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|c&63)}}return t.join("")},ac={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,t){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const e=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){const o=n[i],c=i+1<n.length,u=c?n[i+1]:0,h=i+2<n.length,f=h?n[i+2]:0,w=o>>2,b=(o&3)<<4|u>>4;let x=(u&15)<<2|f>>6,S=f&63;h||(S=64,c||(x=64)),r.push(e[w],e[b],e[x],e[S])}return r.join("")},encodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(n):this.encodeByteArray(oc(n),t)},decodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(n):th(this.decodeStringToByteArray(n,t))},decodeStringToByteArray(n,t){this.init_();const e=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){const o=e[n.charAt(i++)],u=i<n.length?e[n.charAt(i)]:0;++i;const f=i<n.length?e[n.charAt(i)]:64;++i;const b=i<n.length?e[n.charAt(i)]:64;if(++i,o==null||u==null||f==null||b==null)throw new eh;const x=o<<2|u>>4;if(r.push(x),f!==64){const S=u<<4&240|f>>2;if(r.push(S),b!==64){const P=f<<6&192|b;r.push(P)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class eh extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const nh=function(n){const t=oc(n);return ac.encodeByteArray(t,!0)},jr=function(n){return nh(n).replace(/\./g,"")},rh=function(n){try{return ac.decodeString(n,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sh(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ih=()=>sh().__FIREBASE_DEFAULTS__,oh=()=>{if(typeof process>"u"||typeof Yo>"u")return;const n=Yo.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},ah=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=n&&rh(n[1]);return t&&JSON.parse(t)},Ii=()=>{try{return ih()||oh()||ah()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},ch=n=>{var t,e;return(e=(t=Ii())===null||t===void 0?void 0:t.emulatorHosts)===null||e===void 0?void 0:e[n]},lh=n=>{const t=ch(n);if(!t)return;const e=t.lastIndexOf(":");if(e<=0||e+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const r=parseInt(t.substring(e+1),10);return t[0]==="["?[t.substring(1,e-1),r]:[t.substring(0,e),r]},cc=()=>{var n;return(n=Ii())===null||n===void 0?void 0:n.config};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uh{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}wrapCallback(t){return(e,r)=>{e?this.reject(e):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(e):t(e,r))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hh(n,t){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const e={alg:"none",type:"JWT"},r=t||"demo-project",i=n.iat||0,o=n.sub||n.user_id;if(!o)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const c=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:o,user_id:o,firebase:{sign_in_provider:"custom",identities:{}}},n);return[jr(JSON.stringify(e)),jr(JSON.stringify(c)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dh(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function fh(){var n;const t=(n=Ii())===null||n===void 0?void 0:n.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function mh(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function ph(){return!fh()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function lc(){try{return typeof indexedDB=="object"}catch{return!1}}function uc(){return new Promise((n,t)=>{try{let e=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),e||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{e=!1},i.onerror=()=>{var o;t(((o=i.error)===null||o===void 0?void 0:o.message)||"")}}catch(e){t(e)}})}function gh(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yh="FirebaseError";class Ie extends Error{constructor(t,e,r){super(e),this.code=t,this.customData=r,this.name=yh,Object.setPrototypeOf(this,Ie.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,es.prototype.create)}}class es{constructor(t,e,r){this.service=t,this.serviceName=e,this.errors=r}create(t,...e){const r=e[0]||{},i=`${this.service}/${t}`,o=this.errors[t],c=o?_h(o,r):"Error",u=`${this.serviceName}: ${c} (${i}).`;return new Ie(i,u,r)}}function _h(n,t){return n.replace(vh,(e,r)=>{const i=t[r];return i!=null?String(i):`<${r}?>`})}const vh=/\{\$([^}]+)}/g;function Lr(n,t){if(n===t)return!0;const e=Object.keys(n),r=Object.keys(t);for(const i of e){if(!r.includes(i))return!1;const o=n[i],c=t[i];if(Jo(o)&&Jo(c)){if(!Lr(o,c))return!1}else if(o!==c)return!1}for(const i of r)if(!e.includes(i))return!1;return!0}function Jo(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wh=1e3,Eh=2,Ih=4*60*60*1e3,Th=.5;function Zo(n,t=wh,e=Eh){const r=t*Math.pow(e,n),i=Math.round(Th*r*(Math.random()-.5)*2);return Math.min(Ih,r+i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Me(n){return n&&n._delegate?n._delegate:n}class le{constructor(t,e,r){this.name=t,this.instanceFactory=e,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ce="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bh{constructor(t,e){this.name=t,this.container=e,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const e=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(e)){const r=new uh;if(this.instancesDeferred.set(e,r),this.isInitialized(e)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:e});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(e).promise}getImmediate(t){var e;const r=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),i=(e=t==null?void 0:t.optional)!==null&&e!==void 0?e:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(o){if(i)return null;throw o}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(xh(t))try{this.getOrInitializeService({instanceIdentifier:Ce})}catch{}for(const[e,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(e);try{const o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch{}}}}clearInstance(t=Ce){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(e=>"INTERNAL"in e).map(e=>e.INTERNAL.delete()),...t.filter(e=>"_delete"in e).map(e=>e._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=Ce){return this.instances.has(t)}getOptions(t=Ce){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:e={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:e});for(const[o,c]of this.instancesDeferred.entries()){const u=this.normalizeInstanceIdentifier(o);r===u&&c.resolve(i)}return i}onInit(t,e){var r;const i=this.normalizeInstanceIdentifier(e),o=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;o.add(t),this.onInitCallbacks.set(i,o);const c=this.instances.get(i);return c&&t(c,i),()=>{o.delete(t)}}invokeOnInitCallbacks(t,e){const r=this.onInitCallbacks.get(e);if(r)for(const i of r)try{i(t,e)}catch{}}getOrInitializeService({instanceIdentifier:t,options:e={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Ah(t),options:e}),this.instances.set(t,r),this.instancesOptions.set(t,e),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=Ce){return this.component?this.component.multipleInstances?t:Ce:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Ah(n){return n===Ce?void 0:n}function xh(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sh{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const e=this.getProvider(t.name);if(e.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);e.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const e=new bh(t,this);return this.providers.set(t,e),e}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var X;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(X||(X={}));const Rh={debug:X.DEBUG,verbose:X.VERBOSE,info:X.INFO,warn:X.WARN,error:X.ERROR,silent:X.SILENT},Ch=X.INFO,Ph={[X.DEBUG]:"log",[X.VERBOSE]:"log",[X.INFO]:"info",[X.WARN]:"warn",[X.ERROR]:"error"},Nh=(n,t,...e)=>{if(t<n.logLevel)return;const r=new Date().toISOString(),i=Ph[t];if(i)console[i](`[${r}]  ${n.name}:`,...e);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class Ti{constructor(t){this.name=t,this._logLevel=Ch,this._logHandler=Nh,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in X))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Rh[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,X.DEBUG,...t),this._logHandler(this,X.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,X.VERBOSE,...t),this._logHandler(this,X.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,X.INFO,...t),this._logHandler(this,X.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,X.WARN,...t),this._logHandler(this,X.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,X.ERROR,...t),this._logHandler(this,X.ERROR,...t)}}const kh=(n,t)=>t.some(e=>n instanceof e);let ta,ea;function Dh(){return ta||(ta=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Vh(){return ea||(ea=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const hc=new WeakMap,ti=new WeakMap,dc=new WeakMap,$s=new WeakMap,bi=new WeakMap;function Oh(n){const t=new Promise((e,r)=>{const i=()=>{n.removeEventListener("success",o),n.removeEventListener("error",c)},o=()=>{e(pe(n.result)),i()},c=()=>{r(n.error),i()};n.addEventListener("success",o),n.addEventListener("error",c)});return t.then(e=>{e instanceof IDBCursor&&hc.set(e,n)}).catch(()=>{}),bi.set(t,n),t}function Fh(n){if(ti.has(n))return;const t=new Promise((e,r)=>{const i=()=>{n.removeEventListener("complete",o),n.removeEventListener("error",c),n.removeEventListener("abort",c)},o=()=>{e(),i()},c=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",o),n.addEventListener("error",c),n.addEventListener("abort",c)});ti.set(n,t)}let ei={get(n,t,e){if(n instanceof IDBTransaction){if(t==="done")return ti.get(n);if(t==="objectStoreNames")return n.objectStoreNames||dc.get(n);if(t==="store")return e.objectStoreNames[1]?void 0:e.objectStore(e.objectStoreNames[0])}return pe(n[t])},set(n,t,e){return n[t]=e,!0},has(n,t){return n instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in n}};function Mh(n){ei=n(ei)}function jh(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...e){const r=n.call(Bs(this),t,...e);return dc.set(r,t.sort?t.sort():[t]),pe(r)}:Vh().includes(n)?function(...t){return n.apply(Bs(this),t),pe(hc.get(this))}:function(...t){return pe(n.apply(Bs(this),t))}}function Lh(n){return typeof n=="function"?jh(n):(n instanceof IDBTransaction&&Fh(n),kh(n,Dh())?new Proxy(n,ei):n)}function pe(n){if(n instanceof IDBRequest)return Oh(n);if($s.has(n))return $s.get(n);const t=Lh(n);return t!==n&&($s.set(n,t),bi.set(t,n)),t}const Bs=n=>bi.get(n);function fc(n,t,{blocked:e,upgrade:r,blocking:i,terminated:o}={}){const c=indexedDB.open(n,t),u=pe(c);return r&&c.addEventListener("upgradeneeded",h=>{r(pe(c.result),h.oldVersion,h.newVersion,pe(c.transaction),h)}),e&&c.addEventListener("blocked",h=>e(h.oldVersion,h.newVersion,h)),u.then(h=>{o&&h.addEventListener("close",()=>o()),i&&h.addEventListener("versionchange",f=>i(f.oldVersion,f.newVersion,f))}).catch(()=>{}),u}const $h=["get","getKey","getAll","getAllKeys","count"],Bh=["put","add","delete","clear"],Us=new Map;function na(n,t){if(!(n instanceof IDBDatabase&&!(t in n)&&typeof t=="string"))return;if(Us.get(t))return Us.get(t);const e=t.replace(/FromIndex$/,""),r=t!==e,i=Bh.includes(e);if(!(e in(r?IDBIndex:IDBObjectStore).prototype)||!(i||$h.includes(e)))return;const o=async function(c,...u){const h=this.transaction(c,i?"readwrite":"readonly");let f=h.store;return r&&(f=f.index(u.shift())),(await Promise.all([f[e](...u),i&&h.done]))[0]};return Us.set(t,o),o}Mh(n=>({...n,get:(t,e,r)=>na(t,e)||n.get(t,e,r),has:(t,e)=>!!na(t,e)||n.has(t,e)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uh{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(qh(e)){const r=e.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(e=>e).join(" ")}}function qh(n){const t=n.getComponent();return(t==null?void 0:t.type)==="VERSION"}const ni="@firebase/app",ra="0.10.11";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ue=new Ti("@firebase/app"),zh="@firebase/app-compat",Gh="@firebase/analytics-compat",Hh="@firebase/analytics",Kh="@firebase/app-check-compat",Wh="@firebase/app-check",Qh="@firebase/auth",Xh="@firebase/auth-compat",Yh="@firebase/database",Jh="@firebase/database-compat",Zh="@firebase/functions",td="@firebase/functions-compat",ed="@firebase/installations",nd="@firebase/installations-compat",rd="@firebase/messaging",sd="@firebase/messaging-compat",id="@firebase/performance",od="@firebase/performance-compat",ad="@firebase/remote-config",cd="@firebase/remote-config-compat",ld="@firebase/storage",ud="@firebase/storage-compat",hd="@firebase/firestore",dd="@firebase/vertexai-preview",fd="@firebase/firestore-compat",md="firebase",pd="10.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ri="[DEFAULT]",gd={[ni]:"fire-core",[zh]:"fire-core-compat",[Hh]:"fire-analytics",[Gh]:"fire-analytics-compat",[Wh]:"fire-app-check",[Kh]:"fire-app-check-compat",[Qh]:"fire-auth",[Xh]:"fire-auth-compat",[Yh]:"fire-rtdb",[Jh]:"fire-rtdb-compat",[Zh]:"fire-fn",[td]:"fire-fn-compat",[ed]:"fire-iid",[nd]:"fire-iid-compat",[rd]:"fire-fcm",[sd]:"fire-fcm-compat",[id]:"fire-perf",[od]:"fire-perf-compat",[ad]:"fire-rc",[cd]:"fire-rc-compat",[ld]:"fire-gcs",[ud]:"fire-gcs-compat",[hd]:"fire-fst",[fd]:"fire-fst-compat",[dd]:"fire-vertex","fire-js":"fire-js",[md]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $r=new Map,yd=new Map,si=new Map;function sa(n,t){try{n.container.addComponent(t)}catch(e){ue.debug(`Component ${t.name} failed to register with FirebaseApp ${n.name}`,e)}}function _e(n){const t=n.name;if(si.has(t))return ue.debug(`There were multiple attempts to register component ${t}.`),!1;si.set(t,n);for(const e of $r.values())sa(e,n);for(const e of yd.values())sa(e,n);return!0}function Zn(n,t){const e=n.container.getProvider("heartbeat").getImmediate({optional:!0});return e&&e.triggerHeartbeat(),n.container.getProvider(t)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _d={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ge=new es("app","Firebase",_d);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vd{constructor(t,e,r){this._isDeleted=!1,this._options=Object.assign({},t),this._config=Object.assign({},e),this._name=e.name,this._automaticDataCollectionEnabled=e.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new le("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw ge.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wd=pd;function mc(n,t={}){let e=n;typeof t!="object"&&(t={name:t});const r=Object.assign({name:ri,automaticDataCollectionEnabled:!1},t),i=r.name;if(typeof i!="string"||!i)throw ge.create("bad-app-name",{appName:String(i)});if(e||(e=cc()),!e)throw ge.create("no-options");const o=$r.get(i);if(o){if(Lr(e,o.options)&&Lr(r,o.config))return o;throw ge.create("duplicate-app",{appName:i})}const c=new Sh(i);for(const h of si.values())c.addComponent(h);const u=new vd(e,r,c);return $r.set(i,u),u}function pc(n=ri){const t=$r.get(n);if(!t&&n===ri&&cc())return mc();if(!t)throw ge.create("no-app",{appName:n});return t}function Jt(n,t,e){var r;let i=(r=gd[n])!==null&&r!==void 0?r:n;e&&(i+=`-${e}`);const o=i.match(/\s|\//),c=t.match(/\s|\//);if(o||c){const u=[`Unable to register library "${i}" with version "${t}":`];o&&u.push(`library name "${i}" contains illegal characters (whitespace or "/")`),o&&c&&u.push("and"),c&&u.push(`version name "${t}" contains illegal characters (whitespace or "/")`),ue.warn(u.join(" "));return}_e(new le(`${i}-version`,()=>({library:i,version:t}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ed="firebase-heartbeat-database",Id=1,Un="firebase-heartbeat-store";let qs=null;function gc(){return qs||(qs=fc(Ed,Id,{upgrade:(n,t)=>{switch(t){case 0:try{n.createObjectStore(Un)}catch(e){console.warn(e)}}}}).catch(n=>{throw ge.create("idb-open",{originalErrorMessage:n.message})})),qs}async function Td(n){try{const e=(await gc()).transaction(Un),r=await e.objectStore(Un).get(yc(n));return await e.done,r}catch(t){if(t instanceof Ie)ue.warn(t.message);else{const e=ge.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});ue.warn(e.message)}}}async function ia(n,t){try{const r=(await gc()).transaction(Un,"readwrite");await r.objectStore(Un).put(t,yc(n)),await r.done}catch(e){if(e instanceof Ie)ue.warn(e.message);else{const r=ge.create("idb-set",{originalErrorMessage:e==null?void 0:e.message});ue.warn(r.message)}}}function yc(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bd=1024,Ad=30*24*60*60*1e3;class xd{constructor(t){this.container=t,this._heartbeatsCache=null;const e=this.container.getProvider("app").getImmediate();this._storage=new Rd(e),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,e;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=oa();return((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(c=>c.date===o)?void 0:(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(c=>{const u=new Date(c.date).valueOf();return Date.now()-u<=Ad}),this._storage.overwrite(this._heartbeatsCache))}catch(r){ue.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=oa(),{heartbeatsToSend:r,unsentEntries:i}=Sd(this._heartbeatsCache.heartbeats),o=jr(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(e){return ue.warn(e),""}}}function oa(){return new Date().toISOString().substring(0,10)}function Sd(n,t=bd){const e=[];let r=n.slice();for(const i of n){const o=e.find(c=>c.agent===i.agent);if(o){if(o.dates.push(i.date),aa(e)>t){o.dates.pop();break}}else if(e.push({agent:i.agent,dates:[i.date]}),aa(e)>t){e.pop();break}r=r.slice(1)}return{heartbeatsToSend:e,unsentEntries:r}}class Rd{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return lc()?uc().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const e=await Td(this.app);return e!=null&&e.heartbeats?e:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var e;if(await this._canUseIndexedDBPromise){const i=await this.read();return ia(this.app,{lastSentHeartbeatDate:(e=t.lastSentHeartbeatDate)!==null&&e!==void 0?e:i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var e;if(await this._canUseIndexedDBPromise){const i=await this.read();return ia(this.app,{lastSentHeartbeatDate:(e=t.lastSentHeartbeatDate)!==null&&e!==void 0?e:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}}function aa(n){return jr(JSON.stringify({version:2,heartbeats:n})).length}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cd(n){_e(new le("platform-logger",t=>new Uh(t),"PRIVATE")),_e(new le("heartbeat",t=>new xd(t),"PRIVATE")),Jt(ni,ra,n),Jt(ni,ra,"esm2017"),Jt("fire-js","")}Cd("");var Pd="firebase",Nd="10.13.2";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Jt(Pd,Nd,"app");const _c="@firebase/installations",Ai="0.6.9";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vc=1e4,wc=`w:${Ai}`,Ec="FIS_v2",kd="https://firebaseinstallations.googleapis.com/v1",Dd=60*60*1e3,Vd="installations",Od="Installations";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fd={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},je=new es(Vd,Od,Fd);function Ic(n){return n instanceof Ie&&n.code.includes("request-failed")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tc({projectId:n}){return`${kd}/projects/${n}/installations`}function bc(n){return{token:n.token,requestStatus:2,expiresIn:jd(n.expiresIn),creationTime:Date.now()}}async function Ac(n,t){const r=(await t.json()).error;return je.create("request-failed",{requestName:n,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function xc({apiKey:n}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":n})}function Md(n,{refreshToken:t}){const e=xc(n);return e.append("Authorization",Ld(t)),e}async function Sc(n){const t=await n();return t.status>=500&&t.status<600?n():t}function jd(n){return Number(n.replace("s","000"))}function Ld(n){return`${Ec} ${n}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $d({appConfig:n,heartbeatServiceProvider:t},{fid:e}){const r=Tc(n),i=xc(n),o=t.getImmediate({optional:!0});if(o){const f=await o.getHeartbeatsHeader();f&&i.append("x-firebase-client",f)}const c={fid:e,authVersion:Ec,appId:n.appId,sdkVersion:wc},u={method:"POST",headers:i,body:JSON.stringify(c)},h=await Sc(()=>fetch(r,u));if(h.ok){const f=await h.json();return{fid:f.fid||e,registrationStatus:2,refreshToken:f.refreshToken,authToken:bc(f.authToken)}}else throw await Ac("Create Installation",h)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rc(n){return new Promise(t=>{setTimeout(t,n)})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bd(n){return btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ud=/^[cdef][\w-]{21}$/,ii="";function qd(){try{const n=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(n),n[0]=112+n[0]%16;const e=zd(n);return Ud.test(e)?e:ii}catch{return ii}}function zd(n){return Bd(n).substr(0,22)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ns(n){return`${n.appName}!${n.appId}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cc=new Map;function Pc(n,t){const e=ns(n);Nc(e,t),Gd(e,t)}function Nc(n,t){const e=Cc.get(n);if(e)for(const r of e)r(t)}function Gd(n,t){const e=Hd();e&&e.postMessage({key:n,fid:t}),Kd()}let Pe=null;function Hd(){return!Pe&&"BroadcastChannel"in self&&(Pe=new BroadcastChannel("[Firebase] FID Change"),Pe.onmessage=n=>{Nc(n.data.key,n.data.fid)}),Pe}function Kd(){Cc.size===0&&Pe&&(Pe.close(),Pe=null)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wd="firebase-installations-database",Qd=1,Le="firebase-installations-store";let zs=null;function xi(){return zs||(zs=fc(Wd,Qd,{upgrade:(n,t)=>{switch(t){case 0:n.createObjectStore(Le)}}})),zs}async function Br(n,t){const e=ns(n),i=(await xi()).transaction(Le,"readwrite"),o=i.objectStore(Le),c=await o.get(e);return await o.put(t,e),await i.done,(!c||c.fid!==t.fid)&&Pc(n,t.fid),t}async function kc(n){const t=ns(n),r=(await xi()).transaction(Le,"readwrite");await r.objectStore(Le).delete(t),await r.done}async function rs(n,t){const e=ns(n),i=(await xi()).transaction(Le,"readwrite"),o=i.objectStore(Le),c=await o.get(e),u=t(c);return u===void 0?await o.delete(e):await o.put(u,e),await i.done,u&&(!c||c.fid!==u.fid)&&Pc(n,u.fid),u}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Si(n){let t;const e=await rs(n.appConfig,r=>{const i=Xd(r),o=Yd(n,i);return t=o.registrationPromise,o.installationEntry});return e.fid===ii?{installationEntry:await t}:{installationEntry:e,registrationPromise:t}}function Xd(n){const t=n||{fid:qd(),registrationStatus:0};return Dc(t)}function Yd(n,t){if(t.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(je.create("app-offline"));return{installationEntry:t,registrationPromise:i}}const e={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},r=Jd(n,e);return{installationEntry:e,registrationPromise:r}}else return t.registrationStatus===1?{installationEntry:t,registrationPromise:Zd(n)}:{installationEntry:t}}async function Jd(n,t){try{const e=await $d(n,t);return Br(n.appConfig,e)}catch(e){throw Ic(e)&&e.customData.serverCode===409?await kc(n.appConfig):await Br(n.appConfig,{fid:t.fid,registrationStatus:0}),e}}async function Zd(n){let t=await ca(n.appConfig);for(;t.registrationStatus===1;)await Rc(100),t=await ca(n.appConfig);if(t.registrationStatus===0){const{installationEntry:e,registrationPromise:r}=await Si(n);return r||e}return t}function ca(n){return rs(n,t=>{if(!t)throw je.create("installation-not-found");return Dc(t)})}function Dc(n){return tf(n)?{fid:n.fid,registrationStatus:0}:n}function tf(n){return n.registrationStatus===1&&n.registrationTime+vc<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ef({appConfig:n,heartbeatServiceProvider:t},e){const r=nf(n,e),i=Md(n,e),o=t.getImmediate({optional:!0});if(o){const f=await o.getHeartbeatsHeader();f&&i.append("x-firebase-client",f)}const c={installation:{sdkVersion:wc,appId:n.appId}},u={method:"POST",headers:i,body:JSON.stringify(c)},h=await Sc(()=>fetch(r,u));if(h.ok){const f=await h.json();return bc(f)}else throw await Ac("Generate Auth Token",h)}function nf(n,{fid:t}){return`${Tc(n)}/${t}/authTokens:generate`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ri(n,t=!1){let e;const r=await rs(n.appConfig,o=>{if(!Vc(o))throw je.create("not-registered");const c=o.authToken;if(!t&&of(c))return o;if(c.requestStatus===1)return e=rf(n,t),o;{if(!navigator.onLine)throw je.create("app-offline");const u=cf(o);return e=sf(n,u),u}});return e?await e:r.authToken}async function rf(n,t){let e=await la(n.appConfig);for(;e.authToken.requestStatus===1;)await Rc(100),e=await la(n.appConfig);const r=e.authToken;return r.requestStatus===0?Ri(n,t):r}function la(n){return rs(n,t=>{if(!Vc(t))throw je.create("not-registered");const e=t.authToken;return lf(e)?Object.assign(Object.assign({},t),{authToken:{requestStatus:0}}):t})}async function sf(n,t){try{const e=await ef(n,t),r=Object.assign(Object.assign({},t),{authToken:e});return await Br(n.appConfig,r),e}catch(e){if(Ic(e)&&(e.customData.serverCode===401||e.customData.serverCode===404))await kc(n.appConfig);else{const r=Object.assign(Object.assign({},t),{authToken:{requestStatus:0}});await Br(n.appConfig,r)}throw e}}function Vc(n){return n!==void 0&&n.registrationStatus===2}function of(n){return n.requestStatus===2&&!af(n)}function af(n){const t=Date.now();return t<n.creationTime||n.creationTime+n.expiresIn<t+Dd}function cf(n){const t={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},n),{authToken:t})}function lf(n){return n.requestStatus===1&&n.requestTime+vc<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uf(n){const t=n,{installationEntry:e,registrationPromise:r}=await Si(t);return r?r.catch(console.error):Ri(t).catch(console.error),e.fid}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hf(n,t=!1){const e=n;return await df(e),(await Ri(e,t)).token}async function df(n){const{registrationPromise:t}=await Si(n);t&&await t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ff(n){if(!n||!n.options)throw Gs("App Configuration");if(!n.name)throw Gs("App Name");const t=["projectId","apiKey","appId"];for(const e of t)if(!n.options[e])throw Gs(e);return{appName:n.name,projectId:n.options.projectId,apiKey:n.options.apiKey,appId:n.options.appId}}function Gs(n){return je.create("missing-app-config-values",{valueName:n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Oc="installations",mf="installations-internal",pf=n=>{const t=n.getProvider("app").getImmediate(),e=ff(t),r=Zn(t,"heartbeat");return{app:t,appConfig:e,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},gf=n=>{const t=n.getProvider("app").getImmediate(),e=Zn(t,Oc).getImmediate();return{getId:()=>uf(e),getToken:i=>hf(e,i)}};function yf(){_e(new le(Oc,pf,"PUBLIC")),_e(new le(mf,gf,"PRIVATE"))}yf();Jt(_c,Ai);Jt(_c,Ai,"esm2017");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ur="analytics",_f="firebase_id",vf="origin",wf=60*1e3,Ef="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",Ci="https://www.googletagmanager.com/gtag/js";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ot=new Ti("@firebase/analytics");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const If={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},Lt=new es("analytics","Analytics",If);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tf(n){if(!n.startsWith(Ci)){const t=Lt.create("invalid-gtag-resource",{gtagURL:n});return Ot.warn(t.message),""}return n}function Fc(n){return Promise.all(n.map(t=>t.catch(e=>e)))}function bf(n,t){let e;return window.trustedTypes&&(e=window.trustedTypes.createPolicy(n,t)),e}function Af(n,t){const e=bf("firebase-js-sdk-policy",{createScriptURL:Tf}),r=document.createElement("script"),i=`${Ci}?l=${n}&id=${t}`;r.src=e?e==null?void 0:e.createScriptURL(i):i,r.async=!0,document.head.appendChild(r)}function xf(n){let t=[];return Array.isArray(window[n])?t=window[n]:window[n]=t,t}async function Sf(n,t,e,r,i,o){const c=r[i];try{if(c)await t[c];else{const h=(await Fc(e)).find(f=>f.measurementId===i);h&&await t[h.appId]}}catch(u){Ot.error(u)}n("config",i,o)}async function Rf(n,t,e,r,i){try{let o=[];if(i&&i.send_to){let c=i.send_to;Array.isArray(c)||(c=[c]);const u=await Fc(e);for(const h of c){const f=u.find(b=>b.measurementId===h),w=f&&t[f.appId];if(w)o.push(w);else{o=[];break}}}o.length===0&&(o=Object.values(t)),await Promise.all(o),n("event",r,i||{})}catch(o){Ot.error(o)}}function Cf(n,t,e,r){async function i(o,...c){try{if(o==="event"){const[u,h]=c;await Rf(n,t,e,u,h)}else if(o==="config"){const[u,h]=c;await Sf(n,t,e,r,u,h)}else if(o==="consent"){const[u,h]=c;n("consent",u,h)}else if(o==="get"){const[u,h,f]=c;n("get",u,h,f)}else if(o==="set"){const[u]=c;n("set",u)}else n(o,...c)}catch(u){Ot.error(u)}}return i}function Pf(n,t,e,r,i){let o=function(...c){window[r].push(arguments)};return window[i]&&typeof window[i]=="function"&&(o=window[i]),window[i]=Cf(o,n,t,e),{gtagCore:o,wrappedGtag:window[i]}}function Nf(n){const t=window.document.getElementsByTagName("script");for(const e of Object.values(t))if(e.src&&e.src.includes(Ci)&&e.src.includes(n))return e;return null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kf=30,Df=1e3;class Vf{constructor(t={},e=Df){this.throttleMetadata=t,this.intervalMillis=e}getThrottleMetadata(t){return this.throttleMetadata[t]}setThrottleMetadata(t,e){this.throttleMetadata[t]=e}deleteThrottleMetadata(t){delete this.throttleMetadata[t]}}const Mc=new Vf;function Of(n){return new Headers({Accept:"application/json","x-goog-api-key":n})}async function Ff(n){var t;const{appId:e,apiKey:r}=n,i={method:"GET",headers:Of(r)},o=Ef.replace("{app-id}",e),c=await fetch(o,i);if(c.status!==200&&c.status!==304){let u="";try{const h=await c.json();!((t=h.error)===null||t===void 0)&&t.message&&(u=h.error.message)}catch{}throw Lt.create("config-fetch-failed",{httpStatus:c.status,responseMessage:u})}return c.json()}async function Mf(n,t=Mc,e){const{appId:r,apiKey:i,measurementId:o}=n.options;if(!r)throw Lt.create("no-app-id");if(!i){if(o)return{measurementId:o,appId:r};throw Lt.create("no-api-key")}const c=t.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},u=new $f;return setTimeout(async()=>{u.abort()},wf),jc({appId:r,apiKey:i,measurementId:o},c,u,t)}async function jc(n,{throttleEndTimeMillis:t,backoffCount:e},r,i=Mc){var o;const{appId:c,measurementId:u}=n;try{await jf(r,t)}catch(h){if(u)return Ot.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${u} provided in the "measurementId" field in the local Firebase config. [${h==null?void 0:h.message}]`),{appId:c,measurementId:u};throw h}try{const h=await Ff(n);return i.deleteThrottleMetadata(c),h}catch(h){const f=h;if(!Lf(f)){if(i.deleteThrottleMetadata(c),u)return Ot.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${u} provided in the "measurementId" field in the local Firebase config. [${f==null?void 0:f.message}]`),{appId:c,measurementId:u};throw h}const w=Number((o=f==null?void 0:f.customData)===null||o===void 0?void 0:o.httpStatus)===503?Zo(e,i.intervalMillis,kf):Zo(e,i.intervalMillis),b={throttleEndTimeMillis:Date.now()+w,backoffCount:e+1};return i.setThrottleMetadata(c,b),Ot.debug(`Calling attemptFetch again in ${w} millis`),jc(n,b,r,i)}}function jf(n,t){return new Promise((e,r)=>{const i=Math.max(t-Date.now(),0),o=setTimeout(e,i);n.addEventListener(()=>{clearTimeout(o),r(Lt.create("fetch-throttle",{throttleEndTimeMillis:t}))})})}function Lf(n){if(!(n instanceof Ie)||!n.customData)return!1;const t=Number(n.customData.httpStatus);return t===429||t===500||t===503||t===504}class $f{constructor(){this.listeners=[]}addEventListener(t){this.listeners.push(t)}abort(){this.listeners.forEach(t=>t())}}async function Bf(n,t,e,r,i){if(i&&i.global){n("event",e,r);return}else{const o=await t,c=Object.assign(Object.assign({},r),{send_to:o});n("event",e,c)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Uf(){if(lc())try{await uc()}catch(n){return Ot.warn(Lt.create("indexeddb-unavailable",{errorInfo:n==null?void 0:n.toString()}).message),!1}else return Ot.warn(Lt.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function qf(n,t,e,r,i,o,c){var u;const h=Mf(n);h.then(S=>{e[S.measurementId]=S.appId,n.options.measurementId&&S.measurementId!==n.options.measurementId&&Ot.warn(`The measurement ID in the local Firebase config (${n.options.measurementId}) does not match the measurement ID fetched from the server (${S.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(S=>Ot.error(S)),t.push(h);const f=Uf().then(S=>{if(S)return r.getId()}),[w,b]=await Promise.all([h,f]);Nf(o)||Af(o,w.measurementId),i("js",new Date);const x=(u=c==null?void 0:c.config)!==null&&u!==void 0?u:{};return x[vf]="firebase",x.update=!0,b!=null&&(x[_f]=b),i("config",w.measurementId,x),w.measurementId}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zf{constructor(t){this.app=t}_delete(){return delete On[this.app.options.appId],Promise.resolve()}}let On={},ua=[];const ha={};let Hs="dataLayer",Gf="gtag",da,Lc,fa=!1;function Hf(){const n=[];if(mh()&&n.push("This is a browser extension environment."),gh()||n.push("Cookies are not available."),n.length>0){const t=n.map((r,i)=>`(${i+1}) ${r}`).join(" "),e=Lt.create("invalid-analytics-context",{errorInfo:t});Ot.warn(e.message)}}function Kf(n,t,e){Hf();const r=n.options.appId;if(!r)throw Lt.create("no-app-id");if(!n.options.apiKey)if(n.options.measurementId)Ot.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${n.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw Lt.create("no-api-key");if(On[r]!=null)throw Lt.create("already-exists",{id:r});if(!fa){xf(Hs);const{wrappedGtag:o,gtagCore:c}=Pf(On,ua,ha,Hs,Gf);Lc=o,da=c,fa=!0}return On[r]=qf(n,ua,ha,t,da,Hs,e),new zf(n)}function Wf(n=pc()){n=Me(n);const t=Zn(n,Ur);return t.isInitialized()?t.getImmediate():Qf(n)}function Qf(n,t={}){const e=Zn(n,Ur);if(e.isInitialized()){const i=e.getImmediate();if(Lr(t,e.getOptions()))return i;throw Lt.create("already-initialized")}return e.initialize({options:t})}function Xf(n,t,e,r){n=Me(n),Bf(Lc,On[n.app.options.appId],t,e,r).catch(i=>Ot.error(i))}const ma="@firebase/analytics",pa="0.10.8";function Yf(){_e(new le(Ur,(t,{options:e})=>{const r=t.getProvider("app").getImmediate(),i=t.getProvider("installations-internal").getImmediate();return Kf(r,i,e)},"PUBLIC")),_e(new le("analytics-internal",n,"PRIVATE")),Jt(ma,pa),Jt(ma,pa,"esm2017");function n(t){try{const e=t.getProvider(Ur).getImmediate();return{logEvent:(r,i,o)=>Xf(e,r,i,o)}}catch(e){throw Lt.create("interop-component-reg-failed",{reason:e})}}}Yf();var ga=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var $c;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(_,m){function g(){}g.prototype=m.prototype,_.D=m.prototype,_.prototype=new g,_.prototype.constructor=_,_.C=function(v,E,T){for(var p=Array(arguments.length-2),W=2;W<arguments.length;W++)p[W-2]=arguments[W];return m.prototype[E].apply(v,p)}}function e(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}t(r,e),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(_,m,g){g||(g=0);var v=Array(16);if(typeof m=="string")for(var E=0;16>E;++E)v[E]=m.charCodeAt(g++)|m.charCodeAt(g++)<<8|m.charCodeAt(g++)<<16|m.charCodeAt(g++)<<24;else for(E=0;16>E;++E)v[E]=m[g++]|m[g++]<<8|m[g++]<<16|m[g++]<<24;m=_.g[0],g=_.g[1],E=_.g[2];var T=_.g[3],p=m+(T^g&(E^T))+v[0]+3614090360&4294967295;m=g+(p<<7&4294967295|p>>>25),p=T+(E^m&(g^E))+v[1]+3905402710&4294967295,T=m+(p<<12&4294967295|p>>>20),p=E+(g^T&(m^g))+v[2]+606105819&4294967295,E=T+(p<<17&4294967295|p>>>15),p=g+(m^E&(T^m))+v[3]+3250441966&4294967295,g=E+(p<<22&4294967295|p>>>10),p=m+(T^g&(E^T))+v[4]+4118548399&4294967295,m=g+(p<<7&4294967295|p>>>25),p=T+(E^m&(g^E))+v[5]+1200080426&4294967295,T=m+(p<<12&4294967295|p>>>20),p=E+(g^T&(m^g))+v[6]+2821735955&4294967295,E=T+(p<<17&4294967295|p>>>15),p=g+(m^E&(T^m))+v[7]+4249261313&4294967295,g=E+(p<<22&4294967295|p>>>10),p=m+(T^g&(E^T))+v[8]+1770035416&4294967295,m=g+(p<<7&4294967295|p>>>25),p=T+(E^m&(g^E))+v[9]+2336552879&4294967295,T=m+(p<<12&4294967295|p>>>20),p=E+(g^T&(m^g))+v[10]+4294925233&4294967295,E=T+(p<<17&4294967295|p>>>15),p=g+(m^E&(T^m))+v[11]+2304563134&4294967295,g=E+(p<<22&4294967295|p>>>10),p=m+(T^g&(E^T))+v[12]+1804603682&4294967295,m=g+(p<<7&4294967295|p>>>25),p=T+(E^m&(g^E))+v[13]+4254626195&4294967295,T=m+(p<<12&4294967295|p>>>20),p=E+(g^T&(m^g))+v[14]+2792965006&4294967295,E=T+(p<<17&4294967295|p>>>15),p=g+(m^E&(T^m))+v[15]+1236535329&4294967295,g=E+(p<<22&4294967295|p>>>10),p=m+(E^T&(g^E))+v[1]+4129170786&4294967295,m=g+(p<<5&4294967295|p>>>27),p=T+(g^E&(m^g))+v[6]+3225465664&4294967295,T=m+(p<<9&4294967295|p>>>23),p=E+(m^g&(T^m))+v[11]+643717713&4294967295,E=T+(p<<14&4294967295|p>>>18),p=g+(T^m&(E^T))+v[0]+3921069994&4294967295,g=E+(p<<20&4294967295|p>>>12),p=m+(E^T&(g^E))+v[5]+3593408605&4294967295,m=g+(p<<5&4294967295|p>>>27),p=T+(g^E&(m^g))+v[10]+38016083&4294967295,T=m+(p<<9&4294967295|p>>>23),p=E+(m^g&(T^m))+v[15]+3634488961&4294967295,E=T+(p<<14&4294967295|p>>>18),p=g+(T^m&(E^T))+v[4]+3889429448&4294967295,g=E+(p<<20&4294967295|p>>>12),p=m+(E^T&(g^E))+v[9]+568446438&4294967295,m=g+(p<<5&4294967295|p>>>27),p=T+(g^E&(m^g))+v[14]+3275163606&4294967295,T=m+(p<<9&4294967295|p>>>23),p=E+(m^g&(T^m))+v[3]+4107603335&4294967295,E=T+(p<<14&4294967295|p>>>18),p=g+(T^m&(E^T))+v[8]+1163531501&4294967295,g=E+(p<<20&4294967295|p>>>12),p=m+(E^T&(g^E))+v[13]+2850285829&4294967295,m=g+(p<<5&4294967295|p>>>27),p=T+(g^E&(m^g))+v[2]+4243563512&4294967295,T=m+(p<<9&4294967295|p>>>23),p=E+(m^g&(T^m))+v[7]+1735328473&4294967295,E=T+(p<<14&4294967295|p>>>18),p=g+(T^m&(E^T))+v[12]+2368359562&4294967295,g=E+(p<<20&4294967295|p>>>12),p=m+(g^E^T)+v[5]+4294588738&4294967295,m=g+(p<<4&4294967295|p>>>28),p=T+(m^g^E)+v[8]+2272392833&4294967295,T=m+(p<<11&4294967295|p>>>21),p=E+(T^m^g)+v[11]+1839030562&4294967295,E=T+(p<<16&4294967295|p>>>16),p=g+(E^T^m)+v[14]+4259657740&4294967295,g=E+(p<<23&4294967295|p>>>9),p=m+(g^E^T)+v[1]+2763975236&4294967295,m=g+(p<<4&4294967295|p>>>28),p=T+(m^g^E)+v[4]+1272893353&4294967295,T=m+(p<<11&4294967295|p>>>21),p=E+(T^m^g)+v[7]+4139469664&4294967295,E=T+(p<<16&4294967295|p>>>16),p=g+(E^T^m)+v[10]+3200236656&4294967295,g=E+(p<<23&4294967295|p>>>9),p=m+(g^E^T)+v[13]+681279174&4294967295,m=g+(p<<4&4294967295|p>>>28),p=T+(m^g^E)+v[0]+3936430074&4294967295,T=m+(p<<11&4294967295|p>>>21),p=E+(T^m^g)+v[3]+3572445317&4294967295,E=T+(p<<16&4294967295|p>>>16),p=g+(E^T^m)+v[6]+76029189&4294967295,g=E+(p<<23&4294967295|p>>>9),p=m+(g^E^T)+v[9]+3654602809&4294967295,m=g+(p<<4&4294967295|p>>>28),p=T+(m^g^E)+v[12]+3873151461&4294967295,T=m+(p<<11&4294967295|p>>>21),p=E+(T^m^g)+v[15]+530742520&4294967295,E=T+(p<<16&4294967295|p>>>16),p=g+(E^T^m)+v[2]+3299628645&4294967295,g=E+(p<<23&4294967295|p>>>9),p=m+(E^(g|~T))+v[0]+4096336452&4294967295,m=g+(p<<6&4294967295|p>>>26),p=T+(g^(m|~E))+v[7]+1126891415&4294967295,T=m+(p<<10&4294967295|p>>>22),p=E+(m^(T|~g))+v[14]+2878612391&4294967295,E=T+(p<<15&4294967295|p>>>17),p=g+(T^(E|~m))+v[5]+4237533241&4294967295,g=E+(p<<21&4294967295|p>>>11),p=m+(E^(g|~T))+v[12]+1700485571&4294967295,m=g+(p<<6&4294967295|p>>>26),p=T+(g^(m|~E))+v[3]+2399980690&4294967295,T=m+(p<<10&4294967295|p>>>22),p=E+(m^(T|~g))+v[10]+4293915773&4294967295,E=T+(p<<15&4294967295|p>>>17),p=g+(T^(E|~m))+v[1]+2240044497&4294967295,g=E+(p<<21&4294967295|p>>>11),p=m+(E^(g|~T))+v[8]+1873313359&4294967295,m=g+(p<<6&4294967295|p>>>26),p=T+(g^(m|~E))+v[15]+4264355552&4294967295,T=m+(p<<10&4294967295|p>>>22),p=E+(m^(T|~g))+v[6]+2734768916&4294967295,E=T+(p<<15&4294967295|p>>>17),p=g+(T^(E|~m))+v[13]+1309151649&4294967295,g=E+(p<<21&4294967295|p>>>11),p=m+(E^(g|~T))+v[4]+4149444226&4294967295,m=g+(p<<6&4294967295|p>>>26),p=T+(g^(m|~E))+v[11]+3174756917&4294967295,T=m+(p<<10&4294967295|p>>>22),p=E+(m^(T|~g))+v[2]+718787259&4294967295,E=T+(p<<15&4294967295|p>>>17),p=g+(T^(E|~m))+v[9]+3951481745&4294967295,_.g[0]=_.g[0]+m&4294967295,_.g[1]=_.g[1]+(E+(p<<21&4294967295|p>>>11))&4294967295,_.g[2]=_.g[2]+E&4294967295,_.g[3]=_.g[3]+T&4294967295}r.prototype.u=function(_,m){m===void 0&&(m=_.length);for(var g=m-this.blockSize,v=this.B,E=this.h,T=0;T<m;){if(E==0)for(;T<=g;)i(this,_,T),T+=this.blockSize;if(typeof _=="string"){for(;T<m;)if(v[E++]=_.charCodeAt(T++),E==this.blockSize){i(this,v),E=0;break}}else for(;T<m;)if(v[E++]=_[T++],E==this.blockSize){i(this,v),E=0;break}}this.h=E,this.o+=m},r.prototype.v=function(){var _=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);_[0]=128;for(var m=1;m<_.length-8;++m)_[m]=0;var g=8*this.o;for(m=_.length-8;m<_.length;++m)_[m]=g&255,g/=256;for(this.u(_),_=Array(16),m=g=0;4>m;++m)for(var v=0;32>v;v+=8)_[g++]=this.g[m]>>>v&255;return _};function o(_,m){var g=u;return Object.prototype.hasOwnProperty.call(g,_)?g[_]:g[_]=m(_)}function c(_,m){this.h=m;for(var g=[],v=!0,E=_.length-1;0<=E;E--){var T=_[E]|0;v&&T==m||(g[E]=T,v=!1)}this.g=g}var u={};function h(_){return-128<=_&&128>_?o(_,function(m){return new c([m|0],0>m?-1:0)}):new c([_|0],0>_?-1:0)}function f(_){if(isNaN(_)||!isFinite(_))return b;if(0>_)return D(f(-_));for(var m=[],g=1,v=0;_>=g;v++)m[v]=_/g|0,g*=4294967296;return new c(m,0)}function w(_,m){if(_.length==0)throw Error("number format error: empty string");if(m=m||10,2>m||36<m)throw Error("radix out of range: "+m);if(_.charAt(0)=="-")return D(w(_.substring(1),m));if(0<=_.indexOf("-"))throw Error('number format error: interior "-" character');for(var g=f(Math.pow(m,8)),v=b,E=0;E<_.length;E+=8){var T=Math.min(8,_.length-E),p=parseInt(_.substring(E,E+T),m);8>T?(T=f(Math.pow(m,T)),v=v.j(T).add(f(p))):(v=v.j(g),v=v.add(f(p)))}return v}var b=h(0),x=h(1),S=h(16777216);n=c.prototype,n.m=function(){if(k(this))return-D(this).m();for(var _=0,m=1,g=0;g<this.g.length;g++){var v=this.i(g);_+=(0<=v?v:4294967296+v)*m,m*=4294967296}return _},n.toString=function(_){if(_=_||10,2>_||36<_)throw Error("radix out of range: "+_);if(P(this))return"0";if(k(this))return"-"+D(this).toString(_);for(var m=f(Math.pow(_,6)),g=this,v="";;){var E=U(g,m).g;g=j(g,E.j(m));var T=((0<g.g.length?g.g[0]:g.h)>>>0).toString(_);if(g=E,P(g))return T+v;for(;6>T.length;)T="0"+T;v=T+v}},n.i=function(_){return 0>_?0:_<this.g.length?this.g[_]:this.h};function P(_){if(_.h!=0)return!1;for(var m=0;m<_.g.length;m++)if(_.g[m]!=0)return!1;return!0}function k(_){return _.h==-1}n.l=function(_){return _=j(this,_),k(_)?-1:P(_)?0:1};function D(_){for(var m=_.g.length,g=[],v=0;v<m;v++)g[v]=~_.g[v];return new c(g,~_.h).add(x)}n.abs=function(){return k(this)?D(this):this},n.add=function(_){for(var m=Math.max(this.g.length,_.g.length),g=[],v=0,E=0;E<=m;E++){var T=v+(this.i(E)&65535)+(_.i(E)&65535),p=(T>>>16)+(this.i(E)>>>16)+(_.i(E)>>>16);v=p>>>16,T&=65535,p&=65535,g[E]=p<<16|T}return new c(g,g[g.length-1]&-2147483648?-1:0)};function j(_,m){return _.add(D(m))}n.j=function(_){if(P(this)||P(_))return b;if(k(this))return k(_)?D(this).j(D(_)):D(D(this).j(_));if(k(_))return D(this.j(D(_)));if(0>this.l(S)&&0>_.l(S))return f(this.m()*_.m());for(var m=this.g.length+_.g.length,g=[],v=0;v<2*m;v++)g[v]=0;for(v=0;v<this.g.length;v++)for(var E=0;E<_.g.length;E++){var T=this.i(v)>>>16,p=this.i(v)&65535,W=_.i(E)>>>16,wt=_.i(E)&65535;g[2*v+2*E]+=p*wt,F(g,2*v+2*E),g[2*v+2*E+1]+=T*wt,F(g,2*v+2*E+1),g[2*v+2*E+1]+=p*W,F(g,2*v+2*E+1),g[2*v+2*E+2]+=T*W,F(g,2*v+2*E+2)}for(v=0;v<m;v++)g[v]=g[2*v+1]<<16|g[2*v];for(v=m;v<2*m;v++)g[v]=0;return new c(g,0)};function F(_,m){for(;(_[m]&65535)!=_[m];)_[m+1]+=_[m]>>>16,_[m]&=65535,m++}function O(_,m){this.g=_,this.h=m}function U(_,m){if(P(m))throw Error("division by zero");if(P(_))return new O(b,b);if(k(_))return m=U(D(_),m),new O(D(m.g),D(m.h));if(k(m))return m=U(_,D(m)),new O(D(m.g),m.h);if(30<_.g.length){if(k(_)||k(m))throw Error("slowDivide_ only works with positive integers.");for(var g=x,v=m;0>=v.l(_);)g=H(g),v=H(v);var E=$(g,1),T=$(v,1);for(v=$(v,2),g=$(g,2);!P(v);){var p=T.add(v);0>=p.l(_)&&(E=E.add(g),T=p),v=$(v,1),g=$(g,1)}return m=j(_,E.j(m)),new O(E,m)}for(E=b;0<=_.l(m);){for(g=Math.max(1,Math.floor(_.m()/m.m())),v=Math.ceil(Math.log(g)/Math.LN2),v=48>=v?1:Math.pow(2,v-48),T=f(g),p=T.j(m);k(p)||0<p.l(_);)g-=v,T=f(g),p=T.j(m);P(T)&&(T=x),E=E.add(T),_=j(_,p)}return new O(E,_)}n.A=function(_){return U(this,_).h},n.and=function(_){for(var m=Math.max(this.g.length,_.g.length),g=[],v=0;v<m;v++)g[v]=this.i(v)&_.i(v);return new c(g,this.h&_.h)},n.or=function(_){for(var m=Math.max(this.g.length,_.g.length),g=[],v=0;v<m;v++)g[v]=this.i(v)|_.i(v);return new c(g,this.h|_.h)},n.xor=function(_){for(var m=Math.max(this.g.length,_.g.length),g=[],v=0;v<m;v++)g[v]=this.i(v)^_.i(v);return new c(g,this.h^_.h)};function H(_){for(var m=_.g.length+1,g=[],v=0;v<m;v++)g[v]=_.i(v)<<1|_.i(v-1)>>>31;return new c(g,_.h)}function $(_,m){var g=m>>5;m%=32;for(var v=_.g.length-g,E=[],T=0;T<v;T++)E[T]=0<m?_.i(T+g)>>>m|_.i(T+g+1)<<32-m:_.i(T+g);return new c(E,_.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,c.prototype.add=c.prototype.add,c.prototype.multiply=c.prototype.j,c.prototype.modulo=c.prototype.A,c.prototype.compare=c.prototype.l,c.prototype.toNumber=c.prototype.m,c.prototype.toString=c.prototype.toString,c.prototype.getBits=c.prototype.i,c.fromNumber=f,c.fromString=w,$c=c}).apply(typeof ga<"u"?ga:typeof self<"u"?self:typeof window<"u"?window:{});var Tr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Bc,Uc,Dn,qc,Pr,oi,zc,Gc,Hc;(function(){var n,t=typeof Object.defineProperties=="function"?Object.defineProperty:function(s,a,l){return s==Array.prototype||s==Object.prototype||(s[a]=l.value),s};function e(s){s=[typeof globalThis=="object"&&globalThis,s,typeof window=="object"&&window,typeof self=="object"&&self,typeof Tr=="object"&&Tr];for(var a=0;a<s.length;++a){var l=s[a];if(l&&l.Math==Math)return l}throw Error("Cannot find global object")}var r=e(this);function i(s,a){if(a)t:{var l=r;s=s.split(".");for(var d=0;d<s.length-1;d++){var I=s[d];if(!(I in l))break t;l=l[I]}s=s[s.length-1],d=l[s],a=a(d),a!=d&&a!=null&&t(l,s,{configurable:!0,writable:!0,value:a})}}function o(s,a){s instanceof String&&(s+="");var l=0,d=!1,I={next:function(){if(!d&&l<s.length){var A=l++;return{value:a(A,s[A]),done:!1}}return d=!0,{done:!0,value:void 0}}};return I[Symbol.iterator]=function(){return I},I}i("Array.prototype.values",function(s){return s||function(){return o(this,function(a,l){return l})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var c=c||{},u=this||self;function h(s){var a=typeof s;return a=a!="object"?a:s?Array.isArray(s)?"array":a:"null",a=="array"||a=="object"&&typeof s.length=="number"}function f(s){var a=typeof s;return a=="object"&&s!=null||a=="function"}function w(s,a,l){return s.call.apply(s.bind,arguments)}function b(s,a,l){if(!s)throw Error();if(2<arguments.length){var d=Array.prototype.slice.call(arguments,2);return function(){var I=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(I,d),s.apply(a,I)}}return function(){return s.apply(a,arguments)}}function x(s,a,l){return x=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?w:b,x.apply(null,arguments)}function S(s,a){var l=Array.prototype.slice.call(arguments,1);return function(){var d=l.slice();return d.push.apply(d,arguments),s.apply(this,d)}}function P(s,a){function l(){}l.prototype=a.prototype,s.aa=a.prototype,s.prototype=new l,s.prototype.constructor=s,s.Qb=function(d,I,A){for(var N=Array(arguments.length-2),Z=2;Z<arguments.length;Z++)N[Z-2]=arguments[Z];return a.prototype[I].apply(d,N)}}function k(s){const a=s.length;if(0<a){const l=Array(a);for(let d=0;d<a;d++)l[d]=s[d];return l}return[]}function D(s,a){for(let l=1;l<arguments.length;l++){const d=arguments[l];if(h(d)){const I=s.length||0,A=d.length||0;s.length=I+A;for(let N=0;N<A;N++)s[I+N]=d[N]}else s.push(d)}}class j{constructor(a,l){this.i=a,this.j=l,this.h=0,this.g=null}get(){let a;return 0<this.h?(this.h--,a=this.g,this.g=a.next,a.next=null):a=this.i(),a}}function F(s){return/^[\s\xa0]*$/.test(s)}function O(){var s=u.navigator;return s&&(s=s.userAgent)?s:""}function U(s){return U[" "](s),s}U[" "]=function(){};var H=O().indexOf("Gecko")!=-1&&!(O().toLowerCase().indexOf("webkit")!=-1&&O().indexOf("Edge")==-1)&&!(O().indexOf("Trident")!=-1||O().indexOf("MSIE")!=-1)&&O().indexOf("Edge")==-1;function $(s,a,l){for(const d in s)a.call(l,s[d],d,s)}function _(s,a){for(const l in s)a.call(void 0,s[l],l,s)}function m(s){const a={};for(const l in s)a[l]=s[l];return a}const g="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function v(s,a){let l,d;for(let I=1;I<arguments.length;I++){d=arguments[I];for(l in d)s[l]=d[l];for(let A=0;A<g.length;A++)l=g[A],Object.prototype.hasOwnProperty.call(d,l)&&(s[l]=d[l])}}function E(s){var a=1;s=s.split(":");const l=[];for(;0<a&&s.length;)l.push(s.shift()),a--;return s.length&&l.push(s.join(":")),l}function T(s){u.setTimeout(()=>{throw s},0)}function p(){var s=Rt;let a=null;return s.g&&(a=s.g,s.g=s.g.next,s.g||(s.h=null),a.next=null),a}class W{constructor(){this.h=this.g=null}add(a,l){const d=wt.get();d.set(a,l),this.h?this.h.next=d:this.g=d,this.h=d}}var wt=new j(()=>new Ge,s=>s.reset());class Ge{constructor(){this.next=this.g=this.h=null}set(a,l){this.h=a,this.g=l,this.next=null}reset(){this.next=this.g=this.h=null}}let $t,Nt=!1,Rt=new W,kt=()=>{const s=u.Promise.resolve(void 0);$t=()=>{s.then(ee)}};var ee=()=>{for(var s;s=p();){try{s.h.call(s.g)}catch(l){T(l)}var a=wt;a.j(s),100>a.h&&(a.h++,s.next=a.g,a.g=s)}Nt=!1};function ct(){this.s=this.s,this.C=this.C}ct.prototype.s=!1,ct.prototype.ma=function(){this.s||(this.s=!0,this.N())},ct.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function at(s,a){this.type=s,this.g=this.target=a,this.defaultPrevented=!1}at.prototype.h=function(){this.defaultPrevented=!0};var Te=function(){if(!u.addEventListener||!Object.defineProperty)return!1;var s=!1,a=Object.defineProperty({},"passive",{get:function(){s=!0}});try{const l=()=>{};u.addEventListener("test",l,a),u.removeEventListener("test",l,a)}catch{}return s}();function Bt(s,a){if(at.call(this,s?s.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,s){var l=this.type=s.type,d=s.changedTouches&&s.changedTouches.length?s.changedTouches[0]:null;if(this.target=s.target||s.srcElement,this.g=a,a=s.relatedTarget){if(H){t:{try{U(a.nodeName);var I=!0;break t}catch{}I=!1}I||(a=null)}}else l=="mouseover"?a=s.fromElement:l=="mouseout"&&(a=s.toElement);this.relatedTarget=a,d?(this.clientX=d.clientX!==void 0?d.clientX:d.pageX,this.clientY=d.clientY!==void 0?d.clientY:d.pageY,this.screenX=d.screenX||0,this.screenY=d.screenY||0):(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0),this.button=s.button,this.key=s.key||"",this.ctrlKey=s.ctrlKey,this.altKey=s.altKey,this.shiftKey=s.shiftKey,this.metaKey=s.metaKey,this.pointerId=s.pointerId||0,this.pointerType=typeof s.pointerType=="string"?s.pointerType:ne[s.pointerType]||"",this.state=s.state,this.i=s,s.defaultPrevented&&Bt.aa.h.call(this)}}P(Bt,at);var ne={2:"touch",3:"pen",4:"mouse"};Bt.prototype.h=function(){Bt.aa.h.call(this);var s=this.i;s.preventDefault?s.preventDefault():s.returnValue=!1};var qt="closure_listenable_"+(1e6*Math.random()|0),re=0;function zt(s,a,l,d,I){this.listener=s,this.proxy=null,this.src=a,this.type=l,this.capture=!!d,this.ha=I,this.key=++re,this.da=this.fa=!1}function M(s){s.da=!0,s.listener=null,s.proxy=null,s.src=null,s.ha=null}function Dt(s){this.src=s,this.g={},this.h=0}Dt.prototype.add=function(s,a,l,d,I){var A=s.toString();s=this.g[A],s||(s=this.g[A]=[],this.h++);var N=be(s,a,d,I);return-1<N?(a=s[N],l||(a.fa=!1)):(a=new zt(a,this.src,A,!!d,I),a.fa=l,s.push(a)),a};function G(s,a){var l=a.type;if(l in s.g){var d=s.g[l],I=Array.prototype.indexOf.call(d,a,void 0),A;(A=0<=I)&&Array.prototype.splice.call(d,I,1),A&&(M(a),s.g[l].length==0&&(delete s.g[l],s.h--))}}function be(s,a,l,d){for(var I=0;I<s.length;++I){var A=s[I];if(!A.da&&A.listener==a&&A.capture==!!l&&A.ha==d)return I}return-1}var mn="closure_lm_"+(1e6*Math.random()|0),pn={};function ir(s,a,l,d,I){if(Array.isArray(a)){for(var A=0;A<a.length;A++)ir(s,a[A],l,d,I);return null}return l=to(l),s&&s[qt]?s.K(a,l,f(d)?!!d.capture:!!d,I):vs(s,a,l,!1,d,I)}function vs(s,a,l,d,I,A){if(!a)throw Error("Invalid event type");var N=f(I)?!!I.capture:!!I,Z=Es(s);if(Z||(s[mn]=Z=new Dt(s)),l=Z.add(a,l,d,N,A),l.proxy)return l;if(d=ws(),l.proxy=d,d.src=s,d.listener=l,s.addEventListener)Te||(I=N),I===void 0&&(I=!1),s.addEventListener(a.toString(),d,I);else if(s.attachEvent)s.attachEvent(ar(a.toString()),d);else if(s.addListener&&s.removeListener)s.addListener(d);else throw Error("addEventListener and attachEvent are unavailable.");return l}function ws(){function s(l){return a.call(s.src,s.listener,l)}const a=wu;return s}function or(s,a,l,d,I){if(Array.isArray(a))for(var A=0;A<a.length;A++)or(s,a[A],l,d,I);else d=f(d)?!!d.capture:!!d,l=to(l),s&&s[qt]?(s=s.i,a=String(a).toString(),a in s.g&&(A=s.g[a],l=be(A,l,d,I),-1<l&&(M(A[l]),Array.prototype.splice.call(A,l,1),A.length==0&&(delete s.g[a],s.h--)))):s&&(s=Es(s))&&(a=s.g[a.toString()],s=-1,a&&(s=be(a,l,d,I)),(l=-1<s?a[s]:null)&&gn(l))}function gn(s){if(typeof s!="number"&&s&&!s.da){var a=s.src;if(a&&a[qt])G(a.i,s);else{var l=s.type,d=s.proxy;a.removeEventListener?a.removeEventListener(l,d,s.capture):a.detachEvent?a.detachEvent(ar(l),d):a.addListener&&a.removeListener&&a.removeListener(d),(l=Es(a))?(G(l,s),l.h==0&&(l.src=null,a[mn]=null)):M(s)}}}function ar(s){return s in pn?pn[s]:pn[s]="on"+s}function wu(s,a){if(s.da)s=!0;else{a=new Bt(a,this);var l=s.listener,d=s.ha||s.src;s.fa&&gn(s),s=l.call(d,a)}return s}function Es(s){return s=s[mn],s instanceof Dt?s:null}var Is="__closure_events_fn_"+(1e9*Math.random()>>>0);function to(s){return typeof s=="function"?s:(s[Is]||(s[Is]=function(a){return s.handleEvent(a)}),s[Is])}function Et(){ct.call(this),this.i=new Dt(this),this.M=this,this.F=null}P(Et,ct),Et.prototype[qt]=!0,Et.prototype.removeEventListener=function(s,a,l,d){or(this,s,a,l,d)};function Ct(s,a){var l,d=s.F;if(d)for(l=[];d;d=d.F)l.push(d);if(s=s.M,d=a.type||a,typeof a=="string")a=new at(a,s);else if(a instanceof at)a.target=a.target||s;else{var I=a;a=new at(d,s),v(a,I)}if(I=!0,l)for(var A=l.length-1;0<=A;A--){var N=a.g=l[A];I=cr(N,d,!0,a)&&I}if(N=a.g=s,I=cr(N,d,!0,a)&&I,I=cr(N,d,!1,a)&&I,l)for(A=0;A<l.length;A++)N=a.g=l[A],I=cr(N,d,!1,a)&&I}Et.prototype.N=function(){if(Et.aa.N.call(this),this.i){var s=this.i,a;for(a in s.g){for(var l=s.g[a],d=0;d<l.length;d++)M(l[d]);delete s.g[a],s.h--}}this.F=null},Et.prototype.K=function(s,a,l,d){return this.i.add(String(s),a,!1,l,d)},Et.prototype.L=function(s,a,l,d){return this.i.add(String(s),a,!0,l,d)};function cr(s,a,l,d){if(a=s.i.g[String(a)],!a)return!0;a=a.concat();for(var I=!0,A=0;A<a.length;++A){var N=a[A];if(N&&!N.da&&N.capture==l){var Z=N.listener,gt=N.ha||N.src;N.fa&&G(s.i,N),I=Z.call(gt,d)!==!1&&I}}return I&&!d.defaultPrevented}function eo(s,a,l){if(typeof s=="function")l&&(s=x(s,l));else if(s&&typeof s.handleEvent=="function")s=x(s.handleEvent,s);else throw Error("Invalid listener argument");return 2147483647<Number(a)?-1:u.setTimeout(s,a||0)}function no(s){s.g=eo(()=>{s.g=null,s.i&&(s.i=!1,no(s))},s.l);const a=s.h;s.h=null,s.m.apply(null,a)}class Eu extends ct{constructor(a,l){super(),this.m=a,this.l=l,this.h=null,this.i=!1,this.g=null}j(a){this.h=arguments,this.g?this.i=!0:no(this)}N(){super.N(),this.g&&(u.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function yn(s){ct.call(this),this.h=s,this.g={}}P(yn,ct);var ro=[];function so(s){$(s.g,function(a,l){this.g.hasOwnProperty(l)&&gn(a)},s),s.g={}}yn.prototype.N=function(){yn.aa.N.call(this),so(this)},yn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Ts=u.JSON.stringify,Iu=u.JSON.parse,Tu=class{stringify(s){return u.JSON.stringify(s,void 0)}parse(s){return u.JSON.parse(s,void 0)}};function bs(){}bs.prototype.h=null;function io(s){return s.h||(s.h=s.i())}function oo(){}var _n={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function As(){at.call(this,"d")}P(As,at);function xs(){at.call(this,"c")}P(xs,at);var Ae={},ao=null;function lr(){return ao=ao||new Et}Ae.La="serverreachability";function co(s){at.call(this,Ae.La,s)}P(co,at);function vn(s){const a=lr();Ct(a,new co(a))}Ae.STAT_EVENT="statevent";function lo(s,a){at.call(this,Ae.STAT_EVENT,s),this.stat=a}P(lo,at);function Pt(s){const a=lr();Ct(a,new lo(a,s))}Ae.Ma="timingevent";function uo(s,a){at.call(this,Ae.Ma,s),this.size=a}P(uo,at);function wn(s,a){if(typeof s!="function")throw Error("Fn must not be null and must be a function");return u.setTimeout(function(){s()},a)}function En(){this.g=!0}En.prototype.xa=function(){this.g=!1};function bu(s,a,l,d,I,A){s.info(function(){if(s.g)if(A)for(var N="",Z=A.split("&"),gt=0;gt<Z.length;gt++){var Y=Z[gt].split("=");if(1<Y.length){var It=Y[0];Y=Y[1];var Tt=It.split("_");N=2<=Tt.length&&Tt[1]=="type"?N+(It+"="+Y+"&"):N+(It+"=redacted&")}}else N=null;else N=A;return"XMLHTTP REQ ("+d+") [attempt "+I+"]: "+a+`
`+l+`
`+N})}function Au(s,a,l,d,I,A,N){s.info(function(){return"XMLHTTP RESP ("+d+") [ attempt "+I+"]: "+a+`
`+l+`
`+A+" "+N})}function He(s,a,l,d){s.info(function(){return"XMLHTTP TEXT ("+a+"): "+Su(s,l)+(d?" "+d:"")})}function xu(s,a){s.info(function(){return"TIMEOUT: "+a})}En.prototype.info=function(){};function Su(s,a){if(!s.g)return a;if(!a)return null;try{var l=JSON.parse(a);if(l){for(s=0;s<l.length;s++)if(Array.isArray(l[s])){var d=l[s];if(!(2>d.length)){var I=d[1];if(Array.isArray(I)&&!(1>I.length)){var A=I[0];if(A!="noop"&&A!="stop"&&A!="close")for(var N=1;N<I.length;N++)I[N]=""}}}}return Ts(l)}catch{return a}}var ur={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},ho={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Ss;function hr(){}P(hr,bs),hr.prototype.g=function(){return new XMLHttpRequest},hr.prototype.i=function(){return{}},Ss=new hr;function he(s,a,l,d){this.j=s,this.i=a,this.l=l,this.R=d||1,this.U=new yn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new fo}function fo(){this.i=null,this.g="",this.h=!1}var mo={},Rs={};function Cs(s,a,l){s.L=1,s.v=pr(se(a)),s.m=l,s.P=!0,po(s,null)}function po(s,a){s.F=Date.now(),dr(s),s.A=se(s.v);var l=s.A,d=s.R;Array.isArray(d)||(d=[String(d)]),Co(l.i,"t",d),s.C=0,l=s.j.J,s.h=new fo,s.g=Ko(s.j,l?a:null,!s.m),0<s.O&&(s.M=new Eu(x(s.Y,s,s.g),s.O)),a=s.U,l=s.g,d=s.ca;var I="readystatechange";Array.isArray(I)||(I&&(ro[0]=I.toString()),I=ro);for(var A=0;A<I.length;A++){var N=ir(l,I[A],d||a.handleEvent,!1,a.h||a);if(!N)break;a.g[N.key]=N}a=s.H?m(s.H):{},s.m?(s.u||(s.u="POST"),a["Content-Type"]="application/x-www-form-urlencoded",s.g.ea(s.A,s.u,s.m,a)):(s.u="GET",s.g.ea(s.A,s.u,null,a)),vn(),bu(s.i,s.u,s.A,s.l,s.R,s.m)}he.prototype.ca=function(s){s=s.target;const a=this.M;a&&ie(s)==3?a.j():this.Y(s)},he.prototype.Y=function(s){try{if(s==this.g)t:{const Tt=ie(this.g);var a=this.g.Ba();const Qe=this.g.Z();if(!(3>Tt)&&(Tt!=3||this.g&&(this.h.h||this.g.oa()||Fo(this.g)))){this.J||Tt!=4||a==7||(a==8||0>=Qe?vn(3):vn(2)),Ps(this);var l=this.g.Z();this.X=l;e:if(go(this)){var d=Fo(this.g);s="";var I=d.length,A=ie(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){xe(this),In(this);var N="";break e}this.h.i=new u.TextDecoder}for(a=0;a<I;a++)this.h.h=!0,s+=this.h.i.decode(d[a],{stream:!(A&&a==I-1)});d.length=0,this.h.g+=s,this.C=0,N=this.h.g}else N=this.g.oa();if(this.o=l==200,Au(this.i,this.u,this.A,this.l,this.R,Tt,l),this.o){if(this.T&&!this.K){e:{if(this.g){var Z,gt=this.g;if((Z=gt.g?gt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!F(Z)){var Y=Z;break e}}Y=null}if(l=Y)He(this.i,this.l,l,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ns(this,l);else{this.o=!1,this.s=3,Pt(12),xe(this),In(this);break t}}if(this.P){l=!0;let Gt;for(;!this.J&&this.C<N.length;)if(Gt=Ru(this,N),Gt==Rs){Tt==4&&(this.s=4,Pt(14),l=!1),He(this.i,this.l,null,"[Incomplete Response]");break}else if(Gt==mo){this.s=4,Pt(15),He(this.i,this.l,N,"[Invalid Chunk]"),l=!1;break}else He(this.i,this.l,Gt,null),Ns(this,Gt);if(go(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Tt!=4||N.length!=0||this.h.h||(this.s=1,Pt(16),l=!1),this.o=this.o&&l,!l)He(this.i,this.l,N,"[Invalid Chunked Response]"),xe(this),In(this);else if(0<N.length&&!this.W){this.W=!0;var It=this.j;It.g==this&&It.ba&&!It.M&&(It.j.info("Great, no buffering proxy detected. Bytes received: "+N.length),Ms(It),It.M=!0,Pt(11))}}else He(this.i,this.l,N,null),Ns(this,N);Tt==4&&xe(this),this.o&&!this.J&&(Tt==4?qo(this.j,this):(this.o=!1,dr(this)))}else Gu(this.g),l==400&&0<N.indexOf("Unknown SID")?(this.s=3,Pt(12)):(this.s=0,Pt(13)),xe(this),In(this)}}}catch{}finally{}};function go(s){return s.g?s.u=="GET"&&s.L!=2&&s.j.Ca:!1}function Ru(s,a){var l=s.C,d=a.indexOf(`
`,l);return d==-1?Rs:(l=Number(a.substring(l,d)),isNaN(l)?mo:(d+=1,d+l>a.length?Rs:(a=a.slice(d,d+l),s.C=d+l,a)))}he.prototype.cancel=function(){this.J=!0,xe(this)};function dr(s){s.S=Date.now()+s.I,yo(s,s.I)}function yo(s,a){if(s.B!=null)throw Error("WatchDog timer not null");s.B=wn(x(s.ba,s),a)}function Ps(s){s.B&&(u.clearTimeout(s.B),s.B=null)}he.prototype.ba=function(){this.B=null;const s=Date.now();0<=s-this.S?(xu(this.i,this.A),this.L!=2&&(vn(),Pt(17)),xe(this),this.s=2,In(this)):yo(this,this.S-s)};function In(s){s.j.G==0||s.J||qo(s.j,s)}function xe(s){Ps(s);var a=s.M;a&&typeof a.ma=="function"&&a.ma(),s.M=null,so(s.U),s.g&&(a=s.g,s.g=null,a.abort(),a.ma())}function Ns(s,a){try{var l=s.j;if(l.G!=0&&(l.g==s||ks(l.h,s))){if(!s.K&&ks(l.h,s)&&l.G==3){try{var d=l.Da.g.parse(a)}catch{d=null}if(Array.isArray(d)&&d.length==3){var I=d;if(I[0]==0){t:if(!l.u){if(l.g)if(l.g.F+3e3<s.F)wr(l),_r(l);else break t;Fs(l),Pt(18)}}else l.za=I[1],0<l.za-l.T&&37500>I[2]&&l.F&&l.v==0&&!l.C&&(l.C=wn(x(l.Za,l),6e3));if(1>=wo(l.h)&&l.ca){try{l.ca()}catch{}l.ca=void 0}}else Re(l,11)}else if((s.K||l.g==s)&&wr(l),!F(a))for(I=l.Da.g.parse(a),a=0;a<I.length;a++){let Y=I[a];if(l.T=Y[0],Y=Y[1],l.G==2)if(Y[0]=="c"){l.K=Y[1],l.ia=Y[2];const It=Y[3];It!=null&&(l.la=It,l.j.info("VER="+l.la));const Tt=Y[4];Tt!=null&&(l.Aa=Tt,l.j.info("SVER="+l.Aa));const Qe=Y[5];Qe!=null&&typeof Qe=="number"&&0<Qe&&(d=1.5*Qe,l.L=d,l.j.info("backChannelRequestTimeoutMs_="+d)),d=l;const Gt=s.g;if(Gt){const Ir=Gt.g?Gt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ir){var A=d.h;A.g||Ir.indexOf("spdy")==-1&&Ir.indexOf("quic")==-1&&Ir.indexOf("h2")==-1||(A.j=A.l,A.g=new Set,A.h&&(Ds(A,A.h),A.h=null))}if(d.D){const js=Gt.g?Gt.g.getResponseHeader("X-HTTP-Session-Id"):null;js&&(d.ya=js,nt(d.I,d.D,js))}}l.G=3,l.l&&l.l.ua(),l.ba&&(l.R=Date.now()-s.F,l.j.info("Handshake RTT: "+l.R+"ms")),d=l;var N=s;if(d.qa=Ho(d,d.J?d.ia:null,d.W),N.K){Eo(d.h,N);var Z=N,gt=d.L;gt&&(Z.I=gt),Z.B&&(Ps(Z),dr(Z)),d.g=N}else Bo(d);0<l.i.length&&vr(l)}else Y[0]!="stop"&&Y[0]!="close"||Re(l,7);else l.G==3&&(Y[0]=="stop"||Y[0]=="close"?Y[0]=="stop"?Re(l,7):Os(l):Y[0]!="noop"&&l.l&&l.l.ta(Y),l.v=0)}}vn(4)}catch{}}var Cu=class{constructor(s,a){this.g=s,this.map=a}};function _o(s){this.l=s||10,u.PerformanceNavigationTiming?(s=u.performance.getEntriesByType("navigation"),s=0<s.length&&(s[0].nextHopProtocol=="hq"||s[0].nextHopProtocol=="h2")):s=!!(u.chrome&&u.chrome.loadTimes&&u.chrome.loadTimes()&&u.chrome.loadTimes().wasFetchedViaSpdy),this.j=s?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function vo(s){return s.h?!0:s.g?s.g.size>=s.j:!1}function wo(s){return s.h?1:s.g?s.g.size:0}function ks(s,a){return s.h?s.h==a:s.g?s.g.has(a):!1}function Ds(s,a){s.g?s.g.add(a):s.h=a}function Eo(s,a){s.h&&s.h==a?s.h=null:s.g&&s.g.has(a)&&s.g.delete(a)}_o.prototype.cancel=function(){if(this.i=Io(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const s of this.g.values())s.cancel();this.g.clear()}};function Io(s){if(s.h!=null)return s.i.concat(s.h.D);if(s.g!=null&&s.g.size!==0){let a=s.i;for(const l of s.g.values())a=a.concat(l.D);return a}return k(s.i)}function Pu(s){if(s.V&&typeof s.V=="function")return s.V();if(typeof Map<"u"&&s instanceof Map||typeof Set<"u"&&s instanceof Set)return Array.from(s.values());if(typeof s=="string")return s.split("");if(h(s)){for(var a=[],l=s.length,d=0;d<l;d++)a.push(s[d]);return a}a=[],l=0;for(d in s)a[l++]=s[d];return a}function Nu(s){if(s.na&&typeof s.na=="function")return s.na();if(!s.V||typeof s.V!="function"){if(typeof Map<"u"&&s instanceof Map)return Array.from(s.keys());if(!(typeof Set<"u"&&s instanceof Set)){if(h(s)||typeof s=="string"){var a=[];s=s.length;for(var l=0;l<s;l++)a.push(l);return a}a=[],l=0;for(const d in s)a[l++]=d;return a}}}function To(s,a){if(s.forEach&&typeof s.forEach=="function")s.forEach(a,void 0);else if(h(s)||typeof s=="string")Array.prototype.forEach.call(s,a,void 0);else for(var l=Nu(s),d=Pu(s),I=d.length,A=0;A<I;A++)a.call(void 0,d[A],l&&l[A],s)}var bo=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function ku(s,a){if(s){s=s.split("&");for(var l=0;l<s.length;l++){var d=s[l].indexOf("="),I=null;if(0<=d){var A=s[l].substring(0,d);I=s[l].substring(d+1)}else A=s[l];a(A,I?decodeURIComponent(I.replace(/\+/g," ")):"")}}}function Se(s){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,s instanceof Se){this.h=s.h,fr(this,s.j),this.o=s.o,this.g=s.g,mr(this,s.s),this.l=s.l;var a=s.i,l=new An;l.i=a.i,a.g&&(l.g=new Map(a.g),l.h=a.h),Ao(this,l),this.m=s.m}else s&&(a=String(s).match(bo))?(this.h=!1,fr(this,a[1]||"",!0),this.o=Tn(a[2]||""),this.g=Tn(a[3]||"",!0),mr(this,a[4]),this.l=Tn(a[5]||"",!0),Ao(this,a[6]||"",!0),this.m=Tn(a[7]||"")):(this.h=!1,this.i=new An(null,this.h))}Se.prototype.toString=function(){var s=[],a=this.j;a&&s.push(bn(a,xo,!0),":");var l=this.g;return(l||a=="file")&&(s.push("//"),(a=this.o)&&s.push(bn(a,xo,!0),"@"),s.push(encodeURIComponent(String(l)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),l=this.s,l!=null&&s.push(":",String(l))),(l=this.l)&&(this.g&&l.charAt(0)!="/"&&s.push("/"),s.push(bn(l,l.charAt(0)=="/"?Ou:Vu,!0))),(l=this.i.toString())&&s.push("?",l),(l=this.m)&&s.push("#",bn(l,Mu)),s.join("")};function se(s){return new Se(s)}function fr(s,a,l){s.j=l?Tn(a,!0):a,s.j&&(s.j=s.j.replace(/:$/,""))}function mr(s,a){if(a){if(a=Number(a),isNaN(a)||0>a)throw Error("Bad port number "+a);s.s=a}else s.s=null}function Ao(s,a,l){a instanceof An?(s.i=a,ju(s.i,s.h)):(l||(a=bn(a,Fu)),s.i=new An(a,s.h))}function nt(s,a,l){s.i.set(a,l)}function pr(s){return nt(s,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),s}function Tn(s,a){return s?a?decodeURI(s.replace(/%25/g,"%2525")):decodeURIComponent(s):""}function bn(s,a,l){return typeof s=="string"?(s=encodeURI(s).replace(a,Du),l&&(s=s.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),s):null}function Du(s){return s=s.charCodeAt(0),"%"+(s>>4&15).toString(16)+(s&15).toString(16)}var xo=/[#\/\?@]/g,Vu=/[#\?:]/g,Ou=/[#\?]/g,Fu=/[#\?@]/g,Mu=/#/g;function An(s,a){this.h=this.g=null,this.i=s||null,this.j=!!a}function de(s){s.g||(s.g=new Map,s.h=0,s.i&&ku(s.i,function(a,l){s.add(decodeURIComponent(a.replace(/\+/g," ")),l)}))}n=An.prototype,n.add=function(s,a){de(this),this.i=null,s=Ke(this,s);var l=this.g.get(s);return l||this.g.set(s,l=[]),l.push(a),this.h+=1,this};function So(s,a){de(s),a=Ke(s,a),s.g.has(a)&&(s.i=null,s.h-=s.g.get(a).length,s.g.delete(a))}function Ro(s,a){return de(s),a=Ke(s,a),s.g.has(a)}n.forEach=function(s,a){de(this),this.g.forEach(function(l,d){l.forEach(function(I){s.call(a,I,d,this)},this)},this)},n.na=function(){de(this);const s=Array.from(this.g.values()),a=Array.from(this.g.keys()),l=[];for(let d=0;d<a.length;d++){const I=s[d];for(let A=0;A<I.length;A++)l.push(a[d])}return l},n.V=function(s){de(this);let a=[];if(typeof s=="string")Ro(this,s)&&(a=a.concat(this.g.get(Ke(this,s))));else{s=Array.from(this.g.values());for(let l=0;l<s.length;l++)a=a.concat(s[l])}return a},n.set=function(s,a){return de(this),this.i=null,s=Ke(this,s),Ro(this,s)&&(this.h-=this.g.get(s).length),this.g.set(s,[a]),this.h+=1,this},n.get=function(s,a){return s?(s=this.V(s),0<s.length?String(s[0]):a):a};function Co(s,a,l){So(s,a),0<l.length&&(s.i=null,s.g.set(Ke(s,a),k(l)),s.h+=l.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const s=[],a=Array.from(this.g.keys());for(var l=0;l<a.length;l++){var d=a[l];const A=encodeURIComponent(String(d)),N=this.V(d);for(d=0;d<N.length;d++){var I=A;N[d]!==""&&(I+="="+encodeURIComponent(String(N[d]))),s.push(I)}}return this.i=s.join("&")};function Ke(s,a){return a=String(a),s.j&&(a=a.toLowerCase()),a}function ju(s,a){a&&!s.j&&(de(s),s.i=null,s.g.forEach(function(l,d){var I=d.toLowerCase();d!=I&&(So(this,d),Co(this,I,l))},s)),s.j=a}function Lu(s,a){const l=new En;if(u.Image){const d=new Image;d.onload=S(fe,l,"TestLoadImage: loaded",!0,a,d),d.onerror=S(fe,l,"TestLoadImage: error",!1,a,d),d.onabort=S(fe,l,"TestLoadImage: abort",!1,a,d),d.ontimeout=S(fe,l,"TestLoadImage: timeout",!1,a,d),u.setTimeout(function(){d.ontimeout&&d.ontimeout()},1e4),d.src=s}else a(!1)}function $u(s,a){const l=new En,d=new AbortController,I=setTimeout(()=>{d.abort(),fe(l,"TestPingServer: timeout",!1,a)},1e4);fetch(s,{signal:d.signal}).then(A=>{clearTimeout(I),A.ok?fe(l,"TestPingServer: ok",!0,a):fe(l,"TestPingServer: server error",!1,a)}).catch(()=>{clearTimeout(I),fe(l,"TestPingServer: error",!1,a)})}function fe(s,a,l,d,I){try{I&&(I.onload=null,I.onerror=null,I.onabort=null,I.ontimeout=null),d(l)}catch{}}function Bu(){this.g=new Tu}function Uu(s,a,l){const d=l||"";try{To(s,function(I,A){let N=I;f(I)&&(N=Ts(I)),a.push(d+A+"="+encodeURIComponent(N))})}catch(I){throw a.push(d+"type="+encodeURIComponent("_badmap")),I}}function xn(s){this.l=s.Ub||null,this.j=s.eb||!1}P(xn,bs),xn.prototype.g=function(){return new gr(this.l,this.j)},xn.prototype.i=function(s){return function(){return s}}({});function gr(s,a){Et.call(this),this.D=s,this.o=a,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}P(gr,Et),n=gr.prototype,n.open=function(s,a){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=s,this.A=a,this.readyState=1,Rn(this)},n.send=function(s){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const a={headers:this.u,method:this.B,credentials:this.m,cache:void 0};s&&(a.body=s),(this.D||u).fetch(new Request(this.A,a)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Sn(this)),this.readyState=0},n.Sa=function(s){if(this.g&&(this.l=s,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=s.headers,this.readyState=2,Rn(this)),this.g&&(this.readyState=3,Rn(this),this.g)))if(this.responseType==="arraybuffer")s.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof u.ReadableStream<"u"&&"body"in s){if(this.j=s.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Po(this)}else s.text().then(this.Ra.bind(this),this.ga.bind(this))};function Po(s){s.j.read().then(s.Pa.bind(s)).catch(s.ga.bind(s))}n.Pa=function(s){if(this.g){if(this.o&&s.value)this.response.push(s.value);else if(!this.o){var a=s.value?s.value:new Uint8Array(0);(a=this.v.decode(a,{stream:!s.done}))&&(this.response=this.responseText+=a)}s.done?Sn(this):Rn(this),this.readyState==3&&Po(this)}},n.Ra=function(s){this.g&&(this.response=this.responseText=s,Sn(this))},n.Qa=function(s){this.g&&(this.response=s,Sn(this))},n.ga=function(){this.g&&Sn(this)};function Sn(s){s.readyState=4,s.l=null,s.j=null,s.v=null,Rn(s)}n.setRequestHeader=function(s,a){this.u.append(s,a)},n.getResponseHeader=function(s){return this.h&&this.h.get(s.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const s=[],a=this.h.entries();for(var l=a.next();!l.done;)l=l.value,s.push(l[0]+": "+l[1]),l=a.next();return s.join(`\r
`)};function Rn(s){s.onreadystatechange&&s.onreadystatechange.call(s)}Object.defineProperty(gr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(s){this.m=s?"include":"same-origin"}});function No(s){let a="";return $(s,function(l,d){a+=d,a+=":",a+=l,a+=`\r
`}),a}function Vs(s,a,l){t:{for(d in l){var d=!1;break t}d=!0}d||(l=No(l),typeof s=="string"?l!=null&&encodeURIComponent(String(l)):nt(s,a,l))}function it(s){Et.call(this),this.headers=new Map,this.o=s||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}P(it,Et);var qu=/^https?$/i,zu=["POST","PUT"];n=it.prototype,n.Ha=function(s){this.J=s},n.ea=function(s,a,l,d){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+s);a=a?a.toUpperCase():"GET",this.D=s,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Ss.g(),this.v=this.o?io(this.o):io(Ss),this.g.onreadystatechange=x(this.Ea,this);try{this.B=!0,this.g.open(a,String(s),!0),this.B=!1}catch(A){ko(this,A);return}if(s=l||"",l=new Map(this.headers),d)if(Object.getPrototypeOf(d)===Object.prototype)for(var I in d)l.set(I,d[I]);else if(typeof d.keys=="function"&&typeof d.get=="function")for(const A of d.keys())l.set(A,d.get(A));else throw Error("Unknown input type for opt_headers: "+String(d));d=Array.from(l.keys()).find(A=>A.toLowerCase()=="content-type"),I=u.FormData&&s instanceof u.FormData,!(0<=Array.prototype.indexOf.call(zu,a,void 0))||d||I||l.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[A,N]of l)this.g.setRequestHeader(A,N);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Oo(this),this.u=!0,this.g.send(s),this.u=!1}catch(A){ko(this,A)}};function ko(s,a){s.h=!1,s.g&&(s.j=!0,s.g.abort(),s.j=!1),s.l=a,s.m=5,Do(s),yr(s)}function Do(s){s.A||(s.A=!0,Ct(s,"complete"),Ct(s,"error"))}n.abort=function(s){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=s||7,Ct(this,"complete"),Ct(this,"abort"),yr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),yr(this,!0)),it.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Vo(this):this.bb())},n.bb=function(){Vo(this)};function Vo(s){if(s.h&&typeof c<"u"&&(!s.v[1]||ie(s)!=4||s.Z()!=2)){if(s.u&&ie(s)==4)eo(s.Ea,0,s);else if(Ct(s,"readystatechange"),ie(s)==4){s.h=!1;try{const N=s.Z();t:switch(N){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var a=!0;break t;default:a=!1}var l;if(!(l=a)){var d;if(d=N===0){var I=String(s.D).match(bo)[1]||null;!I&&u.self&&u.self.location&&(I=u.self.location.protocol.slice(0,-1)),d=!qu.test(I?I.toLowerCase():"")}l=d}if(l)Ct(s,"complete"),Ct(s,"success");else{s.m=6;try{var A=2<ie(s)?s.g.statusText:""}catch{A=""}s.l=A+" ["+s.Z()+"]",Do(s)}}finally{yr(s)}}}}function yr(s,a){if(s.g){Oo(s);const l=s.g,d=s.v[0]?()=>{}:null;s.g=null,s.v=null,a||Ct(s,"ready");try{l.onreadystatechange=d}catch{}}}function Oo(s){s.I&&(u.clearTimeout(s.I),s.I=null)}n.isActive=function(){return!!this.g};function ie(s){return s.g?s.g.readyState:0}n.Z=function(){try{return 2<ie(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(s){if(this.g){var a=this.g.responseText;return s&&a.indexOf(s)==0&&(a=a.substring(s.length)),Iu(a)}};function Fo(s){try{if(!s.g)return null;if("response"in s.g)return s.g.response;switch(s.H){case"":case"text":return s.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in s.g)return s.g.mozResponseArrayBuffer}return null}catch{return null}}function Gu(s){const a={};s=(s.g&&2<=ie(s)&&s.g.getAllResponseHeaders()||"").split(`\r
`);for(let d=0;d<s.length;d++){if(F(s[d]))continue;var l=E(s[d]);const I=l[0];if(l=l[1],typeof l!="string")continue;l=l.trim();const A=a[I]||[];a[I]=A,A.push(l)}_(a,function(d){return d.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Cn(s,a,l){return l&&l.internalChannelParams&&l.internalChannelParams[s]||a}function Mo(s){this.Aa=0,this.i=[],this.j=new En,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Cn("failFast",!1,s),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Cn("baseRetryDelayMs",5e3,s),this.cb=Cn("retryDelaySeedMs",1e4,s),this.Wa=Cn("forwardChannelMaxRetries",2,s),this.wa=Cn("forwardChannelRequestTimeoutMs",2e4,s),this.pa=s&&s.xmlHttpFactory||void 0,this.Xa=s&&s.Tb||void 0,this.Ca=s&&s.useFetchStreams||!1,this.L=void 0,this.J=s&&s.supportsCrossDomainXhr||!1,this.K="",this.h=new _o(s&&s.concurrentRequestLimit),this.Da=new Bu,this.P=s&&s.fastHandshake||!1,this.O=s&&s.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=s&&s.Rb||!1,s&&s.xa&&this.j.xa(),s&&s.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&s&&s.detectBufferingProxy||!1,this.ja=void 0,s&&s.longPollingTimeout&&0<s.longPollingTimeout&&(this.ja=s.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Mo.prototype,n.la=8,n.G=1,n.connect=function(s,a,l,d){Pt(0),this.W=s,this.H=a||{},l&&d!==void 0&&(this.H.OSID=l,this.H.OAID=d),this.F=this.X,this.I=Ho(this,null,this.W),vr(this)};function Os(s){if(jo(s),s.G==3){var a=s.U++,l=se(s.I);if(nt(l,"SID",s.K),nt(l,"RID",a),nt(l,"TYPE","terminate"),Pn(s,l),a=new he(s,s.j,a),a.L=2,a.v=pr(se(l)),l=!1,u.navigator&&u.navigator.sendBeacon)try{l=u.navigator.sendBeacon(a.v.toString(),"")}catch{}!l&&u.Image&&(new Image().src=a.v,l=!0),l||(a.g=Ko(a.j,null),a.g.ea(a.v)),a.F=Date.now(),dr(a)}Go(s)}function _r(s){s.g&&(Ms(s),s.g.cancel(),s.g=null)}function jo(s){_r(s),s.u&&(u.clearTimeout(s.u),s.u=null),wr(s),s.h.cancel(),s.s&&(typeof s.s=="number"&&u.clearTimeout(s.s),s.s=null)}function vr(s){if(!vo(s.h)&&!s.s){s.s=!0;var a=s.Ga;$t||kt(),Nt||($t(),Nt=!0),Rt.add(a,s),s.B=0}}function Hu(s,a){return wo(s.h)>=s.h.j-(s.s?1:0)?!1:s.s?(s.i=a.D.concat(s.i),!0):s.G==1||s.G==2||s.B>=(s.Va?0:s.Wa)?!1:(s.s=wn(x(s.Ga,s,a),zo(s,s.B)),s.B++,!0)}n.Ga=function(s){if(this.s)if(this.s=null,this.G==1){if(!s){this.U=Math.floor(1e5*Math.random()),s=this.U++;const I=new he(this,this.j,s);let A=this.o;if(this.S&&(A?(A=m(A),v(A,this.S)):A=this.S),this.m!==null||this.O||(I.H=A,A=null),this.P)t:{for(var a=0,l=0;l<this.i.length;l++){e:{var d=this.i[l];if("__data__"in d.map&&(d=d.map.__data__,typeof d=="string")){d=d.length;break e}d=void 0}if(d===void 0)break;if(a+=d,4096<a){a=l;break t}if(a===4096||l===this.i.length-1){a=l+1;break t}}a=1e3}else a=1e3;a=$o(this,I,a),l=se(this.I),nt(l,"RID",s),nt(l,"CVER",22),this.D&&nt(l,"X-HTTP-Session-Id",this.D),Pn(this,l),A&&(this.O?a="headers="+encodeURIComponent(String(No(A)))+"&"+a:this.m&&Vs(l,this.m,A)),Ds(this.h,I),this.Ua&&nt(l,"TYPE","init"),this.P?(nt(l,"$req",a),nt(l,"SID","null"),I.T=!0,Cs(I,l,null)):Cs(I,l,a),this.G=2}}else this.G==3&&(s?Lo(this,s):this.i.length==0||vo(this.h)||Lo(this))};function Lo(s,a){var l;a?l=a.l:l=s.U++;const d=se(s.I);nt(d,"SID",s.K),nt(d,"RID",l),nt(d,"AID",s.T),Pn(s,d),s.m&&s.o&&Vs(d,s.m,s.o),l=new he(s,s.j,l,s.B+1),s.m===null&&(l.H=s.o),a&&(s.i=a.D.concat(s.i)),a=$o(s,l,1e3),l.I=Math.round(.5*s.wa)+Math.round(.5*s.wa*Math.random()),Ds(s.h,l),Cs(l,d,a)}function Pn(s,a){s.H&&$(s.H,function(l,d){nt(a,d,l)}),s.l&&To({},function(l,d){nt(a,d,l)})}function $o(s,a,l){l=Math.min(s.i.length,l);var d=s.l?x(s.l.Na,s.l,s):null;t:{var I=s.i;let A=-1;for(;;){const N=["count="+l];A==-1?0<l?(A=I[0].g,N.push("ofs="+A)):A=0:N.push("ofs="+A);let Z=!0;for(let gt=0;gt<l;gt++){let Y=I[gt].g;const It=I[gt].map;if(Y-=A,0>Y)A=Math.max(0,I[gt].g-100),Z=!1;else try{Uu(It,N,"req"+Y+"_")}catch{d&&d(It)}}if(Z){d=N.join("&");break t}}}return s=s.i.splice(0,l),a.D=s,d}function Bo(s){if(!s.g&&!s.u){s.Y=1;var a=s.Fa;$t||kt(),Nt||($t(),Nt=!0),Rt.add(a,s),s.v=0}}function Fs(s){return s.g||s.u||3<=s.v?!1:(s.Y++,s.u=wn(x(s.Fa,s),zo(s,s.v)),s.v++,!0)}n.Fa=function(){if(this.u=null,Uo(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var s=2*this.R;this.j.info("BP detection timer enabled: "+s),this.A=wn(x(this.ab,this),s)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Pt(10),_r(this),Uo(this))};function Ms(s){s.A!=null&&(u.clearTimeout(s.A),s.A=null)}function Uo(s){s.g=new he(s,s.j,"rpc",s.Y),s.m===null&&(s.g.H=s.o),s.g.O=0;var a=se(s.qa);nt(a,"RID","rpc"),nt(a,"SID",s.K),nt(a,"AID",s.T),nt(a,"CI",s.F?"0":"1"),!s.F&&s.ja&&nt(a,"TO",s.ja),nt(a,"TYPE","xmlhttp"),Pn(s,a),s.m&&s.o&&Vs(a,s.m,s.o),s.L&&(s.g.I=s.L);var l=s.g;s=s.ia,l.L=1,l.v=pr(se(a)),l.m=null,l.P=!0,po(l,s)}n.Za=function(){this.C!=null&&(this.C=null,_r(this),Fs(this),Pt(19))};function wr(s){s.C!=null&&(u.clearTimeout(s.C),s.C=null)}function qo(s,a){var l=null;if(s.g==a){wr(s),Ms(s),s.g=null;var d=2}else if(ks(s.h,a))l=a.D,Eo(s.h,a),d=1;else return;if(s.G!=0){if(a.o)if(d==1){l=a.m?a.m.length:0,a=Date.now()-a.F;var I=s.B;d=lr(),Ct(d,new uo(d,l)),vr(s)}else Bo(s);else if(I=a.s,I==3||I==0&&0<a.X||!(d==1&&Hu(s,a)||d==2&&Fs(s)))switch(l&&0<l.length&&(a=s.h,a.i=a.i.concat(l)),I){case 1:Re(s,5);break;case 4:Re(s,10);break;case 3:Re(s,6);break;default:Re(s,2)}}}function zo(s,a){let l=s.Ta+Math.floor(Math.random()*s.cb);return s.isActive()||(l*=2),l*a}function Re(s,a){if(s.j.info("Error code "+a),a==2){var l=x(s.fb,s),d=s.Xa;const I=!d;d=new Se(d||"//www.google.com/images/cleardot.gif"),u.location&&u.location.protocol=="http"||fr(d,"https"),pr(d),I?Lu(d.toString(),l):$u(d.toString(),l)}else Pt(2);s.G=0,s.l&&s.l.sa(a),Go(s),jo(s)}n.fb=function(s){s?(this.j.info("Successfully pinged google.com"),Pt(2)):(this.j.info("Failed to ping google.com"),Pt(1))};function Go(s){if(s.G=0,s.ka=[],s.l){const a=Io(s.h);(a.length!=0||s.i.length!=0)&&(D(s.ka,a),D(s.ka,s.i),s.h.i.length=0,k(s.i),s.i.length=0),s.l.ra()}}function Ho(s,a,l){var d=l instanceof Se?se(l):new Se(l);if(d.g!="")a&&(d.g=a+"."+d.g),mr(d,d.s);else{var I=u.location;d=I.protocol,a=a?a+"."+I.hostname:I.hostname,I=+I.port;var A=new Se(null);d&&fr(A,d),a&&(A.g=a),I&&mr(A,I),l&&(A.l=l),d=A}return l=s.D,a=s.ya,l&&a&&nt(d,l,a),nt(d,"VER",s.la),Pn(s,d),d}function Ko(s,a,l){if(a&&!s.J)throw Error("Can't create secondary domain capable XhrIo object.");return a=s.Ca&&!s.pa?new it(new xn({eb:l})):new it(s.pa),a.Ha(s.J),a}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Wo(){}n=Wo.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Er(){}Er.prototype.g=function(s,a){return new Mt(s,a)};function Mt(s,a){Et.call(this),this.g=new Mo(a),this.l=s,this.h=a&&a.messageUrlParams||null,s=a&&a.messageHeaders||null,a&&a.clientProtocolHeaderRequired&&(s?s["X-Client-Protocol"]="webchannel":s={"X-Client-Protocol":"webchannel"}),this.g.o=s,s=a&&a.initMessageHeaders||null,a&&a.messageContentType&&(s?s["X-WebChannel-Content-Type"]=a.messageContentType:s={"X-WebChannel-Content-Type":a.messageContentType}),a&&a.va&&(s?s["X-WebChannel-Client-Profile"]=a.va:s={"X-WebChannel-Client-Profile":a.va}),this.g.S=s,(s=a&&a.Sb)&&!F(s)&&(this.g.m=s),this.v=a&&a.supportsCrossDomainXhr||!1,this.u=a&&a.sendRawJson||!1,(a=a&&a.httpSessionIdParam)&&!F(a)&&(this.g.D=a,s=this.h,s!==null&&a in s&&(s=this.h,a in s&&delete s[a])),this.j=new We(this)}P(Mt,Et),Mt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Mt.prototype.close=function(){Os(this.g)},Mt.prototype.o=function(s){var a=this.g;if(typeof s=="string"){var l={};l.__data__=s,s=l}else this.u&&(l={},l.__data__=Ts(s),s=l);a.i.push(new Cu(a.Ya++,s)),a.G==3&&vr(a)},Mt.prototype.N=function(){this.g.l=null,delete this.j,Os(this.g),delete this.g,Mt.aa.N.call(this)};function Qo(s){As.call(this),s.__headers__&&(this.headers=s.__headers__,this.statusCode=s.__status__,delete s.__headers__,delete s.__status__);var a=s.__sm__;if(a){t:{for(const l in a){s=l;break t}s=void 0}(this.i=s)&&(s=this.i,a=a!==null&&s in a?a[s]:void 0),this.data=a}else this.data=s}P(Qo,As);function Xo(){xs.call(this),this.status=1}P(Xo,xs);function We(s){this.g=s}P(We,Wo),We.prototype.ua=function(){Ct(this.g,"a")},We.prototype.ta=function(s){Ct(this.g,new Qo(s))},We.prototype.sa=function(s){Ct(this.g,new Xo)},We.prototype.ra=function(){Ct(this.g,"b")},Er.prototype.createWebChannel=Er.prototype.g,Mt.prototype.send=Mt.prototype.o,Mt.prototype.open=Mt.prototype.m,Mt.prototype.close=Mt.prototype.close,Hc=function(){return new Er},Gc=function(){return lr()},zc=Ae,oi={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ur.NO_ERROR=0,ur.TIMEOUT=8,ur.HTTP_ERROR=6,Pr=ur,ho.COMPLETE="complete",qc=ho,oo.EventType=_n,_n.OPEN="a",_n.CLOSE="b",_n.ERROR="c",_n.MESSAGE="d",Et.prototype.listen=Et.prototype.K,Dn=oo,Uc=xn,it.prototype.listenOnce=it.prototype.L,it.prototype.getLastError=it.prototype.Ka,it.prototype.getLastErrorCode=it.prototype.Ba,it.prototype.getStatus=it.prototype.Z,it.prototype.getResponseJson=it.prototype.Oa,it.prototype.getResponseText=it.prototype.oa,it.prototype.send=it.prototype.ea,it.prototype.setWithCredentials=it.prototype.Ha,Bc=it}).apply(typeof Tr<"u"?Tr:typeof self<"u"?self:typeof window<"u"?window:{});const ya="@firebase/firestore";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class At{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}}At.UNAUTHENTICATED=new At(null),At.GOOGLE_CREDENTIALS=new At("google-credentials-uid"),At.FIRST_PARTY=new At("first-party-uid"),At.MOCK_USER=new At("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let hn="10.13.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $e=new Ti("@firebase/firestore");function Nn(){return $e.logLevel}function V(n,...t){if($e.logLevel<=X.DEBUG){const e=t.map(Pi);$e.debug(`Firestore (${hn}): ${n}`,...e)}}function Be(n,...t){if($e.logLevel<=X.ERROR){const e=t.map(Pi);$e.error(`Firestore (${hn}): ${n}`,...e)}}function qr(n,...t){if($e.logLevel<=X.WARN){const e=t.map(Pi);$e.warn(`Firestore (${hn}): ${n}`,...e)}}function Pi(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(e){return JSON.stringify(e)}(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K(n="Unexpected state"){const t=`FIRESTORE (${hn}) INTERNAL ASSERTION FAILED: `+n;throw Be(t),new Error(t)}function ht(n,t){n||K()}function et(n,t){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class L extends Ie{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class De{constructor(){this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kc{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}}class Jf{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable(()=>e(At.UNAUTHENTICATED))}shutdown(){}}class Zf{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,e){this.changeListener=e,t.enqueueRetryable(()=>e(this.token.user))}shutdown(){this.changeListener=null}}class tm{constructor(t){this.t=t,this.currentUser=At.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,e){let r=this.i;const i=h=>this.i!==r?(r=this.i,e(h)):Promise.resolve();let o=new De;this.o=()=>{this.i++,this.currentUser=this.u(),o.resolve(),o=new De,t.enqueueRetryable(()=>i(this.currentUser))};const c=()=>{const h=o;t.enqueueRetryable(async()=>{await h.promise,await i(this.currentUser)})},u=h=>{V("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=h,this.auth.addAuthTokenListener(this.o),c()};this.t.onInit(h=>u(h)),setTimeout(()=>{if(!this.auth){const h=this.t.getImmediate({optional:!0});h?u(h):(V("FirebaseAuthCredentialsProvider","Auth not yet detected"),o.resolve(),o=new De)}},0),c()}getToken(){const t=this.i,e=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(e).then(r=>this.i!==t?(V("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ht(typeof r.accessToken=="string"),new Kc(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.auth.removeAuthTokenListener(this.o)}u(){const t=this.auth&&this.auth.getUid();return ht(t===null||typeof t=="string"),new At(t)}}class em{constructor(t,e,r){this.l=t,this.h=e,this.P=r,this.type="FirstParty",this.user=At.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const t=this.T();return t&&this.I.set("Authorization",t),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class nm{constructor(t,e,r){this.l=t,this.h=e,this.P=r}getToken(){return Promise.resolve(new em(this.l,this.h,this.P))}start(t,e){t.enqueueRetryable(()=>e(At.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class rm{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class sm{constructor(t){this.A=t,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(t,e){const r=o=>{o.error!=null&&V("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${o.error.message}`);const c=o.token!==this.R;return this.R=o.token,V("FirebaseAppCheckTokenProvider",`Received ${c?"new":"existing"} token.`),c?e(o.token):Promise.resolve()};this.o=o=>{t.enqueueRetryable(()=>r(o))};const i=o=>{V("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=o,this.appCheck.addTokenListener(this.o)};this.A.onInit(o=>i(o)),setTimeout(()=>{if(!this.appCheck){const o=this.A.getImmediate({optional:!0});o?i(o):V("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then(e=>e?(ht(typeof e.token=="string"),this.R=e.token,new rm(e.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.appCheck.removeTokenListener(this.o)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function im(n){const t=typeof self<"u"&&(self.crypto||self.msCrypto),e=new Uint8Array(n);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let r=0;r<n;r++)e[r]=Math.floor(256*Math.random());return e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wc{static newId(){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=Math.floor(256/t.length)*t.length;let r="";for(;r.length<20;){const i=im(40);for(let o=0;o<i.length;++o)r.length<20&&i[o]<e&&(r+=t.charAt(i[o]%t.length))}return r}}function tt(n,t){return n<t?-1:n>t?1:0}function tn(n,t,e){return n.length===t.length&&n.every((r,i)=>e(r,t[i]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pt{constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new L(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new L(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<-62135596800)throw new L(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new L(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}static now(){return pt.fromMillis(Date.now())}static fromDate(t){return pt.fromMillis(t.getTime())}static fromMillis(t){const e=Math.floor(t/1e3),r=Math.floor(1e6*(t-1e3*e));return new pt(e,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(t){return this.seconds===t.seconds?tt(this.nanoseconds,t.nanoseconds):tt(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const t=this.seconds- -62135596800;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class st{constructor(t){this.timestamp=t}static fromTimestamp(t){return new st(t)}static min(){return new st(new pt(0,0))}static max(){return new st(new pt(253402300799,999999999))}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qn{constructor(t,e,r){e===void 0?e=0:e>t.length&&K(),r===void 0?r=t.length-e:r>t.length-e&&K(),this.segments=t,this.offset=e,this.len=r}get length(){return this.len}isEqual(t){return qn.comparator(this,t)===0}child(t){const e=this.segments.slice(this.offset,this.limit());return t instanceof qn?t.forEach(r=>{e.push(r)}):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,r=this.limit();e<r;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){const r=Math.min(t.length,e.length);for(let i=0;i<r;i++){const o=t.get(i),c=e.get(i);if(o<c)return-1;if(o>c)return 1}return t.length<e.length?-1:t.length>e.length?1:0}}class ot extends qn{construct(t,e,r){return new ot(t,e,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){const e=[];for(const r of t){if(r.indexOf("//")>=0)throw new L(C.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);e.push(...r.split("/").filter(i=>i.length>0))}return new ot(e)}static emptyPath(){return new ot([])}}const om=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class vt extends qn{construct(t,e,r){return new vt(t,e,r)}static isValidIdentifier(t){return om.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),vt.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new vt(["__name__"])}static fromServerFormat(t){const e=[];let r="",i=0;const o=()=>{if(r.length===0)throw new L(C.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);e.push(r),r=""};let c=!1;for(;i<t.length;){const u=t[i];if(u==="\\"){if(i+1===t.length)throw new L(C.INVALID_ARGUMENT,"Path has trailing escape character: "+t);const h=t[i+1];if(h!=="\\"&&h!=="."&&h!=="`")throw new L(C.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);r+=h,i+=2}else u==="`"?(c=!c,i++):u!=="."||c?(r+=u,i++):(o(),i++)}if(o(),c)throw new L(C.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new vt(e)}static emptyPath(){return new vt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z{constructor(t){this.path=t}static fromPath(t){return new z(ot.fromString(t))}static fromName(t){return new z(ot.fromString(t).popFirst(5))}static empty(){return new z(ot.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&ot.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return ot.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new z(new ot(t.slice()))}}function am(n,t){const e=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=st.fromTimestamp(r===1e9?new pt(e+1,0):new pt(e,r));return new ve(i,z.empty(),t)}function cm(n){return new ve(n.readTime,n.key,-1)}class ve{constructor(t,e,r){this.readTime=t,this.documentKey=e,this.largestBatchId=r}static min(){return new ve(st.min(),z.empty(),-1)}static max(){return new ve(st.max(),z.empty(),-1)}}function lm(n,t){let e=n.readTime.compareTo(t.readTime);return e!==0?e:(e=z.comparator(n.documentKey,t.documentKey),e!==0?e:tt(n.largestBatchId,t.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const um="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class hm{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(t=>t())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qc(n){if(n.code!==C.FAILED_PRECONDITION||n.message!==um)throw n;V("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t(e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)},e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)})}catch(t){return this.next(void 0,t)}next(t,e){return this.callbackAttached&&K(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(e,this.error):this.wrapSuccess(t,this.result):new R((r,i)=>{this.nextCallback=o=>{this.wrapSuccess(t,o).next(r,i)},this.catchCallback=o=>{this.wrapFailure(e,o).next(r,i)}})}toPromise(){return new Promise((t,e)=>{this.next(t,e)})}wrapUserFunction(t){try{const e=t();return e instanceof R?e:R.resolve(e)}catch(e){return R.reject(e)}}wrapSuccess(t,e){return t?this.wrapUserFunction(()=>t(e)):R.resolve(e)}wrapFailure(t,e){return t?this.wrapUserFunction(()=>t(e)):R.reject(e)}static resolve(t){return new R((e,r)=>{e(t)})}static reject(t){return new R((e,r)=>{r(t)})}static waitFor(t){return new R((e,r)=>{let i=0,o=0,c=!1;t.forEach(u=>{++i,u.next(()=>{++o,c&&o===i&&e()},h=>r(h))}),c=!0,o===i&&e()})}static or(t){let e=R.resolve(!1);for(const r of t)e=e.next(i=>i?R.resolve(i):r());return e}static forEach(t,e){const r=[];return t.forEach((i,o)=>{r.push(e.call(this,i,o))}),this.waitFor(r)}static mapArray(t,e){return new R((r,i)=>{const o=t.length,c=new Array(o);let u=0;for(let h=0;h<o;h++){const f=h;e(t[f]).next(w=>{c[f]=w,++u,u===o&&r(c)},w=>i(w))}})}static doWhile(t,e){return new R((r,i)=>{const o=()=>{t()===!0?e().next(()=>{o()},i):r()};o()})}}function dm(n){const t=n.match(/Android ([\d.]+)/i),e=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(e)}function ss(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xc{constructor(t,e){this.previousValue=t,e&&(e.sequenceNumberHandler=r=>this.ie(r),this.se=r=>e.writeSequenceNumber(r))}ie(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){const t=++this.previousValue;return this.se&&this.se(t),t}}Xc.oe=-1;function Ni(n){return n==null}function zr(n){return n===0&&1/n==-1/0}function fm(n){return typeof n=="number"&&Number.isInteger(n)&&!zr(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _a(n){let t=0;for(const e in n)Object.prototype.hasOwnProperty.call(n,e)&&t++;return t}function tr(n,t){for(const e in n)Object.prototype.hasOwnProperty.call(n,e)&&t(e,n[e])}function Yc(n){for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ft{constructor(t,e){this.comparator=t,this.root=e||yt.EMPTY}insert(t,e){return new Ft(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,yt.BLACK,null,null))}remove(t){return new Ft(this.comparator,this.root.remove(t,this.comparator).copy(null,null,yt.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){const r=this.comparator(t,e.key);if(r===0)return e.value;r<0?e=e.left:r>0&&(e=e.right)}return null}indexOf(t){let e=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(t,r.key);if(i===0)return e+r.left.size;i<0?r=r.left:(e+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((e,r)=>(t(e,r),!1))}toString(){const t=[];return this.inorderTraversal((e,r)=>(t.push(`${e}:${r}`),!1)),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new br(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new br(this.root,t,this.comparator,!1)}getReverseIterator(){return new br(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new br(this.root,t,this.comparator,!0)}}class br{constructor(t,e,r,i){this.isReverse=i,this.nodeStack=[];let o=1;for(;!t.isEmpty();)if(o=e?r(t.key,e):1,e&&i&&(o*=-1),o<0)t=this.isReverse?t.left:t.right;else{if(o===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop();const e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}}class yt{constructor(t,e,r,i,o){this.key=t,this.value=e,this.color=r??yt.RED,this.left=i??yt.EMPTY,this.right=o??yt.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,r,i,o){return new yt(t??this.key,e??this.value,r??this.color,i??this.left,o??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,r){let i=this;const o=r(t,i.key);return i=o<0?i.copy(null,null,null,i.left.insert(t,e,r),null):o===0?i.copy(null,e,null,null,null):i.copy(null,null,null,null,i.right.insert(t,e,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return yt.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let r,i=this;if(e(t,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(t,e),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),e(t,i.key)===0){if(i.right.isEmpty())return yt.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(t,e))}return i.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){const t=this.copy(null,null,yt.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){const t=this.copy(null,null,yt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){const t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){const t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw K();const t=this.left.check();if(t!==this.right.check())throw K();return t+(this.isRed()?0:1)}}yt.EMPTY=null,yt.RED=!0,yt.BLACK=!1;yt.EMPTY=new class{constructor(){this.size=0}get key(){throw K()}get value(){throw K()}get color(){throw K()}get left(){throw K()}get right(){throw K()}copy(t,e,r,i,o){return this}insert(t,e,r){return new yt(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class St{constructor(t){this.comparator=t,this.data=new Ft(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((e,r)=>(t(e),!1))}forEachInRange(t,e){const r=this.data.getIteratorFrom(t[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,t[1])>=0)return;e(i.key)}}forEachWhile(t,e){let r;for(r=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();r.hasNext();)if(!t(r.getNext().key))return}firstAfterOrEqual(t){const e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new va(this.data.getIterator())}getIteratorFrom(t){return new va(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach(r=>{e=e.add(r)}),e}isEqual(t){if(!(t instanceof St)||this.size!==t.size)return!1;const e=this.data.getIterator(),r=t.data.getIterator();for(;e.hasNext();){const i=e.getNext().key,o=r.getNext().key;if(this.comparator(i,o)!==0)return!1}return!0}toArray(){const t=[];return this.forEach(e=>{t.push(e)}),t}toString(){const t=[];return this.forEach(e=>t.push(e)),"SortedSet("+t.toString()+")"}copy(t){const e=new St(this.comparator);return e.data=t,e}}class va{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qt{constructor(t){this.fields=t,t.sort(vt.comparator)}static empty(){return new Qt([])}unionWith(t){let e=new St(vt.comparator);for(const r of this.fields)e=e.add(r);for(const r of t)e=e.add(r);return new Qt(e.toArray())}covers(t){for(const e of this.fields)if(e.isPrefixOf(t))return!0;return!1}isEqual(t){return tn(this.fields,t.fields,(e,r)=>e.isEqual(r))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mm extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zt{constructor(t){this.binaryString=t}static fromBase64String(t){const e=function(i){try{return atob(i)}catch(o){throw typeof DOMException<"u"&&o instanceof DOMException?new mm("Invalid base64 string: "+o):o}}(t);return new Zt(e)}static fromUint8Array(t){const e=function(i){let o="";for(let c=0;c<i.length;++c)o+=String.fromCharCode(i[c]);return o}(t);return new Zt(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(e){return btoa(e)}(this.binaryString)}toUint8Array(){return function(e){const r=new Uint8Array(e.length);for(let i=0;i<e.length;i++)r[i]=e.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return tt(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}}Zt.EMPTY_BYTE_STRING=new Zt("");const pm=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ue(n){if(ht(!!n),typeof n=="string"){let t=0;const e=pm.exec(n);if(ht(!!e),e[1]){let i=e[1];i=(i+"000000000").substr(0,9),t=Number(i)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:t}}return{seconds:_t(n.seconds),nanos:_t(n.nanos)}}function _t(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function zn(n){return typeof n=="string"?Zt.fromBase64String(n):Zt.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ki(n){var t,e;return((e=(((t=n==null?void 0:n.mapValue)===null||t===void 0?void 0:t.fields)||{}).__type__)===null||e===void 0?void 0:e.stringValue)==="server_timestamp"}function Jc(n){const t=n.mapValue.fields.__previous_value__;return ki(t)?Jc(t):t}function Gr(n){const t=Ue(n.mapValue.fields.__local_write_time__.timestampValue);return new pt(t.seconds,t.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gm{constructor(t,e,r,i,o,c,u,h,f){this.databaseId=t,this.appId=e,this.persistenceKey=r,this.host=i,this.ssl=o,this.forceLongPolling=c,this.autoDetectLongPolling=u,this.longPollingOptions=h,this.useFetchStreams=f}}class Hr{constructor(t,e){this.projectId=t,this.database=e||"(default)"}static empty(){return new Hr("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(t){return t instanceof Hr&&t.projectId===this.projectId&&t.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ar={mapValue:{fields:{__type__:{stringValue:"__max__"}}}};function en(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?ki(n)?4:_m(n)?9007199254740991:ym(n)?10:11:K()}function te(n,t){if(n===t)return!0;const e=en(n);if(e!==en(t))return!1;switch(e){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===t.booleanValue;case 4:return Gr(n).isEqual(Gr(t));case 3:return function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;const c=Ue(i.timestampValue),u=Ue(o.timestampValue);return c.seconds===u.seconds&&c.nanos===u.nanos}(n,t);case 5:return n.stringValue===t.stringValue;case 6:return function(i,o){return zn(i.bytesValue).isEqual(zn(o.bytesValue))}(n,t);case 7:return n.referenceValue===t.referenceValue;case 8:return function(i,o){return _t(i.geoPointValue.latitude)===_t(o.geoPointValue.latitude)&&_t(i.geoPointValue.longitude)===_t(o.geoPointValue.longitude)}(n,t);case 2:return function(i,o){if("integerValue"in i&&"integerValue"in o)return _t(i.integerValue)===_t(o.integerValue);if("doubleValue"in i&&"doubleValue"in o){const c=_t(i.doubleValue),u=_t(o.doubleValue);return c===u?zr(c)===zr(u):isNaN(c)&&isNaN(u)}return!1}(n,t);case 9:return tn(n.arrayValue.values||[],t.arrayValue.values||[],te);case 10:case 11:return function(i,o){const c=i.mapValue.fields||{},u=o.mapValue.fields||{};if(_a(c)!==_a(u))return!1;for(const h in c)if(c.hasOwnProperty(h)&&(u[h]===void 0||!te(c[h],u[h])))return!1;return!0}(n,t);default:return K()}}function Gn(n,t){return(n.values||[]).find(e=>te(e,t))!==void 0}function nn(n,t){if(n===t)return 0;const e=en(n),r=en(t);if(e!==r)return tt(e,r);switch(e){case 0:case 9007199254740991:return 0;case 1:return tt(n.booleanValue,t.booleanValue);case 2:return function(o,c){const u=_t(o.integerValue||o.doubleValue),h=_t(c.integerValue||c.doubleValue);return u<h?-1:u>h?1:u===h?0:isNaN(u)?isNaN(h)?0:-1:1}(n,t);case 3:return wa(n.timestampValue,t.timestampValue);case 4:return wa(Gr(n),Gr(t));case 5:return tt(n.stringValue,t.stringValue);case 6:return function(o,c){const u=zn(o),h=zn(c);return u.compareTo(h)}(n.bytesValue,t.bytesValue);case 7:return function(o,c){const u=o.split("/"),h=c.split("/");for(let f=0;f<u.length&&f<h.length;f++){const w=tt(u[f],h[f]);if(w!==0)return w}return tt(u.length,h.length)}(n.referenceValue,t.referenceValue);case 8:return function(o,c){const u=tt(_t(o.latitude),_t(c.latitude));return u!==0?u:tt(_t(o.longitude),_t(c.longitude))}(n.geoPointValue,t.geoPointValue);case 9:return Ea(n.arrayValue,t.arrayValue);case 10:return function(o,c){var u,h,f,w;const b=o.fields||{},x=c.fields||{},S=(u=b.value)===null||u===void 0?void 0:u.arrayValue,P=(h=x.value)===null||h===void 0?void 0:h.arrayValue,k=tt(((f=S==null?void 0:S.values)===null||f===void 0?void 0:f.length)||0,((w=P==null?void 0:P.values)===null||w===void 0?void 0:w.length)||0);return k!==0?k:Ea(S,P)}(n.mapValue,t.mapValue);case 11:return function(o,c){if(o===Ar.mapValue&&c===Ar.mapValue)return 0;if(o===Ar.mapValue)return 1;if(c===Ar.mapValue)return-1;const u=o.fields||{},h=Object.keys(u),f=c.fields||{},w=Object.keys(f);h.sort(),w.sort();for(let b=0;b<h.length&&b<w.length;++b){const x=tt(h[b],w[b]);if(x!==0)return x;const S=nn(u[h[b]],f[w[b]]);if(S!==0)return S}return tt(h.length,w.length)}(n.mapValue,t.mapValue);default:throw K()}}function wa(n,t){if(typeof n=="string"&&typeof t=="string"&&n.length===t.length)return tt(n,t);const e=Ue(n),r=Ue(t),i=tt(e.seconds,r.seconds);return i!==0?i:tt(e.nanos,r.nanos)}function Ea(n,t){const e=n.values||[],r=t.values||[];for(let i=0;i<e.length&&i<r.length;++i){const o=nn(e[i],r[i]);if(o)return o}return tt(e.length,r.length)}function rn(n){return ai(n)}function ai(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(e){const r=Ue(e);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(e){return zn(e).toBase64()}(n.bytesValue):"referenceValue"in n?function(e){return z.fromName(e).toString()}(n.referenceValue):"geoPointValue"in n?function(e){return`geo(${e.latitude},${e.longitude})`}(n.geoPointValue):"arrayValue"in n?function(e){let r="[",i=!0;for(const o of e.values||[])i?i=!1:r+=",",r+=ai(o);return r+"]"}(n.arrayValue):"mapValue"in n?function(e){const r=Object.keys(e.fields||{}).sort();let i="{",o=!0;for(const c of r)o?o=!1:i+=",",i+=`${c}:${ai(e.fields[c])}`;return i+"}"}(n.mapValue):K()}function ci(n){return!!n&&"integerValue"in n}function Di(n){return!!n&&"arrayValue"in n}function Nr(n){return!!n&&"mapValue"in n}function ym(n){var t,e;return((e=(((t=n==null?void 0:n.mapValue)===null||t===void 0?void 0:t.fields)||{}).__type__)===null||e===void 0?void 0:e.stringValue)==="__vector__"}function Fn(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const t={mapValue:{fields:{}}};return tr(n.mapValue.fields,(e,r)=>t.mapValue.fields[e]=Fn(r)),t}if(n.arrayValue){const t={arrayValue:{values:[]}};for(let e=0;e<(n.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=Fn(n.arrayValue.values[e]);return t}return Object.assign({},n)}function _m(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wt{constructor(t){this.value=t}static empty(){return new Wt({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let r=0;r<t.length-1;++r)if(e=(e.mapValue.fields||{})[t.get(r)],!Nr(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=Fn(e)}setAll(t){let e=vt.emptyPath(),r={},i=[];t.forEach((c,u)=>{if(!e.isImmediateParentOf(u)){const h=this.getFieldsMap(e);this.applyChanges(h,r,i),r={},i=[],e=u.popLast()}c?r[u.lastSegment()]=Fn(c):i.push(u.lastSegment())});const o=this.getFieldsMap(e);this.applyChanges(o,r,i)}delete(t){const e=this.field(t.popLast());Nr(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return te(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let r=0;r<t.length;++r){let i=e.mapValue.fields[t.get(r)];Nr(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},e.mapValue.fields[t.get(r)]=i),e=i}return e.mapValue.fields}applyChanges(t,e,r){tr(e,(i,o)=>t[i]=o);for(const i of r)delete t[i]}clone(){return new Wt(Fn(this.value))}}function Zc(n){const t=[];return tr(n.fields,(e,r)=>{const i=new vt([e]);if(Nr(r)){const o=Zc(r.mapValue).fields;if(o.length===0)t.push(i);else for(const c of o)t.push(i.child(c))}else t.push(i)}),new Qt(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kt{constructor(t,e,r,i,o,c,u){this.key=t,this.documentType=e,this.version=r,this.readTime=i,this.createTime=o,this.data=c,this.documentState=u}static newInvalidDocument(t){return new Kt(t,0,st.min(),st.min(),st.min(),Wt.empty(),0)}static newFoundDocument(t,e,r,i){return new Kt(t,1,e,st.min(),r,i,0)}static newNoDocument(t,e){return new Kt(t,2,e,st.min(),st.min(),Wt.empty(),0)}static newUnknownDocument(t,e){return new Kt(t,3,e,st.min(),st.min(),Wt.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(st.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=Wt.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=Wt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=st.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof Kt&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new Kt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kr{constructor(t,e){this.position=t,this.inclusive=e}}function Ia(n,t,e){let r=0;for(let i=0;i<n.position.length;i++){const o=t[i],c=n.position[i];if(o.field.isKeyField()?r=z.comparator(z.fromName(c.referenceValue),e.key):r=nn(c,e.data.field(o.field)),o.dir==="desc"&&(r*=-1),r!==0)break}return r}function Ta(n,t){if(n===null)return t===null;if(t===null||n.inclusive!==t.inclusive||n.position.length!==t.position.length)return!1;for(let e=0;e<n.position.length;e++)if(!te(n.position[e],t.position[e]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wr{constructor(t,e="asc"){this.field=t,this.dir=e}}function vm(n,t){return n.dir===t.dir&&n.field.isEqual(t.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tl{}class mt extends tl{constructor(t,e,r){super(),this.field=t,this.op=e,this.value=r}static create(t,e,r){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,r):new Em(t,e,r):e==="array-contains"?new bm(t,r):e==="in"?new Am(t,r):e==="not-in"?new xm(t,r):e==="array-contains-any"?new Sm(t,r):new mt(t,e,r)}static createKeyFieldInFilter(t,e,r){return e==="in"?new Im(t,r):new Tm(t,r)}matches(t){const e=t.data.field(this.field);return this.op==="!="?e!==null&&this.matchesComparison(nn(e,this.value)):e!==null&&en(this.value)===en(e)&&this.matchesComparison(nn(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return K()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class we extends tl{constructor(t,e){super(),this.filters=t,this.op=e,this.ae=null}static create(t,e){return new we(t,e)}matches(t){return el(this)?this.filters.find(e=>!e.matches(t))===void 0:this.filters.find(e=>e.matches(t))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((t,e)=>t.concat(e.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function el(n){return n.op==="and"}function nl(n){return wm(n)&&el(n)}function wm(n){for(const t of n.filters)if(t instanceof we)return!1;return!0}function li(n){if(n instanceof mt)return n.field.canonicalString()+n.op.toString()+rn(n.value);if(nl(n))return n.filters.map(t=>li(t)).join(",");{const t=n.filters.map(e=>li(e)).join(",");return`${n.op}(${t})`}}function rl(n,t){return n instanceof mt?function(r,i){return i instanceof mt&&r.op===i.op&&r.field.isEqual(i.field)&&te(r.value,i.value)}(n,t):n instanceof we?function(r,i){return i instanceof we&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((o,c,u)=>o&&rl(c,i.filters[u]),!0):!1}(n,t):void K()}function sl(n){return n instanceof mt?function(e){return`${e.field.canonicalString()} ${e.op} ${rn(e.value)}`}(n):n instanceof we?function(e){return e.op.toString()+" {"+e.getFilters().map(sl).join(" ,")+"}"}(n):"Filter"}class Em extends mt{constructor(t,e,r){super(t,e,r),this.key=z.fromName(r.referenceValue)}matches(t){const e=z.comparator(t.key,this.key);return this.matchesComparison(e)}}class Im extends mt{constructor(t,e){super(t,"in",e),this.keys=il("in",e)}matches(t){return this.keys.some(e=>e.isEqual(t.key))}}class Tm extends mt{constructor(t,e){super(t,"not-in",e),this.keys=il("not-in",e)}matches(t){return!this.keys.some(e=>e.isEqual(t.key))}}function il(n,t){var e;return(((e=t.arrayValue)===null||e===void 0?void 0:e.values)||[]).map(r=>z.fromName(r.referenceValue))}class bm extends mt{constructor(t,e){super(t,"array-contains",e)}matches(t){const e=t.data.field(this.field);return Di(e)&&Gn(e.arrayValue,this.value)}}class Am extends mt{constructor(t,e){super(t,"in",e)}matches(t){const e=t.data.field(this.field);return e!==null&&Gn(this.value.arrayValue,e)}}class xm extends mt{constructor(t,e){super(t,"not-in",e)}matches(t){if(Gn(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const e=t.data.field(this.field);return e!==null&&!Gn(this.value.arrayValue,e)}}class Sm extends mt{constructor(t,e){super(t,"array-contains-any",e)}matches(t){const e=t.data.field(this.field);return!(!Di(e)||!e.arrayValue.values)&&e.arrayValue.values.some(r=>Gn(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rm{constructor(t,e=null,r=[],i=[],o=null,c=null,u=null){this.path=t,this.collectionGroup=e,this.orderBy=r,this.filters=i,this.limit=o,this.startAt=c,this.endAt=u,this.ue=null}}function ba(n,t=null,e=[],r=[],i=null,o=null,c=null){return new Rm(n,t,e,r,i,o,c)}function Vi(n){const t=et(n);if(t.ue===null){let e=t.path.canonicalString();t.collectionGroup!==null&&(e+="|cg:"+t.collectionGroup),e+="|f:",e+=t.filters.map(r=>li(r)).join(","),e+="|ob:",e+=t.orderBy.map(r=>function(o){return o.field.canonicalString()+o.dir}(r)).join(","),Ni(t.limit)||(e+="|l:",e+=t.limit),t.startAt&&(e+="|lb:",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map(r=>rn(r)).join(",")),t.endAt&&(e+="|ub:",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map(r=>rn(r)).join(",")),t.ue=e}return t.ue}function Oi(n,t){if(n.limit!==t.limit||n.orderBy.length!==t.orderBy.length)return!1;for(let e=0;e<n.orderBy.length;e++)if(!vm(n.orderBy[e],t.orderBy[e]))return!1;if(n.filters.length!==t.filters.length)return!1;for(let e=0;e<n.filters.length;e++)if(!rl(n.filters[e],t.filters[e]))return!1;return n.collectionGroup===t.collectionGroup&&!!n.path.isEqual(t.path)&&!!Ta(n.startAt,t.startAt)&&Ta(n.endAt,t.endAt)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class is{constructor(t,e=null,r=[],i=[],o=null,c="F",u=null,h=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=r,this.filters=i,this.limit=o,this.limitType=c,this.startAt=u,this.endAt=h,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function Cm(n,t,e,r,i,o,c,u){return new is(n,t,e,r,i,o,c,u)}function Pm(n){return new is(n)}function Aa(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Nm(n){return n.collectionGroup!==null}function Mn(n){const t=et(n);if(t.ce===null){t.ce=[];const e=new Set;for(const o of t.explicitOrderBy)t.ce.push(o),e.add(o.field.canonicalString());const r=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(c){let u=new St(vt.comparator);return c.filters.forEach(h=>{h.getFlattenedFilters().forEach(f=>{f.isInequality()&&(u=u.add(f.field))})}),u})(t).forEach(o=>{e.has(o.canonicalString())||o.isKeyField()||t.ce.push(new Wr(o,r))}),e.has(vt.keyField().canonicalString())||t.ce.push(new Wr(vt.keyField(),r))}return t.ce}function Ve(n){const t=et(n);return t.le||(t.le=km(t,Mn(n))),t.le}function km(n,t){if(n.limitType==="F")return ba(n.path,n.collectionGroup,t,n.filters,n.limit,n.startAt,n.endAt);{t=t.map(i=>{const o=i.dir==="desc"?"asc":"desc";return new Wr(i.field,o)});const e=n.endAt?new Kr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Kr(n.startAt.position,n.startAt.inclusive):null;return ba(n.path,n.collectionGroup,t,n.filters,n.limit,e,r)}}function ui(n,t,e){return new is(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),t,e,n.startAt,n.endAt)}function ol(n,t){return Oi(Ve(n),Ve(t))&&n.limitType===t.limitType}function al(n){return`${Vi(Ve(n))}|lt:${n.limitType}`}function kn(n){return`Query(target=${function(e){let r=e.path.canonicalString();return e.collectionGroup!==null&&(r+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(r+=`, filters: [${e.filters.map(i=>sl(i)).join(", ")}]`),Ni(e.limit)||(r+=", limit: "+e.limit),e.orderBy.length>0&&(r+=`, orderBy: [${e.orderBy.map(i=>function(c){return`${c.field.canonicalString()} (${c.dir})`}(i)).join(", ")}]`),e.startAt&&(r+=", startAt: ",r+=e.startAt.inclusive?"b:":"a:",r+=e.startAt.position.map(i=>rn(i)).join(",")),e.endAt&&(r+=", endAt: ",r+=e.endAt.inclusive?"a:":"b:",r+=e.endAt.position.map(i=>rn(i)).join(",")),`Target(${r})`}(Ve(n))}; limitType=${n.limitType})`}function Fi(n,t){return t.isFoundDocument()&&function(r,i){const o=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(o):z.isDocumentKey(r.path)?r.path.isEqual(o):r.path.isImmediateParentOf(o)}(n,t)&&function(r,i){for(const o of Mn(r))if(!o.field.isKeyField()&&i.data.field(o.field)===null)return!1;return!0}(n,t)&&function(r,i){for(const o of r.filters)if(!o.matches(i))return!1;return!0}(n,t)&&function(r,i){return!(r.startAt&&!function(c,u,h){const f=Ia(c,u,h);return c.inclusive?f<=0:f<0}(r.startAt,Mn(r),i)||r.endAt&&!function(c,u,h){const f=Ia(c,u,h);return c.inclusive?f>=0:f>0}(r.endAt,Mn(r),i))}(n,t)}function Dm(n){return(t,e)=>{let r=!1;for(const i of Mn(n)){const o=Vm(i,t,e);if(o!==0)return o;r=r||i.field.isKeyField()}return 0}}function Vm(n,t,e){const r=n.field.isKeyField()?z.comparator(t.key,e.key):function(o,c,u){const h=c.data.field(o),f=u.data.field(o);return h!==null&&f!==null?nn(h,f):K()}(n.field,t,e);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return K()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dn{constructor(t,e){this.mapKeyFn=t,this.equalsFn=e,this.inner={},this.innerSize=0}get(t){const e=this.mapKeyFn(t),r=this.inner[e];if(r!==void 0){for(const[i,o]of r)if(this.equalsFn(i,t))return o}}has(t){return this.get(t)!==void 0}set(t,e){const r=this.mapKeyFn(t),i=this.inner[r];if(i===void 0)return this.inner[r]=[[t,e]],void this.innerSize++;for(let o=0;o<i.length;o++)if(this.equalsFn(i[o][0],t))return void(i[o]=[t,e]);i.push([t,e]),this.innerSize++}delete(t){const e=this.mapKeyFn(t),r=this.inner[e];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],t))return r.length===1?delete this.inner[e]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(t){tr(this.inner,(e,r)=>{for(const[i,o]of r)t(i,o)})}isEmpty(){return Yc(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Om=new Ft(z.comparator);function Qr(){return Om}const cl=new Ft(z.comparator);function xr(...n){let t=cl;for(const e of n)t=t.insert(e.key,e);return t}function ll(n){let t=cl;return n.forEach((e,r)=>t=t.insert(e,r.overlayedDocument)),t}function Ne(){return jn()}function ul(){return jn()}function jn(){return new dn(n=>n.toString(),(n,t)=>n.isEqual(t))}const Fm=new Ft(z.comparator),Mm=new St(z.comparator);function xt(...n){let t=Mm;for(const e of n)t=t.add(e);return t}const jm=new St(tt);function Lm(){return jm}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mi(n,t){if(n.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:zr(t)?"-0":t}}function hl(n){return{integerValue:""+n}}function $m(n,t){return fm(t)?hl(t):Mi(n,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class os{constructor(){this._=void 0}}function Bm(n,t,e){return n instanceof Hn?function(i,o){const c={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return o&&ki(o)&&(o=Jc(o)),o&&(c.fields.__previous_value__=o),{mapValue:c}}(e,t):n instanceof Kn?fl(n,t):n instanceof Wn?ml(n,t):function(i,o){const c=dl(i,o),u=xa(c)+xa(i.Pe);return ci(c)&&ci(i.Pe)?hl(u):Mi(i.serializer,u)}(n,t)}function Um(n,t,e){return n instanceof Kn?fl(n,t):n instanceof Wn?ml(n,t):e}function dl(n,t){return n instanceof Xr?function(r){return ci(r)||function(o){return!!o&&"doubleValue"in o}(r)}(t)?t:{integerValue:0}:null}class Hn extends os{}class Kn extends os{constructor(t){super(),this.elements=t}}function fl(n,t){const e=pl(t);for(const r of n.elements)e.some(i=>te(i,r))||e.push(r);return{arrayValue:{values:e}}}class Wn extends os{constructor(t){super(),this.elements=t}}function ml(n,t){let e=pl(t);for(const r of n.elements)e=e.filter(i=>!te(i,r));return{arrayValue:{values:e}}}class Xr extends os{constructor(t,e){super(),this.serializer=t,this.Pe=e}}function xa(n){return _t(n.integerValue||n.doubleValue)}function pl(n){return Di(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qm{constructor(t,e){this.field=t,this.transform=e}}function zm(n,t){return n.field.isEqual(t.field)&&function(r,i){return r instanceof Kn&&i instanceof Kn||r instanceof Wn&&i instanceof Wn?tn(r.elements,i.elements,te):r instanceof Xr&&i instanceof Xr?te(r.Pe,i.Pe):r instanceof Hn&&i instanceof Hn}(n.transform,t.transform)}class Gm{constructor(t,e){this.version=t,this.transformResults=e}}class ae{constructor(t,e){this.updateTime=t,this.exists=e}static none(){return new ae}static exists(t){return new ae(void 0,t)}static updateTime(t){return new ae(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}}function kr(n,t){return n.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(n.updateTime):n.exists===void 0||n.exists===t.isFoundDocument()}class as{}function gl(n,t){if(!n.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return n.isNoDocument()?new _l(n.key,ae.none()):new er(n.key,n.data,ae.none());{const e=n.data,r=Wt.empty();let i=new St(vt.comparator);for(let o of t.fields)if(!i.has(o)){let c=e.field(o);c===null&&o.length>1&&(o=o.popLast(),c=e.field(o)),c===null?r.delete(o):r.set(o,c),i=i.add(o)}return new qe(n.key,r,new Qt(i.toArray()),ae.none())}}function Hm(n,t,e){n instanceof er?function(i,o,c){const u=i.value.clone(),h=Ra(i.fieldTransforms,o,c.transformResults);u.setAll(h),o.convertToFoundDocument(c.version,u).setHasCommittedMutations()}(n,t,e):n instanceof qe?function(i,o,c){if(!kr(i.precondition,o))return void o.convertToUnknownDocument(c.version);const u=Ra(i.fieldTransforms,o,c.transformResults),h=o.data;h.setAll(yl(i)),h.setAll(u),o.convertToFoundDocument(c.version,h).setHasCommittedMutations()}(n,t,e):function(i,o,c){o.convertToNoDocument(c.version).setHasCommittedMutations()}(0,t,e)}function Ln(n,t,e,r){return n instanceof er?function(o,c,u,h){if(!kr(o.precondition,c))return u;const f=o.value.clone(),w=Ca(o.fieldTransforms,h,c);return f.setAll(w),c.convertToFoundDocument(c.version,f).setHasLocalMutations(),null}(n,t,e,r):n instanceof qe?function(o,c,u,h){if(!kr(o.precondition,c))return u;const f=Ca(o.fieldTransforms,h,c),w=c.data;return w.setAll(yl(o)),w.setAll(f),c.convertToFoundDocument(c.version,w).setHasLocalMutations(),u===null?null:u.unionWith(o.fieldMask.fields).unionWith(o.fieldTransforms.map(b=>b.field))}(n,t,e,r):function(o,c,u){return kr(o.precondition,c)?(c.convertToNoDocument(c.version).setHasLocalMutations(),null):u}(n,t,e)}function Km(n,t){let e=null;for(const r of n.fieldTransforms){const i=t.data.field(r.field),o=dl(r.transform,i||null);o!=null&&(e===null&&(e=Wt.empty()),e.set(r.field,o))}return e||null}function Sa(n,t){return n.type===t.type&&!!n.key.isEqual(t.key)&&!!n.precondition.isEqual(t.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&tn(r,i,(o,c)=>zm(o,c))}(n.fieldTransforms,t.fieldTransforms)&&(n.type===0?n.value.isEqual(t.value):n.type!==1||n.data.isEqual(t.data)&&n.fieldMask.isEqual(t.fieldMask))}class er extends as{constructor(t,e,r,i=[]){super(),this.key=t,this.value=e,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class qe extends as{constructor(t,e,r,i,o=[]){super(),this.key=t,this.data=e,this.fieldMask=r,this.precondition=i,this.fieldTransforms=o,this.type=1}getFieldMask(){return this.fieldMask}}function yl(n){const t=new Map;return n.fieldMask.fields.forEach(e=>{if(!e.isEmpty()){const r=n.data.field(e);t.set(e,r)}}),t}function Ra(n,t,e){const r=new Map;ht(n.length===e.length);for(let i=0;i<e.length;i++){const o=n[i],c=o.transform,u=t.data.field(o.field);r.set(o.field,Um(c,u,e[i]))}return r}function Ca(n,t,e){const r=new Map;for(const i of n){const o=i.transform,c=e.data.field(i.field);r.set(i.field,Bm(o,c,t))}return r}class _l extends as{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Wm extends as{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qm{constructor(t,e,r,i){this.batchId=t,this.localWriteTime=e,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(t,e){const r=e.mutationResults;for(let i=0;i<this.mutations.length;i++){const o=this.mutations[i];o.key.isEqual(t.key)&&Hm(o,t,r[i])}}applyToLocalView(t,e){for(const r of this.baseMutations)r.key.isEqual(t.key)&&(e=Ln(r,t,e,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(t.key)&&(e=Ln(r,t,e,this.localWriteTime));return e}applyToLocalDocumentSet(t,e){const r=ul();return this.mutations.forEach(i=>{const o=t.get(i.key),c=o.overlayedDocument;let u=this.applyToLocalView(c,o.mutatedFields);u=e.has(i.key)?null:u;const h=gl(c,u);h!==null&&r.set(i.key,h),c.isValidDocument()||c.convertToNoDocument(st.min())}),r}keys(){return this.mutations.reduce((t,e)=>t.add(e.key),xt())}isEqual(t){return this.batchId===t.batchId&&tn(this.mutations,t.mutations,(e,r)=>Sa(e,r))&&tn(this.baseMutations,t.baseMutations,(e,r)=>Sa(e,r))}}class ji{constructor(t,e,r,i){this.batch=t,this.commitVersion=e,this.mutationResults=r,this.docVersions=i}static from(t,e,r){ht(t.mutations.length===r.length);let i=function(){return Fm}();const o=t.mutations;for(let c=0;c<o.length;c++)i=i.insert(o[c].key,r[c].version);return new ji(t,e,r,i)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xm{constructor(t,e){this.largestBatchId=t,this.mutation=e}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lt,Q;function Ym(n){switch(n){default:return K();case C.CANCELLED:case C.UNKNOWN:case C.DEADLINE_EXCEEDED:case C.RESOURCE_EXHAUSTED:case C.INTERNAL:case C.UNAVAILABLE:case C.UNAUTHENTICATED:return!1;case C.INVALID_ARGUMENT:case C.NOT_FOUND:case C.ALREADY_EXISTS:case C.PERMISSION_DENIED:case C.FAILED_PRECONDITION:case C.ABORTED:case C.OUT_OF_RANGE:case C.UNIMPLEMENTED:case C.DATA_LOSS:return!0}}function Jm(n){if(n===void 0)return Be("GRPC error has no .code"),C.UNKNOWN;switch(n){case lt.OK:return C.OK;case lt.CANCELLED:return C.CANCELLED;case lt.UNKNOWN:return C.UNKNOWN;case lt.DEADLINE_EXCEEDED:return C.DEADLINE_EXCEEDED;case lt.RESOURCE_EXHAUSTED:return C.RESOURCE_EXHAUSTED;case lt.INTERNAL:return C.INTERNAL;case lt.UNAVAILABLE:return C.UNAVAILABLE;case lt.UNAUTHENTICATED:return C.UNAUTHENTICATED;case lt.INVALID_ARGUMENT:return C.INVALID_ARGUMENT;case lt.NOT_FOUND:return C.NOT_FOUND;case lt.ALREADY_EXISTS:return C.ALREADY_EXISTS;case lt.PERMISSION_DENIED:return C.PERMISSION_DENIED;case lt.FAILED_PRECONDITION:return C.FAILED_PRECONDITION;case lt.ABORTED:return C.ABORTED;case lt.OUT_OF_RANGE:return C.OUT_OF_RANGE;case lt.UNIMPLEMENTED:return C.UNIMPLEMENTED;case lt.DATA_LOSS:return C.DATA_LOSS;default:return K()}}(Q=lt||(lt={}))[Q.OK=0]="OK",Q[Q.CANCELLED=1]="CANCELLED",Q[Q.UNKNOWN=2]="UNKNOWN",Q[Q.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Q[Q.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Q[Q.NOT_FOUND=5]="NOT_FOUND",Q[Q.ALREADY_EXISTS=6]="ALREADY_EXISTS",Q[Q.PERMISSION_DENIED=7]="PERMISSION_DENIED",Q[Q.UNAUTHENTICATED=16]="UNAUTHENTICATED",Q[Q.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Q[Q.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Q[Q.ABORTED=10]="ABORTED",Q[Q.OUT_OF_RANGE=11]="OUT_OF_RANGE",Q[Q.UNIMPLEMENTED=12]="UNIMPLEMENTED",Q[Q.INTERNAL=13]="INTERNAL",Q[Q.UNAVAILABLE=14]="UNAVAILABLE",Q[Q.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new $c([4294967295,4294967295],0);class Zm{constructor(t,e){this.databaseId=t,this.useProto3Json=e}}function hi(n,t){return n.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function tp(n,t){return n.useProto3Json?t.toBase64():t.toUint8Array()}function ep(n,t){return hi(n,t.toTimestamp())}function Ze(n){return ht(!!n),st.fromTimestamp(function(e){const r=Ue(e);return new pt(r.seconds,r.nanos)}(n))}function vl(n,t){return di(n,t).canonicalString()}function di(n,t){const e=function(i){return new ot(["projects",i.projectId,"databases",i.database])}(n).child("documents");return t===void 0?e:e.child(t)}function np(n){const t=ot.fromString(n);return ht(up(t)),t}function fi(n,t){return vl(n.databaseId,t.path)}function rp(n){const t=np(n);return t.length===4?ot.emptyPath():ip(t)}function sp(n){return new ot(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function ip(n){return ht(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function Pa(n,t,e){return{name:fi(n,t),fields:e.value.mapValue.fields}}function op(n,t){let e;if(t instanceof er)e={update:Pa(n,t.key,t.value)};else if(t instanceof _l)e={delete:fi(n,t.key)};else if(t instanceof qe)e={update:Pa(n,t.key,t.data),updateMask:lp(t.fieldMask)};else{if(!(t instanceof Wm))return K();e={verify:fi(n,t.key)}}return t.fieldTransforms.length>0&&(e.updateTransforms=t.fieldTransforms.map(r=>function(o,c){const u=c.transform;if(u instanceof Hn)return{fieldPath:c.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(u instanceof Kn)return{fieldPath:c.field.canonicalString(),appendMissingElements:{values:u.elements}};if(u instanceof Wn)return{fieldPath:c.field.canonicalString(),removeAllFromArray:{values:u.elements}};if(u instanceof Xr)return{fieldPath:c.field.canonicalString(),increment:u.Pe};throw K()}(0,r))),t.precondition.isNone||(e.currentDocument=function(i,o){return o.updateTime!==void 0?{updateTime:ep(i,o.updateTime)}:o.exists!==void 0?{exists:o.exists}:K()}(n,t.precondition)),e}function ap(n,t){return n&&n.length>0?(ht(t!==void 0),n.map(e=>function(i,o){let c=i.updateTime?Ze(i.updateTime):Ze(o);return c.isEqual(st.min())&&(c=Ze(o)),new Gm(c,i.transformResults||[])}(e,t))):[]}function cp(n){let t=rp(n.parent);const e=n.structuredQuery,r=e.from?e.from.length:0;let i=null;if(r>0){ht(r===1);const w=e.from[0];w.allDescendants?i=w.collectionId:t=t.child(w.collectionId)}let o=[];e.where&&(o=function(b){const x=wl(b);return x instanceof we&&nl(x)?x.getFilters():[x]}(e.where));let c=[];e.orderBy&&(c=function(b){return b.map(x=>function(P){return new Wr(Ye(P.field),function(D){switch(D){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(P.direction))}(x))}(e.orderBy));let u=null;e.limit&&(u=function(b){let x;return x=typeof b=="object"?b.value:b,Ni(x)?null:x}(e.limit));let h=null;e.startAt&&(h=function(b){const x=!!b.before,S=b.values||[];return new Kr(S,x)}(e.startAt));let f=null;return e.endAt&&(f=function(b){const x=!b.before,S=b.values||[];return new Kr(S,x)}(e.endAt)),Cm(t,i,c,o,u,"F",h,f)}function wl(n){return n.unaryFilter!==void 0?function(e){switch(e.unaryFilter.op){case"IS_NAN":const r=Ye(e.unaryFilter.field);return mt.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Ye(e.unaryFilter.field);return mt.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const o=Ye(e.unaryFilter.field);return mt.create(o,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const c=Ye(e.unaryFilter.field);return mt.create(c,"!=",{nullValue:"NULL_VALUE"});default:return K()}}(n):n.fieldFilter!==void 0?function(e){return mt.create(Ye(e.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return K()}}(e.fieldFilter.op),e.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(e){return we.create(e.compositeFilter.filters.map(r=>wl(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return K()}}(e.compositeFilter.op))}(n):K()}function Ye(n){return vt.fromServerFormat(n.fieldPath)}function lp(n){const t=[];return n.fields.forEach(e=>t.push(e.canonicalString())),{fieldPaths:t}}function up(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hp{constructor(t){this.ct=t}}function dp(n){const t=cp({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ui(t,t.limit,"L"):t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fp{constructor(){this.un=new mp}addToCollectionParentIndex(t,e){return this.un.add(e),R.resolve()}getCollectionParents(t,e){return R.resolve(this.un.getEntries(e))}addFieldIndex(t,e){return R.resolve()}deleteFieldIndex(t,e){return R.resolve()}deleteAllFieldIndexes(t){return R.resolve()}createTargetIndexes(t,e){return R.resolve()}getDocumentsMatchingTarget(t,e){return R.resolve(null)}getIndexType(t,e){return R.resolve(0)}getFieldIndexes(t,e){return R.resolve([])}getNextCollectionGroupToUpdate(t){return R.resolve(null)}getMinOffset(t,e){return R.resolve(ve.min())}getMinOffsetFromCollectionGroup(t,e){return R.resolve(ve.min())}updateCollectionGroup(t,e,r){return R.resolve()}updateIndexEntries(t,e){return R.resolve()}}class mp{constructor(){this.index={}}add(t){const e=t.lastSegment(),r=t.popLast(),i=this.index[e]||new St(ot.comparator),o=!i.has(r);return this.index[e]=i.add(r),o}has(t){const e=t.lastSegment(),r=t.popLast(),i=this.index[e];return i&&i.has(r)}getEntries(t){return(this.index[t]||new St(ot.comparator)).toArray()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sn{constructor(t){this.Ln=t}next(){return this.Ln+=2,this.Ln}static Bn(){return new sn(0)}static kn(){return new sn(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pp{constructor(){this.changes=new dn(t=>t.toString(),(t,e)=>t.isEqual(e)),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,e){this.assertNotApplied(),this.changes.set(t,Kt.newInvalidDocument(t).setReadTime(e))}getEntry(t,e){this.assertNotApplied();const r=this.changes.get(e);return r!==void 0?R.resolve(r):this.getFromCache(t,e)}getEntries(t,e){return this.getAllFromCache(t,e)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gp{constructor(t,e){this.overlayedDocument=t,this.mutatedFields=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yp{constructor(t,e,r,i){this.remoteDocumentCache=t,this.mutationQueue=e,this.documentOverlayCache=r,this.indexManager=i}getDocument(t,e){let r=null;return this.documentOverlayCache.getOverlay(t,e).next(i=>(r=i,this.remoteDocumentCache.getEntry(t,e))).next(i=>(r!==null&&Ln(r.mutation,i,Qt.empty(),pt.now()),i))}getDocuments(t,e){return this.remoteDocumentCache.getEntries(t,e).next(r=>this.getLocalViewOfDocuments(t,r,xt()).next(()=>r))}getLocalViewOfDocuments(t,e,r=xt()){const i=Ne();return this.populateOverlays(t,i,e).next(()=>this.computeViews(t,e,i,r).next(o=>{let c=xr();return o.forEach((u,h)=>{c=c.insert(u,h.overlayedDocument)}),c}))}getOverlayedDocuments(t,e){const r=Ne();return this.populateOverlays(t,r,e).next(()=>this.computeViews(t,e,r,xt()))}populateOverlays(t,e,r){const i=[];return r.forEach(o=>{e.has(o)||i.push(o)}),this.documentOverlayCache.getOverlays(t,i).next(o=>{o.forEach((c,u)=>{e.set(c,u)})})}computeViews(t,e,r,i){let o=Qr();const c=jn(),u=function(){return jn()}();return e.forEach((h,f)=>{const w=r.get(f.key);i.has(f.key)&&(w===void 0||w.mutation instanceof qe)?o=o.insert(f.key,f):w!==void 0?(c.set(f.key,w.mutation.getFieldMask()),Ln(w.mutation,f,w.mutation.getFieldMask(),pt.now())):c.set(f.key,Qt.empty())}),this.recalculateAndSaveOverlays(t,o).next(h=>(h.forEach((f,w)=>c.set(f,w)),e.forEach((f,w)=>{var b;return u.set(f,new gp(w,(b=c.get(f))!==null&&b!==void 0?b:null))}),u))}recalculateAndSaveOverlays(t,e){const r=jn();let i=new Ft((c,u)=>c-u),o=xt();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,e).next(c=>{for(const u of c)u.keys().forEach(h=>{const f=e.get(h);if(f===null)return;let w=r.get(h)||Qt.empty();w=u.applyToLocalView(f,w),r.set(h,w);const b=(i.get(u.batchId)||xt()).add(h);i=i.insert(u.batchId,b)})}).next(()=>{const c=[],u=i.getReverseIterator();for(;u.hasNext();){const h=u.getNext(),f=h.key,w=h.value,b=ul();w.forEach(x=>{if(!o.has(x)){const S=gl(e.get(x),r.get(x));S!==null&&b.set(x,S),o=o.add(x)}}),c.push(this.documentOverlayCache.saveOverlays(t,f,b))}return R.waitFor(c)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(t,e){return this.remoteDocumentCache.getEntries(t,e).next(r=>this.recalculateAndSaveOverlays(t,r))}getDocumentsMatchingQuery(t,e,r,i){return function(c){return z.isDocumentKey(c.path)&&c.collectionGroup===null&&c.filters.length===0}(e)?this.getDocumentsMatchingDocumentQuery(t,e.path):Nm(e)?this.getDocumentsMatchingCollectionGroupQuery(t,e,r,i):this.getDocumentsMatchingCollectionQuery(t,e,r,i)}getNextDocuments(t,e,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(t,e,r,i).next(o=>{const c=i-o.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,e,r.largestBatchId,i-o.size):R.resolve(Ne());let u=-1,h=o;return c.next(f=>R.forEach(f,(w,b)=>(u<b.largestBatchId&&(u=b.largestBatchId),o.get(w)?R.resolve():this.remoteDocumentCache.getEntry(t,w).next(x=>{h=h.insert(w,x)}))).next(()=>this.populateOverlays(t,f,o)).next(()=>this.computeViews(t,h,f,xt())).next(w=>({batchId:u,changes:ll(w)})))})}getDocumentsMatchingDocumentQuery(t,e){return this.getDocument(t,new z(e)).next(r=>{let i=xr();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(t,e,r,i){const o=e.collectionGroup;let c=xr();return this.indexManager.getCollectionParents(t,o).next(u=>R.forEach(u,h=>{const f=function(b,x){return new is(x,null,b.explicitOrderBy.slice(),b.filters.slice(),b.limit,b.limitType,b.startAt,b.endAt)}(e,h.child(o));return this.getDocumentsMatchingCollectionQuery(t,f,r,i).next(w=>{w.forEach((b,x)=>{c=c.insert(b,x)})})}).next(()=>c))}getDocumentsMatchingCollectionQuery(t,e,r,i){let o;return this.documentOverlayCache.getOverlaysForCollection(t,e.path,r.largestBatchId).next(c=>(o=c,this.remoteDocumentCache.getDocumentsMatchingQuery(t,e,r,o,i))).next(c=>{o.forEach((h,f)=>{const w=f.getKey();c.get(w)===null&&(c=c.insert(w,Kt.newInvalidDocument(w)))});let u=xr();return c.forEach((h,f)=>{const w=o.get(h);w!==void 0&&Ln(w.mutation,f,Qt.empty(),pt.now()),Fi(e,f)&&(u=u.insert(h,f))}),u})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _p{constructor(t){this.serializer=t,this.hr=new Map,this.Pr=new Map}getBundleMetadata(t,e){return R.resolve(this.hr.get(e))}saveBundleMetadata(t,e){return this.hr.set(e.id,function(i){return{id:i.id,version:i.version,createTime:Ze(i.createTime)}}(e)),R.resolve()}getNamedQuery(t,e){return R.resolve(this.Pr.get(e))}saveNamedQuery(t,e){return this.Pr.set(e.name,function(i){return{name:i.name,query:dp(i.bundledQuery),readTime:Ze(i.readTime)}}(e)),R.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vp{constructor(){this.overlays=new Ft(z.comparator),this.Ir=new Map}getOverlay(t,e){return R.resolve(this.overlays.get(e))}getOverlays(t,e){const r=Ne();return R.forEach(e,i=>this.getOverlay(t,i).next(o=>{o!==null&&r.set(i,o)})).next(()=>r)}saveOverlays(t,e,r){return r.forEach((i,o)=>{this.ht(t,e,o)}),R.resolve()}removeOverlaysForBatchId(t,e,r){const i=this.Ir.get(r);return i!==void 0&&(i.forEach(o=>this.overlays=this.overlays.remove(o)),this.Ir.delete(r)),R.resolve()}getOverlaysForCollection(t,e,r){const i=Ne(),o=e.length+1,c=new z(e.child("")),u=this.overlays.getIteratorFrom(c);for(;u.hasNext();){const h=u.getNext().value,f=h.getKey();if(!e.isPrefixOf(f.path))break;f.path.length===o&&h.largestBatchId>r&&i.set(h.getKey(),h)}return R.resolve(i)}getOverlaysForCollectionGroup(t,e,r,i){let o=new Ft((f,w)=>f-w);const c=this.overlays.getIterator();for(;c.hasNext();){const f=c.getNext().value;if(f.getKey().getCollectionGroup()===e&&f.largestBatchId>r){let w=o.get(f.largestBatchId);w===null&&(w=Ne(),o=o.insert(f.largestBatchId,w)),w.set(f.getKey(),f)}}const u=Ne(),h=o.getIterator();for(;h.hasNext()&&(h.getNext().value.forEach((f,w)=>u.set(f,w)),!(u.size()>=i)););return R.resolve(u)}ht(t,e,r){const i=this.overlays.get(r.key);if(i!==null){const c=this.Ir.get(i.largestBatchId).delete(r.key);this.Ir.set(i.largestBatchId,c)}this.overlays=this.overlays.insert(r.key,new Xm(e,r));let o=this.Ir.get(e);o===void 0&&(o=xt(),this.Ir.set(e,o)),this.Ir.set(e,o.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wp{constructor(){this.sessionToken=Zt.EMPTY_BYTE_STRING}getSessionToken(t){return R.resolve(this.sessionToken)}setSessionToken(t,e){return this.sessionToken=e,R.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Li{constructor(){this.Tr=new St(dt.Er),this.dr=new St(dt.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(t,e){const r=new dt(t,e);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(t,e){t.forEach(r=>this.addReference(r,e))}removeReference(t,e){this.Vr(new dt(t,e))}mr(t,e){t.forEach(r=>this.removeReference(r,e))}gr(t){const e=new z(new ot([])),r=new dt(e,t),i=new dt(e,t+1),o=[];return this.dr.forEachInRange([r,i],c=>{this.Vr(c),o.push(c.key)}),o}pr(){this.Tr.forEach(t=>this.Vr(t))}Vr(t){this.Tr=this.Tr.delete(t),this.dr=this.dr.delete(t)}yr(t){const e=new z(new ot([])),r=new dt(e,t),i=new dt(e,t+1);let o=xt();return this.dr.forEachInRange([r,i],c=>{o=o.add(c.key)}),o}containsKey(t){const e=new dt(t,0),r=this.Tr.firstAfterOrEqual(e);return r!==null&&t.isEqual(r.key)}}class dt{constructor(t,e){this.key=t,this.wr=e}static Er(t,e){return z.comparator(t.key,e.key)||tt(t.wr,e.wr)}static Ar(t,e){return tt(t.wr,e.wr)||z.comparator(t.key,e.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ep{constructor(t,e){this.indexManager=t,this.referenceDelegate=e,this.mutationQueue=[],this.Sr=1,this.br=new St(dt.Er)}checkEmpty(t){return R.resolve(this.mutationQueue.length===0)}addMutationBatch(t,e,r,i){const o=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const c=new Qm(o,e,r,i);this.mutationQueue.push(c);for(const u of i)this.br=this.br.add(new dt(u.key,o)),this.indexManager.addToCollectionParentIndex(t,u.key.path.popLast());return R.resolve(c)}lookupMutationBatch(t,e){return R.resolve(this.Dr(e))}getNextMutationBatchAfterBatchId(t,e){const r=e+1,i=this.vr(r),o=i<0?0:i;return R.resolve(this.mutationQueue.length>o?this.mutationQueue[o]:null)}getHighestUnacknowledgedBatchId(){return R.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(t){return R.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,e){const r=new dt(e,0),i=new dt(e,Number.POSITIVE_INFINITY),o=[];return this.br.forEachInRange([r,i],c=>{const u=this.Dr(c.wr);o.push(u)}),R.resolve(o)}getAllMutationBatchesAffectingDocumentKeys(t,e){let r=new St(tt);return e.forEach(i=>{const o=new dt(i,0),c=new dt(i,Number.POSITIVE_INFINITY);this.br.forEachInRange([o,c],u=>{r=r.add(u.wr)})}),R.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(t,e){const r=e.path,i=r.length+1;let o=r;z.isDocumentKey(o)||(o=o.child(""));const c=new dt(new z(o),0);let u=new St(tt);return this.br.forEachWhile(h=>{const f=h.key.path;return!!r.isPrefixOf(f)&&(f.length===i&&(u=u.add(h.wr)),!0)},c),R.resolve(this.Cr(u))}Cr(t){const e=[];return t.forEach(r=>{const i=this.Dr(r);i!==null&&e.push(i)}),e}removeMutationBatch(t,e){ht(this.Fr(e.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return R.forEach(e.mutations,i=>{const o=new dt(i.key,e.batchId);return r=r.delete(o),this.referenceDelegate.markPotentiallyOrphaned(t,i.key)}).next(()=>{this.br=r})}On(t){}containsKey(t,e){const r=new dt(e,0),i=this.br.firstAfterOrEqual(r);return R.resolve(e.isEqual(i&&i.key))}performConsistencyCheck(t){return this.mutationQueue.length,R.resolve()}Fr(t,e){return this.vr(t)}vr(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}Dr(t){const e=this.vr(t);return e<0||e>=this.mutationQueue.length?null:this.mutationQueue[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ip{constructor(t){this.Mr=t,this.docs=function(){return new Ft(z.comparator)}(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,e){const r=e.key,i=this.docs.get(r),o=i?i.size:0,c=this.Mr(e);return this.docs=this.docs.insert(r,{document:e.mutableCopy(),size:c}),this.size+=c-o,this.indexManager.addToCollectionParentIndex(t,r.path.popLast())}removeEntry(t){const e=this.docs.get(t);e&&(this.docs=this.docs.remove(t),this.size-=e.size)}getEntry(t,e){const r=this.docs.get(e);return R.resolve(r?r.document.mutableCopy():Kt.newInvalidDocument(e))}getEntries(t,e){let r=Qr();return e.forEach(i=>{const o=this.docs.get(i);r=r.insert(i,o?o.document.mutableCopy():Kt.newInvalidDocument(i))}),R.resolve(r)}getDocumentsMatchingQuery(t,e,r,i){let o=Qr();const c=e.path,u=new z(c.child("")),h=this.docs.getIteratorFrom(u);for(;h.hasNext();){const{key:f,value:{document:w}}=h.getNext();if(!c.isPrefixOf(f.path))break;f.path.length>c.length+1||lm(cm(w),r)<=0||(i.has(w.key)||Fi(e,w))&&(o=o.insert(w.key,w.mutableCopy()))}return R.resolve(o)}getAllFromCollectionGroup(t,e,r,i){K()}Or(t,e){return R.forEach(this.docs,r=>e(r))}newChangeBuffer(t){return new Tp(this)}getSize(t){return R.resolve(this.size)}}class Tp extends pp{constructor(t){super(),this.cr=t}applyChanges(t){const e=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?e.push(this.cr.addEntry(t,i)):this.cr.removeEntry(r)}),R.waitFor(e)}getFromCache(t,e){return this.cr.getEntry(t,e)}getAllFromCache(t,e){return this.cr.getEntries(t,e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bp{constructor(t){this.persistence=t,this.Nr=new dn(e=>Vi(e),Oi),this.lastRemoteSnapshotVersion=st.min(),this.highestTargetId=0,this.Lr=0,this.Br=new Li,this.targetCount=0,this.kr=sn.Bn()}forEachTarget(t,e){return this.Nr.forEach((r,i)=>e(i)),R.resolve()}getLastRemoteSnapshotVersion(t){return R.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return R.resolve(this.Lr)}allocateTargetId(t){return this.highestTargetId=this.kr.next(),R.resolve(this.highestTargetId)}setTargetsMetadata(t,e,r){return r&&(this.lastRemoteSnapshotVersion=r),e>this.Lr&&(this.Lr=e),R.resolve()}Kn(t){this.Nr.set(t.target,t);const e=t.targetId;e>this.highestTargetId&&(this.kr=new sn(e),this.highestTargetId=e),t.sequenceNumber>this.Lr&&(this.Lr=t.sequenceNumber)}addTargetData(t,e){return this.Kn(e),this.targetCount+=1,R.resolve()}updateTargetData(t,e){return this.Kn(e),R.resolve()}removeTargetData(t,e){return this.Nr.delete(e.target),this.Br.gr(e.targetId),this.targetCount-=1,R.resolve()}removeTargets(t,e,r){let i=0;const o=[];return this.Nr.forEach((c,u)=>{u.sequenceNumber<=e&&r.get(u.targetId)===null&&(this.Nr.delete(c),o.push(this.removeMatchingKeysForTargetId(t,u.targetId)),i++)}),R.waitFor(o).next(()=>i)}getTargetCount(t){return R.resolve(this.targetCount)}getTargetData(t,e){const r=this.Nr.get(e)||null;return R.resolve(r)}addMatchingKeys(t,e,r){return this.Br.Rr(e,r),R.resolve()}removeMatchingKeys(t,e,r){this.Br.mr(e,r);const i=this.persistence.referenceDelegate,o=[];return i&&e.forEach(c=>{o.push(i.markPotentiallyOrphaned(t,c))}),R.waitFor(o)}removeMatchingKeysForTargetId(t,e){return this.Br.gr(e),R.resolve()}getMatchingKeysForTargetId(t,e){const r=this.Br.yr(e);return R.resolve(r)}containsKey(t,e){return R.resolve(this.Br.containsKey(e))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ap{constructor(t,e){this.qr={},this.overlays={},this.Qr=new Xc(0),this.Kr=!1,this.Kr=!0,this.$r=new wp,this.referenceDelegate=t(this),this.Ur=new bp(this),this.indexManager=new fp,this.remoteDocumentCache=function(i){return new Ip(i)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new hp(e),this.Gr=new _p(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let e=this.overlays[t.toKey()];return e||(e=new vp,this.overlays[t.toKey()]=e),e}getMutationQueue(t,e){let r=this.qr[t.toKey()];return r||(r=new Ep(e,this.referenceDelegate),this.qr[t.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(t,e,r){V("MemoryPersistence","Starting transaction:",t);const i=new xp(this.Qr.next());return this.referenceDelegate.zr(),r(i).next(o=>this.referenceDelegate.jr(i).next(()=>o)).toPromise().then(o=>(i.raiseOnCommittedEvent(),o))}Hr(t,e){return R.or(Object.values(this.qr).map(r=>()=>r.containsKey(t,e)))}}class xp extends hm{constructor(t){super(),this.currentSequenceNumber=t}}class $i{constructor(t){this.persistence=t,this.Jr=new Li,this.Yr=null}static Zr(t){return new $i(t)}get Xr(){if(this.Yr)return this.Yr;throw K()}addReference(t,e,r){return this.Jr.addReference(r,e),this.Xr.delete(r.toString()),R.resolve()}removeReference(t,e,r){return this.Jr.removeReference(r,e),this.Xr.add(r.toString()),R.resolve()}markPotentiallyOrphaned(t,e){return this.Xr.add(e.toString()),R.resolve()}removeTarget(t,e){this.Jr.gr(e.targetId).forEach(i=>this.Xr.add(i.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(t,e.targetId).next(i=>{i.forEach(o=>this.Xr.add(o.toString()))}).next(()=>r.removeTargetData(t,e))}zr(){this.Yr=new Set}jr(t){const e=this.persistence.getRemoteDocumentCache().newChangeBuffer();return R.forEach(this.Xr,r=>{const i=z.fromPath(r);return this.ei(t,i).next(o=>{o||e.removeEntry(i,st.min())})}).next(()=>(this.Yr=null,e.apply(t)))}updateLimboDocument(t,e){return this.ei(t,e).next(r=>{r?this.Xr.delete(e.toString()):this.Xr.add(e.toString())})}Wr(t){return 0}ei(t,e){return R.or([()=>R.resolve(this.Jr.containsKey(e)),()=>this.persistence.getTargetCache().containsKey(t,e),()=>this.persistence.Hr(t,e)])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bi{constructor(t,e,r,i){this.targetId=t,this.fromCache=e,this.$i=r,this.Ui=i}static Wi(t,e){let r=xt(),i=xt();for(const o of e.docChanges)switch(o.type){case 0:r=r.add(o.doc.key);break;case 1:i=i.add(o.doc.key)}return new Bi(t,e.fromCache,r,i)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sp{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rp{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return ph()?8:dm(dh())>0?6:4}()}initialize(t,e){this.Ji=t,this.indexManager=e,this.Gi=!0}getDocumentsMatchingQuery(t,e,r,i){const o={result:null};return this.Yi(t,e).next(c=>{o.result=c}).next(()=>{if(!o.result)return this.Zi(t,e,i,r).next(c=>{o.result=c})}).next(()=>{if(o.result)return;const c=new Sp;return this.Xi(t,e,c).next(u=>{if(o.result=u,this.zi)return this.es(t,e,c,u.size)})}).next(()=>o.result)}es(t,e,r,i){return r.documentReadCount<this.ji?(Nn()<=X.DEBUG&&V("QueryEngine","SDK will not create cache indexes for query:",kn(e),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),R.resolve()):(Nn()<=X.DEBUG&&V("QueryEngine","Query:",kn(e),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.Hi*i?(Nn()<=X.DEBUG&&V("QueryEngine","The SDK decides to create cache indexes for query:",kn(e),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,Ve(e))):R.resolve())}Yi(t,e){if(Aa(e))return R.resolve(null);let r=Ve(e);return this.indexManager.getIndexType(t,r).next(i=>i===0?null:(e.limit!==null&&i===1&&(e=ui(e,null,"F"),r=Ve(e)),this.indexManager.getDocumentsMatchingTarget(t,r).next(o=>{const c=xt(...o);return this.Ji.getDocuments(t,c).next(u=>this.indexManager.getMinOffset(t,r).next(h=>{const f=this.ts(e,u);return this.ns(e,f,c,h.readTime)?this.Yi(t,ui(e,null,"F")):this.rs(t,f,e,h)}))})))}Zi(t,e,r,i){return Aa(e)||i.isEqual(st.min())?R.resolve(null):this.Ji.getDocuments(t,r).next(o=>{const c=this.ts(e,o);return this.ns(e,c,r,i)?R.resolve(null):(Nn()<=X.DEBUG&&V("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),kn(e)),this.rs(t,c,e,am(i,-1)).next(u=>u))})}ts(t,e){let r=new St(Dm(t));return e.forEach((i,o)=>{Fi(t,o)&&(r=r.add(o))}),r}ns(t,e,r,i){if(t.limit===null)return!1;if(r.size!==e.size)return!0;const o=t.limitType==="F"?e.last():e.first();return!!o&&(o.hasPendingWrites||o.version.compareTo(i)>0)}Xi(t,e,r){return Nn()<=X.DEBUG&&V("QueryEngine","Using full collection scan to execute query:",kn(e)),this.Ji.getDocumentsMatchingQuery(t,e,ve.min(),r)}rs(t,e,r,i){return this.Ji.getDocumentsMatchingQuery(t,r,i).next(o=>(e.forEach(c=>{o=o.insert(c.key,c)}),o))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cp{constructor(t,e,r,i){this.persistence=t,this.ss=e,this.serializer=i,this.os=new Ft(tt),this._s=new dn(o=>Vi(o),Oi),this.us=new Map,this.cs=t.getRemoteDocumentCache(),this.Ur=t.getTargetCache(),this.Gr=t.getBundleCache(),this.ls(r)}ls(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new yp(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",e=>t.collect(e,this.os))}}function Pp(n,t,e,r){return new Cp(n,t,e,r)}async function El(n,t){const e=et(n);return await e.persistence.runTransaction("Handle user change","readonly",r=>{let i;return e.mutationQueue.getAllMutationBatches(r).next(o=>(i=o,e.ls(t),e.mutationQueue.getAllMutationBatches(r))).next(o=>{const c=[],u=[];let h=xt();for(const f of i){c.push(f.batchId);for(const w of f.mutations)h=h.add(w.key)}for(const f of o){u.push(f.batchId);for(const w of f.mutations)h=h.add(w.key)}return e.localDocuments.getDocuments(r,h).next(f=>({hs:f,removedBatchIds:c,addedBatchIds:u}))})})}function Np(n,t){const e=et(n);return e.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const i=t.batch.keys(),o=e.cs.newChangeBuffer({trackRemovals:!0});return function(u,h,f,w){const b=f.batch,x=b.keys();let S=R.resolve();return x.forEach(P=>{S=S.next(()=>w.getEntry(h,P)).next(k=>{const D=f.docVersions.get(P);ht(D!==null),k.version.compareTo(D)<0&&(b.applyToRemoteDocument(k,f),k.isValidDocument()&&(k.setReadTime(f.commitVersion),w.addEntry(k)))})}),S.next(()=>u.mutationQueue.removeMutationBatch(h,b))}(e,r,t,o).next(()=>o.apply(r)).next(()=>e.mutationQueue.performConsistencyCheck(r)).next(()=>e.documentOverlayCache.removeOverlaysForBatchId(r,i,t.batch.batchId)).next(()=>e.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(u){let h=xt();for(let f=0;f<u.mutationResults.length;++f)u.mutationResults[f].transformResults.length>0&&(h=h.add(u.batch.mutations[f].key));return h}(t))).next(()=>e.localDocuments.getDocuments(r,i))})}function kp(n){const t=et(n);return t.persistence.runTransaction("Get last remote snapshot version","readonly",e=>t.Ur.getLastRemoteSnapshotVersion(e))}function Dp(n,t){const e=et(n);return e.persistence.runTransaction("Get next mutation batch","readonly",r=>(t===void 0&&(t=-1),e.mutationQueue.getNextMutationBatchAfterBatchId(r,t)))}class Na{constructor(){this.activeTargetIds=Lm()}fs(t){this.activeTargetIds=this.activeTargetIds.add(t)}gs(t){this.activeTargetIds=this.activeTargetIds.delete(t)}Vs(){const t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}}class Vp{constructor(){this.so=new Na,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,e,r){}addLocalQueryTarget(t,e=!0){return e&&this.so.fs(t),this.oo[t]||"not-current"}updateQueryState(t,e,r){this.oo[t]=e}removeLocalQueryTarget(t){this.so.gs(t)}isLocalQueryTarget(t){return this.so.activeTargetIds.has(t)}clearQueryState(t){delete this.oo[t]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(t){return this.so.activeTargetIds.has(t)}start(){return this.so=new Na,Promise.resolve()}handleUserChange(t,e,r){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Op{_o(t){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ka{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(t){this.ho.push(t)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){V("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const t of this.ho)t(0)}lo(){V("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const t of this.ho)t(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Sr=null;function Ks(){return Sr===null?Sr=function(){return 268435456+Math.round(2147483648*Math.random())}():Sr++,"0x"+Sr.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fp={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mp{constructor(t){this.Io=t.Io,this.To=t.To}Eo(t){this.Ao=t}Ro(t){this.Vo=t}mo(t){this.fo=t}onMessage(t){this.po=t}close(){this.To()}send(t){this.Io(t)}yo(){this.Ao()}wo(){this.Vo()}So(t){this.fo(t)}bo(t){this.po(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bt="WebChannelConnection";class jp extends class{constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const r=e.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),o=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+e.host,this.vo=`projects/${i}/databases/${o}`,this.Co=this.databaseId.database==="(default)"?`project_id=${i}`:`project_id=${i}&database_id=${o}`}get Fo(){return!1}Mo(e,r,i,o,c){const u=Ks(),h=this.xo(e,r.toUriEncodedString());V("RestConnection",`Sending RPC '${e}' ${u}:`,h,i);const f={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(f,o,c),this.No(e,h,f,i).then(w=>(V("RestConnection",`Received RPC '${e}' ${u}: `,w),w),w=>{throw qr("RestConnection",`RPC '${e}' ${u} failed with error: `,w,"url: ",h,"request:",i),w})}Lo(e,r,i,o,c,u){return this.Mo(e,r,i,o,c)}Oo(e,r,i){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+hn}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((o,c)=>e[c]=o),i&&i.headers.forEach((o,c)=>e[c]=o)}xo(e,r){const i=Fp[e];return`${this.Do}/v1/${r}:${i}`}terminate(){}}{constructor(t){super(t),this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}No(t,e,r,i){const o=Ks();return new Promise((c,u)=>{const h=new Bc;h.setWithCredentials(!0),h.listenOnce(qc.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case Pr.NO_ERROR:const w=h.getResponseJson();V(bt,`XHR for RPC '${t}' ${o} received:`,JSON.stringify(w)),c(w);break;case Pr.TIMEOUT:V(bt,`RPC '${t}' ${o} timed out`),u(new L(C.DEADLINE_EXCEEDED,"Request time out"));break;case Pr.HTTP_ERROR:const b=h.getStatus();if(V(bt,`RPC '${t}' ${o} failed with status:`,b,"response text:",h.getResponseText()),b>0){let x=h.getResponseJson();Array.isArray(x)&&(x=x[0]);const S=x==null?void 0:x.error;if(S&&S.status&&S.message){const P=function(D){const j=D.toLowerCase().replace(/_/g,"-");return Object.values(C).indexOf(j)>=0?j:C.UNKNOWN}(S.status);u(new L(P,S.message))}else u(new L(C.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new L(C.UNAVAILABLE,"Connection failed."));break;default:K()}}finally{V(bt,`RPC '${t}' ${o} completed.`)}});const f=JSON.stringify(i);V(bt,`RPC '${t}' ${o} sending request:`,i),h.send(e,"POST",f,r,15)})}Bo(t,e,r){const i=Ks(),o=[this.Do,"/","google.firestore.v1.Firestore","/",t,"/channel"],c=Hc(),u=Gc(),h={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},f=this.longPollingOptions.timeoutSeconds;f!==void 0&&(h.longPollingTimeout=Math.round(1e3*f)),this.useFetchStreams&&(h.xmlHttpFactory=new Uc({})),this.Oo(h.initMessageHeaders,e,r),h.encodeInitMessageHeaders=!0;const w=o.join("");V(bt,`Creating RPC '${t}' stream ${i}: ${w}`,h);const b=c.createWebChannel(w,h);let x=!1,S=!1;const P=new Mp({Io:D=>{S?V(bt,`Not sending because RPC '${t}' stream ${i} is closed:`,D):(x||(V(bt,`Opening RPC '${t}' stream ${i} transport.`),b.open(),x=!0),V(bt,`RPC '${t}' stream ${i} sending:`,D),b.send(D))},To:()=>b.close()}),k=(D,j,F)=>{D.listen(j,O=>{try{F(O)}catch(U){setTimeout(()=>{throw U},0)}})};return k(b,Dn.EventType.OPEN,()=>{S||(V(bt,`RPC '${t}' stream ${i} transport opened.`),P.yo())}),k(b,Dn.EventType.CLOSE,()=>{S||(S=!0,V(bt,`RPC '${t}' stream ${i} transport closed`),P.So())}),k(b,Dn.EventType.ERROR,D=>{S||(S=!0,qr(bt,`RPC '${t}' stream ${i} transport errored:`,D),P.So(new L(C.UNAVAILABLE,"The operation could not be completed")))}),k(b,Dn.EventType.MESSAGE,D=>{var j;if(!S){const F=D.data[0];ht(!!F);const O=F,U=O.error||((j=O[0])===null||j===void 0?void 0:j.error);if(U){V(bt,`RPC '${t}' stream ${i} received error:`,U);const H=U.status;let $=function(g){const v=lt[g];if(v!==void 0)return Jm(v)}(H),_=U.message;$===void 0&&($=C.INTERNAL,_="Unknown error status: "+H+" with message "+U.message),S=!0,P.So(new L($,_)),b.close()}else V(bt,`RPC '${t}' stream ${i} received:`,F),P.bo(F)}}),k(u,zc.STAT_EVENT,D=>{D.stat===oi.PROXY?V(bt,`RPC '${t}' stream ${i} detected buffering proxy`):D.stat===oi.NOPROXY&&V(bt,`RPC '${t}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{P.wo()},0),P}}function Ws(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cs(n){return new Zm(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Il{constructor(t,e,r=1e3,i=1.5,o=6e4){this.ui=t,this.timerId=e,this.ko=r,this.qo=i,this.Qo=o,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(t){this.cancel();const e=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),i=Math.max(0,e-r);i>0&&V("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Ko} ms, delay with jitter: ${e} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,i,()=>(this.Uo=Date.now(),t())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lp{constructor(t,e,r,i,o,c,u,h){this.ui=t,this.Ho=r,this.Jo=i,this.connection=o,this.authCredentialsProvider=c,this.appCheckCredentialsProvider=u,this.listener=h,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Il(t,e)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(t){this.u_(),this.stream.send(t)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(t,e){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,t!==4?this.t_.reset():e&&e.code===C.RESOURCE_EXHAUSTED?(Be(e.toString()),Be("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):e&&e.code===C.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=t,await this.listener.mo(e)}l_(){}auth(){this.state=1;const t=this.h_(this.Yo),e=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.Yo===e&&this.P_(r,i)},r=>{t(()=>{const i=new L(C.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(i)})})}P_(t,e){const r=this.h_(this.Yo);this.stream=this.T_(t,e),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(i=>{r(()=>this.I_(i))}),this.stream.onMessage(i=>{r(()=>++this.e_==1?this.E_(i):this.onNext(i))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(t){return V("PersistentStream",`close with error: ${t}`),this.stream=null,this.close(4,t)}h_(t){return e=>{this.ui.enqueueAndForget(()=>this.Yo===t?e():(V("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class $p extends Lp{constructor(t,e,r,i,o,c){super(t,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",e,r,i,c),this.serializer=o}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(t,e){return this.connection.Bo("Write",t,e)}E_(t){return ht(!!t.streamToken),this.lastStreamToken=t.streamToken,ht(!t.writeResults||t.writeResults.length===0),this.listener.f_()}onNext(t){ht(!!t.streamToken),this.lastStreamToken=t.streamToken,this.t_.reset();const e=ap(t.writeResults,t.commitTime),r=Ze(t.commitTime);return this.listener.g_(r,e)}p_(){const t={};t.database=sp(this.serializer),this.a_(t)}m_(t){const e={streamToken:this.lastStreamToken,writes:t.map(r=>op(this.serializer,r))};this.a_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bp extends class{}{constructor(t,e,r,i){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=r,this.serializer=i,this.y_=!1}w_(){if(this.y_)throw new L(C.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(t,e,r,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Mo(t,di(e,r),i,o,c)).catch(o=>{throw o.name==="FirebaseError"?(o.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new L(C.UNKNOWN,o.toString())})}Lo(t,e,r,i,o){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([c,u])=>this.connection.Lo(t,di(e,r),i,c,u,o)).catch(c=>{throw c.name==="FirebaseError"?(c.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),c):new L(C.UNKNOWN,c.toString())})}terminate(){this.y_=!0,this.connection.terminate()}}class Up{constructor(t,e){this.asyncQueue=t,this.onlineStateHandler=e,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(t){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${t.toString()}`),this.C_("Offline")))}set(t){this.x_(),this.S_=0,t==="Online"&&(this.D_=!1),this.C_(t)}C_(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}F_(t){const e=`Could not reach Cloud Firestore backend. ${t}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(Be(e),this.D_=!1):V("OnlineStateTracker",e)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qp{constructor(t,e,r,i,o){this.localStore=t,this.datastore=e,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=o,this.k_._o(c=>{r.enqueueAndForget(async()=>{rr(this)&&(V("RemoteStore","Restarting streams for network reachability change."),await async function(h){const f=et(h);f.L_.add(4),await nr(f),f.q_.set("Unknown"),f.L_.delete(4),await ls(f)}(this))})}),this.q_=new Up(r,i)}}async function ls(n){if(rr(n))for(const t of n.B_)await t(!0)}async function nr(n){for(const t of n.B_)await t(!1)}function rr(n){return et(n).L_.size===0}async function Tl(n,t,e){if(!ss(t))throw t;n.L_.add(1),await nr(n),n.q_.set("Offline"),e||(e=()=>kp(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{V("RemoteStore","Retrying IndexedDB access"),await e(),n.L_.delete(1),await ls(n)})}function bl(n,t){return t().catch(e=>Tl(n,e,t))}async function us(n){const t=et(n),e=Ee(t);let r=t.O_.length>0?t.O_[t.O_.length-1].batchId:-1;for(;zp(t);)try{const i=await Dp(t.localStore,r);if(i===null){t.O_.length===0&&e.o_();break}r=i.batchId,Gp(t,i)}catch(i){await Tl(t,i)}Al(t)&&xl(t)}function zp(n){return rr(n)&&n.O_.length<10}function Gp(n,t){n.O_.push(t);const e=Ee(n);e.r_()&&e.V_&&e.m_(t.mutations)}function Al(n){return rr(n)&&!Ee(n).n_()&&n.O_.length>0}function xl(n){Ee(n).start()}async function Hp(n){Ee(n).p_()}async function Kp(n){const t=Ee(n);for(const e of n.O_)t.m_(e.mutations)}async function Wp(n,t,e){const r=n.O_.shift(),i=ji.from(r,t,e);await bl(n,()=>n.remoteSyncer.applySuccessfulWrite(i)),await us(n)}async function Qp(n,t){t&&Ee(n).V_&&await async function(r,i){if(function(c){return Ym(c)&&c!==C.ABORTED}(i.code)){const o=r.O_.shift();Ee(r).s_(),await bl(r,()=>r.remoteSyncer.rejectFailedWrite(o.batchId,i)),await us(r)}}(n,t),Al(n)&&xl(n)}async function Da(n,t){const e=et(n);e.asyncQueue.verifyOperationInProgress(),V("RemoteStore","RemoteStore received new credentials");const r=rr(e);e.L_.add(3),await nr(e),r&&e.q_.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.L_.delete(3),await ls(e)}async function Xp(n,t){const e=et(n);t?(e.L_.delete(2),await ls(e)):t||(e.L_.add(2),await nr(e),e.q_.set("Unknown"))}function Ee(n){return n.U_||(n.U_=function(e,r,i){const o=et(e);return o.w_(),new $p(r,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,i)}(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:Hp.bind(null,n),mo:Qp.bind(null,n),f_:Kp.bind(null,n),g_:Wp.bind(null,n)}),n.B_.push(async t=>{t?(n.U_.s_(),await us(n)):(await n.U_.stop(),n.O_.length>0&&(V("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))})),n.U_}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ui{constructor(t,e,r,i,o){this.asyncQueue=t,this.timerId=e,this.targetTimeMs=r,this.op=i,this.removalCallback=o,this.deferred=new De,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(c=>{})}get promise(){return this.deferred.promise}static createAndSchedule(t,e,r,i,o){const c=Date.now()+r,u=new Ui(t,e,c,i,o);return u.start(r),u}start(t){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new L(C.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(t=>this.deferred.resolve(t))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Sl(n,t){if(Be("AsyncQueue",`${t}: ${n}`),ss(n))return new L(C.UNAVAILABLE,`${t}: ${n}`);throw n}class Yp{constructor(){this.queries=Va(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(e,r){const i=et(e),o=i.queries;i.queries=Va(),o.forEach((c,u)=>{for(const h of u.j_)h.onError(r)})})(this,new L(C.ABORTED,"Firestore shutting down"))}}function Va(){return new dn(n=>al(n),ol)}function Jp(n){n.Y_.forEach(t=>{t.next()})}var Oa,Fa;(Fa=Oa||(Oa={})).ea="default",Fa.Cache="cache";class Zp{constructor(t,e,r,i,o,c){this.localStore=t,this.remoteStore=e,this.eventManager=r,this.sharedClientState=i,this.currentUser=o,this.maxConcurrentLimboResolutions=c,this.Ca={},this.Fa=new dn(u=>al(u),ol),this.Ma=new Map,this.xa=new Set,this.Oa=new Ft(z.comparator),this.Na=new Map,this.La=new Li,this.Ba={},this.ka=new Map,this.qa=sn.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function tg(n,t,e){const r=sg(n);try{const i=await function(c,u){const h=et(c),f=pt.now(),w=u.reduce((S,P)=>S.add(P.key),xt());let b,x;return h.persistence.runTransaction("Locally write mutations","readwrite",S=>{let P=Qr(),k=xt();return h.cs.getEntries(S,w).next(D=>{P=D,P.forEach((j,F)=>{F.isValidDocument()||(k=k.add(j))})}).next(()=>h.localDocuments.getOverlayedDocuments(S,P)).next(D=>{b=D;const j=[];for(const F of u){const O=Km(F,b.get(F.key).overlayedDocument);O!=null&&j.push(new qe(F.key,O,Zc(O.value.mapValue),ae.exists(!0)))}return h.mutationQueue.addMutationBatch(S,f,j,u)}).next(D=>{x=D;const j=D.applyToLocalDocumentSet(b,k);return h.documentOverlayCache.saveOverlays(S,D.batchId,j)})}).then(()=>({batchId:x.batchId,changes:ll(b)}))}(r.localStore,t);r.sharedClientState.addPendingMutation(i.batchId),function(c,u,h){let f=c.Ba[c.currentUser.toKey()];f||(f=new Ft(tt)),f=f.insert(u,h),c.Ba[c.currentUser.toKey()]=f}(r,i.batchId,e),await hs(r,i.changes),await us(r.remoteStore)}catch(i){const o=Sl(i,"Failed to persist write");e.reject(o)}}function Ma(n,t,e){const r=et(n);if(r.isPrimaryClient&&e===0||!r.isPrimaryClient&&e===1){const i=[];r.Fa.forEach((o,c)=>{const u=c.view.Z_(t);u.snapshot&&i.push(u.snapshot)}),function(c,u){const h=et(c);h.onlineState=u;let f=!1;h.queries.forEach((w,b)=>{for(const x of b.j_)x.Z_(u)&&(f=!0)}),f&&Jp(h)}(r.eventManager,t),i.length&&r.Ca.d_(i),r.onlineState=t,r.isPrimaryClient&&r.sharedClientState.setOnlineState(t)}}async function eg(n,t){const e=et(n),r=t.batch.batchId;try{const i=await Np(e.localStore,t);Cl(e,r,null),Rl(e,r),e.sharedClientState.updateMutationState(r,"acknowledged"),await hs(e,i)}catch(i){await Qc(i)}}async function ng(n,t,e){const r=et(n);try{const i=await function(c,u){const h=et(c);return h.persistence.runTransaction("Reject batch","readwrite-primary",f=>{let w;return h.mutationQueue.lookupMutationBatch(f,u).next(b=>(ht(b!==null),w=b.keys(),h.mutationQueue.removeMutationBatch(f,b))).next(()=>h.mutationQueue.performConsistencyCheck(f)).next(()=>h.documentOverlayCache.removeOverlaysForBatchId(f,w,u)).next(()=>h.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(f,w)).next(()=>h.localDocuments.getDocuments(f,w))})}(r.localStore,t);Cl(r,t,e),Rl(r,t),r.sharedClientState.updateMutationState(t,"rejected",e),await hs(r,i)}catch(i){await Qc(i)}}function Rl(n,t){(n.ka.get(t)||[]).forEach(e=>{e.resolve()}),n.ka.delete(t)}function Cl(n,t,e){const r=et(n);let i=r.Ba[r.currentUser.toKey()];if(i){const o=i.get(t);o&&(e?o.reject(e):o.resolve(),i=i.remove(t)),r.Ba[r.currentUser.toKey()]=i}}async function hs(n,t,e){const r=et(n),i=[],o=[],c=[];r.Fa.isEmpty()||(r.Fa.forEach((u,h)=>{c.push(r.Ka(h,t,e).then(f=>{var w;if((f||e)&&r.isPrimaryClient){const b=f?!f.fromCache:(w=void 0)===null||w===void 0?void 0:w.current;r.sharedClientState.updateQueryState(h.targetId,b?"current":"not-current")}if(f){i.push(f);const b=Bi.Wi(h.targetId,f);o.push(b)}}))}),await Promise.all(c),r.Ca.d_(i),await async function(h,f){const w=et(h);try{await w.persistence.runTransaction("notifyLocalViewChanges","readwrite",b=>R.forEach(f,x=>R.forEach(x.$i,S=>w.persistence.referenceDelegate.addReference(b,x.targetId,S)).next(()=>R.forEach(x.Ui,S=>w.persistence.referenceDelegate.removeReference(b,x.targetId,S)))))}catch(b){if(!ss(b))throw b;V("LocalStore","Failed to update sequence numbers: "+b)}for(const b of f){const x=b.targetId;if(!b.fromCache){const S=w.os.get(x),P=S.snapshotVersion,k=S.withLastLimboFreeSnapshotVersion(P);w.os=w.os.insert(x,k)}}}(r.localStore,o))}async function rg(n,t){const e=et(n);if(!e.currentUser.isEqual(t)){V("SyncEngine","User change. New user:",t.toKey());const r=await El(e.localStore,t);e.currentUser=t,function(o,c){o.ka.forEach(u=>{u.forEach(h=>{h.reject(new L(C.CANCELLED,c))})}),o.ka.clear()}(e,"'waitForPendingWrites' promise is rejected due to a user change."),e.sharedClientState.handleUserChange(t,r.removedBatchIds,r.addedBatchIds),await hs(e,r.hs)}}function sg(n){const t=et(n);return t.remoteStore.remoteSyncer.applySuccessfulWrite=eg.bind(null,t),t.remoteStore.remoteSyncer.rejectFailedWrite=ng.bind(null,t),t}class ja{constructor(){this.synchronizeTabs=!1}async initialize(t){this.serializer=cs(t.databaseInfo.databaseId),this.sharedClientState=this.createSharedClientState(t),this.persistence=this.createPersistence(t),await this.persistence.start(),this.localStore=this.createLocalStore(t),this.gcScheduler=this.createGarbageCollectionScheduler(t,this.localStore),this.indexBackfillerScheduler=this.createIndexBackfillerScheduler(t,this.localStore)}createGarbageCollectionScheduler(t,e){return null}createIndexBackfillerScheduler(t,e){return null}createLocalStore(t){return Pp(this.persistence,new Rp,t.initialUser,this.serializer)}createPersistence(t){return new Ap($i.Zr,this.serializer)}createSharedClientState(t){return new Vp}async terminate(){var t,e;(t=this.gcScheduler)===null||t===void 0||t.stop(),(e=this.indexBackfillerScheduler)===null||e===void 0||e.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}class ig{async initialize(t,e){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(e),this.remoteStore=this.createRemoteStore(e),this.eventManager=this.createEventManager(e),this.syncEngine=this.createSyncEngine(e,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Ma(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=rg.bind(null,this.syncEngine),await Xp(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return function(){return new Yp}()}createDatastore(t){const e=cs(t.databaseInfo.databaseId),r=function(o){return new jp(o)}(t.databaseInfo);return function(o,c,u,h){return new Bp(o,c,u,h)}(t.authCredentials,t.appCheckCredentials,r,e)}createRemoteStore(t){return function(r,i,o,c,u){return new qp(r,i,o,c,u)}(this.localStore,this.datastore,t.asyncQueue,e=>Ma(this.syncEngine,e,0),function(){return ka.D()?new ka:new Op}())}createSyncEngine(t,e){return function(i,o,c,u,h,f,w){const b=new Zp(i,o,c,u,h,f);return w&&(b.Qa=!0),b}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,e)}async terminate(){var t,e;await async function(i){const o=et(i);V("RemoteStore","RemoteStore shutting down."),o.L_.add(5),await nr(o),o.k_.shutdown(),o.q_.set("Unknown")}(this.remoteStore),(t=this.datastore)===null||t===void 0||t.terminate(),(e=this.eventManager)===null||e===void 0||e.terminate()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class og{constructor(t,e,r,i){this.authCredentials=t,this.appCheckCredentials=e,this.asyncQueue=r,this.databaseInfo=i,this.user=At.UNAUTHENTICATED,this.clientId=Wc.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this.authCredentials.start(r,async o=>{V("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(V("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}verifyNotTerminated(){if(this.asyncQueue.isShuttingDown)throw new L(C.FAILED_PRECONDITION,"The client has already been terminated.")}terminate(){this.asyncQueue.enterRestrictedMode();const t=new De;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(e){const r=Sl(e,"Failed to shutdown persistence");t.reject(r)}}),t.promise}}async function Qs(n,t){n.asyncQueue.verifyOperationInProgress(),V("FirestoreClient","Initializing OfflineComponentProvider");const e=n.configuration;await t.initialize(e);let r=e.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await El(t.localStore,i),r=i)}),t.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=t}async function La(n,t){n.asyncQueue.verifyOperationInProgress();const e=await cg(n);V("FirestoreClient","Initializing OnlineComponentProvider"),await t.initialize(e,n.configuration),n.setCredentialChangeListener(r=>Da(t.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>Da(t.remoteStore,i)),n._onlineComponents=t}function ag(n){return n.name==="FirebaseError"?n.code===C.FAILED_PRECONDITION||n.code===C.UNIMPLEMENTED:!(typeof DOMException<"u"&&n instanceof DOMException)||n.code===22||n.code===20||n.code===11}async function cg(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){V("FirestoreClient","Using user provided OfflineComponentProvider");try{await Qs(n,n._uninitializedComponentsProvider._offline)}catch(t){const e=t;if(!ag(e))throw e;qr("Error using user provided cache. Falling back to memory cache: "+e),await Qs(n,new ja)}}else V("FirestoreClient","Using default OfflineComponentProvider"),await Qs(n,new ja);return n._offlineComponents}async function lg(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(V("FirestoreClient","Using user provided OnlineComponentProvider"),await La(n,n._uninitializedComponentsProvider._online)):(V("FirestoreClient","Using default OnlineComponentProvider"),await La(n,new ig))),n._onlineComponents}function ug(n){return lg(n).then(t=>t.syncEngine)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pl(n){const t={};return n.timeoutSeconds!==void 0&&(t.timeoutSeconds=n.timeoutSeconds),t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $a=new Map;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nl(n,t,e){if(!e)throw new L(C.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${t}.`)}function hg(n,t,e,r){if(t===!0&&r===!0)throw new L(C.INVALID_ARGUMENT,`${n} and ${e} cannot be used together.`)}function Ba(n){if(!z.isDocumentKey(n))throw new L(C.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Ua(n){if(z.isDocumentKey(n))throw new L(C.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function qi(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const t=function(r){return r.constructor?r.constructor.name:null}(n);return t?`a custom ${t} object`:"an object"}}return typeof n=="function"?"a function":K()}function kl(n,t){if("_delegate"in n&&(n=n._delegate),!(n instanceof t)){if(t.name===n.constructor.name)throw new L(C.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const e=qi(n);throw new L(C.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${e}`)}}return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qa{constructor(t){var e,r;if(t.host===void 0){if(t.ssl!==void 0)throw new L(C.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=t.host,this.ssl=(e=t.ssl)===null||e===void 0||e;if(this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<1048576)throw new L(C.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}hg("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Pl((r=t.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(o){if(o.timeoutSeconds!==void 0){if(isNaN(o.timeoutSeconds))throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (must not be NaN)`);if(o.timeoutSeconds<5)throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (minimum allowed value is 5)`);if(o.timeoutSeconds>30)throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}}class ds{constructor(t,e,r,i){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new qa({}),this._settingsFrozen=!1}get app(){if(!this._app)throw new L(C.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!==void 0}_setSettings(t){if(this._settingsFrozen)throw new L(C.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new qa(t),t.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new Jf;switch(r.type){case"firstParty":return new nm(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new L(C.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(t.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask||(this._terminateTask=this._terminate()),this._terminateTask}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){const r=$a.get(e);r&&(V("ComponentProvider","Removing Datastore"),$a.delete(e),r.terminate())}(this),Promise.resolve()}}function dg(n,t,e,r={}){var i;const o=(n=kl(n,ds))._getSettings(),c=`${t}:${e}`;if(o.host!=="firestore.googleapis.com"&&o.host!==c&&qr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),n._setSettings(Object.assign(Object.assign({},o),{host:c,ssl:!1})),r.mockUserToken){let u,h;if(typeof r.mockUserToken=="string")u=r.mockUserToken,h=At.MOCK_USER;else{u=hh(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);const f=r.mockUserToken.sub||r.mockUserToken.user_id;if(!f)throw new L(C.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");h=new At(f)}n._authCredentials=new Zf(new Kc(u,h))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zi{constructor(t,e,r){this.converter=e,this._query=r,this.type="query",this.firestore=t}withConverter(t){return new zi(this.firestore,t,this._query)}}class ce{constructor(t,e,r){this.converter=e,this._key=r,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ye(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new ce(this.firestore,t,this._key)}}class ye extends zi{constructor(t,e,r){super(t,e,Pm(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const t=this._path.popLast();return t.isEmpty()?null:new ce(this.firestore,null,new z(t))}withConverter(t){return new ye(this.firestore,t,this._path)}}function fg(n,t,...e){if(n=Me(n),Nl("collection","path",t),n instanceof ds){const r=ot.fromString(t,...e);return Ua(r),new ye(n,null,r)}{if(!(n instanceof ce||n instanceof ye))throw new L(C.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ot.fromString(t,...e));return Ua(r),new ye(n.firestore,null,r)}}function mg(n,t,...e){if(n=Me(n),arguments.length===1&&(t=Wc.newId()),Nl("doc","path",t),n instanceof ds){const r=ot.fromString(t,...e);return Ba(r),new ce(n,null,new z(r))}{if(!(n instanceof ce||n instanceof ye))throw new L(C.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ot.fromString(t,...e));return Ba(r),new ce(n.firestore,n instanceof ye?n.converter:null,new z(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pg{constructor(){this.au=Promise.resolve(),this.uu=[],this.cu=!1,this.lu=[],this.hu=null,this.Pu=!1,this.Iu=!1,this.Tu=[],this.t_=new Il(this,"async_queue_retry"),this.Eu=()=>{const e=Ws();e&&V("AsyncQueue","Visibility state changed to "+e.visibilityState),this.t_.jo()};const t=Ws();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Eu)}get isShuttingDown(){return this.cu}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.du(),this.Au(t)}enterRestrictedMode(t){if(!this.cu){this.cu=!0,this.Iu=t||!1;const e=Ws();e&&typeof e.removeEventListener=="function"&&e.removeEventListener("visibilitychange",this.Eu)}}enqueue(t){if(this.du(),this.cu)return new Promise(()=>{});const e=new De;return this.Au(()=>this.cu&&this.Iu?Promise.resolve():(t().then(e.resolve,e.reject),e.promise)).then(()=>e.promise)}enqueueRetryable(t){this.enqueueAndForget(()=>(this.uu.push(t),this.Ru()))}async Ru(){if(this.uu.length!==0){try{await this.uu[0](),this.uu.shift(),this.t_.reset()}catch(t){if(!ss(t))throw t;V("AsyncQueue","Operation failed with retryable error: "+t)}this.uu.length>0&&this.t_.Go(()=>this.Ru())}}Au(t){const e=this.au.then(()=>(this.Pu=!0,t().catch(r=>{this.hu=r,this.Pu=!1;const i=function(c){let u=c.message||"";return c.stack&&(u=c.stack.includes(c.message)?c.stack:c.message+`
`+c.stack),u}(r);throw Be("INTERNAL UNHANDLED ERROR: ",i),r}).then(r=>(this.Pu=!1,r))));return this.au=e,e}enqueueAfterDelay(t,e,r){this.du(),this.Tu.indexOf(t)>-1&&(e=0);const i=Ui.createAndSchedule(this,t,e,r,o=>this.Vu(o));return this.lu.push(i),i}du(){this.hu&&K()}verifyOperationInProgress(){}async mu(){let t;do t=this.au,await t;while(t!==this.au)}fu(t){for(const e of this.lu)if(e.timerId===t)return!0;return!1}gu(t){return this.mu().then(()=>{this.lu.sort((e,r)=>e.targetTimeMs-r.targetTimeMs);for(const e of this.lu)if(e.skipDelay(),t!=="all"&&e.timerId===t)break;return this.mu()})}pu(t){this.Tu.push(t)}Vu(t){const e=this.lu.indexOf(t);this.lu.splice(e,1)}}class Dl extends ds{constructor(t,e,r,i){super(t,e,r,i),this.type="firestore",this._queue=function(){return new pg}(),this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}_terminate(){return this._firestoreClient||Vl(this),this._firestoreClient.terminate()}}function gg(n,t){const e=typeof n=="object"?n:pc(),r=typeof n=="string"?n:"(default)",i=Zn(e,"firestore").getImmediate({identifier:r});if(!i._initialized){const o=lh("firestore");o&&dg(i,...o)}return i}function yg(n){return n._firestoreClient||Vl(n),n._firestoreClient.verifyNotTerminated(),n._firestoreClient}function Vl(n){var t,e,r;const i=n._freezeSettings(),o=function(u,h,f,w){return new gm(u,h,f,w.host,w.ssl,w.experimentalForceLongPolling,w.experimentalAutoDetectLongPolling,Pl(w.experimentalLongPollingOptions),w.useFetchStreams)}(n._databaseId,((t=n._app)===null||t===void 0?void 0:t.options.appId)||"",n._persistenceKey,i);n._firestoreClient=new og(n._authCredentials,n._appCheckCredentials,n._queue,o),!((e=i.localCache)===null||e===void 0)&&e._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._firestoreClient._uninitializedComponentsProvider={_offlineKind:i.localCache.kind,_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qn{constructor(t){this._byteString=t}static fromBase64String(t){try{return new Qn(Zt.fromBase64String(t))}catch(e){throw new L(C.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(t){return new Qn(Zt.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ol{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new L(C.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new vt(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gi{constructor(t){this._methodName=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fl{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new L(C.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new L(C.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(t){return tt(this._lat,t._lat)||tt(this._long,t._long)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ml{constructor(t){this._values=(t||[]).map(e=>e)}toArray(){return this._values.map(t=>t)}isEqual(t){return function(r,i){if(r.length!==i.length)return!1;for(let o=0;o<r.length;++o)if(r[o]!==i[o])return!1;return!0}(this._values,t._values)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _g=/^__.*__$/;class vg{constructor(t,e,r){this.data=t,this.fieldMask=e,this.fieldTransforms=r}toMutation(t,e){return this.fieldMask!==null?new qe(t,this.data,this.fieldMask,e,this.fieldTransforms):new er(t,this.data,e,this.fieldTransforms)}}function jl(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw K()}}class Hi{constructor(t,e,r,i,o,c){this.settings=t,this.databaseId=e,this.serializer=r,this.ignoreUndefinedProperties=i,o===void 0&&this.yu(),this.fieldTransforms=o||[],this.fieldMask=c||[]}get path(){return this.settings.path}get wu(){return this.settings.wu}Su(t){return new Hi(Object.assign(Object.assign({},this.settings),t),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}bu(t){var e;const r=(e=this.path)===null||e===void 0?void 0:e.child(t),i=this.Su({path:r,Du:!1});return i.vu(t),i}Cu(t){var e;const r=(e=this.path)===null||e===void 0?void 0:e.child(t),i=this.Su({path:r,Du:!1});return i.yu(),i}Fu(t){return this.Su({path:void 0,Du:!0})}Mu(t){return Yr(t,this.settings.methodName,this.settings.xu||!1,this.path,this.settings.Ou)}contains(t){return this.fieldMask.find(e=>t.isPrefixOf(e))!==void 0||this.fieldTransforms.find(e=>t.isPrefixOf(e.field))!==void 0}yu(){if(this.path)for(let t=0;t<this.path.length;t++)this.vu(this.path.get(t))}vu(t){if(t.length===0)throw this.Mu("Document fields must not be empty");if(jl(this.wu)&&_g.test(t))throw this.Mu('Document fields cannot begin and end with "__"')}}class wg{constructor(t,e,r){this.databaseId=t,this.ignoreUndefinedProperties=e,this.serializer=r||cs(t)}Nu(t,e,r,i=!1){return new Hi({wu:t,methodName:e,Ou:r,path:vt.emptyPath(),Du:!1,xu:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Eg(n){const t=n._freezeSettings(),e=cs(n._databaseId);return new wg(n._databaseId,!!t.ignoreUndefinedProperties,e)}function Ig(n,t,e,r,i,o={}){const c=n.Nu(o.merge||o.mergeFields?2:0,t,e,i);Ul("Data must be an object, but it was:",c,r);const u=$l(r,c);let h,f;if(o.merge)h=new Qt(c.fieldMask),f=c.fieldTransforms;else if(o.mergeFields){const w=[];for(const b of o.mergeFields){const x=Tg(t,b,e);if(!c.contains(x))throw new L(C.INVALID_ARGUMENT,`Field '${x}' is specified in your field mask but missing from your input data.`);xg(w,x)||w.push(x)}h=new Qt(w),f=c.fieldTransforms.filter(b=>h.covers(b.field))}else h=null,f=c.fieldTransforms;return new vg(new Wt(u),h,f)}class Ki extends Gi{_toFieldTransform(t){return new qm(t.path,new Hn)}isEqual(t){return t instanceof Ki}}function Ll(n,t){if(Bl(n=Me(n)))return Ul("Unsupported field value:",t,n),$l(n,t);if(n instanceof Gi)return function(r,i){if(!jl(i.wu))throw i.Mu(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Mu(`${r._methodName}() is not currently supported inside arrays`);const o=r._toFieldTransform(i);o&&i.fieldTransforms.push(o)}(n,t),null;if(n===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),n instanceof Array){if(t.settings.Du&&t.wu!==4)throw t.Mu("Nested arrays are not supported");return function(r,i){const o=[];let c=0;for(const u of r){let h=Ll(u,i.Fu(c));h==null&&(h={nullValue:"NULL_VALUE"}),o.push(h),c++}return{arrayValue:{values:o}}}(n,t)}return function(r,i){if((r=Me(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return $m(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const o=pt.fromDate(r);return{timestampValue:hi(i.serializer,o)}}if(r instanceof pt){const o=new pt(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:hi(i.serializer,o)}}if(r instanceof Fl)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Qn)return{bytesValue:tp(i.serializer,r._byteString)};if(r instanceof ce){const o=i.databaseId,c=r.firestore._databaseId;if(!c.isEqual(o))throw i.Mu(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:vl(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Ml)return function(c,u){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:c.toArray().map(h=>{if(typeof h!="number")throw u.Mu("VectorValues must only contain numeric values.");return Mi(u.serializer,h)})}}}}}}(r,i);throw i.Mu(`Unsupported field value: ${qi(r)}`)}(n,t)}function $l(n,t){const e={};return Yc(n)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):tr(n,(r,i)=>{const o=Ll(i,t.bu(r));o!=null&&(e[r]=o)}),{mapValue:{fields:e}}}function Bl(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof pt||n instanceof Fl||n instanceof Qn||n instanceof ce||n instanceof Gi||n instanceof Ml)}function Ul(n,t,e){if(!Bl(e)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(e)){const r=qi(e);throw r==="an object"?t.Mu(n+" a custom object"):t.Mu(n+" "+r)}}function Tg(n,t,e){if((t=Me(t))instanceof Ol)return t._internalPath;if(typeof t=="string")return Ag(n,t);throw Yr("Field path arguments must be of type string or ",n,!1,void 0,e)}const bg=new RegExp("[~\\*/\\[\\]]");function Ag(n,t,e){if(t.search(bg)>=0)throw Yr(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,e);try{return new Ol(...t.split("."))._internalPath}catch{throw Yr(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,e)}}function Yr(n,t,e,r,i){const o=r&&!r.isEmpty(),c=i!==void 0;let u=`Function ${t}() called with invalid data`;e&&(u+=" (via `toFirestore()`)"),u+=". ";let h="";return(o||c)&&(h+=" (found",o&&(h+=` in field ${r}`),c&&(h+=` in document ${i}`),h+=")"),new L(C.INVALID_ARGUMENT,u+n+h)}function xg(n,t){return n.some(e=>e.isEqual(t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sg(n,t,e){let r;return r=n?n.toFirestore(t):t,r}function Rg(n,t){const e=kl(n.firestore,Dl),r=mg(n),i=Sg(n.converter,t);return Cg(e,[Ig(Eg(n.firestore),"addDoc",r._key,i,n.converter!==null,{}).toMutation(r._key,ae.exists(!1))]).then(()=>r)}function Cg(n,t){return function(r,i){const o=new De;return r.asyncQueue.enqueueAndForget(async()=>tg(await ug(r),i,o)),o.promise}(yg(n),t)}function Pg(){return new Ki("serverTimestamp")}(function(t,e=!0){(function(i){hn=i})(wd),_e(new le("firestore",(r,{instanceIdentifier:i,options:o})=>{const c=r.getProvider("app").getImmediate(),u=new Dl(new tm(r.getProvider("auth-internal")),new sm(r.getProvider("app-check-internal")),function(f,w){if(!Object.prototype.hasOwnProperty.apply(f.options,["projectId"]))throw new L(C.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Hr(f.options.projectId,w)}(c,i),c);return o=Object.assign({useFetchStreams:e},o),u._setSettings(o),u},"PUBLIC").setMultipleInstances(!0)),Jt(ya,"4.7.2",t),Jt(ya,"4.7.2","esm2017")})();const Ng={apiKey:"AIzaSyCo0CCZO1dWl_VtzDKIM9YgeSRHuIV_ZI0",authDomain:"iserviceweb-101ba.firebaseapp.com",projectId:"iserviceweb-101ba",storageBucket:"iserviceweb-101ba.appspot.com",messagingSenderId:"430589400135",appId:"1:430589400135:web:ff7487b4fc2fbcb1180d62",measurementId:"G-NBQE7PCG7X"},ql=mc(Ng);Wf(ql);const kg=gg(ql),Xn={_origin:"https://api.emailjs.com"},Dg=(n,t="https://api.emailjs.com")=>{Xn._userID=n,Xn._origin=t},zl=(n,t,e)=>{if(!n)throw"The user ID is required. Visit https://dashboard.emailjs.com/admin/integration";if(!t)throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!e)throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates";return!0};class za{constructor(t){this.status=t.status,this.text=t.responseText}}const Gl=(n,t,e={})=>new Promise((r,i)=>{const o=new XMLHttpRequest;o.addEventListener("load",({target:c})=>{const u=new za(c);u.status===200||u.text==="OK"?r(u):i(u)}),o.addEventListener("error",({target:c})=>{i(new za(c))}),o.open("POST",Xn._origin+n,!0),Object.keys(e).forEach(c=>{o.setRequestHeader(c,e[c])}),o.send(t)}),Vg=(n,t,e,r)=>{const i=r||Xn._userID;return zl(i,n,t),Gl("/api/v1.0/email/send",JSON.stringify({lib_version:"3.2.0",user_id:i,service_id:n,template_id:t,template_params:e}),{"Content-type":"application/json"})},Og=n=>{let t;if(typeof n=="string"?t=document.querySelector(n):t=n,!t||t.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of form";return t},Fg=(n,t,e,r)=>{const i=r||Xn._userID,o=Og(e);zl(i,n,t);const c=new FormData(o);return c.append("lib_version","3.2.0"),c.append("service_id",n),c.append("template_id",t),c.append("user_id",i),Gl("/api/v1.0/email/send-form",c)},Mg={init:Dg,send:Vg,sendForm:Fg};var Vt=function(){return Vt=Object.assign||function(t){for(var e,r=1,i=arguments.length;r<i;r++){e=arguments[r];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},Vt.apply(this,arguments)};function Yn(n,t,e){if(e||arguments.length===2)for(var r=0,i=t.length,o;r<i;r++)(o||!(r in t))&&(o||(o=Array.prototype.slice.call(t,0,r)),o[r]=t[r]);return n.concat(o||Array.prototype.slice.call(t))}var rt="-ms-",$n="-moz-",J="-webkit-",Hl="comm",fs="rule",Wi="decl",jg="@import",Kl="@keyframes",Lg="@layer",Wl=Math.abs,Qi=String.fromCharCode,mi=Object.assign;function $g(n,t){return ft(n,0)^45?(((t<<2^ft(n,0))<<2^ft(n,1))<<2^ft(n,2))<<2^ft(n,3):0}function Ql(n){return n.trim()}function oe(n,t){return(n=t.exec(n))?n[0]:n}function q(n,t,e){return n.replace(t,e)}function Dr(n,t,e){return n.indexOf(t,e)}function ft(n,t){return n.charCodeAt(t)|0}function on(n,t,e){return n.slice(t,e)}function Yt(n){return n.length}function Xl(n){return n.length}function Vn(n,t){return t.push(n),n}function Bg(n,t){return n.map(t).join("")}function Ga(n,t){return n.filter(function(e){return!oe(e,t)})}var ms=1,an=1,Yl=0,Ut=0,ut=0,fn="";function ps(n,t,e,r,i,o,c,u){return{value:n,root:t,parent:e,type:r,props:i,children:o,line:ms,column:an,length:c,return:"",siblings:u}}function me(n,t){return mi(ps("",null,null,"",null,null,0,n.siblings),n,{length:-n.length},t)}function Xe(n){for(;n.root;)n=me(n.root,{children:[n]});Vn(n,n.siblings)}function Ug(){return ut}function qg(){return ut=Ut>0?ft(fn,--Ut):0,an--,ut===10&&(an=1,ms--),ut}function Xt(){return ut=Ut<Yl?ft(fn,Ut++):0,an++,ut===10&&(an=1,ms++),ut}function Oe(){return ft(fn,Ut)}function Vr(){return Ut}function gs(n,t){return on(fn,n,t)}function pi(n){switch(n){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function zg(n){return ms=an=1,Yl=Yt(fn=n),Ut=0,[]}function Gg(n){return fn="",n}function Xs(n){return Ql(gs(Ut-1,gi(n===91?n+2:n===40?n+1:n)))}function Hg(n){for(;(ut=Oe())&&ut<33;)Xt();return pi(n)>2||pi(ut)>3?"":" "}function Kg(n,t){for(;--t&&Xt()&&!(ut<48||ut>102||ut>57&&ut<65||ut>70&&ut<97););return gs(n,Vr()+(t<6&&Oe()==32&&Xt()==32))}function gi(n){for(;Xt();)switch(ut){case n:return Ut;case 34:case 39:n!==34&&n!==39&&gi(ut);break;case 40:n===41&&gi(n);break;case 92:Xt();break}return Ut}function Wg(n,t){for(;Xt()&&n+ut!==57;)if(n+ut===84&&Oe()===47)break;return"/*"+gs(t,Ut-1)+"*"+Qi(n===47?n:Xt())}function Qg(n){for(;!pi(Oe());)Xt();return gs(n,Ut)}function Xg(n){return Gg(Or("",null,null,null,[""],n=zg(n),0,[0],n))}function Or(n,t,e,r,i,o,c,u,h){for(var f=0,w=0,b=c,x=0,S=0,P=0,k=1,D=1,j=1,F=0,O="",U=i,H=o,$=r,_=O;D;)switch(P=F,F=Xt()){case 40:if(P!=108&&ft(_,b-1)==58){Dr(_+=q(Xs(F),"&","&\f"),"&\f",Wl(f?u[f-1]:0))!=-1&&(j=-1);break}case 34:case 39:case 91:_+=Xs(F);break;case 9:case 10:case 13:case 32:_+=Hg(P);break;case 92:_+=Kg(Vr()-1,7);continue;case 47:switch(Oe()){case 42:case 47:Vn(Yg(Wg(Xt(),Vr()),t,e,h),h);break;default:_+="/"}break;case 123*k:u[f++]=Yt(_)*j;case 125*k:case 59:case 0:switch(F){case 0:case 125:D=0;case 59+w:j==-1&&(_=q(_,/\f/g,"")),S>0&&Yt(_)-b&&Vn(S>32?Ka(_+";",r,e,b-1,h):Ka(q(_," ","")+";",r,e,b-2,h),h);break;case 59:_+=";";default:if(Vn($=Ha(_,t,e,f,w,i,u,O,U=[],H=[],b,o),o),F===123)if(w===0)Or(_,t,$,$,U,o,b,u,H);else switch(x===99&&ft(_,3)===110?100:x){case 100:case 108:case 109:case 115:Or(n,$,$,r&&Vn(Ha(n,$,$,0,0,i,u,O,i,U=[],b,H),H),i,H,b,u,r?U:H);break;default:Or(_,$,$,$,[""],H,0,u,H)}}f=w=S=0,k=j=1,O=_="",b=c;break;case 58:b=1+Yt(_),S=P;default:if(k<1){if(F==123)--k;else if(F==125&&k++==0&&qg()==125)continue}switch(_+=Qi(F),F*k){case 38:j=w>0?1:(_+="\f",-1);break;case 44:u[f++]=(Yt(_)-1)*j,j=1;break;case 64:Oe()===45&&(_+=Xs(Xt())),x=Oe(),w=b=Yt(O=_+=Qg(Vr())),F++;break;case 45:P===45&&Yt(_)==2&&(k=0)}}return o}function Ha(n,t,e,r,i,o,c,u,h,f,w,b){for(var x=i-1,S=i===0?o:[""],P=Xl(S),k=0,D=0,j=0;k<r;++k)for(var F=0,O=on(n,x+1,x=Wl(D=c[k])),U=n;F<P;++F)(U=Ql(D>0?S[F]+" "+O:q(O,/&\f/g,S[F])))&&(h[j++]=U);return ps(n,t,e,i===0?fs:u,h,f,w,b)}function Yg(n,t,e,r){return ps(n,t,e,Hl,Qi(Ug()),on(n,2,-2),0,r)}function Ka(n,t,e,r,i){return ps(n,t,e,Wi,on(n,0,r),on(n,r+1,-1),r,i)}function Jl(n,t,e){switch($g(n,t)){case 5103:return J+"print-"+n+n;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return J+n+n;case 4789:return $n+n+n;case 5349:case 4246:case 4810:case 6968:case 2756:return J+n+$n+n+rt+n+n;case 5936:switch(ft(n,t+11)){case 114:return J+n+rt+q(n,/[svh]\w+-[tblr]{2}/,"tb")+n;case 108:return J+n+rt+q(n,/[svh]\w+-[tblr]{2}/,"tb-rl")+n;case 45:return J+n+rt+q(n,/[svh]\w+-[tblr]{2}/,"lr")+n}case 6828:case 4268:case 2903:return J+n+rt+n+n;case 6165:return J+n+rt+"flex-"+n+n;case 5187:return J+n+q(n,/(\w+).+(:[^]+)/,J+"box-$1$2"+rt+"flex-$1$2")+n;case 5443:return J+n+rt+"flex-item-"+q(n,/flex-|-self/g,"")+(oe(n,/flex-|baseline/)?"":rt+"grid-row-"+q(n,/flex-|-self/g,""))+n;case 4675:return J+n+rt+"flex-line-pack"+q(n,/align-content|flex-|-self/g,"")+n;case 5548:return J+n+rt+q(n,"shrink","negative")+n;case 5292:return J+n+rt+q(n,"basis","preferred-size")+n;case 6060:return J+"box-"+q(n,"-grow","")+J+n+rt+q(n,"grow","positive")+n;case 4554:return J+q(n,/([^-])(transform)/g,"$1"+J+"$2")+n;case 6187:return q(q(q(n,/(zoom-|grab)/,J+"$1"),/(image-set)/,J+"$1"),n,"")+n;case 5495:case 3959:return q(n,/(image-set\([^]*)/,J+"$1$`$1");case 4968:return q(q(n,/(.+:)(flex-)?(.*)/,J+"box-pack:$3"+rt+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+J+n+n;case 4200:if(!oe(n,/flex-|baseline/))return rt+"grid-column-align"+on(n,t)+n;break;case 2592:case 3360:return rt+q(n,"template-","")+n;case 4384:case 3616:return e&&e.some(function(r,i){return t=i,oe(r.props,/grid-\w+-end/)})?~Dr(n+(e=e[t].value),"span",0)?n:rt+q(n,"-start","")+n+rt+"grid-row-span:"+(~Dr(e,"span",0)?oe(e,/\d+/):+oe(e,/\d+/)-+oe(n,/\d+/))+";":rt+q(n,"-start","")+n;case 4896:case 4128:return e&&e.some(function(r){return oe(r.props,/grid-\w+-start/)})?n:rt+q(q(n,"-end","-span"),"span ","")+n;case 4095:case 3583:case 4068:case 2532:return q(n,/(.+)-inline(.+)/,J+"$1$2")+n;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Yt(n)-1-t>6)switch(ft(n,t+1)){case 109:if(ft(n,t+4)!==45)break;case 102:return q(n,/(.+:)(.+)-([^]+)/,"$1"+J+"$2-$3$1"+$n+(ft(n,t+3)==108?"$3":"$2-$3"))+n;case 115:return~Dr(n,"stretch",0)?Jl(q(n,"stretch","fill-available"),t,e)+n:n}break;case 5152:case 5920:return q(n,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,i,o,c,u,h,f){return rt+i+":"+o+f+(c?rt+i+"-span:"+(u?h:+h-+o)+f:"")+n});case 4949:if(ft(n,t+6)===121)return q(n,":",":"+J)+n;break;case 6444:switch(ft(n,ft(n,14)===45?18:11)){case 120:return q(n,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+J+(ft(n,14)===45?"inline-":"")+"box$3$1"+J+"$2$3$1"+rt+"$2box$3")+n;case 100:return q(n,":",":"+rt)+n}break;case 5719:case 2647:case 2135:case 3927:case 2391:return q(n,"scroll-","scroll-snap-")+n}return n}function Jr(n,t){for(var e="",r=0;r<n.length;r++)e+=t(n[r],r,n,t)||"";return e}function Jg(n,t,e,r){switch(n.type){case Lg:if(n.children.length)break;case jg:case Wi:return n.return=n.return||n.value;case Hl:return"";case Kl:return n.return=n.value+"{"+Jr(n.children,r)+"}";case fs:if(!Yt(n.value=n.props.join(",")))return""}return Yt(e=Jr(n.children,r))?n.return=n.value+"{"+e+"}":""}function Zg(n){var t=Xl(n);return function(e,r,i,o){for(var c="",u=0;u<t;u++)c+=n[u](e,r,i,o)||"";return c}}function ty(n){return function(t){t.root||(t=t.return)&&n(t)}}function ey(n,t,e,r){if(n.length>-1&&!n.return)switch(n.type){case Wi:n.return=Jl(n.value,n.length,e);return;case Kl:return Jr([me(n,{value:q(n.value,"@","@"+J)})],r);case fs:if(n.length)return Bg(e=n.props,function(i){switch(oe(i,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Xe(me(n,{props:[q(i,/:(read-\w+)/,":"+$n+"$1")]})),Xe(me(n,{props:[i]})),mi(n,{props:Ga(e,r)});break;case"::placeholder":Xe(me(n,{props:[q(i,/:(plac\w+)/,":"+J+"input-$1")]})),Xe(me(n,{props:[q(i,/:(plac\w+)/,":"+$n+"$1")]})),Xe(me(n,{props:[q(i,/:(plac\w+)/,rt+"input-$1")]})),Xe(me(n,{props:[i]})),mi(n,{props:Ga(e,r)});break}return""})}}var ny={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},jt={},cn=typeof process<"u"&&jt!==void 0&&(jt.REACT_APP_SC_ATTR||jt.SC_ATTR)||"data-styled",Zl="active",tu="data-styled-version",ys="6.1.13",Xi=`/*!sc*/
`,Zr=typeof window<"u"&&"HTMLElement"in window,ry=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&jt!==void 0&&jt.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&jt.REACT_APP_SC_DISABLE_SPEEDY!==""?jt.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&jt.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&jt!==void 0&&jt.SC_DISABLE_SPEEDY!==void 0&&jt.SC_DISABLE_SPEEDY!==""&&jt.SC_DISABLE_SPEEDY!=="false"&&jt.SC_DISABLE_SPEEDY),_s=Object.freeze([]),ln=Object.freeze({});function sy(n,t,e){return e===void 0&&(e=ln),n.theme!==e.theme&&n.theme||t||e.theme}var eu=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),iy=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,oy=/(^-|-$)/g;function Wa(n){return n.replace(iy,"-").replace(oy,"")}var ay=/(a)(d)/gi,Rr=52,Qa=function(n){return String.fromCharCode(n+(n>25?39:97))};function yi(n){var t,e="";for(t=Math.abs(n);t>Rr;t=t/Rr|0)e=Qa(t%Rr)+e;return(Qa(t%Rr)+e).replace(ay,"$1-$2")}var Ys,nu=5381,Je=function(n,t){for(var e=t.length;e;)n=33*n^t.charCodeAt(--e);return n},ru=function(n){return Je(nu,n)};function su(n){return yi(ru(n)>>>0)}function cy(n){return n.displayName||n.name||"Component"}function Js(n){return typeof n=="string"&&!0}var iu=typeof Symbol=="function"&&Symbol.for,ou=iu?Symbol.for("react.memo"):60115,ly=iu?Symbol.for("react.forward_ref"):60112,uy={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},hy={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},au={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},dy=((Ys={})[ly]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Ys[ou]=au,Ys);function Xa(n){return("type"in(t=n)&&t.type.$$typeof)===ou?au:"$$typeof"in n?dy[n.$$typeof]:uy;var t}var fy=Object.defineProperty,my=Object.getOwnPropertyNames,Ya=Object.getOwnPropertySymbols,py=Object.getOwnPropertyDescriptor,gy=Object.getPrototypeOf,Ja=Object.prototype;function cu(n,t,e){if(typeof t!="string"){if(Ja){var r=gy(t);r&&r!==Ja&&cu(n,r,e)}var i=my(t);Ya&&(i=i.concat(Ya(t)));for(var o=Xa(n),c=Xa(t),u=0;u<i.length;++u){var h=i[u];if(!(h in hy||e&&e[h]||c&&h in c||o&&h in o)){var f=py(t,h);try{fy(n,h,f)}catch{}}}}return n}function un(n){return typeof n=="function"}function Yi(n){return typeof n=="object"&&"styledComponentId"in n}function ke(n,t){return n&&t?"".concat(n," ").concat(t):n||t||""}function _i(n,t){if(n.length===0)return"";for(var e=n[0],r=1;r<n.length;r++)e+=n[r];return e}function Jn(n){return n!==null&&typeof n=="object"&&n.constructor.name===Object.name&&!("props"in n&&n.$$typeof)}function vi(n,t,e){if(e===void 0&&(e=!1),!e&&!Jn(n)&&!Array.isArray(n))return t;if(Array.isArray(t))for(var r=0;r<t.length;r++)n[r]=vi(n[r],t[r]);else if(Jn(t))for(var r in t)n[r]=vi(n[r],t[r]);return n}function Ji(n,t){Object.defineProperty(n,"toString",{value:t})}function sr(n){for(var t=[],e=1;e<arguments.length;e++)t[e-1]=arguments[e];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(n," for more information.").concat(t.length>0?" Args: ".concat(t.join(", ")):""))}var yy=function(){function n(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t}return n.prototype.indexOfGroup=function(t){for(var e=0,r=0;r<t;r++)e+=this.groupSizes[r];return e},n.prototype.insertRules=function(t,e){if(t>=this.groupSizes.length){for(var r=this.groupSizes,i=r.length,o=i;t>=o;)if((o<<=1)<0)throw sr(16,"".concat(t));this.groupSizes=new Uint32Array(o),this.groupSizes.set(r),this.length=o;for(var c=i;c<o;c++)this.groupSizes[c]=0}for(var u=this.indexOfGroup(t+1),h=(c=0,e.length);c<h;c++)this.tag.insertRule(u,e[c])&&(this.groupSizes[t]++,u++)},n.prototype.clearGroup=function(t){if(t<this.length){var e=this.groupSizes[t],r=this.indexOfGroup(t),i=r+e;this.groupSizes[t]=0;for(var o=r;o<i;o++)this.tag.deleteRule(r)}},n.prototype.getGroup=function(t){var e="";if(t>=this.length||this.groupSizes[t]===0)return e;for(var r=this.groupSizes[t],i=this.indexOfGroup(t),o=i+r,c=i;c<o;c++)e+="".concat(this.tag.getRule(c)).concat(Xi);return e},n}(),Fr=new Map,ts=new Map,Mr=1,Cr=function(n){if(Fr.has(n))return Fr.get(n);for(;ts.has(Mr);)Mr++;var t=Mr++;return Fr.set(n,t),ts.set(t,n),t},_y=function(n,t){Mr=t+1,Fr.set(n,t),ts.set(t,n)},vy="style[".concat(cn,"][").concat(tu,'="').concat(ys,'"]'),wy=new RegExp("^".concat(cn,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),Ey=function(n,t,e){for(var r,i=e.split(","),o=0,c=i.length;o<c;o++)(r=i[o])&&n.registerName(t,r)},Iy=function(n,t){for(var e,r=((e=t.textContent)!==null&&e!==void 0?e:"").split(Xi),i=[],o=0,c=r.length;o<c;o++){var u=r[o].trim();if(u){var h=u.match(wy);if(h){var f=0|parseInt(h[1],10),w=h[2];f!==0&&(_y(w,f),Ey(n,w,h[3]),n.getTag().insertRules(f,i)),i.length=0}else i.push(u)}}},Za=function(n){for(var t=document.querySelectorAll(vy),e=0,r=t.length;e<r;e++){var i=t[e];i&&i.getAttribute(cn)!==Zl&&(Iy(n,i),i.parentNode&&i.parentNode.removeChild(i))}};function Ty(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var lu=function(n){var t=document.head,e=n||t,r=document.createElement("style"),i=function(u){var h=Array.from(u.querySelectorAll("style[".concat(cn,"]")));return h[h.length-1]}(e),o=i!==void 0?i.nextSibling:null;r.setAttribute(cn,Zl),r.setAttribute(tu,ys);var c=Ty();return c&&r.setAttribute("nonce",c),e.insertBefore(r,o),r},by=function(){function n(t){this.element=lu(t),this.element.appendChild(document.createTextNode("")),this.sheet=function(e){if(e.sheet)return e.sheet;for(var r=document.styleSheets,i=0,o=r.length;i<o;i++){var c=r[i];if(c.ownerNode===e)return c}throw sr(17)}(this.element),this.length=0}return n.prototype.insertRule=function(t,e){try{return this.sheet.insertRule(e,t),this.length++,!0}catch{return!1}},n.prototype.deleteRule=function(t){this.sheet.deleteRule(t),this.length--},n.prototype.getRule=function(t){var e=this.sheet.cssRules[t];return e&&e.cssText?e.cssText:""},n}(),Ay=function(){function n(t){this.element=lu(t),this.nodes=this.element.childNodes,this.length=0}return n.prototype.insertRule=function(t,e){if(t<=this.length&&t>=0){var r=document.createTextNode(e);return this.element.insertBefore(r,this.nodes[t]||null),this.length++,!0}return!1},n.prototype.deleteRule=function(t){this.element.removeChild(this.nodes[t]),this.length--},n.prototype.getRule=function(t){return t<this.length?this.nodes[t].textContent:""},n}(),xy=function(){function n(t){this.rules=[],this.length=0}return n.prototype.insertRule=function(t,e){return t<=this.length&&(this.rules.splice(t,0,e),this.length++,!0)},n.prototype.deleteRule=function(t){this.rules.splice(t,1),this.length--},n.prototype.getRule=function(t){return t<this.length?this.rules[t]:""},n}(),tc=Zr,Sy={isServer:!Zr,useCSSOMInjection:!ry},uu=function(){function n(t,e,r){t===void 0&&(t=ln),e===void 0&&(e={});var i=this;this.options=Vt(Vt({},Sy),t),this.gs=e,this.names=new Map(r),this.server=!!t.isServer,!this.server&&Zr&&tc&&(tc=!1,Za(this)),Ji(this,function(){return function(o){for(var c=o.getTag(),u=c.length,h="",f=function(b){var x=function(j){return ts.get(j)}(b);if(x===void 0)return"continue";var S=o.names.get(x),P=c.getGroup(b);if(S===void 0||!S.size||P.length===0)return"continue";var k="".concat(cn,".g").concat(b,'[id="').concat(x,'"]'),D="";S!==void 0&&S.forEach(function(j){j.length>0&&(D+="".concat(j,","))}),h+="".concat(P).concat(k,'{content:"').concat(D,'"}').concat(Xi)},w=0;w<u;w++)f(w);return h}(i)})}return n.registerId=function(t){return Cr(t)},n.prototype.rehydrate=function(){!this.server&&Zr&&Za(this)},n.prototype.reconstructWithOptions=function(t,e){return e===void 0&&(e=!0),new n(Vt(Vt({},this.options),t),this.gs,e&&this.names||void 0)},n.prototype.allocateGSInstance=function(t){return this.gs[t]=(this.gs[t]||0)+1},n.prototype.getTag=function(){return this.tag||(this.tag=(t=function(e){var r=e.useCSSOMInjection,i=e.target;return e.isServer?new xy(i):r?new by(i):new Ay(i)}(this.options),new yy(t)));var t},n.prototype.hasNameForId=function(t,e){return this.names.has(t)&&this.names.get(t).has(e)},n.prototype.registerName=function(t,e){if(Cr(t),this.names.has(t))this.names.get(t).add(e);else{var r=new Set;r.add(e),this.names.set(t,r)}},n.prototype.insertRules=function(t,e,r){this.registerName(t,e),this.getTag().insertRules(Cr(t),r)},n.prototype.clearNames=function(t){this.names.has(t)&&this.names.get(t).clear()},n.prototype.clearRules=function(t){this.getTag().clearGroup(Cr(t)),this.clearNames(t)},n.prototype.clearTag=function(){this.tag=void 0},n}(),Ry=/&/g,Cy=/^\s*\/\/.*$/gm;function hu(n,t){return n.map(function(e){return e.type==="rule"&&(e.value="".concat(t," ").concat(e.value),e.value=e.value.replaceAll(",",",".concat(t," ")),e.props=e.props.map(function(r){return"".concat(t," ").concat(r)})),Array.isArray(e.children)&&e.type!=="@keyframes"&&(e.children=hu(e.children,t)),e})}function Py(n){var t,e,r,i=ln,o=i.options,c=o===void 0?ln:o,u=i.plugins,h=u===void 0?_s:u,f=function(x,S,P){return P.startsWith(e)&&P.endsWith(e)&&P.replaceAll(e,"").length>0?".".concat(t):x},w=h.slice();w.push(function(x){x.type===fs&&x.value.includes("&")&&(x.props[0]=x.props[0].replace(Ry,e).replace(r,f))}),c.prefix&&w.push(ey),w.push(Jg);var b=function(x,S,P,k){S===void 0&&(S=""),P===void 0&&(P=""),k===void 0&&(k="&"),t=k,e=S,r=new RegExp("\\".concat(e,"\\b"),"g");var D=x.replace(Cy,""),j=Xg(P||S?"".concat(P," ").concat(S," { ").concat(D," }"):D);c.namespace&&(j=hu(j,c.namespace));var F=[];return Jr(j,Zg(w.concat(ty(function(O){return F.push(O)})))),F};return b.hash=h.length?h.reduce(function(x,S){return S.name||sr(15),Je(x,S.name)},nu).toString():"",b}var Ny=new uu,wi=Py(),du=Bn.createContext({shouldForwardProp:void 0,styleSheet:Ny,stylis:wi});du.Consumer;Bn.createContext(void 0);function ec(){return B.useContext(du)}var fu=function(){function n(t,e){var r=this;this.inject=function(i,o){o===void 0&&(o=wi);var c=r.name+o.hash;i.hasNameForId(r.id,c)||i.insertRules(r.id,c,o(r.rules,c,"@keyframes"))},this.name=t,this.id="sc-keyframes-".concat(t),this.rules=e,Ji(this,function(){throw sr(12,String(r.name))})}return n.prototype.getName=function(t){return t===void 0&&(t=wi),this.name+t.hash},n}(),ky=function(n){return n>="A"&&n<="Z"};function nc(n){for(var t="",e=0;e<n.length;e++){var r=n[e];if(e===1&&r==="-"&&n[0]==="-")return n;ky(r)?t+="-"+r.toLowerCase():t+=r}return t.startsWith("ms-")?"-"+t:t}var mu=function(n){return n==null||n===!1||n===""},pu=function(n){var t,e,r=[];for(var i in n){var o=n[i];n.hasOwnProperty(i)&&!mu(o)&&(Array.isArray(o)&&o.isCss||un(o)?r.push("".concat(nc(i),":"),o,";"):Jn(o)?r.push.apply(r,Yn(Yn(["".concat(i," {")],pu(o),!1),["}"],!1)):r.push("".concat(nc(i),": ").concat((t=i,(e=o)==null||typeof e=="boolean"||e===""?"":typeof e!="number"||e===0||t in ny||t.startsWith("--")?String(e).trim():"".concat(e,"px")),";")))}return r};function Fe(n,t,e,r){if(mu(n))return[];if(Yi(n))return[".".concat(n.styledComponentId)];if(un(n)){if(!un(o=n)||o.prototype&&o.prototype.isReactComponent||!t)return[n];var i=n(t);return Fe(i,t,e,r)}var o;return n instanceof fu?e?(n.inject(e,r),[n.getName(r)]):[n]:Jn(n)?pu(n):Array.isArray(n)?Array.prototype.concat.apply(_s,n.map(function(c){return Fe(c,t,e,r)})):[n.toString()]}function Dy(n){for(var t=0;t<n.length;t+=1){var e=n[t];if(un(e)&&!Yi(e))return!1}return!0}var Vy=ru(ys),Oy=function(){function n(t,e,r){this.rules=t,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&Dy(t),this.componentId=e,this.baseHash=Je(Vy,e),this.baseStyle=r,uu.registerId(e)}return n.prototype.generateAndInjectStyles=function(t,e,r){var i=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,e,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&e.hasNameForId(this.componentId,this.staticRulesId))i=ke(i,this.staticRulesId);else{var o=_i(Fe(this.rules,t,e,r)),c=yi(Je(this.baseHash,o)>>>0);if(!e.hasNameForId(this.componentId,c)){var u=r(o,".".concat(c),void 0,this.componentId);e.insertRules(this.componentId,c,u)}i=ke(i,c),this.staticRulesId=c}else{for(var h=Je(this.baseHash,r.hash),f="",w=0;w<this.rules.length;w++){var b=this.rules[w];if(typeof b=="string")f+=b;else if(b){var x=_i(Fe(b,t,e,r));h=Je(h,x+w),f+=x}}if(f){var S=yi(h>>>0);e.hasNameForId(this.componentId,S)||e.insertRules(this.componentId,S,r(f,".".concat(S),void 0,this.componentId)),i=ke(i,S)}}return i},n}(),gu=Bn.createContext(void 0);gu.Consumer;var Zs={};function Fy(n,t,e){var r=Yi(n),i=n,o=!Js(n),c=t.attrs,u=c===void 0?_s:c,h=t.componentId,f=h===void 0?function(U,H){var $=typeof U!="string"?"sc":Wa(U);Zs[$]=(Zs[$]||0)+1;var _="".concat($,"-").concat(su(ys+$+Zs[$]));return H?"".concat(H,"-").concat(_):_}(t.displayName,t.parentComponentId):h,w=t.displayName,b=w===void 0?function(U){return Js(U)?"styled.".concat(U):"Styled(".concat(cy(U),")")}(n):w,x=t.displayName&&t.componentId?"".concat(Wa(t.displayName),"-").concat(t.componentId):t.componentId||f,S=r&&i.attrs?i.attrs.concat(u).filter(Boolean):u,P=t.shouldForwardProp;if(r&&i.shouldForwardProp){var k=i.shouldForwardProp;if(t.shouldForwardProp){var D=t.shouldForwardProp;P=function(U,H){return k(U,H)&&D(U,H)}}else P=k}var j=new Oy(e,x,r?i.componentStyle:void 0);function F(U,H){return function($,_,m){var g=$.attrs,v=$.componentStyle,E=$.defaultProps,T=$.foldedComponentIds,p=$.styledComponentId,W=$.target,wt=Bn.useContext(gu),Ge=ec(),$t=$.shouldForwardProp||Ge.shouldForwardProp,Nt=sy(_,wt,E)||ln,Rt=function(Bt,ne,qt){for(var re,zt=Vt(Vt({},ne),{className:void 0,theme:qt}),M=0;M<Bt.length;M+=1){var Dt=un(re=Bt[M])?re(zt):re;for(var G in Dt)zt[G]=G==="className"?ke(zt[G],Dt[G]):G==="style"?Vt(Vt({},zt[G]),Dt[G]):Dt[G]}return ne.className&&(zt.className=ke(zt.className,ne.className)),zt}(g,_,Nt),kt=Rt.as||W,ee={};for(var ct in Rt)Rt[ct]===void 0||ct[0]==="$"||ct==="as"||ct==="theme"&&Rt.theme===Nt||(ct==="forwardedAs"?ee.as=Rt.forwardedAs:$t&&!$t(ct,kt)||(ee[ct]=Rt[ct]));var at=function(Bt,ne){var qt=ec(),re=Bt.generateAndInjectStyles(ne,qt.styleSheet,qt.stylis);return re}(v,Rt),Te=ke(T,p);return at&&(Te+=" "+at),Rt.className&&(Te+=" "+Rt.className),ee[Js(kt)&&!eu.has(kt)?"class":"className"]=Te,ee.ref=m,B.createElement(kt,ee)}(O,U,H)}F.displayName=b;var O=Bn.forwardRef(F);return O.attrs=S,O.componentStyle=j,O.displayName=b,O.shouldForwardProp=P,O.foldedComponentIds=r?ke(i.foldedComponentIds,i.styledComponentId):"",O.styledComponentId=x,O.target=r?i.target:n,Object.defineProperty(O,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(U){this._foldedDefaultProps=r?function(H){for(var $=[],_=1;_<arguments.length;_++)$[_-1]=arguments[_];for(var m=0,g=$;m<g.length;m++)vi(H,g[m],!0);return H}({},i.defaultProps,U):U}}),Ji(O,function(){return".".concat(O.styledComponentId)}),o&&cu(O,n,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),O}function rc(n,t){for(var e=[n[0]],r=0,i=t.length;r<i;r+=1)e.push(t[r],n[r+1]);return e}var sc=function(n){return Object.assign(n,{isCss:!0})};function yu(n){for(var t=[],e=1;e<arguments.length;e++)t[e-1]=arguments[e];if(un(n)||Jn(n))return sc(Fe(rc(_s,Yn([n],t,!0))));var r=n;return t.length===0&&r.length===1&&typeof r[0]=="string"?Fe(r):sc(Fe(rc(r,t)))}function Ei(n,t,e){if(e===void 0&&(e=ln),!t)throw sr(1,t);var r=function(i){for(var o=[],c=1;c<arguments.length;c++)o[c-1]=arguments[c];return n(t,e,yu.apply(void 0,Yn([i],o,!1)))};return r.attrs=function(i){return Ei(n,t,Vt(Vt({},e),{attrs:Array.prototype.concat(e.attrs,i).filter(Boolean)}))},r.withConfig=function(i){return Ei(n,t,Vt(Vt({},e),i))},r}var _u=function(n){return Ei(Fy,n)},ze=_u;eu.forEach(function(n){ze[n]=_u(n)});function Zi(n){for(var t=[],e=1;e<arguments.length;e++)t[e-1]=arguments[e];var r=_i(yu.apply(void 0,Yn([n],t,!1))),i=su(r);return new fu(i,r)}const My="#4fa94d",jy={"aria-busy":!0,role:"progressbar"},Ly=ze.div`
  display: ${n=>n.$visible?"flex":"none"};
`,$y="http://www.w3.org/2000/svg",Ht=242.776657104492,By=1.6,Uy=Zi`
12.5% {
  stroke-dasharray: ${Ht*.14}px, ${Ht}px;
  stroke-dashoffset: -${Ht*.11}px;
}
43.75% {
  stroke-dasharray: ${Ht*.35}px, ${Ht}px;
  stroke-dashoffset: -${Ht*.35}px;
}
100% {
  stroke-dasharray: ${Ht*.01}px, ${Ht}px;
  stroke-dashoffset: -${Ht*.99}px;
}
`;ze.path`
  stroke-dasharray: ${Ht*.01}px, ${Ht};
  stroke-dashoffset: 0;
  animation: ${Uy} ${By}s linear infinite;
`;const qy=({height:n=80,width:t=80,radius:e=6,color:r=My,ariaLabel:i="rings-loading",wrapperStyle:o,wrapperClass:c,visible:u=!0})=>y.jsx(Ly,{style:o,$visible:u,className:c,"data-testid":"rings-loading","aria-label":i,...jy,children:y.jsx("svg",{width:t,height:n,viewBox:"0 0 45 45",xmlns:$y,stroke:r,"data-testid":"rings-svg",children:y.jsxs("g",{fill:"none",fillRule:"evenodd",transform:"translate(1 1)",strokeWidth:"2",children:[y.jsxs("circle",{cx:"22",cy:"22",r:e,strokeOpacity:"0",children:[y.jsx("animate",{attributeName:"r",begin:"1.5s",dur:"3s",values:"6;22",calcMode:"linear",repeatCount:"indefinite"}),y.jsx("animate",{attributeName:"stroke-opacity",begin:"1.5s",dur:"3s",values:"1;0",calcMode:"linear",repeatCount:"indefinite"}),y.jsx("animate",{attributeName:"stroke-width",begin:"1.5s",dur:"3s",values:"2;0",calcMode:"linear",repeatCount:"indefinite"})]}),y.jsxs("circle",{cx:"22",cy:"22",r:e,strokeOpacity:"0",children:[y.jsx("animate",{attributeName:"r",begin:"3s",dur:"3s",values:"6;22",calcMode:"linear",repeatCount:"indefinite"}),y.jsx("animate",{attributeName:"strokeOpacity",begin:"3s",dur:"3s",values:"1;0",calcMode:"linear",repeatCount:"indefinite"}),y.jsx("animate",{attributeName:"strokeWidth",begin:"3s",dur:"3s",values:"2;0",calcMode:"linear",repeatCount:"indefinite"})]}),y.jsx("circle",{cx:"22",cy:"22",r:Number(e)+2,children:y.jsx("animate",{attributeName:"r",begin:"0s",dur:"1.5s",values:"6;1;2;3;4;5;6",calcMode:"linear",repeatCount:"indefinite"})})]})})}),zy=Zi`
to {
   transform: rotate(360deg);
 }
`;ze.svg`
  animation: ${zy} 0.75s steps(12, end) infinite;
  animation-duration: 0.75s;
`;ze.polyline`
  stroke-width: ${n=>n.width}px;
  stroke-linecap: round;

  &:nth-child(12n + 0) {
    stroke-opacity: 0.08;
  }

  &:nth-child(12n + 1) {
    stroke-opacity: 0.17;
  }

  &:nth-child(12n + 2) {
    stroke-opacity: 0.25;
  }

  &:nth-child(12n + 3) {
    stroke-opacity: 0.33;
  }

  &:nth-child(12n + 4) {
    stroke-opacity: 0.42;
  }

  &:nth-child(12n + 5) {
    stroke-opacity: 0.5;
  }

  &:nth-child(12n + 6) {
    stroke-opacity: 0.58;
  }

  &:nth-child(12n + 7) {
    stroke-opacity: 0.66;
  }

  &:nth-child(12n + 8) {
    stroke-opacity: 0.75;
  }

  &:nth-child(12n + 9) {
    stroke-opacity: 0.83;
  }

  &:nth-child(12n + 11) {
    stroke-opacity: 0.92;
  }
`;const Gy=Zi`
to {
   stroke-dashoffset: 136;
 }
`;ze.polygon`
  stroke-dasharray: 17;
  animation: ${Gy} 2.5s cubic-bezier(0.35, 0.04, 0.63, 0.95) infinite;
`;ze.svg`
  transform-origin: 50% 65%;
`;function vu({message:n}){return y.jsxs("div",{className:"flex flex-col justify-center items-center font-normal tracking-wider p-2 text-white",children:[n&&y.jsx("p",{children:n}),y.jsx(qy,{height:"100",width:"100",radius:"9",color:"#8A1DFF",wrapperStyle:{padding:".2em"},visible:!0,ariaLabel:"rings-loading"})]})}function Hy({title:n,titleId:t,...e},r){return B.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:r,"aria-labelledby":t},e),n?B.createElement("title",{id:t},n):null,B.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"}))}const Ky=B.forwardRef(Hy);function Wy(){const[n,t]=B.useState(!0),e=B.useRef(null);return y.jsx(Ls,{show:n,as:B.Fragment,children:y.jsxs(Wu,{as:"div",className:"relative z-10",initialFocus:e,onClose:t,children:[y.jsx(Ls.Child,{as:B.Fragment,enter:"ease-out duration-300",enterFrom:"opacity-0",enterTo:"opacity-100",leave:"ease-in duration-200",leaveFrom:"opacity-100",leaveTo:"opacity-0",children:y.jsx("div",{className:"fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"})}),y.jsx("div",{className:"fixed inset-0 z-10 w-screen overflow-y-auto",children:y.jsx("div",{className:"flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0",children:y.jsx(Ls.Child,{as:B.Fragment,enter:"ease-out duration-300",enterFrom:"opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",enterTo:"opacity-100 translate-y-0 sm:scale-100",leave:"ease-in duration-200",leaveFrom:"opacity-100 translate-y-0 sm:scale-100",leaveTo:"opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",children:y.jsxs(Qu,{className:"relative transform overflow-hidden rounded-lg bg-[#FBFCFD] text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg ",children:[y.jsx("div",{className:"bg-[#FBFCFD] px-4 pb-4 pt-5 sm:p-6 sm:pb-4",children:y.jsxs("div",{className:"sm:flex sm:items-start",children:[y.jsx("div",{className:"mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-emerald-200 sm:mx-0 sm:h-10 sm:w-10",children:y.jsx(Ky,{className:"h-6 w-6 ","aria-hidden":"true"})}),y.jsxs("div",{className:"mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left",children:[y.jsx(Xu,{as:"h3",className:"text-base font-semibold leading-6 text-gray-900",children:"Success!"}),y.jsx("div",{className:"mt-2",children:y.jsx("p",{className:"text-sm text-gray-500 montserrat-font",children:"Thank you! One of our trusted team memebers will contact you within 24-72 hours to begin your website journey. 😀"})})]})]})}),y.jsx("div",{className:"bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 ",children:y.jsx("button",{type:"button",className:"inline-flex w-full justify-center rounded-md bg-[#BFC3FF] hover:bg-[#8A1DFF] px-3 py-2 text-sm font-semibold text-white shadow-sm sm:ml-3 sm:w-auto",onClick:()=>t(!1),children:"close"})})]})})})})]})})}function Qy(){const[n,t]=B.useState(window.innerWidth<640);return B.useEffect(()=>{const e=()=>{t(window.innerWidth<640)};return window.addEventListener("resize",e),()=>{window.removeEventListener("resize",e)}},[]),y.jsxs(y.Fragment,{children:[y.jsx("div",{className:"absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem] ","aria-hidden":"true",children:y.jsx("div",{className:"relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#F2E9FF] to-[#8A1DFF] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]",style:{clipPath:"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"}})}),y.jsx("div",{className:" max-sm:py-20 sm:py-20 lg:px-44 relative isolate ",children:y.jsxs("div",{className:"mx-auto max-w-4xl  ",children:[y.jsx("h2",{className:"lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900",children:"Start a Conversation"}),y.jsx("p",{className:"mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font",children:n?"Let’s connect. Request a free consultation or send us a question below. Once submitted, our team will review your details and respond promptly. We’re excited to collaborate and help your business grow.":"We’re excited to help you take the next step in your digital journey. Use the form below to request a free consultation or send us a general inquiry. Once submitted, our team will promptly review your information to provide the best possible guidance for your project. We believe in building lasting partnerships, and we can’t wait to see what we can achieve together."})]})})]})}const Xy=()=>{const[n,t]=B.useState(!0),[e,r]=B.useState(window.innerWidth<690);B.useEffect(()=>{const o=setTimeout(()=>{t(!1)},500);return()=>{clearTimeout(o)}},[]);const i=()=>{window.location.reload()};return B.useEffect(()=>{const o=()=>{r(window.innerWidth<690)};return window.addEventListener("resize",o),()=>{window.removeEventListener("resize",o)}},[]),y.jsx(y.Fragment,{children:y.jsxs("div",{className:"mx-auto max-w-4xl ",children:[y.jsxs("div",{className:"text-center mb-10 ",children:[y.jsx("h2",{className:"text-3xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight text-center",children:e?"Let's get connected":"Great! Let's get you started."}),y.jsx("div",{className:"mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-6 items-center justify-center",children:y.jsx("div",{className:"mt-6 flex items-center text-sm justify-center mb-4",children:y.jsxs("button",{onClick:i,className:"group flex items-center text-sm text-[#b41dff]  hover:text-[#8A1DFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600  hover:underline",children:[y.jsx(Zu,{className:"mr-1.5 h-4 w-4 flex-shrink-0  text-[#b41dff] group-hover:text-[#8A1DFF]","aria-hidden":"true"}),"Back to Form"]})})})]}),y.jsx("p",{className:"max-sm:mb-4 mt-4 text-lg leading-8 max-sm:text-[1rem] text-gray-600 montserrat-font text-center",children:"Book a free call with our expert technical team. We’ll discuss how our maintenance and development services align with your business goals and provide a tailored quote for your project."}),y.jsxs("div",{className:"relative shadow-sm bg-white overflow-auto md:overflow-hidden w-full h-[700px] md:h-[800px]",children:[n&&y.jsx("div",{className:"absolute inset-0 z-10 flex items-center justify-center bg-white/80",children:y.jsx(vu,{message:"Loading Calendar..."})}),y.jsx("div",{className:"w-full h-[700px] md:h-[800px]",children:y.jsx("iframe",{title:"Calendly Booking",width:"100%",height:"100%",src:"https://calendly.com/bookings-iserviceweb/book?hide_event_type_details=1&hide_gdpr_banner=1"})})]})]})})},Yy=[{question:"How do I choose a plan",answer:y.jsxs(y.Fragment,{children:[y.jsx("p",{children:"Choosing a plan is simple:"}),y.jsx("br",{}),y.jsxs("ol",{className:"",style:{listStyleType:"decimal",paddingLeft:"1.5rem"},children:[y.jsxs("li",{children:["Review the options on our",y.jsx("a",{className:"text-[#8A1DFF] hover:underline",href:"#/pricing",children:" Pricing page"}),", which outline the Essential, Standard, and Premium plans."]}),y.jsx("li",{children:"Consider your current website needs and the level of ongoing maintenance, updates, and support you require."}),y.jsx("li",{children:"Select the plan that best matches your goals and submit your choice through the contact form."}),y.jsx("li",{children:"Once submitted, we’ll follow up to confirm the plan and discuss any additional details to ensure it meets your needs."})]}),y.jsx("br",{}),"All plans include ongoing technical support and maintenance, so you can focus on your business while we keep your website running smoothly."]})},{question:"How can I contact iServiceWeb with a question?",answer:y.jsx(y.Fragment,{children:'To ask a general question, select “General Question” from the service dropdown. Once your message is submitted, we’ll respond promptly to address your inquiry or provide guidance as needed.",'})},{question:"How to book a Free Consultation",answer:y.jsxs(y.Fragment,{children:["Booking a free consultation is simple. You can schedule it directly through this form and selecting “Free Consultation” from the service dropdown. Once we receive your request, we’ll follow up to confirm a time and gather any details needed to make the session productive.",y.jsx("br",{}),y.jsx("br",{}),"During the consultation, we discuss your goals, review your current website or project needs, and provide guidance or recommendations tailored to your business."]})}],Jy=()=>{const[n,t]=B.useState(null),e=r=>{t(i=>i===r?null:r)};return y.jsxs("div",{className:"relative isolate overflow-hidden bg-[#FBFCFD]  lg:overflow-visible mx-auto  py-20 px-8 max-sm:py-6",children:[y.jsx("hr",{className:"mt-4"}),y.jsxs("div",{className:"max-w-4xl mx-auto py-10 ",children:[y.jsx("h1",{className:"text-center pb-10 tracking-tighter max-sm:text-[1.5rem] font-normal text-gray-900 lg:text-4xl md:text-3xl sm:text-[2rem] ",children:"Frequently Asked Questions"}),Yy.map(r=>{const i=n===r.question;return y.jsxs("div",{className:"mb-4 border-b border-gray-200 montserrat-font",children:[y.jsxs("button",{onClick:()=>e(r.question),className:"w-full flex justify-between items-center py-5 text-left focus:outline-none hover:bg-gray-50 transition-colors",children:[y.jsx("span",{className:`text-xl max-sm:text-sm font-semibold ${i?"text-[#6A1FCC]":"text-gray-900"}`,children:r.question}),y.jsx("span",{className:`text-2xl ${i?"text-[#6A1FCC]":"text-[#8A1DFF]"}`,children:i?"-":"+"})]}),i&&y.jsx("div",{className:"pb-8 text-gray-800 montserrat-font animate-fadeIn leading-relaxed",children:r.answer})]},r.question)})]})]})},Zy=["SEO Services","Other Services","Digital Marketing","Free Consultation","Custom Website Build","Website Maintenance Plans","Cancel/Change Maintenance Plan","Holiday Special Offer. Expires: January 31, 2026"];function t_({errors:n,handleSaveDraft:t,name:e,setName:r,last:i,setLastName:o,email:c,setEmail:u,message:h,setMessage:f,company:w,setCompany:b,country:x,setCountry:S,phone:P,setPhone:k,budget:D,setBudget:j,timeline:F,setTimeline:O,examples:U,setExamples:H,preferredContact:$,setPreferedContact:_,selectedService:m,setSelectedService:g,privacyPolicyChecked:v,setPrivacyPolicyChecked:E}){const[T,p]=B.useState(window.innerWidth<640);return B.useEffect(()=>{const W=()=>{p(window.innerWidth<640)};return window.addEventListener("resize",W),()=>{window.removeEventListener("resize",W)}},[]),y.jsx("form",{onSubmit:t,className:"isolate px-6 lg:px-8",children:y.jsx("div",{className:"overflow-hidden mx-auto mt-16 max-w-5xl max-sm:px-2",children:y.jsxs("div",{className:" sm:p-6",children:[y.jsx("div",{className:"grid gap-6",children:y.jsxs("div",{className:"col-span-6 sm:col-span-3 ",children:[y.jsxs("div",{className:"col-span-6",children:[y.jsxs("label",{htmlFor:"selected-service",className:"truncate block text-sm max-sm:text-xs leading-6 text-gray-900 montserrat-font font-semibold",children:["Service Options"," "]}),y.jsxs("select",{value:m,onChange:W=>g(W.target.value),id:"selected-service",required:!0,autoComplete:"off",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 pr-3.5 pl-3 py-2 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font bg-transparent bg-none max-sm:text-xs text-gray-900  montserrat-font ",children:[y.jsx("option",{value:"service-options",children:"General Question"}),Zy.map((W,wt)=>y.jsx("option",{value:W,children:W},wt))]}),n.selectedService&&y.jsx("span",{className:"text-xs  error-color tracking-wider font-normal",children:n.selectedService})]}),y.jsxs("div",{className:"grid grid-cols-2 gap-6",children:[y.jsxs("div",{children:[y.jsxs("label",{htmlFor:"first-name",className:"block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold",children:["First name"," ",y.jsx("span",{className:"required-field text-red-700",children:"*"})]}),y.jsx("input",{onChange:W=>r(W.target.value),required:!0,value:e,type:"text",name:"first-name",id:"first-name",placeholder:"Enter first name",autoComplete:"given-name",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),n.name&&y.jsx("span",{className:"text-xs  error-color font-normal tracking-wider",children:n.name})]}),y.jsxs("div",{className:"col-span-1",children:[y.jsxs("label",{htmlFor:"last-name",className:"block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold",children:["Last name"," ",y.jsx("span",{className:"required-field text-red-700",children:"*"})]}),y.jsx("input",{value:i,onChange:W=>o(W.target.value),required:!0,type:"text",name:"last-name",id:"last-name",placeholder:"Enter last name",autoComplete:"family-name",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),n.last&&y.jsx("span",{className:"text-xs  error-color font-normal tracking-wider",children:n.last})]})]}),y.jsxs("div",{children:[y.jsxs("label",{htmlFor:"email-address",className:"block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold",children:["Email address"," ",y.jsx("span",{className:"required-field text-red-700",children:"*"})]}),y.jsx("input",{value:c,onChange:W=>u(W.target.value),required:!0,type:"text",name:"email-address",id:"email-address",placeholder:"Enter email",autoComplete:"email",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),n.email&&y.jsx("span",{className:"text-xs  error-color tracking-wider font-normal",children:n.email})]}),y.jsx("div",{children:y.jsxs("div",{children:[y.jsxs("label",{htmlFor:"phone-number",className:"block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold",children:["Phone Number"," ",y.jsx("span",{className:"required-field text-red-700",children:"*"})]}),y.jsxs("div",{className:"relative mt-2.5",children:[y.jsxs("div",{className:"absolute inset-y-0 flex items-center",children:[y.jsx("label",{htmlFor:"country",className:"sr-only",children:"Country code"}),y.jsxs("select",{onChange:W=>S(W.target.value),id:"country",name:"country",value:x,autoComplete:"off",className:" h-full rounded-md border-0 bg-transparent bg-none py-0 pl-3.5 pr-2 text-gray-700 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm max-sm:text-xs montserrat-font",children:[y.jsx("option",{value:"US",children:"US"}),y.jsx("option",{value:"CA",children:"CA"}),y.jsx("option",{value:"EU",children:"EU"})]})]}),y.jsx("input",{value:P,onChange:W=>k(W.target.value),type:"tel",name:"phone-number",id:"phone-number",placeholder:"Enter phone",autoComplete:"tel",className:"truncate montserrat-font block w-full rounded-md border border-1 border-gray-300 px-3.5 py-2 pl-20 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 max-sm:text-xs montserrat-font"}),n.phone&&y.jsx("span",{className:"text-xs error-color tracking-wider font-normal",children:n.phone})]})]})}),y.jsxs("label",{htmlFor:"service-details",className:"block max-sm:text-xs text-sm leading-6 text-gray-900 mt-3 montserrat-font font-semibold",children:["Details",y.jsx("span",{className:"required-field text-red-700",children:" *"})]}),y.jsx("div",{className:"mt-2.5 shadow-md sm:col-span-2",children:y.jsx("textarea",{value:h,onChange:W=>f(W.target.value),required:!0,type:"text",name:"service-details",id:"service-details",autoComplete:"off",placeholder:"Service Details (provide as much information as possible)",className:"block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font",cols:"0",rows:"5",maxLength:"280"})}),n.message&&y.jsx("span",{className:"text-xs  error-color font-normal tracking-wider",children:n.message})]})}),y.jsx("div",{className:"col-span-6 mt-6",children:y.jsxs("label",{className:"flex items-center ",children:[y.jsx("input",{type:"checkbox",id:"privacyPolicyCheckbox",name:"privacyPolicyCheckbox",autoComplete:"off",onClick:console.log("click"),checked:v,onChange:()=>E(!v),className:"truncate form-checkbox h-5 w-5 accent-emerald-400"}),y.jsxs("span",{className:"ml-2  max-sm:text-xs text-sm text-gray-900 montserrat-font font-semibold",children:["By selecting this, you agree to our"," ",y.jsx(ic,{className:"text-[#8A1DFF] max-sm:text-xs hover:text-[#6A1FCC]",to:"/privacy",children:"privacy policy."})]})]})}),n.privacyPolicyChecked&&y.jsx("span",{className:"text-xs error-color font-normal tracking-wider",children:n.privacyPolicyChecked}),y.jsx("div",{className:"mt-10",children:y.jsx("button",{type:"button",onClick:t,className:"block w-4/6 mx-auto rounded-md px-3.5 py-2.5 text-center text-sm font-normal text-white shadow-sm bg-[#8A1DFF] hover:bg-[#6A1FCC]",children:"Save"})})]})})})}function e_({handleSubmit:n,initialDetails:t}){return y.jsx("form",{onSubmit:n,className:"isolate lg:px-8",children:y.jsx("div",{className:"overflow-hidden mx-auto mt-5 max-w-5xl max-sm:px-2",children:y.jsxs("div",{className:" sm:p-6",children:[y.jsx("div",{className:"grid gap-6",children:y.jsxs("div",{className:"col-span-6 sm:col-span-3 ",children:[y.jsxs("div",{className:"col-span-6",children:[y.jsxs("label",{htmlFor:"selected-service",className:"truncate block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 ",children:["Service Options"," ",y.jsx("span",{className:"required-field text-red-700",children:"*"})]}),y.jsx("select",{value:t.selectedService,readOnly:!0,disabled:!0,id:"selected-service",autoComplete:"off",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 pr-3.5 pl-3 py-2 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font bg-transparent bg-none max-sm:text-xs text-gray-900  montserrat-font ",children:y.jsx("option",{value:"selected-service",children:t.selectedService})})]}),y.jsxs("div",{className:"grid grid-cols-2 gap-6",children:[y.jsxs("div",{children:[y.jsxs("label",{htmlFor:"first-name",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2",children:["First name"," ",y.jsx("span",{className:"required-field text-red-700",children:"*"})]}),y.jsx("input",{required:!0,value:t.name,readOnly:!0,disabled:!0,type:"text",name:"first-name",id:"first-name",placeholder:"N/A",autoComplete:"given-name",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"})]}),y.jsxs("div",{className:"col-span-1",children:[y.jsx("label",{htmlFor:"last-name",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2",children:"Last name"}),y.jsx("input",{value:t.last,readOnly:!0,disabled:!0,required:!0,type:"text",name:"last-name",id:"last-name",placeholder:"N/A",autoComplete:"family-name",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"})]})]}),y.jsxs("div",{children:[y.jsxs("label",{htmlFor:"email-address",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3 ",children:["Email address"," ",y.jsx("span",{className:"required-field text-red-700",children:"*"})]}),y.jsx("input",{value:t.email,readOnly:!0,disabled:!0,required:!0,type:"text",name:"email-address",id:"email-address",placeholder:"N/A",autoComplete:"email",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"})]}),y.jsxs("div",{children:[y.jsxs("label",{htmlFor:"phone-number",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3",children:["Phone Number ","",y.jsx("span",{className:"required-field text-red-700",children:"*"})]}),y.jsxs("div",{className:"relative mt-2.5",children:[y.jsx("div",{className:"absolute inset-y-0 flex items-center",children:y.jsxs("select",{id:"country",name:"country",value:t.country,readOnly:!0,disabled:!0,autoComplete:"off",className:" h-full rounded-md border-0 bg-transparent bg-none py-0 pl-3.5 pr-2 text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm max-sm:text-xs montserrat-font",children:[y.jsx("option",{value:"US",children:"US"}),y.jsx("option",{value:"CA",children:"CA"}),y.jsx("option",{value:"EU",children:"EU"})]})}),y.jsx("input",{value:t.phone,readOnly:!0,disabled:!0,type:"tel",name:"phone-number",id:"phone-number",placeholder:"N/A",autoComplete:"tel",className:"truncate montserrat-font block w-full rounded-md border border-1 border-gray-300 px-3.5 py-2 pl-20 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 max-sm:text-xs montserrat-font"})]})]}),y.jsx("label",{htmlFor:"company",className:"block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3 ",children:"Business Name"}),y.jsx("input",{value:t.company,readOnly:!0,disabled:!0,required:!0,type:"text",name:"company",id:"company",autoComplete:"off",placeholder:"N/A",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),y.jsxs("div",{className:"col-span-6 sm:col-span-3",children:[y.jsxs("label",{htmlFor:"project-examples",className:"block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3",children:["Project Examples"," "]}),y.jsx("input",{value:t.examples,readOnly:!0,disabled:!0,type:"text",name:"project-examples",id:"project-examples",autoComplete:"url",placeholder:"N/A",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"})]}),y.jsx("div",{className:"col-span-6 sm:col-span-3",children:y.jsxs("div",{children:[y.jsxs("label",{htmlFor:"budget",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3",children:["Budget Range"," ",y.jsx("span",{className:"required-field text-red-700",children:"*"})]}),y.jsx("input",{value:t.budget,readOnly:!0,disabled:!0,type:"text",name:"budget",id:"budget",autoComplete:"off",placeholder:"N/A",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"})]})}),y.jsxs("div",{className:"col-span-6 sm:col-span-3 grid grid-cols-2 gap-3",children:[y.jsxs("div",{children:[y.jsxs("label",{htmlFor:"project-timeline",className:"truncate block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3",children:["Timeline"," "]}),y.jsx("input",{value:t.timeline,readOnly:!0,disabled:!0,type:"text",name:"project-timeline",id:"project-timeline",autoComplete:"off",placeholder:"N/A",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"})]}),y.jsxs("div",{children:[y.jsx("label",{htmlFor:"preferred-contact",className:"truncate max-sm:text-xs block text-sm font-normal leading-6 text-gray-900 mt-3",children:"Contact"}),y.jsx("input",{value:t.preferredContact,readOnly:!0,disabled:!0,type:"text",name:"preferred-contact",id:"preferred-contact",autoComplete:"off",placeholder:"N/A",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"})]})]}),y.jsxs("label",{htmlFor:"service-details",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3",children:["Details",y.jsx("span",{className:"required-field text-red-700",children:" *"})]}),y.jsx("div",{className:"mt-2.5 shadow-md sm:col-span-2",children:y.jsx("textarea",{value:t.message,readOnly:!0,disabled:!0,required:!0,type:"text",name:"service-details",id:"service-details",autoComplete:"off",placeholder:"N/A",className:"block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font",cols:"0",rows:"5",maxLength:"280"})})]})}),y.jsx("div",{className:"col-span-6 mt-6",children:y.jsxs("label",{className:"flex items-center ",children:[y.jsx("input",{type:"checkbox",id:"privacyPolicyCheckbox",name:"privacyPolicyCheckbox",autoComplete:"off",disabled:!0,checked:t.privacyPolicyChecked,className:"truncate form-checkbox h-5 w-5 accent-emerald-400"}),y.jsxs("span",{className:"ml-2  max-sm:text-xs text-sm text-gray-900",children:["By selecting this, you agree to our"," ",y.jsx(ic,{className:"text-[#8A1DFF] max-sm:text-xs",to:"/privacy",children:"privacy policy."})]})]})}),y.jsx("div",{className:"mt-10",children:y.jsx("button",{type:"submit",className:"block w-4/6 mx-auto rounded-md px-3.5 py-2.5 text-center text-sm font-normal text-white shadow-sm bg-[#8A1DFF] hover:bg-[#6A1FCC]",children:"Submit"})})]})})})}function n_(n){return Yu({tag:"svg",attr:{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true"},child:[{tag:"path",attr:{d:"M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32L19.513 8.2Z"},child:[]}]})(n)}function u_(){const[n,t]=B.useState(!0),[e,r]=B.useState(!1),i=fg(kg,"formSubmit"),[o,c]=B.useState(!1),[u,h]=B.useState(""),[f,w]=B.useState(""),[b,x]=B.useState(""),[S,P]=B.useState(""),[k,D]=B.useState(""),[j,F]=B.useState("US"),[O,U]=B.useState(""),[H,$]=B.useState(""),[_,m]=B.useState(""),[g,v]=B.useState(""),[E,T]=B.useState(""),[p,W]=B.useState(""),[wt,Ge]=B.useState(!1),[$t,Nt]=B.useState(!1),[Rt,kt]=B.useState({name:"",last:"",email:"",message:""}),ee=Ku(),ct=`${j}-${O}`,[at,Te]=B.useState(window.innerWidth<640);B.useEffect(()=>{const M=()=>{Te(window.innerWidth<640)};return window.addEventListener("resize",M),()=>{window.removeEventListener("resize",M)}},[]),B.useEffect(()=>{r(p==="Free Consultation"),p==="Subscribe Now"&&ee("/pricing")},[p]);const Bt=()=>{ne()||t(!1)};function ne(){const M={};return u===""&&(M.name="required"),f===""&&(M.last="required"),O===""&&(M.phone="required"),b===""?M.email="required":/\S+@\S+\.\S+/.test(b)||(M.email="required"),H===""&&(M.budget="required"),p===""&&(M.selectedService="required"),S===""&&(M.message="required"),wt===!1&&!wt&&(M.privacyPolicyChecked="Please agree to our privacy policy before submitting."),console.log(M.name,M.last,M.email,M.phone,M.company,M.privacyPolicyChecked,M.budget,M.timeline,M.preferredContact,M.examples,M.selectedService,M.message),kt(M),M.name||M.email||M.phone||M.privacyPolicyChecked||M.budget||M.selectedService||M.message?(console.log("Error??"),kt(M),Nt(!1),setTimeout(()=>{kt({name:"",last:"",email:"",phone:"",budget:"",company:"",timeline:"",privacyPolicyChecked:!1,preferredContact:"",examples:"",selectedService:"",message:""})},1e4),!0):!1}async function qt(M){t(!0),console.log("Form submitted!"),M.preventDefault(),Nt(!0);const Dt=Pg(),G={name:"",last:"",email:"",message:""};if(u===""&&(G.name="enter name."),O===""&&(G.phone="phone number."),b===""?G.email="enter email.":/\S+@\S+\.\S+/.test(b)||(G.email="enter a valid email address."),H===""&&(G.budget="add a budget range."),p===""&&(G.selectedService="select a service."),S===""&&(G.message="enter details."),wt===!1&&!wt&&(G.privacyPolicyChecked="Please agree to our privacy policy before submitting.",alert("Please agree to our privacy policy before submitting.")),G.name||G.last||G.email||G.phone||G.company||G.privacyPolicyChecked||G.budget||G.timeline||G.preferredContact||G.examples||G.selectedService||G.message){console.log("Error??"),kt(G),Nt(!1),setTimeout(()=>{kt({name:"",last:"",email:"",phone:"",budget:"",company:"",timeline:"",privacyPolicyChecked:!1,preferredContact:"",examples:"",selectedService:"",message:""})},1e4);return}try{await Rg(i,{"first-name":u,"last-name":f,email:b,"phone-number":ct,company:k,"budget-range":H,"project-timeline":_,"preferred-contact":E,examples:g,"selected-service":p,"service-details":S,time:Dt}),await zt(u,f,b,ct,H,k,_,E,g,p,S),re(),setTimeout(()=>{Nt(!1),c(!0),Ge(!1),F("US")},2e3)}catch(be){console.error("Error adding document: ",be),alert("An error occurred while submitting the form. Please try again later."),Nt(!1)}}function re(){h(""),w(""),U(""),x(""),$(""),D(""),m(""),T(""),v(""),W(""),P(""),kt({name:"",last:"",email:"",message:""})}async function zt(M,Dt,G,be,mn,pn,ir,vs,ws,or,gn){try{await Mg.send("service_fjrtjo6","template_9gwbth9",{to_email:G,subject:`Service Request Confirmation - ${M} ${Dt}`,first_name:M,last_name:Dt,email:G,phone:be,company:pn,budget:mn,timeline:ir,preferredContact:vs,examples:ws,selectedService:or,message:gn},"fhKiTQ4MUA5DjN9GO")}catch(ar){console.error("Error sending confirmation email: ",ar)}}return y.jsxs(y.Fragment,{children:[y.jsx("div",{className:" text-center isolate px-6 pt-12  lg:px-8 relative  sm:pt-32  ",children:y.jsx(Qy,{})}),y.jsxs("div",{className:"bg-[#FBFCFD] isolate",children:[!e&&y.jsxs("div",{children:[y.jsx(t_,{errors:Rt,handleSaveDraft:Bt,name:u,setName:h,last:f,setLastName:w,email:b,setEmail:x,message:S,setMessage:P,company:k,setCompany:D,country:j,setCountry:F,phone:O,setPhone:U,budget:H,setBudget:$,timeline:_,setTimeline:m,examples:g,setExamples:v,preferredContact:E,setPreferedContact:T,selectedService:p,setSelectedService:W,privacyPolicyChecked:wt,setPrivacyPolicyChecked:Ge}),!n&&y.jsx("div",{className:"flex items-center justify-center fixed inset-0 z-50 bg-black bg-opacity-50 p-4 cursor-pointer",onClick:()=>{t(!0)},children:y.jsx("div",{className:"relative w-full max-w-3xl max-h-[70vh] mx-auto bg-gray-200 rounded-lg shadow-lg p-3 lg:p-10 overflow-y-auto mt-16",onClick:M=>M.stopPropagation(),children:y.jsxs("div",{className:"bg-gray-200",children:[y.jsx("div",{className:"flex items-center justify-center",children:at?"Review Your Form":"Please Review Your Form Details Before Submitting"}),y.jsx("div",{className:"absolute top-6 right-3 lg:top-10 lg:right-10",onClick:()=>{t(!0)},children:y.jsx(n_,{className:"w-6 h-6 text-[#0089f9] hover:text-indigo-500 hover:scale-110"})}),y.jsx(e_,{handleSubmit:qt,initialDetails:{selectedService:p,name:u,last:f,email:b,country:j,phone:O,company:k,examples:g,budget:H,timeline:_,preferredContact:E,message:S,privacyPolicyChecked:wt}})]})})})]}),y.jsx("div",{className:"overflow-hidden mx-auto  max-w-5xl px-6 ",children:e&&y.jsx(Xy,{})}),$t&&y.jsx("div",{className:"flex items-center justify-center fixed inset-0 z-50 bg-black bg-opacity-50",children:y.jsx(vu,{message:"Submitting your form..."})}),!$t&&o&&y.jsx(y.Fragment,{children:y.jsx(Wy,{})}),y.jsx(Jy,{})]})]})}export{u_ as default};
