import{j as _}from"./index-C1AogXBd.js";import{r as L,R as He,L as ka,u as Xc}from"./vendor-_WFvOvAA.js";import{K as Ss,h as Yc,z as Jc,Q as Zc}from"./ui-Brgbgl7y.js";import{G as tu}from"./iconBase-CSFulkx_.js";function eu({title:e,titleId:t,...n},r){return L.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true","data-slot":"icon",ref:r,"aria-labelledby":t},n),e?L.createElement("title",{id:t},e):null,L.createElement("path",{fillRule:"evenodd",d:"M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z",clipRule:"evenodd"}))}const nu=L.forwardRef(eu);function ru({title:e,titleId:t,...n},r){return L.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:r,"aria-labelledby":t},n),e?L.createElement("title",{id:t},e):null,L.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"}))}const su=L.forwardRef(ru);var Fo={};/**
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
 */const Da=function(e){const t=[];let n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t},iu=function(e){const t=[];let n=0,r=0;for(;n<e.length;){const i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){const o=e[n++];t[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){const o=e[n++],l=e[n++],u=e[n++],h=((i&7)<<18|(o&63)<<12|(l&63)<<6|u&63)-65536;t[r++]=String.fromCharCode(55296+(h>>10)),t[r++]=String.fromCharCode(56320+(h&1023))}else{const o=e[n++],l=e[n++];t[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|l&63)}}return t.join("")},Oa={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<e.length;i+=3){const o=e[i],l=i+1<e.length,u=l?e[i+1]:0,h=i+2<e.length,m=h?e[i+2]:0,w=o>>2,A=(o&3)<<4|u>>4;let x=(u&15)<<2|m>>6,P=m&63;h||(P=64,l||(x=64)),r.push(n[w],n[A],n[x],n[P])}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(Da(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):iu(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<e.length;){const o=n[e.charAt(i++)],u=i<e.length?n[e.charAt(i)]:0;++i;const m=i<e.length?n[e.charAt(i)]:64;++i;const A=i<e.length?n[e.charAt(i)]:64;if(++i,o==null||u==null||m==null||A==null)throw new ou;const x=o<<2|u>>4;if(r.push(x),m!==64){const P=u<<4&240|m>>2;if(r.push(P),A!==64){const C=m<<6&192|A;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};class ou extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const au=function(e){const t=Da(e);return Oa.encodeByteArray(t,!0)},Pr=function(e){return au(e).replace(/\./g,"")},lu=function(e){try{return Oa.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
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
 */function cu(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const uu=()=>cu().__FIREBASE_DEFAULTS__,hu=()=>{if(typeof process>"u"||typeof Fo>"u")return;const e=Fo.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},du=()=>{if(typeof document>"u")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=e&&lu(e[1]);return t&&JSON.parse(t)},di=()=>{try{return uu()||hu()||du()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}},fu=e=>{var t,n;return(n=(t=di())===null||t===void 0?void 0:t.emulatorHosts)===null||n===void 0?void 0:n[e]},mu=e=>{const t=fu(e);if(!t)return;const n=t.lastIndexOf(":");if(n<=0||n+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const r=parseInt(t.substring(n+1),10);return t[0]==="["?[t.substring(1,n-1),r]:[t.substring(0,n),r]},Fa=()=>{var e;return(e=di())===null||e===void 0?void 0:e.config};/**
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
 */class pu{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,r))}}}/**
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
 */function gu(e,t){if(e.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=t||"demo-project",i=e.iat||0,o=e.sub||e.user_id;if(!o)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const l=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:o,user_id:o,firebase:{sign_in_provider:"custom",identities:{}}},e);return[Pr(JSON.stringify(n)),Pr(JSON.stringify(l)),""].join(".")}/**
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
 */function yu(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function _u(){var e;const t=(e=di())===null||e===void 0?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function vu(){return!_u()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Eu(){try{return typeof indexedDB=="object"}catch{return!1}}function wu(){return new Promise((e,t)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var o;t(((o=i.error)===null||o===void 0?void 0:o.message)||"")}}catch(n){t(n)}})}/**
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
 */const Tu="FirebaseError";class en extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=Tu,Object.setPrototypeOf(this,en.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ja.prototype.create)}}class ja{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){const r=n[0]||{},i=`${this.service}/${t}`,o=this.errors[t],l=o?Iu(o,r):"Error",u=`${this.serviceName}: ${l} (${i}).`;return new en(i,u,r)}}function Iu(e,t){return e.replace(Au,(n,r)=>{const i=t[r];return i!=null?String(i):`<${r}?>`})}const Au=/\{\$([^}]+)}/g;function Bs(e,t){if(e===t)return!0;const n=Object.keys(e),r=Object.keys(t);for(const i of n){if(!r.includes(i))return!1;const o=e[i],l=t[i];if(jo(o)&&jo(l)){if(!Bs(o,l))return!1}else if(o!==l)return!1}for(const i of r)if(!n.includes(i))return!1;return!0}function jo(e){return e!==null&&typeof e=="object"}/**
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
 */function On(e){return e&&e._delegate?e._delegate:e}class Fn{constructor(t,n,r){this.name=t,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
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
 */const Ie="[DEFAULT]";/**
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
 */class bu{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){const r=new pu;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){var n;const r=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),i=(n=t==null?void 0:t.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(o){if(i)return null;throw o}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(Su(t))try{this.getOrInitializeService({instanceIdentifier:Ie})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch{}}}}clearInstance(t=Ie){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=Ie){return this.instances.has(t)}getOptions(t=Ie){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:n={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[o,l]of this.instancesDeferred.entries()){const u=this.normalizeInstanceIdentifier(o);r===u&&l.resolve(i)}return i}onInit(t,n){var r;const i=this.normalizeInstanceIdentifier(n),o=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;o.add(t),this.onInitCallbacks.set(i,o);const l=this.instances.get(i);return l&&t(l,i),()=>{o.delete(t)}}invokeOnInitCallbacks(t,n){const r=this.onInitCallbacks.get(n);if(r)for(const i of r)try{i(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:xu(t),options:n}),this.instances.set(t,r),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=Ie){return this.component?this.component.multipleInstances?t:Ie:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function xu(e){return e===Ie?void 0:e}function Su(e){return e.instantiationMode==="EAGER"}/**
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
 */class Cu{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const n=new bu(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var K;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(K||(K={}));const Ru={debug:K.DEBUG,verbose:K.VERBOSE,info:K.INFO,warn:K.WARN,error:K.ERROR,silent:K.SILENT},Pu=K.INFO,Nu={[K.DEBUG]:"log",[K.VERBOSE]:"log",[K.INFO]:"info",[K.WARN]:"warn",[K.ERROR]:"error"},Vu=(e,t,...n)=>{if(t<e.logLevel)return;const r=new Date().toISOString(),i=Nu[t];if(i)console[i](`[${r}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class Ma{constructor(t){this.name=t,this._logLevel=Pu,this._logHandler=Vu,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in K))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Ru[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,K.DEBUG,...t),this._logHandler(this,K.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,K.VERBOSE,...t),this._logHandler(this,K.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,K.INFO,...t),this._logHandler(this,K.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,K.WARN,...t),this._logHandler(this,K.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,K.ERROR,...t),this._logHandler(this,K.ERROR,...t)}}const ku=(e,t)=>t.some(n=>e instanceof n);let Mo,Lo;function Du(){return Mo||(Mo=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Ou(){return Lo||(Lo=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const La=new WeakMap,Us=new WeakMap,$a=new WeakMap,Cs=new WeakMap,fi=new WeakMap;function Fu(e){const t=new Promise((n,r)=>{const i=()=>{e.removeEventListener("success",o),e.removeEventListener("error",l)},o=()=>{n(he(e.result)),i()},l=()=>{r(e.error),i()};e.addEventListener("success",o),e.addEventListener("error",l)});return t.then(n=>{n instanceof IDBCursor&&La.set(n,e)}).catch(()=>{}),fi.set(t,e),t}function ju(e){if(Us.has(e))return;const t=new Promise((n,r)=>{const i=()=>{e.removeEventListener("complete",o),e.removeEventListener("error",l),e.removeEventListener("abort",l)},o=()=>{n(),i()},l=()=>{r(e.error||new DOMException("AbortError","AbortError")),i()};e.addEventListener("complete",o),e.addEventListener("error",l),e.addEventListener("abort",l)});Us.set(e,t)}let qs={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return Us.get(e);if(t==="objectStoreNames")return e.objectStoreNames||$a.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return he(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function Mu(e){qs=e(qs)}function Lu(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){const r=e.call(Rs(this),t,...n);return $a.set(r,t.sort?t.sort():[t]),he(r)}:Ou().includes(e)?function(...t){return e.apply(Rs(this),t),he(La.get(this))}:function(...t){return he(e.apply(Rs(this),t))}}function $u(e){return typeof e=="function"?Lu(e):(e instanceof IDBTransaction&&ju(e),ku(e,Du())?new Proxy(e,qs):e)}function he(e){if(e instanceof IDBRequest)return Fu(e);if(Cs.has(e))return Cs.get(e);const t=$u(e);return t!==e&&(Cs.set(e,t),fi.set(t,e)),t}const Rs=e=>fi.get(e);function Bu(e,t,{blocked:n,upgrade:r,blocking:i,terminated:o}={}){const l=indexedDB.open(e,t),u=he(l);return r&&l.addEventListener("upgradeneeded",h=>{r(he(l.result),h.oldVersion,h.newVersion,he(l.transaction),h)}),n&&l.addEventListener("blocked",h=>n(h.oldVersion,h.newVersion,h)),u.then(h=>{o&&h.addEventListener("close",()=>o()),i&&h.addEventListener("versionchange",m=>i(m.oldVersion,m.newVersion,m))}).catch(()=>{}),u}const Uu=["get","getKey","getAll","getAllKeys","count"],qu=["put","add","delete","clear"],Ps=new Map;function $o(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(Ps.get(t))return Ps.get(t);const n=t.replace(/FromIndex$/,""),r=t!==n,i=qu.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Uu.includes(n)))return;const o=async function(l,...u){const h=this.transaction(l,i?"readwrite":"readonly");let m=h.store;return r&&(m=m.index(u.shift())),(await Promise.all([m[n](...u),i&&h.done]))[0]};return Ps.set(t,o),o}Mu(e=>({...e,get:(t,n,r)=>$o(t,n)||e.get(t,n,r),has:(t,n)=>!!$o(t,n)||e.has(t,n)}));/**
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
 */class zu{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Gu(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function Gu(e){const t=e.getComponent();return(t==null?void 0:t.type)==="VERSION"}const zs="@firebase/app",Bo="0.10.13";/**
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
 */const se=new Ma("@firebase/app"),Hu="@firebase/app-compat",Ku="@firebase/analytics-compat",Wu="@firebase/analytics",Qu="@firebase/app-check-compat",Xu="@firebase/app-check",Yu="@firebase/auth",Ju="@firebase/auth-compat",Zu="@firebase/database",th="@firebase/data-connect",eh="@firebase/database-compat",nh="@firebase/functions",rh="@firebase/functions-compat",sh="@firebase/installations",ih="@firebase/installations-compat",oh="@firebase/messaging",ah="@firebase/messaging-compat",lh="@firebase/performance",ch="@firebase/performance-compat",uh="@firebase/remote-config",hh="@firebase/remote-config-compat",dh="@firebase/storage",fh="@firebase/storage-compat",mh="@firebase/firestore",ph="@firebase/vertexai-preview",gh="@firebase/firestore-compat",yh="firebase",_h="10.14.1";/**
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
 */const Gs="[DEFAULT]",vh={[zs]:"fire-core",[Hu]:"fire-core-compat",[Wu]:"fire-analytics",[Ku]:"fire-analytics-compat",[Xu]:"fire-app-check",[Qu]:"fire-app-check-compat",[Yu]:"fire-auth",[Ju]:"fire-auth-compat",[Zu]:"fire-rtdb",[th]:"fire-data-connect",[eh]:"fire-rtdb-compat",[nh]:"fire-fn",[rh]:"fire-fn-compat",[sh]:"fire-iid",[ih]:"fire-iid-compat",[oh]:"fire-fcm",[ah]:"fire-fcm-compat",[lh]:"fire-perf",[ch]:"fire-perf-compat",[uh]:"fire-rc",[hh]:"fire-rc-compat",[dh]:"fire-gcs",[fh]:"fire-gcs-compat",[mh]:"fire-fst",[gh]:"fire-fst-compat",[ph]:"fire-vertex","fire-js":"fire-js",[yh]:"fire-js-all"};/**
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
 */const Nr=new Map,Eh=new Map,Hs=new Map;function Uo(e,t){try{e.container.addComponent(t)}catch(n){se.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function Vr(e){const t=e.name;if(Hs.has(t))return se.debug(`There were multiple attempts to register component ${t}.`),!1;Hs.set(t,e);for(const n of Nr.values())Uo(n,e);for(const n of Eh.values())Uo(n,e);return!0}function wh(e,t){const n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}/**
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
 */const Th={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},de=new ja("app","Firebase",Th);/**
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
 */class Ih{constructor(t,n,r){this._isDeleted=!1,this._options=Object.assign({},t),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Fn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw de.create("app-deleted",{appName:this._name})}}/**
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
 */const Ah=_h;function Ba(e,t={}){let n=e;typeof t!="object"&&(t={name:t});const r=Object.assign({name:Gs,automaticDataCollectionEnabled:!1},t),i=r.name;if(typeof i!="string"||!i)throw de.create("bad-app-name",{appName:String(i)});if(n||(n=Fa()),!n)throw de.create("no-options");const o=Nr.get(i);if(o){if(Bs(n,o.options)&&Bs(r,o.config))return o;throw de.create("duplicate-app",{appName:i})}const l=new Cu(i);for(const h of Hs.values())l.addComponent(h);const u=new Ih(n,r,l);return Nr.set(i,u),u}function bh(e=Gs){const t=Nr.get(e);if(!t&&e===Gs&&Fa())return Ba();if(!t)throw de.create("no-app",{appName:e});return t}function qe(e,t,n){var r;let i=(r=vh[e])!==null&&r!==void 0?r:e;n&&(i+=`-${n}`);const o=i.match(/\s|\//),l=t.match(/\s|\//);if(o||l){const u=[`Unable to register library "${i}" with version "${t}":`];o&&u.push(`library name "${i}" contains illegal characters (whitespace or "/")`),o&&l&&u.push("and"),l&&u.push(`version name "${t}" contains illegal characters (whitespace or "/")`),se.warn(u.join(" "));return}Vr(new Fn(`${i}-version`,()=>({library:i,version:t}),"VERSION"))}/**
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
 */const xh="firebase-heartbeat-database",Sh=1,jn="firebase-heartbeat-store";let Ns=null;function Ua(){return Ns||(Ns=Bu(xh,Sh,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(jn)}catch(n){console.warn(n)}}}}).catch(e=>{throw de.create("idb-open",{originalErrorMessage:e.message})})),Ns}async function Ch(e){try{const n=(await Ua()).transaction(jn),r=await n.objectStore(jn).get(qa(e));return await n.done,r}catch(t){if(t instanceof en)se.warn(t.message);else{const n=de.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});se.warn(n.message)}}}async function qo(e,t){try{const r=(await Ua()).transaction(jn,"readwrite");await r.objectStore(jn).put(t,qa(e)),await r.done}catch(n){if(n instanceof en)se.warn(n.message);else{const r=de.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});se.warn(r.message)}}}function qa(e){return`${e.name}!${e.options.appId}`}/**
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
 */const Rh=1024,Ph=30*24*60*60*1e3;class Nh{constructor(t){this.container=t,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new kh(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=zo();return((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(l=>l.date===o)?void 0:(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(l=>{const u=new Date(l.date).valueOf();return Date.now()-u<=Ph}),this._storage.overwrite(this._heartbeatsCache))}catch(r){se.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=zo(),{heartbeatsToSend:r,unsentEntries:i}=Vh(this._heartbeatsCache.heartbeats),o=Pr(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(n){return se.warn(n),""}}}function zo(){return new Date().toISOString().substring(0,10)}function Vh(e,t=Rh){const n=[];let r=e.slice();for(const i of e){const o=n.find(l=>l.agent===i.agent);if(o){if(o.dates.push(i.date),Go(n)>t){o.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Go(n)>t){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class kh{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Eu()?wu().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Ch(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return qo(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return qo(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}}function Go(e){return Pr(JSON.stringify({version:2,heartbeats:e})).length}/**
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
 */function Dh(e){Vr(new Fn("platform-logger",t=>new zu(t),"PRIVATE")),Vr(new Fn("heartbeat",t=>new Nh(t),"PRIVATE")),qe(zs,Bo,e),qe(zs,Bo,"esm2017"),qe("fire-js","")}Dh("");var Oh="firebase",Fh="10.14.1";/**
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
 */qe(Oh,Fh,"app");var Ho=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var za;(function(){var e;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(y,f){function g(){}g.prototype=f.prototype,y.D=f.prototype,y.prototype=new g,y.prototype.constructor=y,y.C=function(v,E,T){for(var p=Array(arguments.length-2),q=2;q<arguments.length;q++)p[q-2]=arguments[q];return f.prototype[E].apply(v,p)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}t(r,n),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(y,f,g){g||(g=0);var v=Array(16);if(typeof f=="string")for(var E=0;16>E;++E)v[E]=f.charCodeAt(g++)|f.charCodeAt(g++)<<8|f.charCodeAt(g++)<<16|f.charCodeAt(g++)<<24;else for(E=0;16>E;++E)v[E]=f[g++]|f[g++]<<8|f[g++]<<16|f[g++]<<24;f=y.g[0],g=y.g[1],E=y.g[2];var T=y.g[3],p=f+(T^g&(E^T))+v[0]+3614090360&4294967295;f=g+(p<<7&4294967295|p>>>25),p=T+(E^f&(g^E))+v[1]+3905402710&4294967295,T=f+(p<<12&4294967295|p>>>20),p=E+(g^T&(f^g))+v[2]+606105819&4294967295,E=T+(p<<17&4294967295|p>>>15),p=g+(f^E&(T^f))+v[3]+3250441966&4294967295,g=E+(p<<22&4294967295|p>>>10),p=f+(T^g&(E^T))+v[4]+4118548399&4294967295,f=g+(p<<7&4294967295|p>>>25),p=T+(E^f&(g^E))+v[5]+1200080426&4294967295,T=f+(p<<12&4294967295|p>>>20),p=E+(g^T&(f^g))+v[6]+2821735955&4294967295,E=T+(p<<17&4294967295|p>>>15),p=g+(f^E&(T^f))+v[7]+4249261313&4294967295,g=E+(p<<22&4294967295|p>>>10),p=f+(T^g&(E^T))+v[8]+1770035416&4294967295,f=g+(p<<7&4294967295|p>>>25),p=T+(E^f&(g^E))+v[9]+2336552879&4294967295,T=f+(p<<12&4294967295|p>>>20),p=E+(g^T&(f^g))+v[10]+4294925233&4294967295,E=T+(p<<17&4294967295|p>>>15),p=g+(f^E&(T^f))+v[11]+2304563134&4294967295,g=E+(p<<22&4294967295|p>>>10),p=f+(T^g&(E^T))+v[12]+1804603682&4294967295,f=g+(p<<7&4294967295|p>>>25),p=T+(E^f&(g^E))+v[13]+4254626195&4294967295,T=f+(p<<12&4294967295|p>>>20),p=E+(g^T&(f^g))+v[14]+2792965006&4294967295,E=T+(p<<17&4294967295|p>>>15),p=g+(f^E&(T^f))+v[15]+1236535329&4294967295,g=E+(p<<22&4294967295|p>>>10),p=f+(E^T&(g^E))+v[1]+4129170786&4294967295,f=g+(p<<5&4294967295|p>>>27),p=T+(g^E&(f^g))+v[6]+3225465664&4294967295,T=f+(p<<9&4294967295|p>>>23),p=E+(f^g&(T^f))+v[11]+643717713&4294967295,E=T+(p<<14&4294967295|p>>>18),p=g+(T^f&(E^T))+v[0]+3921069994&4294967295,g=E+(p<<20&4294967295|p>>>12),p=f+(E^T&(g^E))+v[5]+3593408605&4294967295,f=g+(p<<5&4294967295|p>>>27),p=T+(g^E&(f^g))+v[10]+38016083&4294967295,T=f+(p<<9&4294967295|p>>>23),p=E+(f^g&(T^f))+v[15]+3634488961&4294967295,E=T+(p<<14&4294967295|p>>>18),p=g+(T^f&(E^T))+v[4]+3889429448&4294967295,g=E+(p<<20&4294967295|p>>>12),p=f+(E^T&(g^E))+v[9]+568446438&4294967295,f=g+(p<<5&4294967295|p>>>27),p=T+(g^E&(f^g))+v[14]+3275163606&4294967295,T=f+(p<<9&4294967295|p>>>23),p=E+(f^g&(T^f))+v[3]+4107603335&4294967295,E=T+(p<<14&4294967295|p>>>18),p=g+(T^f&(E^T))+v[8]+1163531501&4294967295,g=E+(p<<20&4294967295|p>>>12),p=f+(E^T&(g^E))+v[13]+2850285829&4294967295,f=g+(p<<5&4294967295|p>>>27),p=T+(g^E&(f^g))+v[2]+4243563512&4294967295,T=f+(p<<9&4294967295|p>>>23),p=E+(f^g&(T^f))+v[7]+1735328473&4294967295,E=T+(p<<14&4294967295|p>>>18),p=g+(T^f&(E^T))+v[12]+2368359562&4294967295,g=E+(p<<20&4294967295|p>>>12),p=f+(g^E^T)+v[5]+4294588738&4294967295,f=g+(p<<4&4294967295|p>>>28),p=T+(f^g^E)+v[8]+2272392833&4294967295,T=f+(p<<11&4294967295|p>>>21),p=E+(T^f^g)+v[11]+1839030562&4294967295,E=T+(p<<16&4294967295|p>>>16),p=g+(E^T^f)+v[14]+4259657740&4294967295,g=E+(p<<23&4294967295|p>>>9),p=f+(g^E^T)+v[1]+2763975236&4294967295,f=g+(p<<4&4294967295|p>>>28),p=T+(f^g^E)+v[4]+1272893353&4294967295,T=f+(p<<11&4294967295|p>>>21),p=E+(T^f^g)+v[7]+4139469664&4294967295,E=T+(p<<16&4294967295|p>>>16),p=g+(E^T^f)+v[10]+3200236656&4294967295,g=E+(p<<23&4294967295|p>>>9),p=f+(g^E^T)+v[13]+681279174&4294967295,f=g+(p<<4&4294967295|p>>>28),p=T+(f^g^E)+v[0]+3936430074&4294967295,T=f+(p<<11&4294967295|p>>>21),p=E+(T^f^g)+v[3]+3572445317&4294967295,E=T+(p<<16&4294967295|p>>>16),p=g+(E^T^f)+v[6]+76029189&4294967295,g=E+(p<<23&4294967295|p>>>9),p=f+(g^E^T)+v[9]+3654602809&4294967295,f=g+(p<<4&4294967295|p>>>28),p=T+(f^g^E)+v[12]+3873151461&4294967295,T=f+(p<<11&4294967295|p>>>21),p=E+(T^f^g)+v[15]+530742520&4294967295,E=T+(p<<16&4294967295|p>>>16),p=g+(E^T^f)+v[2]+3299628645&4294967295,g=E+(p<<23&4294967295|p>>>9),p=f+(E^(g|~T))+v[0]+4096336452&4294967295,f=g+(p<<6&4294967295|p>>>26),p=T+(g^(f|~E))+v[7]+1126891415&4294967295,T=f+(p<<10&4294967295|p>>>22),p=E+(f^(T|~g))+v[14]+2878612391&4294967295,E=T+(p<<15&4294967295|p>>>17),p=g+(T^(E|~f))+v[5]+4237533241&4294967295,g=E+(p<<21&4294967295|p>>>11),p=f+(E^(g|~T))+v[12]+1700485571&4294967295,f=g+(p<<6&4294967295|p>>>26),p=T+(g^(f|~E))+v[3]+2399980690&4294967295,T=f+(p<<10&4294967295|p>>>22),p=E+(f^(T|~g))+v[10]+4293915773&4294967295,E=T+(p<<15&4294967295|p>>>17),p=g+(T^(E|~f))+v[1]+2240044497&4294967295,g=E+(p<<21&4294967295|p>>>11),p=f+(E^(g|~T))+v[8]+1873313359&4294967295,f=g+(p<<6&4294967295|p>>>26),p=T+(g^(f|~E))+v[15]+4264355552&4294967295,T=f+(p<<10&4294967295|p>>>22),p=E+(f^(T|~g))+v[6]+2734768916&4294967295,E=T+(p<<15&4294967295|p>>>17),p=g+(T^(E|~f))+v[13]+1309151649&4294967295,g=E+(p<<21&4294967295|p>>>11),p=f+(E^(g|~T))+v[4]+4149444226&4294967295,f=g+(p<<6&4294967295|p>>>26),p=T+(g^(f|~E))+v[11]+3174756917&4294967295,T=f+(p<<10&4294967295|p>>>22),p=E+(f^(T|~g))+v[2]+718787259&4294967295,E=T+(p<<15&4294967295|p>>>17),p=g+(T^(E|~f))+v[9]+3951481745&4294967295,y.g[0]=y.g[0]+f&4294967295,y.g[1]=y.g[1]+(E+(p<<21&4294967295|p>>>11))&4294967295,y.g[2]=y.g[2]+E&4294967295,y.g[3]=y.g[3]+T&4294967295}r.prototype.u=function(y,f){f===void 0&&(f=y.length);for(var g=f-this.blockSize,v=this.B,E=this.h,T=0;T<f;){if(E==0)for(;T<=g;)i(this,y,T),T+=this.blockSize;if(typeof y=="string"){for(;T<f;)if(v[E++]=y.charCodeAt(T++),E==this.blockSize){i(this,v),E=0;break}}else for(;T<f;)if(v[E++]=y[T++],E==this.blockSize){i(this,v),E=0;break}}this.h=E,this.o+=f},r.prototype.v=function(){var y=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);y[0]=128;for(var f=1;f<y.length-8;++f)y[f]=0;var g=8*this.o;for(f=y.length-8;f<y.length;++f)y[f]=g&255,g/=256;for(this.u(y),y=Array(16),f=g=0;4>f;++f)for(var v=0;32>v;v+=8)y[g++]=this.g[f]>>>v&255;return y};function o(y,f){var g=u;return Object.prototype.hasOwnProperty.call(g,y)?g[y]:g[y]=f(y)}function l(y,f){this.h=f;for(var g=[],v=!0,E=y.length-1;0<=E;E--){var T=y[E]|0;v&&T==f||(g[E]=T,v=!1)}this.g=g}var u={};function h(y){return-128<=y&&128>y?o(y,function(f){return new l([f|0],0>f?-1:0)}):new l([y|0],0>y?-1:0)}function m(y){if(isNaN(y)||!isFinite(y))return A;if(0>y)return D(m(-y));for(var f=[],g=1,v=0;y>=g;v++)f[v]=y/g|0,g*=4294967296;return new l(f,0)}function w(y,f){if(y.length==0)throw Error("number format error: empty string");if(f=f||10,2>f||36<f)throw Error("radix out of range: "+f);if(y.charAt(0)=="-")return D(w(y.substring(1),f));if(0<=y.indexOf("-"))throw Error('number format error: interior "-" character');for(var g=m(Math.pow(f,8)),v=A,E=0;E<y.length;E+=8){var T=Math.min(8,y.length-E),p=parseInt(y.substring(E,E+T),f);8>T?(T=m(Math.pow(f,T)),v=v.j(T).add(m(p))):(v=v.j(g),v=v.add(m(p)))}return v}var A=h(0),x=h(1),P=h(16777216);e=l.prototype,e.m=function(){if(k(this))return-D(this).m();for(var y=0,f=1,g=0;g<this.g.length;g++){var v=this.i(g);y+=(0<=v?v:4294967296+v)*f,f*=4294967296}return y},e.toString=function(y){if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(C(this))return"0";if(k(this))return"-"+D(this).toString(y);for(var f=m(Math.pow(y,6)),g=this,v="";;){var E=W(g,f).g;g=j(g,E.j(f));var T=((0<g.g.length?g.g[0]:g.h)>>>0).toString(y);if(g=E,C(g))return T+v;for(;6>T.length;)T="0"+T;v=T+v}},e.i=function(y){return 0>y?0:y<this.g.length?this.g[y]:this.h};function C(y){if(y.h!=0)return!1;for(var f=0;f<y.g.length;f++)if(y.g[f]!=0)return!1;return!0}function k(y){return y.h==-1}e.l=function(y){return y=j(this,y),k(y)?-1:C(y)?0:1};function D(y){for(var f=y.g.length,g=[],v=0;v<f;v++)g[v]=~y.g[v];return new l(g,~y.h).add(x)}e.abs=function(){return k(this)?D(this):this},e.add=function(y){for(var f=Math.max(this.g.length,y.g.length),g=[],v=0,E=0;E<=f;E++){var T=v+(this.i(E)&65535)+(y.i(E)&65535),p=(T>>>16)+(this.i(E)>>>16)+(y.i(E)>>>16);v=p>>>16,T&=65535,p&=65535,g[E]=p<<16|T}return new l(g,g[g.length-1]&-2147483648?-1:0)};function j(y,f){return y.add(D(f))}e.j=function(y){if(C(this)||C(y))return A;if(k(this))return k(y)?D(this).j(D(y)):D(D(this).j(y));if(k(y))return D(this.j(D(y)));if(0>this.l(P)&&0>y.l(P))return m(this.m()*y.m());for(var f=this.g.length+y.g.length,g=[],v=0;v<2*f;v++)g[v]=0;for(v=0;v<this.g.length;v++)for(var E=0;E<y.g.length;E++){var T=this.i(v)>>>16,p=this.i(v)&65535,q=y.i(E)>>>16,Tt=y.i(E)&65535;g[2*v+2*E]+=p*Tt,V(g,2*v+2*E),g[2*v+2*E+1]+=T*Tt,V(g,2*v+2*E+1),g[2*v+2*E+1]+=p*q,V(g,2*v+2*E+1),g[2*v+2*E+2]+=T*q,V(g,2*v+2*E+2)}for(v=0;v<f;v++)g[v]=g[2*v+1]<<16|g[2*v];for(v=f;v<2*f;v++)g[v]=0;return new l(g,0)};function V(y,f){for(;(y[f]&65535)!=y[f];)y[f+1]+=y[f]>>>16,y[f]&=65535,f++}function $(y,f){this.g=y,this.h=f}function W(y,f){if(C(f))throw Error("division by zero");if(C(y))return new $(A,A);if(k(y))return f=W(D(y),f),new $(D(f.g),D(f.h));if(k(f))return f=W(y,D(f)),new $(D(f.g),f.h);if(30<y.g.length){if(k(y)||k(f))throw Error("slowDivide_ only works with positive integers.");for(var g=x,v=f;0>=v.l(y);)g=Q(g),v=Q(v);var E=z(g,1),T=z(v,1);for(v=z(v,2),g=z(g,2);!C(v);){var p=T.add(v);0>=p.l(y)&&(E=E.add(g),T=p),v=z(v,1),g=z(g,1)}return f=j(y,E.j(f)),new $(E,f)}for(E=A;0<=y.l(f);){for(g=Math.max(1,Math.floor(y.m()/f.m())),v=Math.ceil(Math.log(g)/Math.LN2),v=48>=v?1:Math.pow(2,v-48),T=m(g),p=T.j(f);k(p)||0<p.l(y);)g-=v,T=m(g),p=T.j(f);C(T)&&(T=x),E=E.add(T),y=j(y,p)}return new $(E,y)}e.A=function(y){return W(this,y).h},e.and=function(y){for(var f=Math.max(this.g.length,y.g.length),g=[],v=0;v<f;v++)g[v]=this.i(v)&y.i(v);return new l(g,this.h&y.h)},e.or=function(y){for(var f=Math.max(this.g.length,y.g.length),g=[],v=0;v<f;v++)g[v]=this.i(v)|y.i(v);return new l(g,this.h|y.h)},e.xor=function(y){for(var f=Math.max(this.g.length,y.g.length),g=[],v=0;v<f;v++)g[v]=this.i(v)^y.i(v);return new l(g,this.h^y.h)};function Q(y){for(var f=y.g.length+1,g=[],v=0;v<f;v++)g[v]=y.i(v)<<1|y.i(v-1)>>>31;return new l(g,y.h)}function z(y,f){var g=f>>5;f%=32;for(var v=y.g.length-g,E=[],T=0;T<v;T++)E[T]=0<f?y.i(T+g)>>>f|y.i(T+g+1)<<32-f:y.i(T+g);return new l(E,y.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,l.prototype.add=l.prototype.add,l.prototype.multiply=l.prototype.j,l.prototype.modulo=l.prototype.A,l.prototype.compare=l.prototype.l,l.prototype.toNumber=l.prototype.m,l.prototype.toString=l.prototype.toString,l.prototype.getBits=l.prototype.i,l.fromNumber=m,l.fromString=w,za=l}).apply(typeof Ho<"u"?Ho:typeof self<"u"?self:typeof window<"u"?window:{});var yr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Ga,bn,Ha,Tr,Ks,Ka,Wa,Qa;(function(){var e,t=typeof Object.defineProperties=="function"?Object.defineProperty:function(s,a,c){return s==Array.prototype||s==Object.prototype||(s[a]=c.value),s};function n(s){s=[typeof globalThis=="object"&&globalThis,s,typeof window=="object"&&window,typeof self=="object"&&self,typeof yr=="object"&&yr];for(var a=0;a<s.length;++a){var c=s[a];if(c&&c.Math==Math)return c}throw Error("Cannot find global object")}var r=n(this);function i(s,a){if(a)t:{var c=r;s=s.split(".");for(var d=0;d<s.length-1;d++){var I=s[d];if(!(I in c))break t;c=c[I]}s=s[s.length-1],d=c[s],a=a(d),a!=d&&a!=null&&t(c,s,{configurable:!0,writable:!0,value:a})}}function o(s,a){s instanceof String&&(s+="");var c=0,d=!1,I={next:function(){if(!d&&c<s.length){var b=c++;return{value:a(b,s[b]),done:!1}}return d=!0,{done:!0,value:void 0}}};return I[Symbol.iterator]=function(){return I},I}i("Array.prototype.values",function(s){return s||function(){return o(this,function(a,c){return c})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var l=l||{},u=this||self;function h(s){var a=typeof s;return a=a!="object"?a:s?Array.isArray(s)?"array":a:"null",a=="array"||a=="object"&&typeof s.length=="number"}function m(s){var a=typeof s;return a=="object"&&s!=null||a=="function"}function w(s,a,c){return s.call.apply(s.bind,arguments)}function A(s,a,c){if(!s)throw Error();if(2<arguments.length){var d=Array.prototype.slice.call(arguments,2);return function(){var I=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(I,d),s.apply(a,I)}}return function(){return s.apply(a,arguments)}}function x(s,a,c){return x=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?w:A,x.apply(null,arguments)}function P(s,a){var c=Array.prototype.slice.call(arguments,1);return function(){var d=c.slice();return d.push.apply(d,arguments),s.apply(this,d)}}function C(s,a){function c(){}c.prototype=a.prototype,s.aa=a.prototype,s.prototype=new c,s.prototype.constructor=s,s.Qb=function(d,I,b){for(var N=Array(arguments.length-2),J=2;J<arguments.length;J++)N[J-2]=arguments[J];return a.prototype[I].apply(d,N)}}function k(s){const a=s.length;if(0<a){const c=Array(a);for(let d=0;d<a;d++)c[d]=s[d];return c}return[]}function D(s,a){for(let c=1;c<arguments.length;c++){const d=arguments[c];if(h(d)){const I=s.length||0,b=d.length||0;s.length=I+b;for(let N=0;N<b;N++)s[I+N]=d[N]}else s.push(d)}}class j{constructor(a,c){this.i=a,this.j=c,this.h=0,this.g=null}get(){let a;return 0<this.h?(this.h--,a=this.g,this.g=a.next,a.next=null):a=this.i(),a}}function V(s){return/^[\s\xa0]*$/.test(s)}function $(){var s=u.navigator;return s&&(s=s.userAgent)?s:""}function W(s){return W[" "](s),s}W[" "]=function(){};var Q=$().indexOf("Gecko")!=-1&&!($().toLowerCase().indexOf("webkit")!=-1&&$().indexOf("Edge")==-1)&&!($().indexOf("Trident")!=-1||$().indexOf("MSIE")!=-1)&&$().indexOf("Edge")==-1;function z(s,a,c){for(const d in s)a.call(c,s[d],d,s)}function y(s,a){for(const c in s)a.call(void 0,s[c],c,s)}function f(s){const a={};for(const c in s)a[c]=s[c];return a}const g="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function v(s,a){let c,d;for(let I=1;I<arguments.length;I++){d=arguments[I];for(c in d)s[c]=d[c];for(let b=0;b<g.length;b++)c=g[b],Object.prototype.hasOwnProperty.call(d,c)&&(s[c]=d[c])}}function E(s){var a=1;s=s.split(":");const c=[];for(;0<a&&s.length;)c.push(s.shift()),a--;return s.length&&c.push(s.join(":")),c}function T(s){u.setTimeout(()=>{throw s},0)}function p(){var s=Xt;let a=null;return s.g&&(a=s.g,s.g=s.g.next,s.g||(s.h=null),a.next=null),a}class q{constructor(){this.h=this.g=null}add(a,c){const d=Tt.get();d.set(a,c),this.h?this.h.next=d:this.g=d,this.h=d}}var Tt=new j(()=>new ye,s=>s.reset());class ye{constructor(){this.next=this.g=this.h=null}set(a,c){this.h=a,this.g=c,this.next=null}reset(){this.next=this.g=this.h=null}}let Ft,kt=!1,Xt=new q,jt=()=>{const s=u.Promise.resolve(void 0);Ft=()=>{s.then(Dt)}};var Dt=()=>{for(var s;s=p();){try{s.h.call(s.g)}catch(c){T(c)}var a=Tt;a.j(s),100>a.h&&(a.h++,s.next=a.g,a.g=s)}kt=!1};function ft(){this.s=this.s,this.C=this.C}ft.prototype.s=!1,ft.prototype.ma=function(){this.s||(this.s=!0,this.N())},ft.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function ot(s,a){this.type=s,this.g=this.target=a,this.defaultPrevented=!1}ot.prototype.h=function(){this.defaultPrevented=!0};var rt=function(){if(!u.addEventListener||!Object.defineProperty)return!1;var s=!1,a=Object.defineProperty({},"passive",{get:function(){s=!0}});try{const c=()=>{};u.addEventListener("test",c,a),u.removeEventListener("test",c,a)}catch{}return s}();function Mt(s,a){if(ot.call(this,s?s.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,s){var c=this.type=s.type,d=s.changedTouches&&s.changedTouches.length?s.changedTouches[0]:null;if(this.target=s.target||s.srcElement,this.g=a,a=s.relatedTarget){if(Q){t:{try{W(a.nodeName);var I=!0;break t}catch{}I=!1}I||(a=null)}}else c=="mouseover"?a=s.fromElement:c=="mouseout"&&(a=s.toElement);this.relatedTarget=a,d?(this.clientX=d.clientX!==void 0?d.clientX:d.pageX,this.clientY=d.clientY!==void 0?d.clientY:d.pageY,this.screenX=d.screenX||0,this.screenY=d.screenY||0):(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0),this.button=s.button,this.key=s.key||"",this.ctrlKey=s.ctrlKey,this.altKey=s.altKey,this.shiftKey=s.shiftKey,this.metaKey=s.metaKey,this.pointerId=s.pointerId||0,this.pointerType=typeof s.pointerType=="string"?s.pointerType:ie[s.pointerType]||"",this.state=s.state,this.i=s,s.defaultPrevented&&Mt.aa.h.call(this)}}C(Mt,ot);var ie={2:"touch",3:"pen",4:"mouse"};Mt.prototype.h=function(){Mt.aa.h.call(this);var s=this.i;s.preventDefault?s.preventDefault():s.returnValue=!1};var Pt="closure_listenable_"+(1e6*Math.random()|0),ut=0;function Yt(s,a,c,d,I){this.listener=s,this.proxy=null,this.src=a,this.type=c,this.capture=!!d,this.ha=I,this.key=++ut,this.da=this.fa=!1}function F(s){s.da=!0,s.listener=null,s.proxy=null,s.src=null,s.ha=null}function Jt(s){this.src=s,this.g={},this.h=0}Jt.prototype.add=function(s,a,c,d,I){var b=s.toString();s=this.g[b],s||(s=this.g[b]=[],this.h++);var N=_e(s,a,d,I);return-1<N?(a=s[N],c||(a.fa=!1)):(a=new Yt(a,this.src,b,!!d,I),a.fa=c,s.push(a)),a};function st(s,a){var c=a.type;if(c in s.g){var d=s.g[c],I=Array.prototype.indexOf.call(d,a,void 0),b;(b=0<=I)&&Array.prototype.splice.call(d,I,1),b&&(F(a),s.g[c].length==0&&(delete s.g[c],s.h--))}}function _e(s,a,c,d){for(var I=0;I<s.length;++I){var b=s[I];if(!b.da&&b.listener==a&&b.capture==!!c&&b.ha==d)return I}return-1}var on="closure_lm_"+(1e6*Math.random()|0),an={};function Jn(s,a,c,d,I){if(Array.isArray(a)){for(var b=0;b<a.length;b++)Jn(s,a[b],c,d,I);return null}return c=Li(c),s&&s[Pt]?s.K(a,c,m(d)?!!d.capture:!1,I):as(s,a,c,!1,d,I)}function as(s,a,c,d,I,b){if(!a)throw Error("Invalid event type");var N=m(I)?!!I.capture:!!I,J=cs(s);if(J||(s[on]=J=new Jt(s)),c=J.add(a,c,d,N,b),c.proxy)return c;if(d=ls(),c.proxy=d,d.src=s,d.listener=c,s.addEventListener)rt||(I=N),I===void 0&&(I=!1),s.addEventListener(a.toString(),d,I);else if(s.attachEvent)s.attachEvent(tr(a.toString()),d);else if(s.addListener&&s.removeListener)s.addListener(d);else throw Error("addEventListener and attachEvent are unavailable.");return c}function ls(){function s(c){return a.call(s.src,s.listener,c)}const a=Ic;return s}function Zn(s,a,c,d,I){if(Array.isArray(a))for(var b=0;b<a.length;b++)Zn(s,a[b],c,d,I);else d=m(d)?!!d.capture:!!d,c=Li(c),s&&s[Pt]?(s=s.i,a=String(a).toString(),a in s.g&&(b=s.g[a],c=_e(b,c,d,I),-1<c&&(F(b[c]),Array.prototype.splice.call(b,c,1),b.length==0&&(delete s.g[a],s.h--)))):s&&(s=cs(s))&&(a=s.g[a.toString()],s=-1,a&&(s=_e(a,c,d,I)),(c=-1<s?a[s]:null)&&ln(c))}function ln(s){if(typeof s!="number"&&s&&!s.da){var a=s.src;if(a&&a[Pt])st(a.i,s);else{var c=s.type,d=s.proxy;a.removeEventListener?a.removeEventListener(c,d,s.capture):a.detachEvent?a.detachEvent(tr(c),d):a.addListener&&a.removeListener&&a.removeListener(d),(c=cs(a))?(st(c,s),c.h==0&&(c.src=null,a[on]=null)):F(s)}}}function tr(s){return s in an?an[s]:an[s]="on"+s}function Ic(s,a){if(s.da)s=!0;else{a=new Mt(a,this);var c=s.listener,d=s.ha||s.src;s.fa&&ln(s),s=c.call(d,a)}return s}function cs(s){return s=s[on],s instanceof Jt?s:null}var us="__closure_events_fn_"+(1e9*Math.random()>>>0);function Li(s){return typeof s=="function"?s:(s[us]||(s[us]=function(a){return s.handleEvent(a)}),s[us])}function It(){ft.call(this),this.i=new Jt(this),this.M=this,this.F=null}C(It,ft),It.prototype[Pt]=!0,It.prototype.removeEventListener=function(s,a,c,d){Zn(this,s,a,c,d)};function Nt(s,a){var c,d=s.F;if(d)for(c=[];d;d=d.F)c.push(d);if(s=s.M,d=a.type||a,typeof a=="string")a=new ot(a,s);else if(a instanceof ot)a.target=a.target||s;else{var I=a;a=new ot(d,s),v(a,I)}if(I=!0,c)for(var b=c.length-1;0<=b;b--){var N=a.g=c[b];I=er(N,d,!0,a)&&I}if(N=a.g=s,I=er(N,d,!0,a)&&I,I=er(N,d,!1,a)&&I,c)for(b=0;b<c.length;b++)N=a.g=c[b],I=er(N,d,!1,a)&&I}It.prototype.N=function(){if(It.aa.N.call(this),this.i){var s=this.i,a;for(a in s.g){for(var c=s.g[a],d=0;d<c.length;d++)F(c[d]);delete s.g[a],s.h--}}this.F=null},It.prototype.K=function(s,a,c,d){return this.i.add(String(s),a,!1,c,d)},It.prototype.L=function(s,a,c,d){return this.i.add(String(s),a,!0,c,d)};function er(s,a,c,d){if(a=s.i.g[String(a)],!a)return!0;a=a.concat();for(var I=!0,b=0;b<a.length;++b){var N=a[b];if(N&&!N.da&&N.capture==c){var J=N.listener,_t=N.ha||N.src;N.fa&&st(s.i,N),I=J.call(_t,d)!==!1&&I}}return I&&!d.defaultPrevented}function $i(s,a,c){if(typeof s=="function")c&&(s=x(s,c));else if(s&&typeof s.handleEvent=="function")s=x(s.handleEvent,s);else throw Error("Invalid listener argument");return 2147483647<Number(a)?-1:u.setTimeout(s,a||0)}function Bi(s){s.g=$i(()=>{s.g=null,s.i&&(s.i=!1,Bi(s))},s.l);const a=s.h;s.h=null,s.m.apply(null,a)}class Ac extends ft{constructor(a,c){super(),this.m=a,this.l=c,this.h=null,this.i=!1,this.g=null}j(a){this.h=arguments,this.g?this.i=!0:Bi(this)}N(){super.N(),this.g&&(u.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function cn(s){ft.call(this),this.h=s,this.g={}}C(cn,ft);var Ui=[];function qi(s){z(s.g,function(a,c){this.g.hasOwnProperty(c)&&ln(a)},s),s.g={}}cn.prototype.N=function(){cn.aa.N.call(this),qi(this)},cn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var hs=u.JSON.stringify,bc=u.JSON.parse,xc=class{stringify(s){return u.JSON.stringify(s,void 0)}parse(s){return u.JSON.parse(s,void 0)}};function ds(){}ds.prototype.h=null;function zi(s){return s.h||(s.h=s.i())}function Gi(){}var un={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function fs(){ot.call(this,"d")}C(fs,ot);function ms(){ot.call(this,"c")}C(ms,ot);var ve={},Hi=null;function nr(){return Hi=Hi||new It}ve.La="serverreachability";function Ki(s){ot.call(this,ve.La,s)}C(Ki,ot);function hn(s){const a=nr();Nt(a,new Ki(a))}ve.STAT_EVENT="statevent";function Wi(s,a){ot.call(this,ve.STAT_EVENT,s),this.stat=a}C(Wi,ot);function Vt(s){const a=nr();Nt(a,new Wi(a,s))}ve.Ma="timingevent";function Qi(s,a){ot.call(this,ve.Ma,s),this.size=a}C(Qi,ot);function dn(s,a){if(typeof s!="function")throw Error("Fn must not be null and must be a function");return u.setTimeout(function(){s()},a)}function fn(){this.g=!0}fn.prototype.xa=function(){this.g=!1};function Sc(s,a,c,d,I,b){s.info(function(){if(s.g)if(b)for(var N="",J=b.split("&"),_t=0;_t<J.length;_t++){var X=J[_t].split("=");if(1<X.length){var At=X[0];X=X[1];var bt=At.split("_");N=2<=bt.length&&bt[1]=="type"?N+(At+"="+X+"&"):N+(At+"=redacted&")}}else N=null;else N=b;return"XMLHTTP REQ ("+d+") [attempt "+I+"]: "+a+`
`+c+`
`+N})}function Cc(s,a,c,d,I,b,N){s.info(function(){return"XMLHTTP RESP ("+d+") [ attempt "+I+"]: "+a+`
`+c+`
`+b+" "+N})}function je(s,a,c,d){s.info(function(){return"XMLHTTP TEXT ("+a+"): "+Pc(s,c)+(d?" "+d:"")})}function Rc(s,a){s.info(function(){return"TIMEOUT: "+a})}fn.prototype.info=function(){};function Pc(s,a){if(!s.g)return a;if(!a)return null;try{var c=JSON.parse(a);if(c){for(s=0;s<c.length;s++)if(Array.isArray(c[s])){var d=c[s];if(!(2>d.length)){var I=d[1];if(Array.isArray(I)&&!(1>I.length)){var b=I[0];if(b!="noop"&&b!="stop"&&b!="close")for(var N=1;N<I.length;N++)I[N]=""}}}}return hs(c)}catch{return a}}var rr={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Xi={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ps;function sr(){}C(sr,ds),sr.prototype.g=function(){return new XMLHttpRequest},sr.prototype.i=function(){return{}},ps=new sr;function oe(s,a,c,d){this.j=s,this.i=a,this.l=c,this.R=d||1,this.U=new cn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Yi}function Yi(){this.i=null,this.g="",this.h=!1}var Ji={},gs={};function ys(s,a,c){s.L=1,s.v=lr(Zt(a)),s.m=c,s.P=!0,Zi(s,null)}function Zi(s,a){s.F=Date.now(),ir(s),s.A=Zt(s.v);var c=s.A,d=s.R;Array.isArray(d)||(d=[String(d)]),mo(c.i,"t",d),s.C=0,c=s.j.J,s.h=new Yi,s.g=Vo(s.j,c?a:null,!s.m),0<s.O&&(s.M=new Ac(x(s.Y,s,s.g),s.O)),a=s.U,c=s.g,d=s.ca;var I="readystatechange";Array.isArray(I)||(I&&(Ui[0]=I.toString()),I=Ui);for(var b=0;b<I.length;b++){var N=Jn(c,I[b],d||a.handleEvent,!1,a.h||a);if(!N)break;a.g[N.key]=N}a=s.H?f(s.H):{},s.m?(s.u||(s.u="POST"),a["Content-Type"]="application/x-www-form-urlencoded",s.g.ea(s.A,s.u,s.m,a)):(s.u="GET",s.g.ea(s.A,s.u,null,a)),hn(),Sc(s.i,s.u,s.A,s.l,s.R,s.m)}oe.prototype.ca=function(s){s=s.target;const a=this.M;a&&te(s)==3?a.j():this.Y(s)},oe.prototype.Y=function(s){try{if(s==this.g)t:{const bt=te(this.g);var a=this.g.Ba();const $e=this.g.Z();if(!(3>bt)&&(bt!=3||this.g&&(this.h.h||this.g.oa()||wo(this.g)))){this.J||bt!=4||a==7||(a==8||0>=$e?hn(3):hn(2)),_s(this);var c=this.g.Z();this.X=c;e:if(to(this)){var d=wo(this.g);s="";var I=d.length,b=te(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Ee(this),mn(this);var N="";break e}this.h.i=new u.TextDecoder}for(a=0;a<I;a++)this.h.h=!0,s+=this.h.i.decode(d[a],{stream:!(b&&a==I-1)});d.length=0,this.h.g+=s,this.C=0,N=this.h.g}else N=this.g.oa();if(this.o=c==200,Cc(this.i,this.u,this.A,this.l,this.R,bt,c),this.o){if(this.T&&!this.K){e:{if(this.g){var J,_t=this.g;if((J=_t.g?_t.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!V(J)){var X=J;break e}}X=null}if(c=X)je(this.i,this.l,c,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,vs(this,c);else{this.o=!1,this.s=3,Vt(12),Ee(this),mn(this);break t}}if(this.P){c=!0;let Bt;for(;!this.J&&this.C<N.length;)if(Bt=Nc(this,N),Bt==gs){bt==4&&(this.s=4,Vt(14),c=!1),je(this.i,this.l,null,"[Incomplete Response]");break}else if(Bt==Ji){this.s=4,Vt(15),je(this.i,this.l,N,"[Invalid Chunk]"),c=!1;break}else je(this.i,this.l,Bt,null),vs(this,Bt);if(to(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),bt!=4||N.length!=0||this.h.h||(this.s=1,Vt(16),c=!1),this.o=this.o&&c,!c)je(this.i,this.l,N,"[Invalid Chunked Response]"),Ee(this),mn(this);else if(0<N.length&&!this.W){this.W=!0;var At=this.j;At.g==this&&At.ba&&!At.M&&(At.j.info("Great, no buffering proxy detected. Bytes received: "+N.length),bs(At),At.M=!0,Vt(11))}}else je(this.i,this.l,N,null),vs(this,N);bt==4&&Ee(this),this.o&&!this.J&&(bt==4?Co(this.j,this):(this.o=!1,ir(this)))}else Wc(this.g),c==400&&0<N.indexOf("Unknown SID")?(this.s=3,Vt(12)):(this.s=0,Vt(13)),Ee(this),mn(this)}}}catch{}finally{}};function to(s){return s.g?s.u=="GET"&&s.L!=2&&s.j.Ca:!1}function Nc(s,a){var c=s.C,d=a.indexOf(`
`,c);return d==-1?gs:(c=Number(a.substring(c,d)),isNaN(c)?Ji:(d+=1,d+c>a.length?gs:(a=a.slice(d,d+c),s.C=d+c,a)))}oe.prototype.cancel=function(){this.J=!0,Ee(this)};function ir(s){s.S=Date.now()+s.I,eo(s,s.I)}function eo(s,a){if(s.B!=null)throw Error("WatchDog timer not null");s.B=dn(x(s.ba,s),a)}function _s(s){s.B&&(u.clearTimeout(s.B),s.B=null)}oe.prototype.ba=function(){this.B=null;const s=Date.now();0<=s-this.S?(Rc(this.i,this.A),this.L!=2&&(hn(),Vt(17)),Ee(this),this.s=2,mn(this)):eo(this,this.S-s)};function mn(s){s.j.G==0||s.J||Co(s.j,s)}function Ee(s){_s(s);var a=s.M;a&&typeof a.ma=="function"&&a.ma(),s.M=null,qi(s.U),s.g&&(a=s.g,s.g=null,a.abort(),a.ma())}function vs(s,a){try{var c=s.j;if(c.G!=0&&(c.g==s||Es(c.h,s))){if(!s.K&&Es(c.h,s)&&c.G==3){try{var d=c.Da.g.parse(a)}catch{d=null}if(Array.isArray(d)&&d.length==3){var I=d;if(I[0]==0){t:if(!c.u){if(c.g)if(c.g.F+3e3<s.F)mr(c),dr(c);else break t;As(c),Vt(18)}}else c.za=I[1],0<c.za-c.T&&37500>I[2]&&c.F&&c.v==0&&!c.C&&(c.C=dn(x(c.Za,c),6e3));if(1>=so(c.h)&&c.ca){try{c.ca()}catch{}c.ca=void 0}}else Te(c,11)}else if((s.K||c.g==s)&&mr(c),!V(a))for(I=c.Da.g.parse(a),a=0;a<I.length;a++){let X=I[a];if(c.T=X[0],X=X[1],c.G==2)if(X[0]=="c"){c.K=X[1],c.ia=X[2];const At=X[3];At!=null&&(c.la=At,c.j.info("VER="+c.la));const bt=X[4];bt!=null&&(c.Aa=bt,c.j.info("SVER="+c.Aa));const $e=X[5];$e!=null&&typeof $e=="number"&&0<$e&&(d=1.5*$e,c.L=d,c.j.info("backChannelRequestTimeoutMs_="+d)),d=c;const Bt=s.g;if(Bt){const gr=Bt.g?Bt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(gr){var b=d.h;b.g||gr.indexOf("spdy")==-1&&gr.indexOf("quic")==-1&&gr.indexOf("h2")==-1||(b.j=b.l,b.g=new Set,b.h&&(ws(b,b.h),b.h=null))}if(d.D){const xs=Bt.g?Bt.g.getResponseHeader("X-HTTP-Session-Id"):null;xs&&(d.ya=xs,et(d.I,d.D,xs))}}c.G=3,c.l&&c.l.ua(),c.ba&&(c.R=Date.now()-s.F,c.j.info("Handshake RTT: "+c.R+"ms")),d=c;var N=s;if(d.qa=No(d,d.J?d.ia:null,d.W),N.K){io(d.h,N);var J=N,_t=d.L;_t&&(J.I=_t),J.B&&(_s(J),ir(J)),d.g=N}else xo(d);0<c.i.length&&fr(c)}else X[0]!="stop"&&X[0]!="close"||Te(c,7);else c.G==3&&(X[0]=="stop"||X[0]=="close"?X[0]=="stop"?Te(c,7):Is(c):X[0]!="noop"&&c.l&&c.l.ta(X),c.v=0)}}hn(4)}catch{}}var Vc=class{constructor(s,a){this.g=s,this.map=a}};function no(s){this.l=s||10,u.PerformanceNavigationTiming?(s=u.performance.getEntriesByType("navigation"),s=0<s.length&&(s[0].nextHopProtocol=="hq"||s[0].nextHopProtocol=="h2")):s=!!(u.chrome&&u.chrome.loadTimes&&u.chrome.loadTimes()&&u.chrome.loadTimes().wasFetchedViaSpdy),this.j=s?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function ro(s){return s.h?!0:s.g?s.g.size>=s.j:!1}function so(s){return s.h?1:s.g?s.g.size:0}function Es(s,a){return s.h?s.h==a:s.g?s.g.has(a):!1}function ws(s,a){s.g?s.g.add(a):s.h=a}function io(s,a){s.h&&s.h==a?s.h=null:s.g&&s.g.has(a)&&s.g.delete(a)}no.prototype.cancel=function(){if(this.i=oo(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const s of this.g.values())s.cancel();this.g.clear()}};function oo(s){if(s.h!=null)return s.i.concat(s.h.D);if(s.g!=null&&s.g.size!==0){let a=s.i;for(const c of s.g.values())a=a.concat(c.D);return a}return k(s.i)}function kc(s){if(s.V&&typeof s.V=="function")return s.V();if(typeof Map<"u"&&s instanceof Map||typeof Set<"u"&&s instanceof Set)return Array.from(s.values());if(typeof s=="string")return s.split("");if(h(s)){for(var a=[],c=s.length,d=0;d<c;d++)a.push(s[d]);return a}a=[],c=0;for(d in s)a[c++]=s[d];return a}function Dc(s){if(s.na&&typeof s.na=="function")return s.na();if(!s.V||typeof s.V!="function"){if(typeof Map<"u"&&s instanceof Map)return Array.from(s.keys());if(!(typeof Set<"u"&&s instanceof Set)){if(h(s)||typeof s=="string"){var a=[];s=s.length;for(var c=0;c<s;c++)a.push(c);return a}a=[],c=0;for(const d in s)a[c++]=d;return a}}}function ao(s,a){if(s.forEach&&typeof s.forEach=="function")s.forEach(a,void 0);else if(h(s)||typeof s=="string")Array.prototype.forEach.call(s,a,void 0);else for(var c=Dc(s),d=kc(s),I=d.length,b=0;b<I;b++)a.call(void 0,d[b],c&&c[b],s)}var lo=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Oc(s,a){if(s){s=s.split("&");for(var c=0;c<s.length;c++){var d=s[c].indexOf("="),I=null;if(0<=d){var b=s[c].substring(0,d);I=s[c].substring(d+1)}else b=s[c];a(b,I?decodeURIComponent(I.replace(/\+/g," ")):"")}}}function we(s){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,s instanceof we){this.h=s.h,or(this,s.j),this.o=s.o,this.g=s.g,ar(this,s.s),this.l=s.l;var a=s.i,c=new yn;c.i=a.i,a.g&&(c.g=new Map(a.g),c.h=a.h),co(this,c),this.m=s.m}else s&&(a=String(s).match(lo))?(this.h=!1,or(this,a[1]||"",!0),this.o=pn(a[2]||""),this.g=pn(a[3]||"",!0),ar(this,a[4]),this.l=pn(a[5]||"",!0),co(this,a[6]||"",!0),this.m=pn(a[7]||"")):(this.h=!1,this.i=new yn(null,this.h))}we.prototype.toString=function(){var s=[],a=this.j;a&&s.push(gn(a,uo,!0),":");var c=this.g;return(c||a=="file")&&(s.push("//"),(a=this.o)&&s.push(gn(a,uo,!0),"@"),s.push(encodeURIComponent(String(c)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),c=this.s,c!=null&&s.push(":",String(c))),(c=this.l)&&(this.g&&c.charAt(0)!="/"&&s.push("/"),s.push(gn(c,c.charAt(0)=="/"?Mc:jc,!0))),(c=this.i.toString())&&s.push("?",c),(c=this.m)&&s.push("#",gn(c,$c)),s.join("")};function Zt(s){return new we(s)}function or(s,a,c){s.j=c?pn(a,!0):a,s.j&&(s.j=s.j.replace(/:$/,""))}function ar(s,a){if(a){if(a=Number(a),isNaN(a)||0>a)throw Error("Bad port number "+a);s.s=a}else s.s=null}function co(s,a,c){a instanceof yn?(s.i=a,Bc(s.i,s.h)):(c||(a=gn(a,Lc)),s.i=new yn(a,s.h))}function et(s,a,c){s.i.set(a,c)}function lr(s){return et(s,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),s}function pn(s,a){return s?a?decodeURI(s.replace(/%25/g,"%2525")):decodeURIComponent(s):""}function gn(s,a,c){return typeof s=="string"?(s=encodeURI(s).replace(a,Fc),c&&(s=s.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),s):null}function Fc(s){return s=s.charCodeAt(0),"%"+(s>>4&15).toString(16)+(s&15).toString(16)}var uo=/[#\/\?@]/g,jc=/[#\?:]/g,Mc=/[#\?]/g,Lc=/[#\?@]/g,$c=/#/g;function yn(s,a){this.h=this.g=null,this.i=s||null,this.j=!!a}function ae(s){s.g||(s.g=new Map,s.h=0,s.i&&Oc(s.i,function(a,c){s.add(decodeURIComponent(a.replace(/\+/g," ")),c)}))}e=yn.prototype,e.add=function(s,a){ae(this),this.i=null,s=Me(this,s);var c=this.g.get(s);return c||this.g.set(s,c=[]),c.push(a),this.h+=1,this};function ho(s,a){ae(s),a=Me(s,a),s.g.has(a)&&(s.i=null,s.h-=s.g.get(a).length,s.g.delete(a))}function fo(s,a){return ae(s),a=Me(s,a),s.g.has(a)}e.forEach=function(s,a){ae(this),this.g.forEach(function(c,d){c.forEach(function(I){s.call(a,I,d,this)},this)},this)},e.na=function(){ae(this);const s=Array.from(this.g.values()),a=Array.from(this.g.keys()),c=[];for(let d=0;d<a.length;d++){const I=s[d];for(let b=0;b<I.length;b++)c.push(a[d])}return c},e.V=function(s){ae(this);let a=[];if(typeof s=="string")fo(this,s)&&(a=a.concat(this.g.get(Me(this,s))));else{s=Array.from(this.g.values());for(let c=0;c<s.length;c++)a=a.concat(s[c])}return a},e.set=function(s,a){return ae(this),this.i=null,s=Me(this,s),fo(this,s)&&(this.h-=this.g.get(s).length),this.g.set(s,[a]),this.h+=1,this},e.get=function(s,a){return s?(s=this.V(s),0<s.length?String(s[0]):a):a};function mo(s,a,c){ho(s,a),0<c.length&&(s.i=null,s.g.set(Me(s,a),k(c)),s.h+=c.length)}e.toString=function(){if(this.i)return this.i;if(!this.g)return"";const s=[],a=Array.from(this.g.keys());for(var c=0;c<a.length;c++){var d=a[c];const b=encodeURIComponent(String(d)),N=this.V(d);for(d=0;d<N.length;d++){var I=b;N[d]!==""&&(I+="="+encodeURIComponent(String(N[d]))),s.push(I)}}return this.i=s.join("&")};function Me(s,a){return a=String(a),s.j&&(a=a.toLowerCase()),a}function Bc(s,a){a&&!s.j&&(ae(s),s.i=null,s.g.forEach(function(c,d){var I=d.toLowerCase();d!=I&&(ho(this,d),mo(this,I,c))},s)),s.j=a}function Uc(s,a){const c=new fn;if(u.Image){const d=new Image;d.onload=P(le,c,"TestLoadImage: loaded",!0,a,d),d.onerror=P(le,c,"TestLoadImage: error",!1,a,d),d.onabort=P(le,c,"TestLoadImage: abort",!1,a,d),d.ontimeout=P(le,c,"TestLoadImage: timeout",!1,a,d),u.setTimeout(function(){d.ontimeout&&d.ontimeout()},1e4),d.src=s}else a(!1)}function qc(s,a){const c=new fn,d=new AbortController,I=setTimeout(()=>{d.abort(),le(c,"TestPingServer: timeout",!1,a)},1e4);fetch(s,{signal:d.signal}).then(b=>{clearTimeout(I),b.ok?le(c,"TestPingServer: ok",!0,a):le(c,"TestPingServer: server error",!1,a)}).catch(()=>{clearTimeout(I),le(c,"TestPingServer: error",!1,a)})}function le(s,a,c,d,I){try{I&&(I.onload=null,I.onerror=null,I.onabort=null,I.ontimeout=null),d(c)}catch{}}function zc(){this.g=new xc}function Gc(s,a,c){const d=c||"";try{ao(s,function(I,b){let N=I;m(I)&&(N=hs(I)),a.push(d+b+"="+encodeURIComponent(N))})}catch(I){throw a.push(d+"type="+encodeURIComponent("_badmap")),I}}function cr(s){this.l=s.Ub||null,this.j=s.eb||!1}C(cr,ds),cr.prototype.g=function(){return new ur(this.l,this.j)},cr.prototype.i=function(s){return function(){return s}}({});function ur(s,a){It.call(this),this.D=s,this.o=a,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}C(ur,It),e=ur.prototype,e.open=function(s,a){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=s,this.A=a,this.readyState=1,vn(this)},e.send=function(s){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const a={headers:this.u,method:this.B,credentials:this.m,cache:void 0};s&&(a.body=s),(this.D||u).fetch(new Request(this.A,a)).then(this.Sa.bind(this),this.ga.bind(this))},e.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,_n(this)),this.readyState=0},e.Sa=function(s){if(this.g&&(this.l=s,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=s.headers,this.readyState=2,vn(this)),this.g&&(this.readyState=3,vn(this),this.g)))if(this.responseType==="arraybuffer")s.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof u.ReadableStream<"u"&&"body"in s){if(this.j=s.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;po(this)}else s.text().then(this.Ra.bind(this),this.ga.bind(this))};function po(s){s.j.read().then(s.Pa.bind(s)).catch(s.ga.bind(s))}e.Pa=function(s){if(this.g){if(this.o&&s.value)this.response.push(s.value);else if(!this.o){var a=s.value?s.value:new Uint8Array(0);(a=this.v.decode(a,{stream:!s.done}))&&(this.response=this.responseText+=a)}s.done?_n(this):vn(this),this.readyState==3&&po(this)}},e.Ra=function(s){this.g&&(this.response=this.responseText=s,_n(this))},e.Qa=function(s){this.g&&(this.response=s,_n(this))},e.ga=function(){this.g&&_n(this)};function _n(s){s.readyState=4,s.l=null,s.j=null,s.v=null,vn(s)}e.setRequestHeader=function(s,a){this.u.append(s,a)},e.getResponseHeader=function(s){return this.h&&this.h.get(s.toLowerCase())||""},e.getAllResponseHeaders=function(){if(!this.h)return"";const s=[],a=this.h.entries();for(var c=a.next();!c.done;)c=c.value,s.push(c[0]+": "+c[1]),c=a.next();return s.join(`\r
`)};function vn(s){s.onreadystatechange&&s.onreadystatechange.call(s)}Object.defineProperty(ur.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(s){this.m=s?"include":"same-origin"}});function go(s){let a="";return z(s,function(c,d){a+=d,a+=":",a+=c,a+=`\r
`}),a}function Ts(s,a,c){t:{for(d in c){var d=!1;break t}d=!0}d||(c=go(c),typeof s=="string"?c!=null&&encodeURIComponent(String(c)):et(s,a,c))}function at(s){It.call(this),this.headers=new Map,this.o=s||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}C(at,It);var Hc=/^https?$/i,Kc=["POST","PUT"];e=at.prototype,e.Ha=function(s){this.J=s},e.ea=function(s,a,c,d){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+s);a=a?a.toUpperCase():"GET",this.D=s,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ps.g(),this.v=this.o?zi(this.o):zi(ps),this.g.onreadystatechange=x(this.Ea,this);try{this.B=!0,this.g.open(a,String(s),!0),this.B=!1}catch(b){yo(this,b);return}if(s=c||"",c=new Map(this.headers),d)if(Object.getPrototypeOf(d)===Object.prototype)for(var I in d)c.set(I,d[I]);else if(typeof d.keys=="function"&&typeof d.get=="function")for(const b of d.keys())c.set(b,d.get(b));else throw Error("Unknown input type for opt_headers: "+String(d));d=Array.from(c.keys()).find(b=>b.toLowerCase()=="content-type"),I=u.FormData&&s instanceof u.FormData,!(0<=Array.prototype.indexOf.call(Kc,a,void 0))||d||I||c.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[b,N]of c)this.g.setRequestHeader(b,N);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Eo(this),this.u=!0,this.g.send(s),this.u=!1}catch(b){yo(this,b)}};function yo(s,a){s.h=!1,s.g&&(s.j=!0,s.g.abort(),s.j=!1),s.l=a,s.m=5,_o(s),hr(s)}function _o(s){s.A||(s.A=!0,Nt(s,"complete"),Nt(s,"error"))}e.abort=function(s){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=s||7,Nt(this,"complete"),Nt(this,"abort"),hr(this))},e.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),hr(this,!0)),at.aa.N.call(this)},e.Ea=function(){this.s||(this.B||this.u||this.j?vo(this):this.bb())},e.bb=function(){vo(this)};function vo(s){if(s.h&&typeof l<"u"&&(!s.v[1]||te(s)!=4||s.Z()!=2)){if(s.u&&te(s)==4)$i(s.Ea,0,s);else if(Nt(s,"readystatechange"),te(s)==4){s.h=!1;try{const N=s.Z();t:switch(N){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var a=!0;break t;default:a=!1}var c;if(!(c=a)){var d;if(d=N===0){var I=String(s.D).match(lo)[1]||null;!I&&u.self&&u.self.location&&(I=u.self.location.protocol.slice(0,-1)),d=!Hc.test(I?I.toLowerCase():"")}c=d}if(c)Nt(s,"complete"),Nt(s,"success");else{s.m=6;try{var b=2<te(s)?s.g.statusText:""}catch{b=""}s.l=b+" ["+s.Z()+"]",_o(s)}}finally{hr(s)}}}}function hr(s,a){if(s.g){Eo(s);const c=s.g,d=s.v[0]?()=>{}:null;s.g=null,s.v=null,a||Nt(s,"ready");try{c.onreadystatechange=d}catch{}}}function Eo(s){s.I&&(u.clearTimeout(s.I),s.I=null)}e.isActive=function(){return!!this.g};function te(s){return s.g?s.g.readyState:0}e.Z=function(){try{return 2<te(this)?this.g.status:-1}catch{return-1}},e.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},e.Oa=function(s){if(this.g){var a=this.g.responseText;return s&&a.indexOf(s)==0&&(a=a.substring(s.length)),bc(a)}};function wo(s){try{if(!s.g)return null;if("response"in s.g)return s.g.response;switch(s.H){case"":case"text":return s.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in s.g)return s.g.mozResponseArrayBuffer}return null}catch{return null}}function Wc(s){const a={};s=(s.g&&2<=te(s)&&s.g.getAllResponseHeaders()||"").split(`\r
`);for(let d=0;d<s.length;d++){if(V(s[d]))continue;var c=E(s[d]);const I=c[0];if(c=c[1],typeof c!="string")continue;c=c.trim();const b=a[I]||[];a[I]=b,b.push(c)}y(a,function(d){return d.join(", ")})}e.Ba=function(){return this.m},e.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function En(s,a,c){return c&&c.internalChannelParams&&c.internalChannelParams[s]||a}function To(s){this.Aa=0,this.i=[],this.j=new fn,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=En("failFast",!1,s),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=En("baseRetryDelayMs",5e3,s),this.cb=En("retryDelaySeedMs",1e4,s),this.Wa=En("forwardChannelMaxRetries",2,s),this.wa=En("forwardChannelRequestTimeoutMs",2e4,s),this.pa=s&&s.xmlHttpFactory||void 0,this.Xa=s&&s.Tb||void 0,this.Ca=s&&s.useFetchStreams||!1,this.L=void 0,this.J=s&&s.supportsCrossDomainXhr||!1,this.K="",this.h=new no(s&&s.concurrentRequestLimit),this.Da=new zc,this.P=s&&s.fastHandshake||!1,this.O=s&&s.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=s&&s.Rb||!1,s&&s.xa&&this.j.xa(),s&&s.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&s&&s.detectBufferingProxy||!1,this.ja=void 0,s&&s.longPollingTimeout&&0<s.longPollingTimeout&&(this.ja=s.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}e=To.prototype,e.la=8,e.G=1,e.connect=function(s,a,c,d){Vt(0),this.W=s,this.H=a||{},c&&d!==void 0&&(this.H.OSID=c,this.H.OAID=d),this.F=this.X,this.I=No(this,null,this.W),fr(this)};function Is(s){if(Io(s),s.G==3){var a=s.U++,c=Zt(s.I);if(et(c,"SID",s.K),et(c,"RID",a),et(c,"TYPE","terminate"),wn(s,c),a=new oe(s,s.j,a),a.L=2,a.v=lr(Zt(c)),c=!1,u.navigator&&u.navigator.sendBeacon)try{c=u.navigator.sendBeacon(a.v.toString(),"")}catch{}!c&&u.Image&&(new Image().src=a.v,c=!0),c||(a.g=Vo(a.j,null),a.g.ea(a.v)),a.F=Date.now(),ir(a)}Po(s)}function dr(s){s.g&&(bs(s),s.g.cancel(),s.g=null)}function Io(s){dr(s),s.u&&(u.clearTimeout(s.u),s.u=null),mr(s),s.h.cancel(),s.s&&(typeof s.s=="number"&&u.clearTimeout(s.s),s.s=null)}function fr(s){if(!ro(s.h)&&!s.s){s.s=!0;var a=s.Ga;Ft||jt(),kt||(Ft(),kt=!0),Xt.add(a,s),s.B=0}}function Qc(s,a){return so(s.h)>=s.h.j-(s.s?1:0)?!1:s.s?(s.i=a.D.concat(s.i),!0):s.G==1||s.G==2||s.B>=(s.Va?0:s.Wa)?!1:(s.s=dn(x(s.Ga,s,a),Ro(s,s.B)),s.B++,!0)}e.Ga=function(s){if(this.s)if(this.s=null,this.G==1){if(!s){this.U=Math.floor(1e5*Math.random()),s=this.U++;const I=new oe(this,this.j,s);let b=this.o;if(this.S&&(b?(b=f(b),v(b,this.S)):b=this.S),this.m!==null||this.O||(I.H=b,b=null),this.P)t:{for(var a=0,c=0;c<this.i.length;c++){e:{var d=this.i[c];if("__data__"in d.map&&(d=d.map.__data__,typeof d=="string")){d=d.length;break e}d=void 0}if(d===void 0)break;if(a+=d,4096<a){a=c;break t}if(a===4096||c===this.i.length-1){a=c+1;break t}}a=1e3}else a=1e3;a=bo(this,I,a),c=Zt(this.I),et(c,"RID",s),et(c,"CVER",22),this.D&&et(c,"X-HTTP-Session-Id",this.D),wn(this,c),b&&(this.O?a="headers="+encodeURIComponent(String(go(b)))+"&"+a:this.m&&Ts(c,this.m,b)),ws(this.h,I),this.Ua&&et(c,"TYPE","init"),this.P?(et(c,"$req",a),et(c,"SID","null"),I.T=!0,ys(I,c,null)):ys(I,c,a),this.G=2}}else this.G==3&&(s?Ao(this,s):this.i.length==0||ro(this.h)||Ao(this))};function Ao(s,a){var c;a?c=a.l:c=s.U++;const d=Zt(s.I);et(d,"SID",s.K),et(d,"RID",c),et(d,"AID",s.T),wn(s,d),s.m&&s.o&&Ts(d,s.m,s.o),c=new oe(s,s.j,c,s.B+1),s.m===null&&(c.H=s.o),a&&(s.i=a.D.concat(s.i)),a=bo(s,c,1e3),c.I=Math.round(.5*s.wa)+Math.round(.5*s.wa*Math.random()),ws(s.h,c),ys(c,d,a)}function wn(s,a){s.H&&z(s.H,function(c,d){et(a,d,c)}),s.l&&ao({},function(c,d){et(a,d,c)})}function bo(s,a,c){c=Math.min(s.i.length,c);var d=s.l?x(s.l.Na,s.l,s):null;t:{var I=s.i;let b=-1;for(;;){const N=["count="+c];b==-1?0<c?(b=I[0].g,N.push("ofs="+b)):b=0:N.push("ofs="+b);let J=!0;for(let _t=0;_t<c;_t++){let X=I[_t].g;const At=I[_t].map;if(X-=b,0>X)b=Math.max(0,I[_t].g-100),J=!1;else try{Gc(At,N,"req"+X+"_")}catch{d&&d(At)}}if(J){d=N.join("&");break t}}}return s=s.i.splice(0,c),a.D=s,d}function xo(s){if(!s.g&&!s.u){s.Y=1;var a=s.Fa;Ft||jt(),kt||(Ft(),kt=!0),Xt.add(a,s),s.v=0}}function As(s){return s.g||s.u||3<=s.v?!1:(s.Y++,s.u=dn(x(s.Fa,s),Ro(s,s.v)),s.v++,!0)}e.Fa=function(){if(this.u=null,So(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var s=2*this.R;this.j.info("BP detection timer enabled: "+s),this.A=dn(x(this.ab,this),s)}},e.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Vt(10),dr(this),So(this))};function bs(s){s.A!=null&&(u.clearTimeout(s.A),s.A=null)}function So(s){s.g=new oe(s,s.j,"rpc",s.Y),s.m===null&&(s.g.H=s.o),s.g.O=0;var a=Zt(s.qa);et(a,"RID","rpc"),et(a,"SID",s.K),et(a,"AID",s.T),et(a,"CI",s.F?"0":"1"),!s.F&&s.ja&&et(a,"TO",s.ja),et(a,"TYPE","xmlhttp"),wn(s,a),s.m&&s.o&&Ts(a,s.m,s.o),s.L&&(s.g.I=s.L);var c=s.g;s=s.ia,c.L=1,c.v=lr(Zt(a)),c.m=null,c.P=!0,Zi(c,s)}e.Za=function(){this.C!=null&&(this.C=null,dr(this),As(this),Vt(19))};function mr(s){s.C!=null&&(u.clearTimeout(s.C),s.C=null)}function Co(s,a){var c=null;if(s.g==a){mr(s),bs(s),s.g=null;var d=2}else if(Es(s.h,a))c=a.D,io(s.h,a),d=1;else return;if(s.G!=0){if(a.o)if(d==1){c=a.m?a.m.length:0,a=Date.now()-a.F;var I=s.B;d=nr(),Nt(d,new Qi(d,c)),fr(s)}else xo(s);else if(I=a.s,I==3||I==0&&0<a.X||!(d==1&&Qc(s,a)||d==2&&As(s)))switch(c&&0<c.length&&(a=s.h,a.i=a.i.concat(c)),I){case 1:Te(s,5);break;case 4:Te(s,10);break;case 3:Te(s,6);break;default:Te(s,2)}}}function Ro(s,a){let c=s.Ta+Math.floor(Math.random()*s.cb);return s.isActive()||(c*=2),c*a}function Te(s,a){if(s.j.info("Error code "+a),a==2){var c=x(s.fb,s),d=s.Xa;const I=!d;d=new we(d||"//www.google.com/images/cleardot.gif"),u.location&&u.location.protocol=="http"||or(d,"https"),lr(d),I?Uc(d.toString(),c):qc(d.toString(),c)}else Vt(2);s.G=0,s.l&&s.l.sa(a),Po(s),Io(s)}e.fb=function(s){s?(this.j.info("Successfully pinged google.com"),Vt(2)):(this.j.info("Failed to ping google.com"),Vt(1))};function Po(s){if(s.G=0,s.ka=[],s.l){const a=oo(s.h);(a.length!=0||s.i.length!=0)&&(D(s.ka,a),D(s.ka,s.i),s.h.i.length=0,k(s.i),s.i.length=0),s.l.ra()}}function No(s,a,c){var d=c instanceof we?Zt(c):new we(c);if(d.g!="")a&&(d.g=a+"."+d.g),ar(d,d.s);else{var I=u.location;d=I.protocol,a=a?a+"."+I.hostname:I.hostname,I=+I.port;var b=new we(null);d&&or(b,d),a&&(b.g=a),I&&ar(b,I),c&&(b.l=c),d=b}return c=s.D,a=s.ya,c&&a&&et(d,c,a),et(d,"VER",s.la),wn(s,d),d}function Vo(s,a,c){if(a&&!s.J)throw Error("Can't create secondary domain capable XhrIo object.");return a=s.Ca&&!s.pa?new at(new cr({eb:c})):new at(s.pa),a.Ha(s.J),a}e.isActive=function(){return!!this.l&&this.l.isActive(this)};function ko(){}e=ko.prototype,e.ua=function(){},e.ta=function(){},e.sa=function(){},e.ra=function(){},e.isActive=function(){return!0},e.Na=function(){};function pr(){}pr.prototype.g=function(s,a){return new Lt(s,a)};function Lt(s,a){It.call(this),this.g=new To(a),this.l=s,this.h=a&&a.messageUrlParams||null,s=a&&a.messageHeaders||null,a&&a.clientProtocolHeaderRequired&&(s?s["X-Client-Protocol"]="webchannel":s={"X-Client-Protocol":"webchannel"}),this.g.o=s,s=a&&a.initMessageHeaders||null,a&&a.messageContentType&&(s?s["X-WebChannel-Content-Type"]=a.messageContentType:s={"X-WebChannel-Content-Type":a.messageContentType}),a&&a.va&&(s?s["X-WebChannel-Client-Profile"]=a.va:s={"X-WebChannel-Client-Profile":a.va}),this.g.S=s,(s=a&&a.Sb)&&!V(s)&&(this.g.m=s),this.v=a&&a.supportsCrossDomainXhr||!1,this.u=a&&a.sendRawJson||!1,(a=a&&a.httpSessionIdParam)&&!V(a)&&(this.g.D=a,s=this.h,s!==null&&a in s&&(s=this.h,a in s&&delete s[a])),this.j=new Le(this)}C(Lt,It),Lt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Lt.prototype.close=function(){Is(this.g)},Lt.prototype.o=function(s){var a=this.g;if(typeof s=="string"){var c={};c.__data__=s,s=c}else this.u&&(c={},c.__data__=hs(s),s=c);a.i.push(new Vc(a.Ya++,s)),a.G==3&&fr(a)},Lt.prototype.N=function(){this.g.l=null,delete this.j,Is(this.g),delete this.g,Lt.aa.N.call(this)};function Do(s){fs.call(this),s.__headers__&&(this.headers=s.__headers__,this.statusCode=s.__status__,delete s.__headers__,delete s.__status__);var a=s.__sm__;if(a){t:{for(const c in a){s=c;break t}s=void 0}(this.i=s)&&(s=this.i,a=a!==null&&s in a?a[s]:void 0),this.data=a}else this.data=s}C(Do,fs);function Oo(){ms.call(this),this.status=1}C(Oo,ms);function Le(s){this.g=s}C(Le,ko),Le.prototype.ua=function(){Nt(this.g,"a")},Le.prototype.ta=function(s){Nt(this.g,new Do(s))},Le.prototype.sa=function(s){Nt(this.g,new Oo)},Le.prototype.ra=function(){Nt(this.g,"b")},pr.prototype.createWebChannel=pr.prototype.g,Lt.prototype.send=Lt.prototype.o,Lt.prototype.open=Lt.prototype.m,Lt.prototype.close=Lt.prototype.close,Qa=function(){return new pr},Wa=function(){return nr()},Ka=ve,Ks={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},rr.NO_ERROR=0,rr.TIMEOUT=8,rr.HTTP_ERROR=6,Tr=rr,Xi.COMPLETE="complete",Ha=Xi,Gi.EventType=un,un.OPEN="a",un.CLOSE="b",un.ERROR="c",un.MESSAGE="d",It.prototype.listen=It.prototype.K,bn=Gi,at.prototype.listenOnce=at.prototype.L,at.prototype.getLastError=at.prototype.Ka,at.prototype.getLastErrorCode=at.prototype.Ba,at.prototype.getStatus=at.prototype.Z,at.prototype.getResponseJson=at.prototype.Oa,at.prototype.getResponseText=at.prototype.oa,at.prototype.send=at.prototype.ea,at.prototype.setWithCredentials=at.prototype.Ha,Ga=at}).apply(typeof yr<"u"?yr:typeof self<"u"?self:typeof window<"u"?window:{});const Ko="@firebase/firestore";/**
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
 */class St{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}}St.UNAUTHENTICATED=new St(null),St.GOOGLE_CREDENTIALS=new St("google-credentials-uid"),St.FIRST_PARTY=new St("first-party-uid"),St.MOCK_USER=new St("mock-user");/**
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
 */let nn="10.14.0";/**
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
 */const Pe=new Ma("@firebase/firestore");function Tn(){return Pe.logLevel}function O(e,...t){if(Pe.logLevel<=K.DEBUG){const n=t.map(mi);Pe.debug(`Firestore (${nn}): ${e}`,...n)}}function Ne(e,...t){if(Pe.logLevel<=K.ERROR){const n=t.map(mi);Pe.error(`Firestore (${nn}): ${e}`,...n)}}function kr(e,...t){if(Pe.logLevel<=K.WARN){const n=t.map(mi);Pe.warn(`Firestore (${nn}): ${e}`,...n)}}function mi(e){if(typeof e=="string")return e;try{/**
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
*/return function(n){return JSON.stringify(n)}(e)}catch{return e}}/**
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
 */function G(e="Unexpected state"){const t=`FIRESTORE (${nn}) INTERNAL ASSERTION FAILED: `+e;throw Ne(t),new Error(t)}function ct(e,t){e||G()}function tt(e,t){return e}/**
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
 */const R={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class M extends en{constructor(t,n){super(t,n),this.code=t,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class xe{constructor(){this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}}/**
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
 */class Xa{constructor(t,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}}class jh{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,n){t.enqueueRetryable(()=>n(St.UNAUTHENTICATED))}shutdown(){}}class Mh{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,n){this.changeListener=n,t.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class Lh{constructor(t){this.t=t,this.currentUser=St.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,n){ct(this.o===void 0);let r=this.i;const i=h=>this.i!==r?(r=this.i,n(h)):Promise.resolve();let o=new xe;this.o=()=>{this.i++,this.currentUser=this.u(),o.resolve(),o=new xe,t.enqueueRetryable(()=>i(this.currentUser))};const l=()=>{const h=o;t.enqueueRetryable(async()=>{await h.promise,await i(this.currentUser)})},u=h=>{O("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=h,this.o&&(this.auth.addAuthTokenListener(this.o),l())};this.t.onInit(h=>u(h)),setTimeout(()=>{if(!this.auth){const h=this.t.getImmediate({optional:!0});h?u(h):(O("FirebaseAuthCredentialsProvider","Auth not yet detected"),o.resolve(),o=new xe)}},0),l()}getToken(){const t=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==t?(O("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ct(typeof r.accessToken=="string"),new Xa(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const t=this.auth&&this.auth.getUid();return ct(t===null||typeof t=="string"),new St(t)}}class $h{constructor(t,n,r){this.l=t,this.h=n,this.P=r,this.type="FirstParty",this.user=St.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const t=this.T();return t&&this.I.set("Authorization",t),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class Bh{constructor(t,n,r){this.l=t,this.h=n,this.P=r}getToken(){return Promise.resolve(new $h(this.l,this.h,this.P))}start(t,n){t.enqueueRetryable(()=>n(St.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Uh{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class qh{constructor(t){this.A=t,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(t,n){ct(this.o===void 0);const r=o=>{o.error!=null&&O("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${o.error.message}`);const l=o.token!==this.R;return this.R=o.token,O("FirebaseAppCheckTokenProvider",`Received ${l?"new":"existing"} token.`),l?n(o.token):Promise.resolve()};this.o=o=>{t.enqueueRetryable(()=>r(o))};const i=o=>{O("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=o,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(o=>i(o)),setTimeout(()=>{if(!this.appCheck){const o=this.A.getImmediate({optional:!0});o?i(o):O("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then(n=>n?(ct(typeof n.token=="string"),this.R=n.token,new Uh(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function zh(e){const t=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(e);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(n);else for(let r=0;r<e;r++)n[r]=Math.floor(256*Math.random());return n}/**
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
 */class Ya{static newId(){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=Math.floor(256/t.length)*t.length;let r="";for(;r.length<20;){const i=zh(40);for(let o=0;o<i.length;++o)r.length<20&&i[o]<n&&(r+=t.charAt(i[o]%t.length))}return r}}function Z(e,t){return e<t?-1:e>t?1:0}function Ke(e,t,n){return e.length===t.length&&e.every((r,i)=>n(r,t[i]))}/**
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
 */class yt{constructor(t,n){if(this.seconds=t,this.nanoseconds=n,n<0)throw new M(R.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new M(R.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(t<-62135596800)throw new M(R.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new M(R.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}static now(){return yt.fromMillis(Date.now())}static fromDate(t){return yt.fromMillis(t.getTime())}static fromMillis(t){const n=Math.floor(t/1e3),r=Math.floor(1e6*(t-1e3*n));return new yt(n,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(t){return this.seconds===t.seconds?Z(this.nanoseconds,t.nanoseconds):Z(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const t=this.seconds- -62135596800;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class it{constructor(t){this.timestamp=t}static fromTimestamp(t){return new it(t)}static min(){return new it(new yt(0,0))}static max(){return new it(new yt(253402300799,999999999))}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class Mn{constructor(t,n,r){n===void 0?n=0:n>t.length&&G(),r===void 0?r=t.length-n:r>t.length-n&&G(),this.segments=t,this.offset=n,this.len=r}get length(){return this.len}isEqual(t){return Mn.comparator(this,t)===0}child(t){const n=this.segments.slice(this.offset,this.limit());return t instanceof Mn?t.forEach(r=>{n.push(r)}):n.push(t),this.construct(n)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==t.get(n))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==t.get(n))return!1;return!0}forEach(t){for(let n=this.offset,r=this.limit();n<r;n++)t(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,n){const r=Math.min(t.length,n.length);for(let i=0;i<r;i++){const o=t.get(i),l=n.get(i);if(o<l)return-1;if(o>l)return 1}return t.length<n.length?-1:t.length>n.length?1:0}}class lt extends Mn{construct(t,n,r){return new lt(t,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){const n=[];for(const r of t){if(r.indexOf("//")>=0)throw new M(R.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(i=>i.length>0))}return new lt(n)}static emptyPath(){return new lt([])}}const Gh=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class wt extends Mn{construct(t,n,r){return new wt(t,n,r)}static isValidIdentifier(t){return Gh.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),wt.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new wt(["__name__"])}static fromServerFormat(t){const n=[];let r="",i=0;const o=()=>{if(r.length===0)throw new M(R.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let l=!1;for(;i<t.length;){const u=t[i];if(u==="\\"){if(i+1===t.length)throw new M(R.INVALID_ARGUMENT,"Path has trailing escape character: "+t);const h=t[i+1];if(h!=="\\"&&h!=="."&&h!=="`")throw new M(R.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);r+=h,i+=2}else u==="`"?(l=!l,i++):u!=="."||l?(r+=u,i++):(o(),i++)}if(o(),l)throw new M(R.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new wt(n)}static emptyPath(){return new wt([])}}/**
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
 */class U{constructor(t){this.path=t}static fromPath(t){return new U(lt.fromString(t))}static fromName(t){return new U(lt.fromString(t).popFirst(5))}static empty(){return new U(lt.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&lt.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,n){return lt.comparator(t.path,n.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new U(new lt(t.slice()))}}function Hh(e,t){const n=e.toTimestamp().seconds,r=e.toTimestamp().nanoseconds+1,i=it.fromTimestamp(r===1e9?new yt(n+1,0):new yt(n,r));return new me(i,U.empty(),t)}function Kh(e){return new me(e.readTime,e.key,-1)}class me{constructor(t,n,r){this.readTime=t,this.documentKey=n,this.largestBatchId=r}static min(){return new me(it.min(),U.empty(),-1)}static max(){return new me(it.max(),U.empty(),-1)}}function Wh(e,t){let n=e.readTime.compareTo(t.readTime);return n!==0?n:(n=U.comparator(e.documentKey,t.documentKey),n!==0?n:Z(e.largestBatchId,t.largestBatchId))}/**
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
 */const Qh="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Xh{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(t=>t())}}/**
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
 */async function Ja(e){if(e.code!==R.FAILED_PRECONDITION||e.message!==Qh)throw e;O("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class S{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(t){return this.next(void 0,t)}next(t,n){return this.callbackAttached&&G(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(t,this.result):new S((r,i)=>{this.nextCallback=o=>{this.wrapSuccess(t,o).next(r,i)},this.catchCallback=o=>{this.wrapFailure(n,o).next(r,i)}})}toPromise(){return new Promise((t,n)=>{this.next(t,n)})}wrapUserFunction(t){try{const n=t();return n instanceof S?n:S.resolve(n)}catch(n){return S.reject(n)}}wrapSuccess(t,n){return t?this.wrapUserFunction(()=>t(n)):S.resolve(n)}wrapFailure(t,n){return t?this.wrapUserFunction(()=>t(n)):S.reject(n)}static resolve(t){return new S((n,r)=>{n(t)})}static reject(t){return new S((n,r)=>{r(t)})}static waitFor(t){return new S((n,r)=>{let i=0,o=0,l=!1;t.forEach(u=>{++i,u.next(()=>{++o,l&&o===i&&n()},h=>r(h))}),l=!0,o===i&&n()})}static or(t){let n=S.resolve(!1);for(const r of t)n=n.next(i=>i?S.resolve(i):r());return n}static forEach(t,n){const r=[];return t.forEach((i,o)=>{r.push(n.call(this,i,o))}),this.waitFor(r)}static mapArray(t,n){return new S((r,i)=>{const o=t.length,l=new Array(o);let u=0;for(let h=0;h<o;h++){const m=h;n(t[m]).next(w=>{l[m]=w,++u,u===o&&r(l)},w=>i(w))}})}static doWhile(t,n){return new S((r,i)=>{const o=()=>{t()===!0?n().next(()=>{o()},i):r()};o()})}}function Yh(e){const t=e.match(/Android ([\d.]+)/i),n=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function Gr(e){return e.name==="IndexedDbTransactionError"}/**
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
 */class Za{constructor(t,n){this.previousValue=t,n&&(n.sequenceNumberHandler=r=>this.ie(r),this.se=r=>n.writeSequenceNumber(r))}ie(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){const t=++this.previousValue;return this.se&&this.se(t),t}}Za.oe=-1;function pi(e){return e==null}function Dr(e){return e===0&&1/e==-1/0}function Jh(e){return typeof e=="number"&&Number.isInteger(e)&&!Dr(e)&&e<=Number.MAX_SAFE_INTEGER&&e>=Number.MIN_SAFE_INTEGER}/**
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
 */function Wo(e){let t=0;for(const n in e)Object.prototype.hasOwnProperty.call(e,n)&&t++;return t}function Wn(e,t){for(const n in e)Object.prototype.hasOwnProperty.call(e,n)&&t(n,e[n])}function tl(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}/**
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
 */class Ot{constructor(t,n){this.comparator=t,this.root=n||vt.EMPTY}insert(t,n){return new Ot(this.comparator,this.root.insert(t,n,this.comparator).copy(null,null,vt.BLACK,null,null))}remove(t){return new Ot(this.comparator,this.root.remove(t,this.comparator).copy(null,null,vt.BLACK,null,null))}get(t){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(t,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(t){let n=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(t,r.key);if(i===0)return n+r.left.size;i<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((n,r)=>(t(n,r),!1))}toString(){const t=[];return this.inorderTraversal((n,r)=>(t.push(`${n}:${r}`),!1)),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new _r(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new _r(this.root,t,this.comparator,!1)}getReverseIterator(){return new _r(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new _r(this.root,t,this.comparator,!0)}}class _r{constructor(t,n,r,i){this.isReverse=i,this.nodeStack=[];let o=1;for(;!t.isEmpty();)if(o=n?r(t.key,n):1,n&&i&&(o*=-1),o<0)t=this.isReverse?t.left:t.right;else{if(o===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop();const n={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}}class vt{constructor(t,n,r,i,o){this.key=t,this.value=n,this.color=r??vt.RED,this.left=i??vt.EMPTY,this.right=o??vt.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,n,r,i,o){return new vt(t??this.key,n??this.value,r??this.color,i??this.left,o??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,n,r){let i=this;const o=r(t,i.key);return i=o<0?i.copy(null,null,null,i.left.insert(t,n,r),null):o===0?i.copy(null,n,null,null,null):i.copy(null,null,null,null,i.right.insert(t,n,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return vt.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,n){let r,i=this;if(n(t,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(t,n),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),n(t,i.key)===0){if(i.right.isEmpty())return vt.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(t,n))}return i.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){const t=this.copy(null,null,vt.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){const t=this.copy(null,null,vt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){const t=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,n)}checkMaxDepth(){const t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw G();const t=this.left.check();if(t!==this.right.check())throw G();return t+(this.isRed()?0:1)}}vt.EMPTY=null,vt.RED=!0,vt.BLACK=!1;vt.EMPTY=new class{constructor(){this.size=0}get key(){throw G()}get value(){throw G()}get color(){throw G()}get left(){throw G()}get right(){throw G()}copy(t,n,r,i,o){return this}insert(t,n,r){return new vt(t,n)}remove(t,n){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Rt{constructor(t){this.comparator=t,this.data=new Ot(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((n,r)=>(t(n),!1))}forEachInRange(t,n){const r=this.data.getIteratorFrom(t[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,t[1])>=0)return;n(i.key)}}forEachWhile(t,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!t(r.getNext().key))return}firstAfterOrEqual(t){const n=this.data.getIteratorFrom(t);return n.hasNext()?n.getNext().key:null}getIterator(){return new Qo(this.data.getIterator())}getIteratorFrom(t){return new Qo(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let n=this;return n.size<t.size&&(n=t,t=this),t.forEach(r=>{n=n.add(r)}),n}isEqual(t){if(!(t instanceof Rt)||this.size!==t.size)return!1;const n=this.data.getIterator(),r=t.data.getIterator();for(;n.hasNext();){const i=n.getNext().key,o=r.getNext().key;if(this.comparator(i,o)!==0)return!1}return!0}toArray(){const t=[];return this.forEach(n=>{t.push(n)}),t}toString(){const t=[];return this.forEach(n=>t.push(n)),"SortedSet("+t.toString()+")"}copy(t){const n=new Rt(this.comparator);return n.data=t,n}}class Qo{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Ht{constructor(t){this.fields=t,t.sort(wt.comparator)}static empty(){return new Ht([])}unionWith(t){let n=new Rt(wt.comparator);for(const r of this.fields)n=n.add(r);for(const r of t)n=n.add(r);return new Ht(n.toArray())}covers(t){for(const n of this.fields)if(n.isPrefixOf(t))return!0;return!1}isEqual(t){return Ke(this.fields,t.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class Zh extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Wt{constructor(t){this.binaryString=t}static fromBase64String(t){const n=function(i){try{return atob(i)}catch(o){throw typeof DOMException<"u"&&o instanceof DOMException?new Zh("Invalid base64 string: "+o):o}}(t);return new Wt(n)}static fromUint8Array(t){const n=function(i){let o="";for(let l=0;l<i.length;++l)o+=String.fromCharCode(i[l]);return o}(t);return new Wt(n)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let i=0;i<n.length;i++)r[i]=n.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return Z(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}}Wt.EMPTY_BYTE_STRING=new Wt("");const td=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ve(e){if(ct(!!e),typeof e=="string"){let t=0;const n=td.exec(e);if(ct(!!n),n[1]){let i=n[1];i=(i+"000000000").substr(0,9),t=Number(i)}const r=new Date(e);return{seconds:Math.floor(r.getTime()/1e3),nanos:t}}return{seconds:Et(e.seconds),nanos:Et(e.nanos)}}function Et(e){return typeof e=="number"?e:typeof e=="string"?Number(e):0}function Ln(e){return typeof e=="string"?Wt.fromBase64String(e):Wt.fromUint8Array(e)}/**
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
 */function gi(e){var t,n;return((n=(((t=e==null?void 0:e.mapValue)===null||t===void 0?void 0:t.fields)||{}).__type__)===null||n===void 0?void 0:n.stringValue)==="server_timestamp"}function el(e){const t=e.mapValue.fields.__previous_value__;return gi(t)?el(t):t}function Or(e){const t=Ve(e.mapValue.fields.__local_write_time__.timestampValue);return new yt(t.seconds,t.nanos)}/**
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
 */class ed{constructor(t,n,r,i,o,l,u,h,m){this.databaseId=t,this.appId=n,this.persistenceKey=r,this.host=i,this.ssl=o,this.forceLongPolling=l,this.autoDetectLongPolling=u,this.longPollingOptions=h,this.useFetchStreams=m}}class Fr{constructor(t,n){this.projectId=t,this.database=n||"(default)"}static empty(){return new Fr("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(t){return t instanceof Fr&&t.projectId===this.projectId&&t.database===this.database}}/**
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
 */const vr={mapValue:{}};function We(e){return"nullValue"in e?0:"booleanValue"in e?1:"integerValue"in e||"doubleValue"in e?2:"timestampValue"in e?3:"stringValue"in e?5:"bytesValue"in e?6:"referenceValue"in e?7:"geoPointValue"in e?8:"arrayValue"in e?9:"mapValue"in e?gi(e)?4:rd(e)?9007199254740991:nd(e)?10:11:G()}function Qt(e,t){if(e===t)return!0;const n=We(e);if(n!==We(t))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return e.booleanValue===t.booleanValue;case 4:return Or(e).isEqual(Or(t));case 3:return function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;const l=Ve(i.timestampValue),u=Ve(o.timestampValue);return l.seconds===u.seconds&&l.nanos===u.nanos}(e,t);case 5:return e.stringValue===t.stringValue;case 6:return function(i,o){return Ln(i.bytesValue).isEqual(Ln(o.bytesValue))}(e,t);case 7:return e.referenceValue===t.referenceValue;case 8:return function(i,o){return Et(i.geoPointValue.latitude)===Et(o.geoPointValue.latitude)&&Et(i.geoPointValue.longitude)===Et(o.geoPointValue.longitude)}(e,t);case 2:return function(i,o){if("integerValue"in i&&"integerValue"in o)return Et(i.integerValue)===Et(o.integerValue);if("doubleValue"in i&&"doubleValue"in o){const l=Et(i.doubleValue),u=Et(o.doubleValue);return l===u?Dr(l)===Dr(u):isNaN(l)&&isNaN(u)}return!1}(e,t);case 9:return Ke(e.arrayValue.values||[],t.arrayValue.values||[],Qt);case 10:case 11:return function(i,o){const l=i.mapValue.fields||{},u=o.mapValue.fields||{};if(Wo(l)!==Wo(u))return!1;for(const h in l)if(l.hasOwnProperty(h)&&(u[h]===void 0||!Qt(l[h],u[h])))return!1;return!0}(e,t);default:return G()}}function $n(e,t){return(e.values||[]).find(n=>Qt(n,t))!==void 0}function Qe(e,t){if(e===t)return 0;const n=We(e),r=We(t);if(n!==r)return Z(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return Z(e.booleanValue,t.booleanValue);case 2:return function(o,l){const u=Et(o.integerValue||o.doubleValue),h=Et(l.integerValue||l.doubleValue);return u<h?-1:u>h?1:u===h?0:isNaN(u)?isNaN(h)?0:-1:1}(e,t);case 3:return Xo(e.timestampValue,t.timestampValue);case 4:return Xo(Or(e),Or(t));case 5:return Z(e.stringValue,t.stringValue);case 6:return function(o,l){const u=Ln(o),h=Ln(l);return u.compareTo(h)}(e.bytesValue,t.bytesValue);case 7:return function(o,l){const u=o.split("/"),h=l.split("/");for(let m=0;m<u.length&&m<h.length;m++){const w=Z(u[m],h[m]);if(w!==0)return w}return Z(u.length,h.length)}(e.referenceValue,t.referenceValue);case 8:return function(o,l){const u=Z(Et(o.latitude),Et(l.latitude));return u!==0?u:Z(Et(o.longitude),Et(l.longitude))}(e.geoPointValue,t.geoPointValue);case 9:return Yo(e.arrayValue,t.arrayValue);case 10:return function(o,l){var u,h,m,w;const A=o.fields||{},x=l.fields||{},P=(u=A.value)===null||u===void 0?void 0:u.arrayValue,C=(h=x.value)===null||h===void 0?void 0:h.arrayValue,k=Z(((m=P==null?void 0:P.values)===null||m===void 0?void 0:m.length)||0,((w=C==null?void 0:C.values)===null||w===void 0?void 0:w.length)||0);return k!==0?k:Yo(P,C)}(e.mapValue,t.mapValue);case 11:return function(o,l){if(o===vr.mapValue&&l===vr.mapValue)return 0;if(o===vr.mapValue)return 1;if(l===vr.mapValue)return-1;const u=o.fields||{},h=Object.keys(u),m=l.fields||{},w=Object.keys(m);h.sort(),w.sort();for(let A=0;A<h.length&&A<w.length;++A){const x=Z(h[A],w[A]);if(x!==0)return x;const P=Qe(u[h[A]],m[w[A]]);if(P!==0)return P}return Z(h.length,w.length)}(e.mapValue,t.mapValue);default:throw G()}}function Xo(e,t){if(typeof e=="string"&&typeof t=="string"&&e.length===t.length)return Z(e,t);const n=Ve(e),r=Ve(t),i=Z(n.seconds,r.seconds);return i!==0?i:Z(n.nanos,r.nanos)}function Yo(e,t){const n=e.values||[],r=t.values||[];for(let i=0;i<n.length&&i<r.length;++i){const o=Qe(n[i],r[i]);if(o)return o}return Z(n.length,r.length)}function Xe(e){return Ws(e)}function Ws(e){return"nullValue"in e?"null":"booleanValue"in e?""+e.booleanValue:"integerValue"in e?""+e.integerValue:"doubleValue"in e?""+e.doubleValue:"timestampValue"in e?function(n){const r=Ve(n);return`time(${r.seconds},${r.nanos})`}(e.timestampValue):"stringValue"in e?e.stringValue:"bytesValue"in e?function(n){return Ln(n).toBase64()}(e.bytesValue):"referenceValue"in e?function(n){return U.fromName(n).toString()}(e.referenceValue):"geoPointValue"in e?function(n){return`geo(${n.latitude},${n.longitude})`}(e.geoPointValue):"arrayValue"in e?function(n){let r="[",i=!0;for(const o of n.values||[])i?i=!1:r+=",",r+=Ws(o);return r+"]"}(e.arrayValue):"mapValue"in e?function(n){const r=Object.keys(n.fields||{}).sort();let i="{",o=!0;for(const l of r)o?o=!1:i+=",",i+=`${l}:${Ws(n.fields[l])}`;return i+"}"}(e.mapValue):G()}function Qs(e){return!!e&&"integerValue"in e}function yi(e){return!!e&&"arrayValue"in e}function Ir(e){return!!e&&"mapValue"in e}function nd(e){var t,n;return((n=(((t=e==null?void 0:e.mapValue)===null||t===void 0?void 0:t.fields)||{}).__type__)===null||n===void 0?void 0:n.stringValue)==="__vector__"}function Rn(e){if(e.geoPointValue)return{geoPointValue:Object.assign({},e.geoPointValue)};if(e.timestampValue&&typeof e.timestampValue=="object")return{timestampValue:Object.assign({},e.timestampValue)};if(e.mapValue){const t={mapValue:{fields:{}}};return Wn(e.mapValue.fields,(n,r)=>t.mapValue.fields[n]=Rn(r)),t}if(e.arrayValue){const t={arrayValue:{values:[]}};for(let n=0;n<(e.arrayValue.values||[]).length;++n)t.arrayValue.values[n]=Rn(e.arrayValue.values[n]);return t}return Object.assign({},e)}function rd(e){return(((e.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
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
 */class Gt{constructor(t){this.value=t}static empty(){return new Gt({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let n=this.value;for(let r=0;r<t.length-1;++r)if(n=(n.mapValue.fields||{})[t.get(r)],!Ir(n))return null;return n=(n.mapValue.fields||{})[t.lastSegment()],n||null}}set(t,n){this.getFieldsMap(t.popLast())[t.lastSegment()]=Rn(n)}setAll(t){let n=wt.emptyPath(),r={},i=[];t.forEach((l,u)=>{if(!n.isImmediateParentOf(u)){const h=this.getFieldsMap(n);this.applyChanges(h,r,i),r={},i=[],n=u.popLast()}l?r[u.lastSegment()]=Rn(l):i.push(u.lastSegment())});const o=this.getFieldsMap(n);this.applyChanges(o,r,i)}delete(t){const n=this.field(t.popLast());Ir(n)&&n.mapValue.fields&&delete n.mapValue.fields[t.lastSegment()]}isEqual(t){return Qt(this.value,t.value)}getFieldsMap(t){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<t.length;++r){let i=n.mapValue.fields[t.get(r)];Ir(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},n.mapValue.fields[t.get(r)]=i),n=i}return n.mapValue.fields}applyChanges(t,n,r){Wn(n,(i,o)=>t[i]=o);for(const i of r)delete t[i]}clone(){return new Gt(Rn(this.value))}}function nl(e){const t=[];return Wn(e.fields,(n,r)=>{const i=new wt([n]);if(Ir(r)){const o=nl(r.mapValue).fields;if(o.length===0)t.push(i);else for(const l of o)t.push(i.child(l))}else t.push(i)}),new Ht(t)}/**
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
 */class zt{constructor(t,n,r,i,o,l,u){this.key=t,this.documentType=n,this.version=r,this.readTime=i,this.createTime=o,this.data=l,this.documentState=u}static newInvalidDocument(t){return new zt(t,0,it.min(),it.min(),it.min(),Gt.empty(),0)}static newFoundDocument(t,n,r,i){return new zt(t,1,n,it.min(),r,i,0)}static newNoDocument(t,n){return new zt(t,2,n,it.min(),it.min(),Gt.empty(),0)}static newUnknownDocument(t,n){return new zt(t,3,n,it.min(),it.min(),Gt.empty(),2)}convertToFoundDocument(t,n){return!this.createTime.isEqual(it.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=Gt.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=Gt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=it.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof zt&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new zt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class jr{constructor(t,n){this.position=t,this.inclusive=n}}function Jo(e,t,n){let r=0;for(let i=0;i<e.position.length;i++){const o=t[i],l=e.position[i];if(o.field.isKeyField()?r=U.comparator(U.fromName(l.referenceValue),n.key):r=Qe(l,n.data.field(o.field)),o.dir==="desc"&&(r*=-1),r!==0)break}return r}function Zo(e,t){if(e===null)return t===null;if(t===null||e.inclusive!==t.inclusive||e.position.length!==t.position.length)return!1;for(let n=0;n<e.position.length;n++)if(!Qt(e.position[n],t.position[n]))return!1;return!0}/**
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
 */class Mr{constructor(t,n="asc"){this.field=t,this.dir=n}}function sd(e,t){return e.dir===t.dir&&e.field.isEqual(t.field)}/**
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
 */class rl{}class gt extends rl{constructor(t,n,r){super(),this.field=t,this.op=n,this.value=r}static create(t,n,r){return t.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(t,n,r):new od(t,n,r):n==="array-contains"?new cd(t,r):n==="in"?new ud(t,r):n==="not-in"?new hd(t,r):n==="array-contains-any"?new dd(t,r):new gt(t,n,r)}static createKeyFieldInFilter(t,n,r){return n==="in"?new ad(t,r):new ld(t,r)}matches(t){const n=t.data.field(this.field);return this.op==="!="?n!==null&&this.matchesComparison(Qe(n,this.value)):n!==null&&We(this.value)===We(n)&&this.matchesComparison(Qe(n,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return G()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class pe extends rl{constructor(t,n){super(),this.filters=t,this.op=n,this.ae=null}static create(t,n){return new pe(t,n)}matches(t){return sl(this)?this.filters.find(n=>!n.matches(t))===void 0:this.filters.find(n=>n.matches(t))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((t,n)=>t.concat(n.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function sl(e){return e.op==="and"}function il(e){return id(e)&&sl(e)}function id(e){for(const t of e.filters)if(t instanceof pe)return!1;return!0}function Xs(e){if(e instanceof gt)return e.field.canonicalString()+e.op.toString()+Xe(e.value);if(il(e))return e.filters.map(t=>Xs(t)).join(",");{const t=e.filters.map(n=>Xs(n)).join(",");return`${e.op}(${t})`}}function ol(e,t){return e instanceof gt?function(r,i){return i instanceof gt&&r.op===i.op&&r.field.isEqual(i.field)&&Qt(r.value,i.value)}(e,t):e instanceof pe?function(r,i){return i instanceof pe&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((o,l,u)=>o&&ol(l,i.filters[u]),!0):!1}(e,t):void G()}function al(e){return e instanceof gt?function(n){return`${n.field.canonicalString()} ${n.op} ${Xe(n.value)}`}(e):e instanceof pe?function(n){return n.op.toString()+" {"+n.getFilters().map(al).join(" ,")+"}"}(e):"Filter"}class od extends gt{constructor(t,n,r){super(t,n,r),this.key=U.fromName(r.referenceValue)}matches(t){const n=U.comparator(t.key,this.key);return this.matchesComparison(n)}}class ad extends gt{constructor(t,n){super(t,"in",n),this.keys=ll("in",n)}matches(t){return this.keys.some(n=>n.isEqual(t.key))}}class ld extends gt{constructor(t,n){super(t,"not-in",n),this.keys=ll("not-in",n)}matches(t){return!this.keys.some(n=>n.isEqual(t.key))}}function ll(e,t){var n;return(((n=t.arrayValue)===null||n===void 0?void 0:n.values)||[]).map(r=>U.fromName(r.referenceValue))}class cd extends gt{constructor(t,n){super(t,"array-contains",n)}matches(t){const n=t.data.field(this.field);return yi(n)&&$n(n.arrayValue,this.value)}}class ud extends gt{constructor(t,n){super(t,"in",n)}matches(t){const n=t.data.field(this.field);return n!==null&&$n(this.value.arrayValue,n)}}class hd extends gt{constructor(t,n){super(t,"not-in",n)}matches(t){if($n(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=t.data.field(this.field);return n!==null&&!$n(this.value.arrayValue,n)}}class dd extends gt{constructor(t,n){super(t,"array-contains-any",n)}matches(t){const n=t.data.field(this.field);return!(!yi(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>$n(this.value.arrayValue,r))}}/**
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
 */class fd{constructor(t,n=null,r=[],i=[],o=null,l=null,u=null){this.path=t,this.collectionGroup=n,this.orderBy=r,this.filters=i,this.limit=o,this.startAt=l,this.endAt=u,this.ue=null}}function ta(e,t=null,n=[],r=[],i=null,o=null,l=null){return new fd(e,t,n,r,i,o,l)}function _i(e){const t=tt(e);if(t.ue===null){let n=t.path.canonicalString();t.collectionGroup!==null&&(n+="|cg:"+t.collectionGroup),n+="|f:",n+=t.filters.map(r=>Xs(r)).join(","),n+="|ob:",n+=t.orderBy.map(r=>function(o){return o.field.canonicalString()+o.dir}(r)).join(","),pi(t.limit)||(n+="|l:",n+=t.limit),t.startAt&&(n+="|lb:",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(r=>Xe(r)).join(",")),t.endAt&&(n+="|ub:",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(r=>Xe(r)).join(",")),t.ue=n}return t.ue}function vi(e,t){if(e.limit!==t.limit||e.orderBy.length!==t.orderBy.length)return!1;for(let n=0;n<e.orderBy.length;n++)if(!sd(e.orderBy[n],t.orderBy[n]))return!1;if(e.filters.length!==t.filters.length)return!1;for(let n=0;n<e.filters.length;n++)if(!ol(e.filters[n],t.filters[n]))return!1;return e.collectionGroup===t.collectionGroup&&!!e.path.isEqual(t.path)&&!!Zo(e.startAt,t.startAt)&&Zo(e.endAt,t.endAt)}/**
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
 */class Hr{constructor(t,n=null,r=[],i=[],o=null,l="F",u=null,h=null){this.path=t,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=i,this.limit=o,this.limitType=l,this.startAt=u,this.endAt=h,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function md(e,t,n,r,i,o,l,u){return new Hr(e,t,n,r,i,o,l,u)}function pd(e){return new Hr(e)}function ea(e){return e.filters.length===0&&e.limit===null&&e.startAt==null&&e.endAt==null&&(e.explicitOrderBy.length===0||e.explicitOrderBy.length===1&&e.explicitOrderBy[0].field.isKeyField())}function gd(e){return e.collectionGroup!==null}function Pn(e){const t=tt(e);if(t.ce===null){t.ce=[];const n=new Set;for(const o of t.explicitOrderBy)t.ce.push(o),n.add(o.field.canonicalString());const r=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(l){let u=new Rt(wt.comparator);return l.filters.forEach(h=>{h.getFlattenedFilters().forEach(m=>{m.isInequality()&&(u=u.add(m.field))})}),u})(t).forEach(o=>{n.has(o.canonicalString())||o.isKeyField()||t.ce.push(new Mr(o,r))}),n.has(wt.keyField().canonicalString())||t.ce.push(new Mr(wt.keyField(),r))}return t.ce}function Se(e){const t=tt(e);return t.le||(t.le=yd(t,Pn(e))),t.le}function yd(e,t){if(e.limitType==="F")return ta(e.path,e.collectionGroup,t,e.filters,e.limit,e.startAt,e.endAt);{t=t.map(i=>{const o=i.dir==="desc"?"asc":"desc";return new Mr(i.field,o)});const n=e.endAt?new jr(e.endAt.position,e.endAt.inclusive):null,r=e.startAt?new jr(e.startAt.position,e.startAt.inclusive):null;return ta(e.path,e.collectionGroup,t,e.filters,e.limit,n,r)}}function Ys(e,t,n){return new Hr(e.path,e.collectionGroup,e.explicitOrderBy.slice(),e.filters.slice(),t,n,e.startAt,e.endAt)}function cl(e,t){return vi(Se(e),Se(t))&&e.limitType===t.limitType}function ul(e){return`${_i(Se(e))}|lt:${e.limitType}`}function In(e){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(i=>al(i)).join(", ")}]`),pi(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(i=>function(l){return`${l.field.canonicalString()} (${l.dir})`}(i)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(i=>Xe(i)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(i=>Xe(i)).join(",")),`Target(${r})`}(Se(e))}; limitType=${e.limitType})`}function Ei(e,t){return t.isFoundDocument()&&function(r,i){const o=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(o):U.isDocumentKey(r.path)?r.path.isEqual(o):r.path.isImmediateParentOf(o)}(e,t)&&function(r,i){for(const o of Pn(r))if(!o.field.isKeyField()&&i.data.field(o.field)===null)return!1;return!0}(e,t)&&function(r,i){for(const o of r.filters)if(!o.matches(i))return!1;return!0}(e,t)&&function(r,i){return!(r.startAt&&!function(l,u,h){const m=Jo(l,u,h);return l.inclusive?m<=0:m<0}(r.startAt,Pn(r),i)||r.endAt&&!function(l,u,h){const m=Jo(l,u,h);return l.inclusive?m>=0:m>0}(r.endAt,Pn(r),i))}(e,t)}function _d(e){return(t,n)=>{let r=!1;for(const i of Pn(e)){const o=vd(i,t,n);if(o!==0)return o;r=r||i.field.isKeyField()}return 0}}function vd(e,t,n){const r=e.field.isKeyField()?U.comparator(t.key,n.key):function(o,l,u){const h=l.data.field(o),m=u.data.field(o);return h!==null&&m!==null?Qe(h,m):G()}(e.field,t,n);switch(e.dir){case"asc":return r;case"desc":return-1*r;default:return G()}}/**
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
 */class rn{constructor(t,n){this.mapKeyFn=t,this.equalsFn=n,this.inner={},this.innerSize=0}get(t){const n=this.mapKeyFn(t),r=this.inner[n];if(r!==void 0){for(const[i,o]of r)if(this.equalsFn(i,t))return o}}has(t){return this.get(t)!==void 0}set(t,n){const r=this.mapKeyFn(t),i=this.inner[r];if(i===void 0)return this.inner[r]=[[t,n]],void this.innerSize++;for(let o=0;o<i.length;o++)if(this.equalsFn(i[o][0],t))return void(i[o]=[t,n]);i.push([t,n]),this.innerSize++}delete(t){const n=this.mapKeyFn(t),r=this.inner[n];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],t))return r.length===1?delete this.inner[n]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(t){Wn(this.inner,(n,r)=>{for(const[i,o]of r)t(i,o)})}isEmpty(){return tl(this.inner)}size(){return this.innerSize}}/**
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
 */const Ed=new Ot(U.comparator);function Lr(){return Ed}const hl=new Ot(U.comparator);function Er(...e){let t=hl;for(const n of e)t=t.insert(n.key,n);return t}function dl(e){let t=hl;return e.forEach((n,r)=>t=t.insert(n,r.overlayedDocument)),t}function be(){return Nn()}function fl(){return Nn()}function Nn(){return new rn(e=>e.toString(),(e,t)=>e.isEqual(t))}const wd=new Ot(U.comparator),Td=new Rt(U.comparator);function Ct(...e){let t=Td;for(const n of e)t=t.add(n);return t}const Id=new Rt(Z);function Ad(){return Id}/**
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
 */function wi(e,t){if(e.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Dr(t)?"-0":t}}function ml(e){return{integerValue:""+e}}function bd(e,t){return Jh(t)?ml(t):wi(e,t)}/**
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
 */class Kr{constructor(){this._=void 0}}function xd(e,t,n){return e instanceof Bn?function(i,o){const l={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return o&&gi(o)&&(o=el(o)),o&&(l.fields.__previous_value__=o),{mapValue:l}}(n,t):e instanceof Un?gl(e,t):e instanceof qn?yl(e,t):function(i,o){const l=pl(i,o),u=na(l)+na(i.Pe);return Qs(l)&&Qs(i.Pe)?ml(u):wi(i.serializer,u)}(e,t)}function Sd(e,t,n){return e instanceof Un?gl(e,t):e instanceof qn?yl(e,t):n}function pl(e,t){return e instanceof $r?function(r){return Qs(r)||function(o){return!!o&&"doubleValue"in o}(r)}(t)?t:{integerValue:0}:null}class Bn extends Kr{}class Un extends Kr{constructor(t){super(),this.elements=t}}function gl(e,t){const n=_l(t);for(const r of e.elements)n.some(i=>Qt(i,r))||n.push(r);return{arrayValue:{values:n}}}class qn extends Kr{constructor(t){super(),this.elements=t}}function yl(e,t){let n=_l(t);for(const r of e.elements)n=n.filter(i=>!Qt(i,r));return{arrayValue:{values:n}}}class $r extends Kr{constructor(t,n){super(),this.serializer=t,this.Pe=n}}function na(e){return Et(e.integerValue||e.doubleValue)}function _l(e){return yi(e)&&e.arrayValue.values?e.arrayValue.values.slice():[]}/**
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
 */class Cd{constructor(t,n){this.field=t,this.transform=n}}function Rd(e,t){return e.field.isEqual(t.field)&&function(r,i){return r instanceof Un&&i instanceof Un||r instanceof qn&&i instanceof qn?Ke(r.elements,i.elements,Qt):r instanceof $r&&i instanceof $r?Qt(r.Pe,i.Pe):r instanceof Bn&&i instanceof Bn}(e.transform,t.transform)}class Pd{constructor(t,n){this.version=t,this.transformResults=n}}class ne{constructor(t,n){this.updateTime=t,this.exists=n}static none(){return new ne}static exists(t){return new ne(void 0,t)}static updateTime(t){return new ne(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}}function Ar(e,t){return e.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(e.updateTime):e.exists===void 0||e.exists===t.isFoundDocument()}class Wr{}function vl(e,t){if(!e.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return e.isNoDocument()?new wl(e.key,ne.none()):new Qn(e.key,e.data,ne.none());{const n=e.data,r=Gt.empty();let i=new Rt(wt.comparator);for(let o of t.fields)if(!i.has(o)){let l=n.field(o);l===null&&o.length>1&&(o=o.popLast(),l=n.field(o)),l===null?r.delete(o):r.set(o,l),i=i.add(o)}return new De(e.key,r,new Ht(i.toArray()),ne.none())}}function Nd(e,t,n){e instanceof Qn?function(i,o,l){const u=i.value.clone(),h=sa(i.fieldTransforms,o,l.transformResults);u.setAll(h),o.convertToFoundDocument(l.version,u).setHasCommittedMutations()}(e,t,n):e instanceof De?function(i,o,l){if(!Ar(i.precondition,o))return void o.convertToUnknownDocument(l.version);const u=sa(i.fieldTransforms,o,l.transformResults),h=o.data;h.setAll(El(i)),h.setAll(u),o.convertToFoundDocument(l.version,h).setHasCommittedMutations()}(e,t,n):function(i,o,l){o.convertToNoDocument(l.version).setHasCommittedMutations()}(0,t,n)}function Vn(e,t,n,r){return e instanceof Qn?function(o,l,u,h){if(!Ar(o.precondition,l))return u;const m=o.value.clone(),w=ia(o.fieldTransforms,h,l);return m.setAll(w),l.convertToFoundDocument(l.version,m).setHasLocalMutations(),null}(e,t,n,r):e instanceof De?function(o,l,u,h){if(!Ar(o.precondition,l))return u;const m=ia(o.fieldTransforms,h,l),w=l.data;return w.setAll(El(o)),w.setAll(m),l.convertToFoundDocument(l.version,w).setHasLocalMutations(),u===null?null:u.unionWith(o.fieldMask.fields).unionWith(o.fieldTransforms.map(A=>A.field))}(e,t,n,r):function(o,l,u){return Ar(o.precondition,l)?(l.convertToNoDocument(l.version).setHasLocalMutations(),null):u}(e,t,n)}function Vd(e,t){let n=null;for(const r of e.fieldTransforms){const i=t.data.field(r.field),o=pl(r.transform,i||null);o!=null&&(n===null&&(n=Gt.empty()),n.set(r.field,o))}return n||null}function ra(e,t){return e.type===t.type&&!!e.key.isEqual(t.key)&&!!e.precondition.isEqual(t.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Ke(r,i,(o,l)=>Rd(o,l))}(e.fieldTransforms,t.fieldTransforms)&&(e.type===0?e.value.isEqual(t.value):e.type!==1||e.data.isEqual(t.data)&&e.fieldMask.isEqual(t.fieldMask))}class Qn extends Wr{constructor(t,n,r,i=[]){super(),this.key=t,this.value=n,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class De extends Wr{constructor(t,n,r,i,o=[]){super(),this.key=t,this.data=n,this.fieldMask=r,this.precondition=i,this.fieldTransforms=o,this.type=1}getFieldMask(){return this.fieldMask}}function El(e){const t=new Map;return e.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=e.data.field(n);t.set(n,r)}}),t}function sa(e,t,n){const r=new Map;ct(e.length===n.length);for(let i=0;i<n.length;i++){const o=e[i],l=o.transform,u=t.data.field(o.field);r.set(o.field,Sd(l,u,n[i]))}return r}function ia(e,t,n){const r=new Map;for(const i of e){const o=i.transform,l=n.data.field(i.field);r.set(i.field,xd(o,l,t))}return r}class wl extends Wr{constructor(t,n){super(),this.key=t,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class kd extends Wr{constructor(t,n){super(),this.key=t,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Dd{constructor(t,n,r,i){this.batchId=t,this.localWriteTime=n,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(t,n){const r=n.mutationResults;for(let i=0;i<this.mutations.length;i++){const o=this.mutations[i];o.key.isEqual(t.key)&&Nd(o,t,r[i])}}applyToLocalView(t,n){for(const r of this.baseMutations)r.key.isEqual(t.key)&&(n=Vn(r,t,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(t.key)&&(n=Vn(r,t,n,this.localWriteTime));return n}applyToLocalDocumentSet(t,n){const r=fl();return this.mutations.forEach(i=>{const o=t.get(i.key),l=o.overlayedDocument;let u=this.applyToLocalView(l,o.mutatedFields);u=n.has(i.key)?null:u;const h=vl(l,u);h!==null&&r.set(i.key,h),l.isValidDocument()||l.convertToNoDocument(it.min())}),r}keys(){return this.mutations.reduce((t,n)=>t.add(n.key),Ct())}isEqual(t){return this.batchId===t.batchId&&Ke(this.mutations,t.mutations,(n,r)=>ra(n,r))&&Ke(this.baseMutations,t.baseMutations,(n,r)=>ra(n,r))}}class Ti{constructor(t,n,r,i){this.batch=t,this.commitVersion=n,this.mutationResults=r,this.docVersions=i}static from(t,n,r){ct(t.mutations.length===r.length);let i=function(){return wd}();const o=t.mutations;for(let l=0;l<o.length;l++)i=i.insert(o[l].key,r[l].version);return new Ti(t,n,r,i)}}/**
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
 */class Od{constructor(t,n){this.largestBatchId=t,this.mutation=n}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return`Overlay{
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
 */var ht,H;function Fd(e){switch(e){default:return G();case R.CANCELLED:case R.UNKNOWN:case R.DEADLINE_EXCEEDED:case R.RESOURCE_EXHAUSTED:case R.INTERNAL:case R.UNAVAILABLE:case R.UNAUTHENTICATED:return!1;case R.INVALID_ARGUMENT:case R.NOT_FOUND:case R.ALREADY_EXISTS:case R.PERMISSION_DENIED:case R.FAILED_PRECONDITION:case R.ABORTED:case R.OUT_OF_RANGE:case R.UNIMPLEMENTED:case R.DATA_LOSS:return!0}}function jd(e){if(e===void 0)return Ne("GRPC error has no .code"),R.UNKNOWN;switch(e){case ht.OK:return R.OK;case ht.CANCELLED:return R.CANCELLED;case ht.UNKNOWN:return R.UNKNOWN;case ht.DEADLINE_EXCEEDED:return R.DEADLINE_EXCEEDED;case ht.RESOURCE_EXHAUSTED:return R.RESOURCE_EXHAUSTED;case ht.INTERNAL:return R.INTERNAL;case ht.UNAVAILABLE:return R.UNAVAILABLE;case ht.UNAUTHENTICATED:return R.UNAUTHENTICATED;case ht.INVALID_ARGUMENT:return R.INVALID_ARGUMENT;case ht.NOT_FOUND:return R.NOT_FOUND;case ht.ALREADY_EXISTS:return R.ALREADY_EXISTS;case ht.PERMISSION_DENIED:return R.PERMISSION_DENIED;case ht.FAILED_PRECONDITION:return R.FAILED_PRECONDITION;case ht.ABORTED:return R.ABORTED;case ht.OUT_OF_RANGE:return R.OUT_OF_RANGE;case ht.UNIMPLEMENTED:return R.UNIMPLEMENTED;case ht.DATA_LOSS:return R.DATA_LOSS;default:return G()}}(H=ht||(ht={}))[H.OK=0]="OK",H[H.CANCELLED=1]="CANCELLED",H[H.UNKNOWN=2]="UNKNOWN",H[H.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",H[H.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",H[H.NOT_FOUND=5]="NOT_FOUND",H[H.ALREADY_EXISTS=6]="ALREADY_EXISTS",H[H.PERMISSION_DENIED=7]="PERMISSION_DENIED",H[H.UNAUTHENTICATED=16]="UNAUTHENTICATED",H[H.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",H[H.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",H[H.ABORTED=10]="ABORTED",H[H.OUT_OF_RANGE=11]="OUT_OF_RANGE",H[H.UNIMPLEMENTED=12]="UNIMPLEMENTED",H[H.INTERNAL=13]="INTERNAL",H[H.UNAVAILABLE=14]="UNAVAILABLE",H[H.DATA_LOSS=15]="DATA_LOSS";/**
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
 */new za([4294967295,4294967295],0);class Md{constructor(t,n){this.databaseId=t,this.useProto3Json=n}}function Js(e,t){return e.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function Ld(e,t){return e.useProto3Json?t.toBase64():t.toUint8Array()}function $d(e,t){return Js(e,t.toTimestamp())}function ze(e){return ct(!!e),it.fromTimestamp(function(n){const r=Ve(n);return new yt(r.seconds,r.nanos)}(e))}function Tl(e,t){return Zs(e,t).canonicalString()}function Zs(e,t){const n=function(i){return new lt(["projects",i.projectId,"databases",i.database])}(e).child("documents");return t===void 0?n:n.child(t)}function Bd(e){const t=lt.fromString(e);return ct(Qd(t)),t}function ti(e,t){return Tl(e.databaseId,t.path)}function Ud(e){const t=Bd(e);return t.length===4?lt.emptyPath():zd(t)}function qd(e){return new lt(["projects",e.databaseId.projectId,"databases",e.databaseId.database]).canonicalString()}function zd(e){return ct(e.length>4&&e.get(4)==="documents"),e.popFirst(5)}function oa(e,t,n){return{name:ti(e,t),fields:n.value.mapValue.fields}}function Gd(e,t){let n;if(t instanceof Qn)n={update:oa(e,t.key,t.value)};else if(t instanceof wl)n={delete:ti(e,t.key)};else if(t instanceof De)n={update:oa(e,t.key,t.data),updateMask:Wd(t.fieldMask)};else{if(!(t instanceof kd))return G();n={verify:ti(e,t.key)}}return t.fieldTransforms.length>0&&(n.updateTransforms=t.fieldTransforms.map(r=>function(o,l){const u=l.transform;if(u instanceof Bn)return{fieldPath:l.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(u instanceof Un)return{fieldPath:l.field.canonicalString(),appendMissingElements:{values:u.elements}};if(u instanceof qn)return{fieldPath:l.field.canonicalString(),removeAllFromArray:{values:u.elements}};if(u instanceof $r)return{fieldPath:l.field.canonicalString(),increment:u.Pe};throw G()}(0,r))),t.precondition.isNone||(n.currentDocument=function(i,o){return o.updateTime!==void 0?{updateTime:$d(i,o.updateTime)}:o.exists!==void 0?{exists:o.exists}:G()}(e,t.precondition)),n}function Hd(e,t){return e&&e.length>0?(ct(t!==void 0),e.map(n=>function(i,o){let l=i.updateTime?ze(i.updateTime):ze(o);return l.isEqual(it.min())&&(l=ze(o)),new Pd(l,i.transformResults||[])}(n,t))):[]}function Kd(e){let t=Ud(e.parent);const n=e.structuredQuery,r=n.from?n.from.length:0;let i=null;if(r>0){ct(r===1);const w=n.from[0];w.allDescendants?i=w.collectionId:t=t.child(w.collectionId)}let o=[];n.where&&(o=function(A){const x=Il(A);return x instanceof pe&&il(x)?x.getFilters():[x]}(n.where));let l=[];n.orderBy&&(l=function(A){return A.map(x=>function(C){return new Mr(Ue(C.field),function(D){switch(D){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(C.direction))}(x))}(n.orderBy));let u=null;n.limit&&(u=function(A){let x;return x=typeof A=="object"?A.value:A,pi(x)?null:x}(n.limit));let h=null;n.startAt&&(h=function(A){const x=!!A.before,P=A.values||[];return new jr(P,x)}(n.startAt));let m=null;return n.endAt&&(m=function(A){const x=!A.before,P=A.values||[];return new jr(P,x)}(n.endAt)),md(t,i,l,o,u,"F",h,m)}function Il(e){return e.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=Ue(n.unaryFilter.field);return gt.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Ue(n.unaryFilter.field);return gt.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const o=Ue(n.unaryFilter.field);return gt.create(o,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const l=Ue(n.unaryFilter.field);return gt.create(l,"!=",{nullValue:"NULL_VALUE"});default:return G()}}(e):e.fieldFilter!==void 0?function(n){return gt.create(Ue(n.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return G()}}(n.fieldFilter.op),n.fieldFilter.value)}(e):e.compositeFilter!==void 0?function(n){return pe.create(n.compositeFilter.filters.map(r=>Il(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return G()}}(n.compositeFilter.op))}(e):G()}function Ue(e){return wt.fromServerFormat(e.fieldPath)}function Wd(e){const t=[];return e.fields.forEach(n=>t.push(n.canonicalString())),{fieldPaths:t}}function Qd(e){return e.length>=4&&e.get(0)==="projects"&&e.get(2)==="databases"}/**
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
 */class Xd{constructor(t){this.ct=t}}function Yd(e){const t=Kd({parent:e.parent,structuredQuery:e.structuredQuery});return e.limitType==="LAST"?Ys(t,t.limit,"L"):t}/**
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
 */class Jd{constructor(){this.un=new Zd}addToCollectionParentIndex(t,n){return this.un.add(n),S.resolve()}getCollectionParents(t,n){return S.resolve(this.un.getEntries(n))}addFieldIndex(t,n){return S.resolve()}deleteFieldIndex(t,n){return S.resolve()}deleteAllFieldIndexes(t){return S.resolve()}createTargetIndexes(t,n){return S.resolve()}getDocumentsMatchingTarget(t,n){return S.resolve(null)}getIndexType(t,n){return S.resolve(0)}getFieldIndexes(t,n){return S.resolve([])}getNextCollectionGroupToUpdate(t){return S.resolve(null)}getMinOffset(t,n){return S.resolve(me.min())}getMinOffsetFromCollectionGroup(t,n){return S.resolve(me.min())}updateCollectionGroup(t,n,r){return S.resolve()}updateIndexEntries(t,n){return S.resolve()}}class Zd{constructor(){this.index={}}add(t){const n=t.lastSegment(),r=t.popLast(),i=this.index[n]||new Rt(lt.comparator),o=!i.has(r);return this.index[n]=i.add(r),o}has(t){const n=t.lastSegment(),r=t.popLast(),i=this.index[n];return i&&i.has(r)}getEntries(t){return(this.index[t]||new Rt(lt.comparator)).toArray()}}/**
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
 */class Ye{constructor(t){this.Ln=t}next(){return this.Ln+=2,this.Ln}static Bn(){return new Ye(0)}static kn(){return new Ye(-1)}}/**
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
 */class tf{constructor(){this.changes=new rn(t=>t.toString(),(t,n)=>t.isEqual(n)),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,n){this.assertNotApplied(),this.changes.set(t,zt.newInvalidDocument(t).setReadTime(n))}getEntry(t,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?S.resolve(r):this.getFromCache(t,n)}getEntries(t,n){return this.getAllFromCache(t,n)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}}/**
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
 */class ef{constructor(t,n){this.overlayedDocument=t,this.mutatedFields=n}}/**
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
 */class nf{constructor(t,n,r,i){this.remoteDocumentCache=t,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=i}getDocument(t,n){let r=null;return this.documentOverlayCache.getOverlay(t,n).next(i=>(r=i,this.remoteDocumentCache.getEntry(t,n))).next(i=>(r!==null&&Vn(r.mutation,i,Ht.empty(),yt.now()),i))}getDocuments(t,n){return this.remoteDocumentCache.getEntries(t,n).next(r=>this.getLocalViewOfDocuments(t,r,Ct()).next(()=>r))}getLocalViewOfDocuments(t,n,r=Ct()){const i=be();return this.populateOverlays(t,i,n).next(()=>this.computeViews(t,n,i,r).next(o=>{let l=Er();return o.forEach((u,h)=>{l=l.insert(u,h.overlayedDocument)}),l}))}getOverlayedDocuments(t,n){const r=be();return this.populateOverlays(t,r,n).next(()=>this.computeViews(t,n,r,Ct()))}populateOverlays(t,n,r){const i=[];return r.forEach(o=>{n.has(o)||i.push(o)}),this.documentOverlayCache.getOverlays(t,i).next(o=>{o.forEach((l,u)=>{n.set(l,u)})})}computeViews(t,n,r,i){let o=Lr();const l=Nn(),u=function(){return Nn()}();return n.forEach((h,m)=>{const w=r.get(m.key);i.has(m.key)&&(w===void 0||w.mutation instanceof De)?o=o.insert(m.key,m):w!==void 0?(l.set(m.key,w.mutation.getFieldMask()),Vn(w.mutation,m,w.mutation.getFieldMask(),yt.now())):l.set(m.key,Ht.empty())}),this.recalculateAndSaveOverlays(t,o).next(h=>(h.forEach((m,w)=>l.set(m,w)),n.forEach((m,w)=>{var A;return u.set(m,new ef(w,(A=l.get(m))!==null&&A!==void 0?A:null))}),u))}recalculateAndSaveOverlays(t,n){const r=Nn();let i=new Ot((l,u)=>l-u),o=Ct();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,n).next(l=>{for(const u of l)u.keys().forEach(h=>{const m=n.get(h);if(m===null)return;let w=r.get(h)||Ht.empty();w=u.applyToLocalView(m,w),r.set(h,w);const A=(i.get(u.batchId)||Ct()).add(h);i=i.insert(u.batchId,A)})}).next(()=>{const l=[],u=i.getReverseIterator();for(;u.hasNext();){const h=u.getNext(),m=h.key,w=h.value,A=fl();w.forEach(x=>{if(!o.has(x)){const P=vl(n.get(x),r.get(x));P!==null&&A.set(x,P),o=o.add(x)}}),l.push(this.documentOverlayCache.saveOverlays(t,m,A))}return S.waitFor(l)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(t,n){return this.remoteDocumentCache.getEntries(t,n).next(r=>this.recalculateAndSaveOverlays(t,r))}getDocumentsMatchingQuery(t,n,r,i){return function(l){return U.isDocumentKey(l.path)&&l.collectionGroup===null&&l.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(t,n.path):gd(n)?this.getDocumentsMatchingCollectionGroupQuery(t,n,r,i):this.getDocumentsMatchingCollectionQuery(t,n,r,i)}getNextDocuments(t,n,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(t,n,r,i).next(o=>{const l=i-o.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,n,r.largestBatchId,i-o.size):S.resolve(be());let u=-1,h=o;return l.next(m=>S.forEach(m,(w,A)=>(u<A.largestBatchId&&(u=A.largestBatchId),o.get(w)?S.resolve():this.remoteDocumentCache.getEntry(t,w).next(x=>{h=h.insert(w,x)}))).next(()=>this.populateOverlays(t,m,o)).next(()=>this.computeViews(t,h,m,Ct())).next(w=>({batchId:u,changes:dl(w)})))})}getDocumentsMatchingDocumentQuery(t,n){return this.getDocument(t,new U(n)).next(r=>{let i=Er();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(t,n,r,i){const o=n.collectionGroup;let l=Er();return this.indexManager.getCollectionParents(t,o).next(u=>S.forEach(u,h=>{const m=function(A,x){return new Hr(x,null,A.explicitOrderBy.slice(),A.filters.slice(),A.limit,A.limitType,A.startAt,A.endAt)}(n,h.child(o));return this.getDocumentsMatchingCollectionQuery(t,m,r,i).next(w=>{w.forEach((A,x)=>{l=l.insert(A,x)})})}).next(()=>l))}getDocumentsMatchingCollectionQuery(t,n,r,i){let o;return this.documentOverlayCache.getOverlaysForCollection(t,n.path,r.largestBatchId).next(l=>(o=l,this.remoteDocumentCache.getDocumentsMatchingQuery(t,n,r,o,i))).next(l=>{o.forEach((h,m)=>{const w=m.getKey();l.get(w)===null&&(l=l.insert(w,zt.newInvalidDocument(w)))});let u=Er();return l.forEach((h,m)=>{const w=o.get(h);w!==void 0&&Vn(w.mutation,m,Ht.empty(),yt.now()),Ei(n,m)&&(u=u.insert(h,m))}),u})}}/**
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
 */class rf{constructor(t){this.serializer=t,this.hr=new Map,this.Pr=new Map}getBundleMetadata(t,n){return S.resolve(this.hr.get(n))}saveBundleMetadata(t,n){return this.hr.set(n.id,function(i){return{id:i.id,version:i.version,createTime:ze(i.createTime)}}(n)),S.resolve()}getNamedQuery(t,n){return S.resolve(this.Pr.get(n))}saveNamedQuery(t,n){return this.Pr.set(n.name,function(i){return{name:i.name,query:Yd(i.bundledQuery),readTime:ze(i.readTime)}}(n)),S.resolve()}}/**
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
 */class sf{constructor(){this.overlays=new Ot(U.comparator),this.Ir=new Map}getOverlay(t,n){return S.resolve(this.overlays.get(n))}getOverlays(t,n){const r=be();return S.forEach(n,i=>this.getOverlay(t,i).next(o=>{o!==null&&r.set(i,o)})).next(()=>r)}saveOverlays(t,n,r){return r.forEach((i,o)=>{this.ht(t,n,o)}),S.resolve()}removeOverlaysForBatchId(t,n,r){const i=this.Ir.get(r);return i!==void 0&&(i.forEach(o=>this.overlays=this.overlays.remove(o)),this.Ir.delete(r)),S.resolve()}getOverlaysForCollection(t,n,r){const i=be(),o=n.length+1,l=new U(n.child("")),u=this.overlays.getIteratorFrom(l);for(;u.hasNext();){const h=u.getNext().value,m=h.getKey();if(!n.isPrefixOf(m.path))break;m.path.length===o&&h.largestBatchId>r&&i.set(h.getKey(),h)}return S.resolve(i)}getOverlaysForCollectionGroup(t,n,r,i){let o=new Ot((m,w)=>m-w);const l=this.overlays.getIterator();for(;l.hasNext();){const m=l.getNext().value;if(m.getKey().getCollectionGroup()===n&&m.largestBatchId>r){let w=o.get(m.largestBatchId);w===null&&(w=be(),o=o.insert(m.largestBatchId,w)),w.set(m.getKey(),m)}}const u=be(),h=o.getIterator();for(;h.hasNext()&&(h.getNext().value.forEach((m,w)=>u.set(m,w)),!(u.size()>=i)););return S.resolve(u)}ht(t,n,r){const i=this.overlays.get(r.key);if(i!==null){const l=this.Ir.get(i.largestBatchId).delete(r.key);this.Ir.set(i.largestBatchId,l)}this.overlays=this.overlays.insert(r.key,new Od(n,r));let o=this.Ir.get(n);o===void 0&&(o=Ct(),this.Ir.set(n,o)),this.Ir.set(n,o.add(r.key))}}/**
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
 */class of{constructor(){this.sessionToken=Wt.EMPTY_BYTE_STRING}getSessionToken(t){return S.resolve(this.sessionToken)}setSessionToken(t,n){return this.sessionToken=n,S.resolve()}}/**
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
 */class Ii{constructor(){this.Tr=new Rt(pt.Er),this.dr=new Rt(pt.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(t,n){const r=new pt(t,n);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(t,n){t.forEach(r=>this.addReference(r,n))}removeReference(t,n){this.Vr(new pt(t,n))}mr(t,n){t.forEach(r=>this.removeReference(r,n))}gr(t){const n=new U(new lt([])),r=new pt(n,t),i=new pt(n,t+1),o=[];return this.dr.forEachInRange([r,i],l=>{this.Vr(l),o.push(l.key)}),o}pr(){this.Tr.forEach(t=>this.Vr(t))}Vr(t){this.Tr=this.Tr.delete(t),this.dr=this.dr.delete(t)}yr(t){const n=new U(new lt([])),r=new pt(n,t),i=new pt(n,t+1);let o=Ct();return this.dr.forEachInRange([r,i],l=>{o=o.add(l.key)}),o}containsKey(t){const n=new pt(t,0),r=this.Tr.firstAfterOrEqual(n);return r!==null&&t.isEqual(r.key)}}class pt{constructor(t,n){this.key=t,this.wr=n}static Er(t,n){return U.comparator(t.key,n.key)||Z(t.wr,n.wr)}static Ar(t,n){return Z(t.wr,n.wr)||U.comparator(t.key,n.key)}}/**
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
 */class af{constructor(t,n){this.indexManager=t,this.referenceDelegate=n,this.mutationQueue=[],this.Sr=1,this.br=new Rt(pt.Er)}checkEmpty(t){return S.resolve(this.mutationQueue.length===0)}addMutationBatch(t,n,r,i){const o=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const l=new Dd(o,n,r,i);this.mutationQueue.push(l);for(const u of i)this.br=this.br.add(new pt(u.key,o)),this.indexManager.addToCollectionParentIndex(t,u.key.path.popLast());return S.resolve(l)}lookupMutationBatch(t,n){return S.resolve(this.Dr(n))}getNextMutationBatchAfterBatchId(t,n){const r=n+1,i=this.vr(r),o=i<0?0:i;return S.resolve(this.mutationQueue.length>o?this.mutationQueue[o]:null)}getHighestUnacknowledgedBatchId(){return S.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(t){return S.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,n){const r=new pt(n,0),i=new pt(n,Number.POSITIVE_INFINITY),o=[];return this.br.forEachInRange([r,i],l=>{const u=this.Dr(l.wr);o.push(u)}),S.resolve(o)}getAllMutationBatchesAffectingDocumentKeys(t,n){let r=new Rt(Z);return n.forEach(i=>{const o=new pt(i,0),l=new pt(i,Number.POSITIVE_INFINITY);this.br.forEachInRange([o,l],u=>{r=r.add(u.wr)})}),S.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(t,n){const r=n.path,i=r.length+1;let o=r;U.isDocumentKey(o)||(o=o.child(""));const l=new pt(new U(o),0);let u=new Rt(Z);return this.br.forEachWhile(h=>{const m=h.key.path;return!!r.isPrefixOf(m)&&(m.length===i&&(u=u.add(h.wr)),!0)},l),S.resolve(this.Cr(u))}Cr(t){const n=[];return t.forEach(r=>{const i=this.Dr(r);i!==null&&n.push(i)}),n}removeMutationBatch(t,n){ct(this.Fr(n.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return S.forEach(n.mutations,i=>{const o=new pt(i.key,n.batchId);return r=r.delete(o),this.referenceDelegate.markPotentiallyOrphaned(t,i.key)}).next(()=>{this.br=r})}On(t){}containsKey(t,n){const r=new pt(n,0),i=this.br.firstAfterOrEqual(r);return S.resolve(n.isEqual(i&&i.key))}performConsistencyCheck(t){return this.mutationQueue.length,S.resolve()}Fr(t,n){return this.vr(t)}vr(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}Dr(t){const n=this.vr(t);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class lf{constructor(t){this.Mr=t,this.docs=function(){return new Ot(U.comparator)}(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,n){const r=n.key,i=this.docs.get(r),o=i?i.size:0,l=this.Mr(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:l}),this.size+=l-o,this.indexManager.addToCollectionParentIndex(t,r.path.popLast())}removeEntry(t){const n=this.docs.get(t);n&&(this.docs=this.docs.remove(t),this.size-=n.size)}getEntry(t,n){const r=this.docs.get(n);return S.resolve(r?r.document.mutableCopy():zt.newInvalidDocument(n))}getEntries(t,n){let r=Lr();return n.forEach(i=>{const o=this.docs.get(i);r=r.insert(i,o?o.document.mutableCopy():zt.newInvalidDocument(i))}),S.resolve(r)}getDocumentsMatchingQuery(t,n,r,i){let o=Lr();const l=n.path,u=new U(l.child("")),h=this.docs.getIteratorFrom(u);for(;h.hasNext();){const{key:m,value:{document:w}}=h.getNext();if(!l.isPrefixOf(m.path))break;m.path.length>l.length+1||Wh(Kh(w),r)<=0||(i.has(w.key)||Ei(n,w))&&(o=o.insert(w.key,w.mutableCopy()))}return S.resolve(o)}getAllFromCollectionGroup(t,n,r,i){G()}Or(t,n){return S.forEach(this.docs,r=>n(r))}newChangeBuffer(t){return new cf(this)}getSize(t){return S.resolve(this.size)}}class cf extends tf{constructor(t){super(),this.cr=t}applyChanges(t){const n=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?n.push(this.cr.addEntry(t,i)):this.cr.removeEntry(r)}),S.waitFor(n)}getFromCache(t,n){return this.cr.getEntry(t,n)}getAllFromCache(t,n){return this.cr.getEntries(t,n)}}/**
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
 */class uf{constructor(t){this.persistence=t,this.Nr=new rn(n=>_i(n),vi),this.lastRemoteSnapshotVersion=it.min(),this.highestTargetId=0,this.Lr=0,this.Br=new Ii,this.targetCount=0,this.kr=Ye.Bn()}forEachTarget(t,n){return this.Nr.forEach((r,i)=>n(i)),S.resolve()}getLastRemoteSnapshotVersion(t){return S.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return S.resolve(this.Lr)}allocateTargetId(t){return this.highestTargetId=this.kr.next(),S.resolve(this.highestTargetId)}setTargetsMetadata(t,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.Lr&&(this.Lr=n),S.resolve()}Kn(t){this.Nr.set(t.target,t);const n=t.targetId;n>this.highestTargetId&&(this.kr=new Ye(n),this.highestTargetId=n),t.sequenceNumber>this.Lr&&(this.Lr=t.sequenceNumber)}addTargetData(t,n){return this.Kn(n),this.targetCount+=1,S.resolve()}updateTargetData(t,n){return this.Kn(n),S.resolve()}removeTargetData(t,n){return this.Nr.delete(n.target),this.Br.gr(n.targetId),this.targetCount-=1,S.resolve()}removeTargets(t,n,r){let i=0;const o=[];return this.Nr.forEach((l,u)=>{u.sequenceNumber<=n&&r.get(u.targetId)===null&&(this.Nr.delete(l),o.push(this.removeMatchingKeysForTargetId(t,u.targetId)),i++)}),S.waitFor(o).next(()=>i)}getTargetCount(t){return S.resolve(this.targetCount)}getTargetData(t,n){const r=this.Nr.get(n)||null;return S.resolve(r)}addMatchingKeys(t,n,r){return this.Br.Rr(n,r),S.resolve()}removeMatchingKeys(t,n,r){this.Br.mr(n,r);const i=this.persistence.referenceDelegate,o=[];return i&&n.forEach(l=>{o.push(i.markPotentiallyOrphaned(t,l))}),S.waitFor(o)}removeMatchingKeysForTargetId(t,n){return this.Br.gr(n),S.resolve()}getMatchingKeysForTargetId(t,n){const r=this.Br.yr(n);return S.resolve(r)}containsKey(t,n){return S.resolve(this.Br.containsKey(n))}}/**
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
 */class hf{constructor(t,n){this.qr={},this.overlays={},this.Qr=new Za(0),this.Kr=!1,this.Kr=!0,this.$r=new of,this.referenceDelegate=t(this),this.Ur=new uf(this),this.indexManager=new Jd,this.remoteDocumentCache=function(i){return new lf(i)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new Xd(n),this.Gr=new rf(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let n=this.overlays[t.toKey()];return n||(n=new sf,this.overlays[t.toKey()]=n),n}getMutationQueue(t,n){let r=this.qr[t.toKey()];return r||(r=new af(n,this.referenceDelegate),this.qr[t.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(t,n,r){O("MemoryPersistence","Starting transaction:",t);const i=new df(this.Qr.next());return this.referenceDelegate.zr(),r(i).next(o=>this.referenceDelegate.jr(i).next(()=>o)).toPromise().then(o=>(i.raiseOnCommittedEvent(),o))}Hr(t,n){return S.or(Object.values(this.qr).map(r=>()=>r.containsKey(t,n)))}}class df extends Xh{constructor(t){super(),this.currentSequenceNumber=t}}class Ai{constructor(t){this.persistence=t,this.Jr=new Ii,this.Yr=null}static Zr(t){return new Ai(t)}get Xr(){if(this.Yr)return this.Yr;throw G()}addReference(t,n,r){return this.Jr.addReference(r,n),this.Xr.delete(r.toString()),S.resolve()}removeReference(t,n,r){return this.Jr.removeReference(r,n),this.Xr.add(r.toString()),S.resolve()}markPotentiallyOrphaned(t,n){return this.Xr.add(n.toString()),S.resolve()}removeTarget(t,n){this.Jr.gr(n.targetId).forEach(i=>this.Xr.add(i.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(t,n.targetId).next(i=>{i.forEach(o=>this.Xr.add(o.toString()))}).next(()=>r.removeTargetData(t,n))}zr(){this.Yr=new Set}jr(t){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return S.forEach(this.Xr,r=>{const i=U.fromPath(r);return this.ei(t,i).next(o=>{o||n.removeEntry(i,it.min())})}).next(()=>(this.Yr=null,n.apply(t)))}updateLimboDocument(t,n){return this.ei(t,n).next(r=>{r?this.Xr.delete(n.toString()):this.Xr.add(n.toString())})}Wr(t){return 0}ei(t,n){return S.or([()=>S.resolve(this.Jr.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(t,n),()=>this.persistence.Hr(t,n)])}}/**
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
 */class bi{constructor(t,n,r,i){this.targetId=t,this.fromCache=n,this.$i=r,this.Ui=i}static Wi(t,n){let r=Ct(),i=Ct();for(const o of n.docChanges)switch(o.type){case 0:r=r.add(o.doc.key);break;case 1:i=i.add(o.doc.key)}return new bi(t,n.fromCache,r,i)}}/**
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
 */class ff{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}}/**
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
 */class mf{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return vu()?8:Yh(yu())>0?6:4}()}initialize(t,n){this.Ji=t,this.indexManager=n,this.Gi=!0}getDocumentsMatchingQuery(t,n,r,i){const o={result:null};return this.Yi(t,n).next(l=>{o.result=l}).next(()=>{if(!o.result)return this.Zi(t,n,i,r).next(l=>{o.result=l})}).next(()=>{if(o.result)return;const l=new ff;return this.Xi(t,n,l).next(u=>{if(o.result=u,this.zi)return this.es(t,n,l,u.size)})}).next(()=>o.result)}es(t,n,r,i){return r.documentReadCount<this.ji?(Tn()<=K.DEBUG&&O("QueryEngine","SDK will not create cache indexes for query:",In(n),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),S.resolve()):(Tn()<=K.DEBUG&&O("QueryEngine","Query:",In(n),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.Hi*i?(Tn()<=K.DEBUG&&O("QueryEngine","The SDK decides to create cache indexes for query:",In(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,Se(n))):S.resolve())}Yi(t,n){if(ea(n))return S.resolve(null);let r=Se(n);return this.indexManager.getIndexType(t,r).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Ys(n,null,"F"),r=Se(n)),this.indexManager.getDocumentsMatchingTarget(t,r).next(o=>{const l=Ct(...o);return this.Ji.getDocuments(t,l).next(u=>this.indexManager.getMinOffset(t,r).next(h=>{const m=this.ts(n,u);return this.ns(n,m,l,h.readTime)?this.Yi(t,Ys(n,null,"F")):this.rs(t,m,n,h)}))})))}Zi(t,n,r,i){return ea(n)||i.isEqual(it.min())?S.resolve(null):this.Ji.getDocuments(t,r).next(o=>{const l=this.ts(n,o);return this.ns(n,l,r,i)?S.resolve(null):(Tn()<=K.DEBUG&&O("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),In(n)),this.rs(t,l,n,Hh(i,-1)).next(u=>u))})}ts(t,n){let r=new Rt(_d(t));return n.forEach((i,o)=>{Ei(t,o)&&(r=r.add(o))}),r}ns(t,n,r,i){if(t.limit===null)return!1;if(r.size!==n.size)return!0;const o=t.limitType==="F"?n.last():n.first();return!!o&&(o.hasPendingWrites||o.version.compareTo(i)>0)}Xi(t,n,r){return Tn()<=K.DEBUG&&O("QueryEngine","Using full collection scan to execute query:",In(n)),this.Ji.getDocumentsMatchingQuery(t,n,me.min(),r)}rs(t,n,r,i){return this.Ji.getDocumentsMatchingQuery(t,r,i).next(o=>(n.forEach(l=>{o=o.insert(l.key,l)}),o))}}/**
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
 */class pf{constructor(t,n,r,i){this.persistence=t,this.ss=n,this.serializer=i,this.os=new Ot(Z),this._s=new rn(o=>_i(o),vi),this.us=new Map,this.cs=t.getRemoteDocumentCache(),this.Ur=t.getTargetCache(),this.Gr=t.getBundleCache(),this.ls(r)}ls(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new nf(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>t.collect(n,this.os))}}function gf(e,t,n,r){return new pf(e,t,n,r)}async function Al(e,t){const n=tt(e);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let i;return n.mutationQueue.getAllMutationBatches(r).next(o=>(i=o,n.ls(t),n.mutationQueue.getAllMutationBatches(r))).next(o=>{const l=[],u=[];let h=Ct();for(const m of i){l.push(m.batchId);for(const w of m.mutations)h=h.add(w.key)}for(const m of o){u.push(m.batchId);for(const w of m.mutations)h=h.add(w.key)}return n.localDocuments.getDocuments(r,h).next(m=>({hs:m,removedBatchIds:l,addedBatchIds:u}))})})}function yf(e,t){const n=tt(e);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const i=t.batch.keys(),o=n.cs.newChangeBuffer({trackRemovals:!0});return function(u,h,m,w){const A=m.batch,x=A.keys();let P=S.resolve();return x.forEach(C=>{P=P.next(()=>w.getEntry(h,C)).next(k=>{const D=m.docVersions.get(C);ct(D!==null),k.version.compareTo(D)<0&&(A.applyToRemoteDocument(k,m),k.isValidDocument()&&(k.setReadTime(m.commitVersion),w.addEntry(k)))})}),P.next(()=>u.mutationQueue.removeMutationBatch(h,A))}(n,r,t,o).next(()=>o.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,i,t.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(u){let h=Ct();for(let m=0;m<u.mutationResults.length;++m)u.mutationResults[m].transformResults.length>0&&(h=h.add(u.batch.mutations[m].key));return h}(t))).next(()=>n.localDocuments.getDocuments(r,i))})}function _f(e){const t=tt(e);return t.persistence.runTransaction("Get last remote snapshot version","readonly",n=>t.Ur.getLastRemoteSnapshotVersion(n))}function vf(e,t){const n=tt(e);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(t===void 0&&(t=-1),n.mutationQueue.getNextMutationBatchAfterBatchId(r,t)))}class aa{constructor(){this.activeTargetIds=Ad()}fs(t){this.activeTargetIds=this.activeTargetIds.add(t)}gs(t){this.activeTargetIds=this.activeTargetIds.delete(t)}Vs(){const t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}}class Ef{constructor(){this.so=new aa,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,n,r){}addLocalQueryTarget(t,n=!0){return n&&this.so.fs(t),this.oo[t]||"not-current"}updateQueryState(t,n,r){this.oo[t]=n}removeLocalQueryTarget(t){this.so.gs(t)}isLocalQueryTarget(t){return this.so.activeTargetIds.has(t)}clearQueryState(t){delete this.oo[t]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(t){return this.so.activeTargetIds.has(t)}start(){return this.so=new aa,Promise.resolve()}handleUserChange(t,n,r){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}}/**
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
 */class wf{_o(t){}shutdown(){}}/**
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
 */class la{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(t){this.ho.push(t)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){O("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const t of this.ho)t(0)}lo(){O("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const t of this.ho)t(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let wr=null;function Vs(){return wr===null?wr=function(){return 268435456+Math.round(2147483648*Math.random())}():wr++,"0x"+wr.toString(16)}/**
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
 */const Tf={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class If{constructor(t){this.Io=t.Io,this.To=t.To}Eo(t){this.Ao=t}Ro(t){this.Vo=t}mo(t){this.fo=t}onMessage(t){this.po=t}close(){this.To()}send(t){this.Io(t)}yo(){this.Ao()}wo(){this.Vo()}So(t){this.fo(t)}bo(t){this.po(t)}}/**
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
 */const xt="WebChannelConnection";class Af extends class{constructor(n){this.databaseInfo=n,this.databaseId=n.databaseId;const r=n.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),o=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+n.host,this.vo=`projects/${i}/databases/${o}`,this.Co=this.databaseId.database==="(default)"?`project_id=${i}`:`project_id=${i}&database_id=${o}`}get Fo(){return!1}Mo(n,r,i,o,l){const u=Vs(),h=this.xo(n,r.toUriEncodedString());O("RestConnection",`Sending RPC '${n}' ${u}:`,h,i);const m={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(m,o,l),this.No(n,h,m,i).then(w=>(O("RestConnection",`Received RPC '${n}' ${u}: `,w),w),w=>{throw kr("RestConnection",`RPC '${n}' ${u} failed with error: `,w,"url: ",h,"request:",i),w})}Lo(n,r,i,o,l,u){return this.Mo(n,r,i,o,l)}Oo(n,r,i){n["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+nn}(),n["Content-Type"]="text/plain",this.databaseInfo.appId&&(n["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((o,l)=>n[l]=o),i&&i.headers.forEach((o,l)=>n[l]=o)}xo(n,r){const i=Tf[n];return`${this.Do}/v1/${r}:${i}`}terminate(){}}{constructor(t){super(t),this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}No(t,n,r,i){const o=Vs();return new Promise((l,u)=>{const h=new Ga;h.setWithCredentials(!0),h.listenOnce(Ha.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case Tr.NO_ERROR:const w=h.getResponseJson();O(xt,`XHR for RPC '${t}' ${o} received:`,JSON.stringify(w)),l(w);break;case Tr.TIMEOUT:O(xt,`RPC '${t}' ${o} timed out`),u(new M(R.DEADLINE_EXCEEDED,"Request time out"));break;case Tr.HTTP_ERROR:const A=h.getStatus();if(O(xt,`RPC '${t}' ${o} failed with status:`,A,"response text:",h.getResponseText()),A>0){let x=h.getResponseJson();Array.isArray(x)&&(x=x[0]);const P=x==null?void 0:x.error;if(P&&P.status&&P.message){const C=function(D){const j=D.toLowerCase().replace(/_/g,"-");return Object.values(R).indexOf(j)>=0?j:R.UNKNOWN}(P.status);u(new M(C,P.message))}else u(new M(R.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new M(R.UNAVAILABLE,"Connection failed."));break;default:G()}}finally{O(xt,`RPC '${t}' ${o} completed.`)}});const m=JSON.stringify(i);O(xt,`RPC '${t}' ${o} sending request:`,i),h.send(n,"POST",m,r,15)})}Bo(t,n,r){const i=Vs(),o=[this.Do,"/","google.firestore.v1.Firestore","/",t,"/channel"],l=Qa(),u=Wa(),h={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},m=this.longPollingOptions.timeoutSeconds;m!==void 0&&(h.longPollingTimeout=Math.round(1e3*m)),this.useFetchStreams&&(h.useFetchStreams=!0),this.Oo(h.initMessageHeaders,n,r),h.encodeInitMessageHeaders=!0;const w=o.join("");O(xt,`Creating RPC '${t}' stream ${i}: ${w}`,h);const A=l.createWebChannel(w,h);let x=!1,P=!1;const C=new If({Io:D=>{P?O(xt,`Not sending because RPC '${t}' stream ${i} is closed:`,D):(x||(O(xt,`Opening RPC '${t}' stream ${i} transport.`),A.open(),x=!0),O(xt,`RPC '${t}' stream ${i} sending:`,D),A.send(D))},To:()=>A.close()}),k=(D,j,V)=>{D.listen(j,$=>{try{V($)}catch(W){setTimeout(()=>{throw W},0)}})};return k(A,bn.EventType.OPEN,()=>{P||(O(xt,`RPC '${t}' stream ${i} transport opened.`),C.yo())}),k(A,bn.EventType.CLOSE,()=>{P||(P=!0,O(xt,`RPC '${t}' stream ${i} transport closed`),C.So())}),k(A,bn.EventType.ERROR,D=>{P||(P=!0,kr(xt,`RPC '${t}' stream ${i} transport errored:`,D),C.So(new M(R.UNAVAILABLE,"The operation could not be completed")))}),k(A,bn.EventType.MESSAGE,D=>{var j;if(!P){const V=D.data[0];ct(!!V);const $=V,W=$.error||((j=$[0])===null||j===void 0?void 0:j.error);if(W){O(xt,`RPC '${t}' stream ${i} received error:`,W);const Q=W.status;let z=function(g){const v=ht[g];if(v!==void 0)return jd(v)}(Q),y=W.message;z===void 0&&(z=R.INTERNAL,y="Unknown error status: "+Q+" with message "+W.message),P=!0,C.So(new M(z,y)),A.close()}else O(xt,`RPC '${t}' stream ${i} received:`,V),C.bo(V)}}),k(u,Ka.STAT_EVENT,D=>{D.stat===Ks.PROXY?O(xt,`RPC '${t}' stream ${i} detected buffering proxy`):D.stat===Ks.NOPROXY&&O(xt,`RPC '${t}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{C.wo()},0),C}}function ks(){return typeof document<"u"?document:null}/**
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
 */function Qr(e){return new Md(e,!0)}/**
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
 */class bl{constructor(t,n,r=1e3,i=1.5,o=6e4){this.ui=t,this.timerId=n,this.ko=r,this.qo=i,this.Qo=o,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(t){this.cancel();const n=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),i=Math.max(0,n-r);i>0&&O("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Ko} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,i,()=>(this.Uo=Date.now(),t())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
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
 */class bf{constructor(t,n,r,i,o,l,u,h){this.ui=t,this.Ho=r,this.Jo=i,this.connection=o,this.authCredentialsProvider=l,this.appCheckCredentialsProvider=u,this.listener=h,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new bl(t,n)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(t){this.u_(),this.stream.send(t)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(t,n){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,t!==4?this.t_.reset():n&&n.code===R.RESOURCE_EXHAUSTED?(Ne(n.toString()),Ne("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):n&&n.code===R.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=t,await this.listener.mo(n)}l_(){}auth(){this.state=1;const t=this.h_(this.Yo),n=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.Yo===n&&this.P_(r,i)},r=>{t(()=>{const i=new M(R.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(i)})})}P_(t,n){const r=this.h_(this.Yo);this.stream=this.T_(t,n),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(i=>{r(()=>this.I_(i))}),this.stream.onMessage(i=>{r(()=>++this.e_==1?this.E_(i):this.onNext(i))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(t){return O("PersistentStream",`close with error: ${t}`),this.stream=null,this.close(4,t)}h_(t){return n=>{this.ui.enqueueAndForget(()=>this.Yo===t?n():(O("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class xf extends bf{constructor(t,n,r,i,o,l){super(t,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,i,l),this.serializer=o}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(t,n){return this.connection.Bo("Write",t,n)}E_(t){return ct(!!t.streamToken),this.lastStreamToken=t.streamToken,ct(!t.writeResults||t.writeResults.length===0),this.listener.f_()}onNext(t){ct(!!t.streamToken),this.lastStreamToken=t.streamToken,this.t_.reset();const n=Hd(t.writeResults,t.commitTime),r=ze(t.commitTime);return this.listener.g_(r,n)}p_(){const t={};t.database=qd(this.serializer),this.a_(t)}m_(t){const n={streamToken:this.lastStreamToken,writes:t.map(r=>Gd(this.serializer,r))};this.a_(n)}}/**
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
 */class Sf extends class{}{constructor(t,n,r,i){super(),this.authCredentials=t,this.appCheckCredentials=n,this.connection=r,this.serializer=i,this.y_=!1}w_(){if(this.y_)throw new M(R.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(t,n,r,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,l])=>this.connection.Mo(t,Zs(n,r),i,o,l)).catch(o=>{throw o.name==="FirebaseError"?(o.code===R.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new M(R.UNKNOWN,o.toString())})}Lo(t,n,r,i,o){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([l,u])=>this.connection.Lo(t,Zs(n,r),i,l,u,o)).catch(l=>{throw l.name==="FirebaseError"?(l.code===R.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),l):new M(R.UNKNOWN,l.toString())})}terminate(){this.y_=!0,this.connection.terminate()}}class Cf{constructor(t,n){this.asyncQueue=t,this.onlineStateHandler=n,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(t){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${t.toString()}`),this.C_("Offline")))}set(t){this.x_(),this.S_=0,t==="Online"&&(this.D_=!1),this.C_(t)}C_(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}F_(t){const n=`Could not reach Cloud Firestore backend. ${t}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(Ne(n),this.D_=!1):O("OnlineStateTracker",n)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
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
 */class Rf{constructor(t,n,r,i,o){this.localStore=t,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=o,this.k_._o(l=>{r.enqueueAndForget(async()=>{Yn(this)&&(O("RemoteStore","Restarting streams for network reachability change."),await async function(h){const m=tt(h);m.L_.add(4),await Xn(m),m.q_.set("Unknown"),m.L_.delete(4),await Xr(m)}(this))})}),this.q_=new Cf(r,i)}}async function Xr(e){if(Yn(e))for(const t of e.B_)await t(!0)}async function Xn(e){for(const t of e.B_)await t(!1)}function Yn(e){return tt(e).L_.size===0}async function xl(e,t,n){if(!Gr(t))throw t;e.L_.add(1),await Xn(e),e.q_.set("Offline"),n||(n=()=>_f(e.localStore)),e.asyncQueue.enqueueRetryable(async()=>{O("RemoteStore","Retrying IndexedDB access"),await n(),e.L_.delete(1),await Xr(e)})}function Sl(e,t){return t().catch(n=>xl(e,n,t))}async function Yr(e){const t=tt(e),n=ge(t);let r=t.O_.length>0?t.O_[t.O_.length-1].batchId:-1;for(;Pf(t);)try{const i=await vf(t.localStore,r);if(i===null){t.O_.length===0&&n.o_();break}r=i.batchId,Nf(t,i)}catch(i){await xl(t,i)}Cl(t)&&Rl(t)}function Pf(e){return Yn(e)&&e.O_.length<10}function Nf(e,t){e.O_.push(t);const n=ge(e);n.r_()&&n.V_&&n.m_(t.mutations)}function Cl(e){return Yn(e)&&!ge(e).n_()&&e.O_.length>0}function Rl(e){ge(e).start()}async function Vf(e){ge(e).p_()}async function kf(e){const t=ge(e);for(const n of e.O_)t.m_(n.mutations)}async function Df(e,t,n){const r=e.O_.shift(),i=Ti.from(r,t,n);await Sl(e,()=>e.remoteSyncer.applySuccessfulWrite(i)),await Yr(e)}async function Of(e,t){t&&ge(e).V_&&await async function(r,i){if(function(l){return Fd(l)&&l!==R.ABORTED}(i.code)){const o=r.O_.shift();ge(r).s_(),await Sl(r,()=>r.remoteSyncer.rejectFailedWrite(o.batchId,i)),await Yr(r)}}(e,t),Cl(e)&&Rl(e)}async function ca(e,t){const n=tt(e);n.asyncQueue.verifyOperationInProgress(),O("RemoteStore","RemoteStore received new credentials");const r=Yn(n);n.L_.add(3),await Xn(n),r&&n.q_.set("Unknown"),await n.remoteSyncer.handleCredentialChange(t),n.L_.delete(3),await Xr(n)}async function Ff(e,t){const n=tt(e);t?(n.L_.delete(2),await Xr(n)):t||(n.L_.add(2),await Xn(n),n.q_.set("Unknown"))}function ge(e){return e.U_||(e.U_=function(n,r,i){const o=tt(n);return o.w_(),new xf(r,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,i)}(e.datastore,e.asyncQueue,{Eo:()=>Promise.resolve(),Ro:Vf.bind(null,e),mo:Of.bind(null,e),f_:kf.bind(null,e),g_:Df.bind(null,e)}),e.B_.push(async t=>{t?(e.U_.s_(),await Yr(e)):(await e.U_.stop(),e.O_.length>0&&(O("RemoteStore",`Stopping write stream with ${e.O_.length} pending writes`),e.O_=[]))})),e.U_}/**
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
 */class xi{constructor(t,n,r,i,o){this.asyncQueue=t,this.timerId=n,this.targetTimeMs=r,this.op=i,this.removalCallback=o,this.deferred=new xe,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(l=>{})}get promise(){return this.deferred.promise}static createAndSchedule(t,n,r,i,o){const l=Date.now()+r,u=new xi(t,n,l,i,o);return u.start(r),u}start(t){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new M(R.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(t=>this.deferred.resolve(t))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Pl(e,t){if(Ne("AsyncQueue",`${t}: ${e}`),Gr(e))return new M(R.UNAVAILABLE,`${t}: ${e}`);throw e}class jf{constructor(){this.queries=ua(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(n,r){const i=tt(n),o=i.queries;i.queries=ua(),o.forEach((l,u)=>{for(const h of u.j_)h.onError(r)})})(this,new M(R.ABORTED,"Firestore shutting down"))}}function ua(){return new rn(e=>ul(e),cl)}function Mf(e){e.Y_.forEach(t=>{t.next()})}var ha,da;(da=ha||(ha={})).ea="default",da.Cache="cache";class Lf{constructor(t,n,r,i,o,l){this.localStore=t,this.remoteStore=n,this.eventManager=r,this.sharedClientState=i,this.currentUser=o,this.maxConcurrentLimboResolutions=l,this.Ca={},this.Fa=new rn(u=>ul(u),cl),this.Ma=new Map,this.xa=new Set,this.Oa=new Ot(U.comparator),this.Na=new Map,this.La=new Ii,this.Ba={},this.ka=new Map,this.qa=Ye.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function $f(e,t,n){const r=zf(e);try{const i=await function(l,u){const h=tt(l),m=yt.now(),w=u.reduce((P,C)=>P.add(C.key),Ct());let A,x;return h.persistence.runTransaction("Locally write mutations","readwrite",P=>{let C=Lr(),k=Ct();return h.cs.getEntries(P,w).next(D=>{C=D,C.forEach((j,V)=>{V.isValidDocument()||(k=k.add(j))})}).next(()=>h.localDocuments.getOverlayedDocuments(P,C)).next(D=>{A=D;const j=[];for(const V of u){const $=Vd(V,A.get(V.key).overlayedDocument);$!=null&&j.push(new De(V.key,$,nl($.value.mapValue),ne.exists(!0)))}return h.mutationQueue.addMutationBatch(P,m,j,u)}).next(D=>{x=D;const j=D.applyToLocalDocumentSet(A,k);return h.documentOverlayCache.saveOverlays(P,D.batchId,j)})}).then(()=>({batchId:x.batchId,changes:dl(A)}))}(r.localStore,t);r.sharedClientState.addPendingMutation(i.batchId),function(l,u,h){let m=l.Ba[l.currentUser.toKey()];m||(m=new Ot(Z)),m=m.insert(u,h),l.Ba[l.currentUser.toKey()]=m}(r,i.batchId,n),await Jr(r,i.changes),await Yr(r.remoteStore)}catch(i){const o=Pl(i,"Failed to persist write");n.reject(o)}}function fa(e,t,n){const r=tt(e);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const i=[];r.Fa.forEach((o,l)=>{const u=l.view.Z_(t);u.snapshot&&i.push(u.snapshot)}),function(l,u){const h=tt(l);h.onlineState=u;let m=!1;h.queries.forEach((w,A)=>{for(const x of A.j_)x.Z_(u)&&(m=!0)}),m&&Mf(h)}(r.eventManager,t),i.length&&r.Ca.d_(i),r.onlineState=t,r.isPrimaryClient&&r.sharedClientState.setOnlineState(t)}}async function Bf(e,t){const n=tt(e),r=t.batch.batchId;try{const i=await yf(n.localStore,t);Vl(n,r,null),Nl(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Jr(n,i)}catch(i){await Ja(i)}}async function Uf(e,t,n){const r=tt(e);try{const i=await function(l,u){const h=tt(l);return h.persistence.runTransaction("Reject batch","readwrite-primary",m=>{let w;return h.mutationQueue.lookupMutationBatch(m,u).next(A=>(ct(A!==null),w=A.keys(),h.mutationQueue.removeMutationBatch(m,A))).next(()=>h.mutationQueue.performConsistencyCheck(m)).next(()=>h.documentOverlayCache.removeOverlaysForBatchId(m,w,u)).next(()=>h.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(m,w)).next(()=>h.localDocuments.getDocuments(m,w))})}(r.localStore,t);Vl(r,t,n),Nl(r,t),r.sharedClientState.updateMutationState(t,"rejected",n),await Jr(r,i)}catch(i){await Ja(i)}}function Nl(e,t){(e.ka.get(t)||[]).forEach(n=>{n.resolve()}),e.ka.delete(t)}function Vl(e,t,n){const r=tt(e);let i=r.Ba[r.currentUser.toKey()];if(i){const o=i.get(t);o&&(n?o.reject(n):o.resolve(),i=i.remove(t)),r.Ba[r.currentUser.toKey()]=i}}async function Jr(e,t,n){const r=tt(e),i=[],o=[],l=[];r.Fa.isEmpty()||(r.Fa.forEach((u,h)=>{l.push(r.Ka(h,t,n).then(m=>{var w;if((m||n)&&r.isPrimaryClient){const A=m?!m.fromCache:(w=void 0)===null||w===void 0?void 0:w.current;r.sharedClientState.updateQueryState(h.targetId,A?"current":"not-current")}if(m){i.push(m);const A=bi.Wi(h.targetId,m);o.push(A)}}))}),await Promise.all(l),r.Ca.d_(i),await async function(h,m){const w=tt(h);try{await w.persistence.runTransaction("notifyLocalViewChanges","readwrite",A=>S.forEach(m,x=>S.forEach(x.$i,P=>w.persistence.referenceDelegate.addReference(A,x.targetId,P)).next(()=>S.forEach(x.Ui,P=>w.persistence.referenceDelegate.removeReference(A,x.targetId,P)))))}catch(A){if(!Gr(A))throw A;O("LocalStore","Failed to update sequence numbers: "+A)}for(const A of m){const x=A.targetId;if(!A.fromCache){const P=w.os.get(x),C=P.snapshotVersion,k=P.withLastLimboFreeSnapshotVersion(C);w.os=w.os.insert(x,k)}}}(r.localStore,o))}async function qf(e,t){const n=tt(e);if(!n.currentUser.isEqual(t)){O("SyncEngine","User change. New user:",t.toKey());const r=await Al(n.localStore,t);n.currentUser=t,function(o,l){o.ka.forEach(u=>{u.forEach(h=>{h.reject(new M(R.CANCELLED,l))})}),o.ka.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(t,r.removedBatchIds,r.addedBatchIds),await Jr(n,r.hs)}}function zf(e){const t=tt(e);return t.remoteStore.remoteSyncer.applySuccessfulWrite=Bf.bind(null,t),t.remoteStore.remoteSyncer.rejectFailedWrite=Uf.bind(null,t),t}class Br{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(t){this.serializer=Qr(t.databaseInfo.databaseId),this.sharedClientState=this.Wa(t),this.persistence=this.Ga(t),await this.persistence.start(),this.localStore=this.za(t),this.gcScheduler=this.ja(t,this.localStore),this.indexBackfillerScheduler=this.Ha(t,this.localStore)}ja(t,n){return null}Ha(t,n){return null}za(t){return gf(this.persistence,new mf,t.initialUser,this.serializer)}Ga(t){return new hf(Ai.Zr,this.serializer)}Wa(t){return new Ef}async terminate(){var t,n;(t=this.gcScheduler)===null||t===void 0||t.stop(),(n=this.indexBackfillerScheduler)===null||n===void 0||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Br.provider={build:()=>new Br};class ei{async initialize(t,n){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>fa(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=qf.bind(null,this.syncEngine),await Ff(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return function(){return new jf}()}createDatastore(t){const n=Qr(t.databaseInfo.databaseId),r=function(o){return new Af(o)}(t.databaseInfo);return function(o,l,u,h){return new Sf(o,l,u,h)}(t.authCredentials,t.appCheckCredentials,r,n)}createRemoteStore(t){return function(r,i,o,l,u){return new Rf(r,i,o,l,u)}(this.localStore,this.datastore,t.asyncQueue,n=>fa(this.syncEngine,n,0),function(){return la.D()?new la:new wf}())}createSyncEngine(t,n){return function(i,o,l,u,h,m,w){const A=new Lf(i,o,l,u,h,m);return w&&(A.Qa=!0),A}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,n)}async terminate(){var t,n;await async function(i){const o=tt(i);O("RemoteStore","RemoteStore shutting down."),o.L_.add(5),await Xn(o),o.k_.shutdown(),o.q_.set("Unknown")}(this.remoteStore),(t=this.datastore)===null||t===void 0||t.terminate(),(n=this.eventManager)===null||n===void 0||n.terminate()}}ei.provider={build:()=>new ei};/**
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
 */class Gf{constructor(t,n,r,i,o){this.authCredentials=t,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=i,this.user=St.UNAUTHENTICATED,this.clientId=Ya.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=o,this.authCredentials.start(r,async l=>{O("FirestoreClient","Received user=",l.uid),await this.authCredentialListener(l),this.user=l}),this.appCheckCredentials.start(r,l=>(O("FirestoreClient","Received new app check token=",l),this.appCheckCredentialListener(l,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}terminate(){this.asyncQueue.enterRestrictedMode();const t=new xe;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(n){const r=Pl(n,"Failed to shutdown persistence");t.reject(r)}}),t.promise}}async function Ds(e,t){e.asyncQueue.verifyOperationInProgress(),O("FirestoreClient","Initializing OfflineComponentProvider");const n=e.configuration;await t.initialize(n);let r=n.initialUser;e.setCredentialChangeListener(async i=>{r.isEqual(i)||(await Al(t.localStore,i),r=i)}),t.persistence.setDatabaseDeletedListener(()=>e.terminate()),e._offlineComponents=t}async function ma(e,t){e.asyncQueue.verifyOperationInProgress();const n=await Hf(e);O("FirestoreClient","Initializing OnlineComponentProvider"),await t.initialize(n,e.configuration),e.setCredentialChangeListener(r=>ca(t.remoteStore,r)),e.setAppCheckTokenChangeListener((r,i)=>ca(t.remoteStore,i)),e._onlineComponents=t}async function Hf(e){if(!e._offlineComponents)if(e._uninitializedComponentsProvider){O("FirestoreClient","Using user provided OfflineComponentProvider");try{await Ds(e,e._uninitializedComponentsProvider._offline)}catch(t){const n=t;if(!function(i){return i.name==="FirebaseError"?i.code===R.FAILED_PRECONDITION||i.code===R.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(n))throw n;kr("Error using user provided cache. Falling back to memory cache: "+n),await Ds(e,new Br)}}else O("FirestoreClient","Using default OfflineComponentProvider"),await Ds(e,new Br);return e._offlineComponents}async function Kf(e){return e._onlineComponents||(e._uninitializedComponentsProvider?(O("FirestoreClient","Using user provided OnlineComponentProvider"),await ma(e,e._uninitializedComponentsProvider._online)):(O("FirestoreClient","Using default OnlineComponentProvider"),await ma(e,new ei))),e._onlineComponents}function Wf(e){return Kf(e).then(t=>t.syncEngine)}/**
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
 */function kl(e){const t={};return e.timeoutSeconds!==void 0&&(t.timeoutSeconds=e.timeoutSeconds),t}/**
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
 */const pa=new Map;/**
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
 */function Dl(e,t,n){if(!n)throw new M(R.INVALID_ARGUMENT,`Function ${e}() cannot be called with an empty ${t}.`)}function Qf(e,t,n,r){if(t===!0&&r===!0)throw new M(R.INVALID_ARGUMENT,`${e} and ${n} cannot be used together.`)}function ga(e){if(!U.isDocumentKey(e))throw new M(R.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${e} has ${e.length}.`)}function ya(e){if(U.isDocumentKey(e))throw new M(R.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${e} has ${e.length}.`)}function Si(e){if(e===void 0)return"undefined";if(e===null)return"null";if(typeof e=="string")return e.length>20&&(e=`${e.substring(0,20)}...`),JSON.stringify(e);if(typeof e=="number"||typeof e=="boolean")return""+e;if(typeof e=="object"){if(e instanceof Array)return"an array";{const t=function(r){return r.constructor?r.constructor.name:null}(e);return t?`a custom ${t} object`:"an object"}}return typeof e=="function"?"a function":G()}function Ol(e,t){if("_delegate"in e&&(e=e._delegate),!(e instanceof t)){if(t.name===e.constructor.name)throw new M(R.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Si(e);throw new M(R.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${n}`)}}return e}/**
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
 */class _a{constructor(t){var n,r;if(t.host===void 0){if(t.ssl!==void 0)throw new M(R.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=t.host,this.ssl=(n=t.ssl)===null||n===void 0||n;if(this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<1048576)throw new M(R.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}Qf("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=kl((r=t.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(o){if(o.timeoutSeconds!==void 0){if(isNaN(o.timeoutSeconds))throw new M(R.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (must not be NaN)`);if(o.timeoutSeconds<5)throw new M(R.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (minimum allowed value is 5)`);if(o.timeoutSeconds>30)throw new M(R.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}}class Zr{constructor(t,n,r,i){this._authCredentials=t,this._appCheckCredentials=n,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new _a({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new M(R.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new M(R.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new _a(t),t.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new jh;switch(r.type){case"firstParty":return new Bh(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new M(R.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(t.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=pa.get(n);r&&(O("ComponentProvider","Removing Datastore"),pa.delete(n),r.terminate())}(this),Promise.resolve()}}function Xf(e,t,n,r={}){var i;const o=(e=Ol(e,Zr))._getSettings(),l=`${t}:${n}`;if(o.host!=="firestore.googleapis.com"&&o.host!==l&&kr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),e._setSettings(Object.assign(Object.assign({},o),{host:l,ssl:!1})),r.mockUserToken){let u,h;if(typeof r.mockUserToken=="string")u=r.mockUserToken,h=St.MOCK_USER;else{u=gu(r.mockUserToken,(i=e._app)===null||i===void 0?void 0:i.options.projectId);const m=r.mockUserToken.sub||r.mockUserToken.user_id;if(!m)throw new M(R.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");h=new St(m)}e._authCredentials=new Mh(new Xa(u,h))}}/**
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
 */class Ci{constructor(t,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=t}withConverter(t){return new Ci(this.firestore,t,this._query)}}class re{constructor(t,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new fe(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new re(this.firestore,t,this._key)}}class fe extends Ci{constructor(t,n,r){super(t,n,pd(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const t=this._path.popLast();return t.isEmpty()?null:new re(this.firestore,null,new U(t))}withConverter(t){return new fe(this.firestore,t,this._path)}}function Yf(e,t,...n){if(e=On(e),Dl("collection","path",t),e instanceof Zr){const r=lt.fromString(t,...n);return ya(r),new fe(e,null,r)}{if(!(e instanceof re||e instanceof fe))throw new M(R.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=e._path.child(lt.fromString(t,...n));return ya(r),new fe(e.firestore,null,r)}}function Jf(e,t,...n){if(e=On(e),arguments.length===1&&(t=Ya.newId()),Dl("doc","path",t),e instanceof Zr){const r=lt.fromString(t,...n);return ga(r),new re(e,null,new U(r))}{if(!(e instanceof re||e instanceof fe))throw new M(R.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=e._path.child(lt.fromString(t,...n));return ga(r),new re(e.firestore,e instanceof fe?e.converter:null,new U(r))}}/**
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
 */class va{constructor(t=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new bl(this,"async_queue_retry"),this.Vu=()=>{const r=ks();r&&O("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=t;const n=ks();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.fu(),this.gu(t)}enterRestrictedMode(t){if(!this.Iu){this.Iu=!0,this.Au=t||!1;const n=ks();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.Vu)}}enqueue(t){if(this.fu(),this.Iu)return new Promise(()=>{});const n=new xe;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(t().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(t){this.enqueueAndForget(()=>(this.Pu.push(t),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(t){if(!Gr(t))throw t;O("AsyncQueue","Operation failed with retryable error: "+t)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(t){const n=this.mu.then(()=>(this.du=!0,t().catch(r=>{this.Eu=r,this.du=!1;const i=function(l){let u=l.message||"";return l.stack&&(u=l.stack.includes(l.message)?l.stack:l.message+`
`+l.stack),u}(r);throw Ne("INTERNAL UNHANDLED ERROR: ",i),r}).then(r=>(this.du=!1,r))));return this.mu=n,n}enqueueAfterDelay(t,n,r){this.fu(),this.Ru.indexOf(t)>-1&&(n=0);const i=xi.createAndSchedule(this,t,n,r,o=>this.yu(o));return this.Tu.push(i),i}fu(){this.Eu&&G()}verifyOperationInProgress(){}async wu(){let t;do t=this.mu,await t;while(t!==this.mu)}Su(t){for(const n of this.Tu)if(n.timerId===t)return!0;return!1}bu(t){return this.wu().then(()=>{this.Tu.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.Tu)if(n.skipDelay(),t!=="all"&&n.timerId===t)break;return this.wu()})}Du(t){this.Ru.push(t)}yu(t){const n=this.Tu.indexOf(t);this.Tu.splice(n,1)}}class Fl extends Zr{constructor(t,n,r,i){super(t,n,r,i),this.type="firestore",this._queue=new va,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const t=this._firestoreClient.terminate();this._queue=new va(t),this._firestoreClient=void 0,await t}}}function Zf(e,t){const n=typeof e=="object"?e:bh(),r=typeof e=="string"?e:"(default)",i=wh(n,"firestore").getImmediate({identifier:r});if(!i._initialized){const o=mu("firestore");o&&Xf(i,...o)}return i}function tm(e){if(e._terminated)throw new M(R.FAILED_PRECONDITION,"The client has already been terminated.");return e._firestoreClient||em(e),e._firestoreClient}function em(e){var t,n,r;const i=e._freezeSettings(),o=function(u,h,m,w){return new ed(u,h,m,w.host,w.ssl,w.experimentalForceLongPolling,w.experimentalAutoDetectLongPolling,kl(w.experimentalLongPollingOptions),w.useFetchStreams)}(e._databaseId,((t=e._app)===null||t===void 0?void 0:t.options.appId)||"",e._persistenceKey,i);e._componentsProvider||!((n=i.localCache)===null||n===void 0)&&n._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(e._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),e._firestoreClient=new Gf(e._authCredentials,e._appCheckCredentials,e._queue,o,e._componentsProvider&&function(u){const h=u==null?void 0:u._online.build();return{_offline:u==null?void 0:u._offline.build(h),_online:h}}(e._componentsProvider))}/**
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
 */class zn{constructor(t){this._byteString=t}static fromBase64String(t){try{return new zn(Wt.fromBase64String(t))}catch(n){throw new M(R.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(t){return new zn(Wt.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}}/**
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
 */class jl{constructor(...t){for(let n=0;n<t.length;++n)if(t[n].length===0)throw new M(R.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new wt(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}}/**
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
 */class Ri{constructor(t){this._methodName=t}}/**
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
 */class Ml{constructor(t,n){if(!isFinite(t)||t<-90||t>90)throw new M(R.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(n)||n<-180||n>180)throw new M(R.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=t,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(t){return Z(this._lat,t._lat)||Z(this._long,t._long)}}/**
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
 */class Ll{constructor(t){this._values=(t||[]).map(n=>n)}toArray(){return this._values.map(t=>t)}isEqual(t){return function(r,i){if(r.length!==i.length)return!1;for(let o=0;o<r.length;++o)if(r[o]!==i[o])return!1;return!0}(this._values,t._values)}}/**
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
 */const nm=/^__.*__$/;class rm{constructor(t,n,r){this.data=t,this.fieldMask=n,this.fieldTransforms=r}toMutation(t,n){return this.fieldMask!==null?new De(t,this.data,this.fieldMask,n,this.fieldTransforms):new Qn(t,this.data,n,this.fieldTransforms)}}function $l(e){switch(e){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw G()}}class Pi{constructor(t,n,r,i,o,l){this.settings=t,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=i,o===void 0&&this.vu(),this.fieldTransforms=o||[],this.fieldMask=l||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(t){return new Pi(Object.assign(Object.assign({},this.settings),t),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(t){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(t),i=this.Fu({path:r,xu:!1});return i.Ou(t),i}Nu(t){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(t),i=this.Fu({path:r,xu:!1});return i.vu(),i}Lu(t){return this.Fu({path:void 0,xu:!0})}Bu(t){return Ur(t,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(t){return this.fieldMask.find(n=>t.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>t.isPrefixOf(n.field))!==void 0}vu(){if(this.path)for(let t=0;t<this.path.length;t++)this.Ou(this.path.get(t))}Ou(t){if(t.length===0)throw this.Bu("Document fields must not be empty");if($l(this.Cu)&&nm.test(t))throw this.Bu('Document fields cannot begin and end with "__"')}}class sm{constructor(t,n,r){this.databaseId=t,this.ignoreUndefinedProperties=n,this.serializer=r||Qr(t)}Qu(t,n,r,i=!1){return new Pi({Cu:t,methodName:n,qu:r,path:wt.emptyPath(),xu:!1,ku:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function im(e){const t=e._freezeSettings(),n=Qr(e._databaseId);return new sm(e._databaseId,!!t.ignoreUndefinedProperties,n)}function om(e,t,n,r,i,o={}){const l=e.Qu(o.merge||o.mergeFields?2:0,t,n,i);zl("Data must be an object, but it was:",l,r);const u=Ul(r,l);let h,m;if(o.merge)h=new Ht(l.fieldMask),m=l.fieldTransforms;else if(o.mergeFields){const w=[];for(const A of o.mergeFields){const x=am(t,A,n);if(!l.contains(x))throw new M(R.INVALID_ARGUMENT,`Field '${x}' is specified in your field mask but missing from your input data.`);um(w,x)||w.push(x)}h=new Ht(w),m=l.fieldTransforms.filter(A=>h.covers(A.field))}else h=null,m=l.fieldTransforms;return new rm(new Gt(u),h,m)}class Ni extends Ri{_toFieldTransform(t){return new Cd(t.path,new Bn)}isEqual(t){return t instanceof Ni}}function Bl(e,t){if(ql(e=On(e)))return zl("Unsupported field value:",t,e),Ul(e,t);if(e instanceof Ri)return function(r,i){if(!$l(i.Cu))throw i.Bu(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Bu(`${r._methodName}() is not currently supported inside arrays`);const o=r._toFieldTransform(i);o&&i.fieldTransforms.push(o)}(e,t),null;if(e===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),e instanceof Array){if(t.settings.xu&&t.Cu!==4)throw t.Bu("Nested arrays are not supported");return function(r,i){const o=[];let l=0;for(const u of r){let h=Bl(u,i.Lu(l));h==null&&(h={nullValue:"NULL_VALUE"}),o.push(h),l++}return{arrayValue:{values:o}}}(e,t)}return function(r,i){if((r=On(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return bd(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const o=yt.fromDate(r);return{timestampValue:Js(i.serializer,o)}}if(r instanceof yt){const o=new yt(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Js(i.serializer,o)}}if(r instanceof Ml)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof zn)return{bytesValue:Ld(i.serializer,r._byteString)};if(r instanceof re){const o=i.databaseId,l=r.firestore._databaseId;if(!l.isEqual(o))throw i.Bu(`Document reference is for database ${l.projectId}/${l.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:Tl(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Ll)return function(l,u){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:l.toArray().map(h=>{if(typeof h!="number")throw u.Bu("VectorValues must only contain numeric values.");return wi(u.serializer,h)})}}}}}}(r,i);throw i.Bu(`Unsupported field value: ${Si(r)}`)}(e,t)}function Ul(e,t){const n={};return tl(e)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):Wn(e,(r,i)=>{const o=Bl(i,t.Mu(r));o!=null&&(n[r]=o)}),{mapValue:{fields:n}}}function ql(e){return!(typeof e!="object"||e===null||e instanceof Array||e instanceof Date||e instanceof yt||e instanceof Ml||e instanceof zn||e instanceof re||e instanceof Ri||e instanceof Ll)}function zl(e,t,n){if(!ql(n)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(n)){const r=Si(n);throw r==="an object"?t.Bu(e+" a custom object"):t.Bu(e+" "+r)}}function am(e,t,n){if((t=On(t))instanceof jl)return t._internalPath;if(typeof t=="string")return cm(e,t);throw Ur("Field path arguments must be of type string or ",e,!1,void 0,n)}const lm=new RegExp("[~\\*/\\[\\]]");function cm(e,t,n){if(t.search(lm)>=0)throw Ur(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,e,!1,void 0,n);try{return new jl(...t.split("."))._internalPath}catch{throw Ur(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,e,!1,void 0,n)}}function Ur(e,t,n,r,i){const o=r&&!r.isEmpty(),l=i!==void 0;let u=`Function ${t}() called with invalid data`;n&&(u+=" (via `toFirestore()`)"),u+=". ";let h="";return(o||l)&&(h+=" (found",o&&(h+=` in field ${r}`),l&&(h+=` in document ${i}`),h+=")"),new M(R.INVALID_ARGUMENT,u+e+h)}function um(e,t){return e.some(n=>n.isEqual(t))}/**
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
 */function hm(e,t,n){let r;return r=e?e.toFirestore(t):t,r}function dm(e,t){const n=Ol(e.firestore,Fl),r=Jf(e),i=hm(e.converter,t);return fm(n,[om(im(e.firestore),"addDoc",r._key,i,e.converter!==null,{}).toMutation(r._key,ne.exists(!1))]).then(()=>r)}function fm(e,t){return function(r,i){const o=new xe;return r.asyncQueue.enqueueAndForget(async()=>$f(await Wf(r),i,o)),o.promise}(tm(e),t)}function mm(){return new Ni("serverTimestamp")}(function(t,n=!0){(function(i){nn=i})(Ah),Vr(new Fn("firestore",(r,{instanceIdentifier:i,options:o})=>{const l=r.getProvider("app").getImmediate(),u=new Fl(new Lh(r.getProvider("auth-internal")),new qh(r.getProvider("app-check-internal")),function(m,w){if(!Object.prototype.hasOwnProperty.apply(m.options,["projectId"]))throw new M(R.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Fr(m.options.projectId,w)}(l,i),l);return o=Object.assign({useFetchStreams:n},o),u._setSettings(o),u},"PUBLIC").setMultipleInstances(!0)),qe(Ko,"4.7.3",t),qe(Ko,"4.7.3","esm2017")})();const pm={apiKey:"AIzaSyCo0CCZO1dWl_VtzDKIM9YgeSRHuIV_ZI0",authDomain:"iserviceweb-101ba.firebaseapp.com",projectId:"iserviceweb-101ba",storageBucket:"iserviceweb-101ba.appspot.com",messagingSenderId:"430589400135",appId:"1:430589400135:web:ff7487b4fc2fbcb1180d62",measurementId:"G-NBQE7PCG7X"},gm=Ba(pm),ym=Zf(gm),Gn={_origin:"https://api.emailjs.com"},_m=(e,t="https://api.emailjs.com")=>{Gn._userID=e,Gn._origin=t},Gl=(e,t,n)=>{if(!e)throw"The user ID is required. Visit https://dashboard.emailjs.com/admin/integration";if(!t)throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!n)throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates";return!0};class Ea{constructor(t){this.status=t.status,this.text=t.responseText}}const Hl=(e,t,n={})=>new Promise((r,i)=>{const o=new XMLHttpRequest;o.addEventListener("load",({target:l})=>{const u=new Ea(l);u.status===200||u.text==="OK"?r(u):i(u)}),o.addEventListener("error",({target:l})=>{i(new Ea(l))}),o.open("POST",Gn._origin+e,!0),Object.keys(n).forEach(l=>{o.setRequestHeader(l,n[l])}),o.send(t)}),vm=(e,t,n,r)=>{const i=r||Gn._userID;return Gl(i,e,t),Hl("/api/v1.0/email/send",JSON.stringify({lib_version:"3.2.0",user_id:i,service_id:e,template_id:t,template_params:n}),{"Content-type":"application/json"})},Em=e=>{let t;if(typeof e=="string"?t=document.querySelector(e):t=e,!t||t.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of form";return t},wm=(e,t,n,r)=>{const i=r||Gn._userID,o=Em(n);Gl(i,e,t);const l=new FormData(o);return l.append("lib_version","3.2.0"),l.append("service_id",e),l.append("template_id",t),l.append("user_id",i),Hl("/api/v1.0/email/send-form",l)},Tm={init:_m,send:vm,sendForm:wm};var nt="-ms-",kn="-moz-",Y="-webkit-",Kl="comm",ts="rule",Vi="decl",Im="@import",Am="@namespace",Wl="@keyframes",bm="@layer",Ql=Math.abs,ki=String.fromCharCode,ni=Object.assign;function xm(e,t){return mt(e,0)^45?(((t<<2^mt(e,0))<<2^mt(e,1))<<2^mt(e,2))<<2^mt(e,3):0}function Xl(e){return e.trim()}function ee(e,t){return(e=t.exec(e))?e[0]:e}function B(e,t,n){return e.replace(t,n)}function br(e,t,n){return e.indexOf(t,n)}function mt(e,t){return e.charCodeAt(t)|0}function ke(e,t,n){return e.slice(t,n)}function qt(e){return e.length}function Yl(e){return e.length}function xn(e,t){return t.push(e),e}function Sm(e,t){return e.map(t).join("")}function wa(e,t){return e.filter(function(n){return!ee(n,t)})}var es=1,Je=1,Jl=0,$t=0,dt=0,sn="";function ns(e,t,n,r,i,o,l,u){return{value:e,root:t,parent:n,type:r,props:i,children:o,line:es,column:Je,length:l,return:"",siblings:u}}function ce(e,t){return ni(ns("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function Be(e){for(;e.root;)e=ce(e.root,{children:[e]});xn(e,e.siblings)}function Cm(){return dt}function Rm(){return dt=$t>0?mt(sn,--$t):0,Je--,dt===10&&(Je=1,es--),dt}function Kt(){return dt=$t<Jl?mt(sn,$t++):0,Je++,dt===10&&(Je=1,es++),dt}function ue(){return mt(sn,$t)}function xr(){return $t}function rs(e,t){return ke(sn,e,t)}function Hn(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Pm(e){return es=Je=1,Jl=qt(sn=e),$t=0,[]}function Nm(e){return sn="",e}function Os(e){return Xl(rs($t-1,ri(e===91?e+2:e===40?e+1:e)))}function Vm(e){for(;(dt=ue())&&dt<33;)Kt();return Hn(e)>2||Hn(dt)>3?"":" "}function km(e,t){for(;--t&&Kt()&&!(dt<48||dt>102||dt>57&&dt<65||dt>70&&dt<97););return rs(e,xr()+(t<6&&ue()==32&&Kt()==32))}function ri(e){for(;Kt();)switch(dt){case e:return $t;case 34:case 39:e!==34&&e!==39&&ri(dt);break;case 40:e===41&&ri(e);break;case 92:Kt();break}return $t}function Dm(e,t){for(;Kt()&&e+dt!==57;)if(e+dt===84&&ue()===47)break;return"/*"+rs(t,$t-1)+"*"+ki(e===47?e:Kt())}function Om(e){for(;!Hn(ue());)Kt();return rs(e,$t)}function Fm(e){return Nm(Sr("",null,null,null,[""],e=Pm(e),0,[0],e))}function Sr(e,t,n,r,i,o,l,u,h){for(var m=0,w=0,A=l,x=0,P=0,C=0,k=1,D=1,j=1,V=0,$="",W=i,Q=o,z=r,y=$;D;)switch(C=V,V=Kt()){case 40:if(C!=108&&mt(y,A-1)==58){br(y+=B(Os(V),"&","&\f"),"&\f",Ql(m?u[m-1]:0))!=-1&&(j=-1);break}case 34:case 39:case 91:y+=Os(V);break;case 9:case 10:case 13:case 32:y+=Vm(C);break;case 92:y+=km(xr()-1,7);continue;case 47:switch(ue()){case 42:case 47:xn(jm(Dm(Kt(),xr()),t,n,h),h),(Hn(C||1)==5||Hn(ue()||1)==5)&&qt(y)&&ke(y,-1,void 0)!==" "&&(y+=" ");break;default:y+="/"}break;case 123*k:u[m++]=qt(y)*j;case 125*k:case 59:case 0:switch(V){case 0:case 125:D=0;case 59+w:j==-1&&(y=B(y,/\f/g,"")),P>0&&(qt(y)-A||k===0&&C===47)&&xn(P>32?Ia(y+";",r,n,A-1,h):Ia(B(y," ","")+";",r,n,A-2,h),h);break;case 59:y+=";";default:if(xn(z=Ta(y,t,n,m,w,i,u,$,W=[],Q=[],A,o),o),V===123)if(w===0)Sr(y,t,z,z,W,o,A,u,Q);else{switch(x){case 99:if(mt(y,3)===110)break;case 108:if(mt(y,2)===97)break;default:w=0;case 100:case 109:case 115:}w?Sr(e,z,z,r&&xn(Ta(e,z,z,0,0,i,u,$,i,W=[],A,Q),Q),i,Q,A,u,r?W:Q):Sr(y,z,z,z,[""],Q,0,u,Q)}}m=w=P=0,k=j=1,$=y="",A=l;break;case 58:A=1+qt(y),P=C;default:if(k<1){if(V==123)--k;else if(V==125&&k++==0&&Rm()==125)continue}switch(y+=ki(V),V*k){case 38:j=w>0?1:(y+="\f",-1);break;case 44:u[m++]=(qt(y)-1)*j,j=1;break;case 64:ue()===45&&(y+=Os(Kt())),x=ue(),w=A=qt($=y+=Om(xr())),V++;break;case 45:C===45&&qt(y)==2&&(k=0)}}return o}function Ta(e,t,n,r,i,o,l,u,h,m,w,A){for(var x=i-1,P=i===0?o:[""],C=Yl(P),k=0,D=0,j=0;k<r;++k)for(var V=0,$=ke(e,x+1,x=Ql(D=l[k])),W=e;V<C;++V)(W=Xl(D>0?P[V]+" "+$:B($,/&\f/g,P[V])))&&(h[j++]=W);return ns(e,t,n,i===0?ts:u,h,m,w,A)}function jm(e,t,n,r){return ns(e,t,n,Kl,ki(Cm()),ke(e,2,-2),0,r)}function Ia(e,t,n,r,i){return ns(e,t,n,Vi,ke(e,0,r),ke(e,r+1,-1),r,i)}function Zl(e,t,n){switch(xm(e,t)){case 5103:return Y+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Y+e+e;case 4855:return Y+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return kn+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Y+e+kn+e+nt+e+e;case 5936:switch(mt(e,t+11)){case 114:return Y+e+nt+B(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Y+e+nt+B(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Y+e+nt+B(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return Y+e+nt+e+e;case 6165:return Y+e+nt+"flex-"+e+e;case 5187:return Y+e+B(e,/(\w+).+(:[^]+)/,Y+"box-$1$2"+nt+"flex-$1$2")+e;case 5443:return Y+e+nt+"flex-item-"+B(e,/flex-|-self/g,"")+(ee(e,/flex-|baseline/)?"":nt+"grid-row-"+B(e,/flex-|-self/g,""))+e;case 4675:return Y+e+nt+"flex-line-pack"+B(e,/align-content|flex-|-self/g,"")+e;case 5548:return Y+e+nt+B(e,"shrink","negative")+e;case 5292:return Y+e+nt+B(e,"basis","preferred-size")+e;case 6060:return Y+"box-"+B(e,"-grow","")+Y+e+nt+B(e,"grow","positive")+e;case 4554:return Y+B(e,/([^-])(transform)/g,"$1"+Y+"$2")+e;case 6187:return B(B(B(e,/(zoom-|grab)/,Y+"$1"),/(image-set)/,Y+"$1"),e,"")+e;case 5495:case 3959:return B(e,/(image-set\([^]*)/,Y+"$1$`$1");case 4968:return B(B(e,/(.+:)(flex-)?(.*)/,Y+"box-pack:$3"+nt+"flex-pack:$3"),/space-between/,"justify")+Y+e+e;case 4200:if(!ee(e,/flex-|baseline/))return nt+"grid-column-align"+ke(e,t)+e;break;case 2592:case 3360:return nt+B(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(r,i){return t=i,ee(r.props,/grid-\w+-end/)})?~br(e+(n=n[t].value),"span",0)?e:nt+B(e,"-start","")+e+nt+"grid-row-span:"+(~br(n,"span",0)?ee(n,/\d+/):+ee(n,/\d+/)-+ee(e,/\d+/))+";":nt+B(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(r){return ee(r.props,/grid-\w+-start/)})?e:nt+B(B(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return B(e,/(.+)-inline(.+)/,Y+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(qt(e)-1-t>6)switch(mt(e,t+1)){case 109:if(mt(e,t+4)!==45)break;case 102:return B(e,/(.+:)(.+)-([^]+)/,"$1"+Y+"$2-$3$1"+kn+(mt(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~br(e,"stretch",0)?Zl(B(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return B(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,i,o,l,u,h,m){return nt+i+":"+o+m+(l?nt+i+"-span:"+(u?h:+h-+o)+m:"")+e});case 4949:if(mt(e,t+6)===121)return B(e,":",":"+Y)+e;break;case 6444:switch(mt(e,mt(e,14)===45?18:11)){case 120:return B(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Y+(mt(e,14)===45?"inline-":"")+"box$3$1"+Y+"$2$3$1"+nt+"$2box$3")+e;case 100:return B(e,":",":"+nt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return B(e,"scroll-","scroll-snap-")+e}return e}function qr(e,t){for(var n="",r=0;r<e.length;r++)n+=t(e[r],r,e,t)||"";return n}function Mm(e,t,n,r){switch(e.type){case bm:if(e.children.length)break;case Im:case Am:case Vi:return e.return=e.return||e.value;case Kl:return"";case Wl:return e.return=e.value+"{"+qr(e.children,r)+"}";case ts:if(!qt(e.value=e.props.join(",")))return""}return qt(n=qr(e.children,r))?e.return=e.value+"{"+n+"}":""}function Lm(e){var t=Yl(e);return function(n,r,i,o){for(var l="",u=0;u<t;u++)l+=e[u](n,r,i,o)||"";return l}}function $m(e){return function(t){t.root||(t=t.return)&&e(t)}}function Bm(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case Vi:e.return=Zl(e.value,e.length,n);return;case Wl:return qr([ce(e,{value:B(e.value,"@","@"+Y)})],r);case ts:if(e.length)return Sm(n=e.props,function(i){switch(ee(i,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Be(ce(e,{props:[B(i,/:(read-\w+)/,":"+kn+"$1")]})),Be(ce(e,{props:[i]})),ni(e,{props:wa(n,r)});break;case"::placeholder":Be(ce(e,{props:[B(i,/:(plac\w+)/,":"+Y+"input-$1")]})),Be(ce(e,{props:[B(i,/:(plac\w+)/,":"+kn+"$1")]})),Be(ce(e,{props:[B(i,/:(plac\w+)/,nt+"input-$1")]})),Be(ce(e,{props:[i]})),ni(e,{props:wa(n,r)});break}return""})}}var Ge={};function Oe(e,...t){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)}var Fs,js;const Ze=typeof process<"u"&&Ge!==void 0&&(Ge.REACT_APP_SC_ATTR||Ge.SC_ATTR)||"data-styled",tc="active",ec="data-styled-version",ss="6.7.0",Di=`/*!sc*/
`,Dn=typeof window<"u"&&typeof document<"u";if(!He.createContext)throw Oe(19);function Aa(e){if(typeof process<"u"&&Ge!==void 0){const t=Ge[e];if(t!==void 0&&t!=="")return t!=="false"}}const Um=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(js=(Fs=Aa("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Fs!==void 0?Fs:Aa("SC_DISABLE_SPEEDY"))!==null&&js!==void 0?js:typeof process<"u"&&Ge!==void 0&&!1),nc="sc-keyframes-";let Cr=new Map,zr=new Map,Rr=1;const Sn=e=>{if(Cr.has(e))return Cr.get(e);for(;zr.has(Rr);)Rr++;const t=Rr++;return Cr.set(e,t),zr.set(t,e),t},qm=e=>zr.get(e),zm=(e,t)=>{Rr=t+1,Cr.set(e,t),zr.set(t,e)},Oi=Object.freeze([]),tn=Object.freeze({});function Gm(e,t,n=tn){return e.theme!==n.theme&&e.theme||t||n.theme}const Hm=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Km=/(^-|-$)/g;function rc(e){return e.replace(Hm,"-").replace(Km,"")}const Wm=/(a)(d)/gi,ba=e=>String.fromCharCode(e+(e>25?39:97));function Fi(e){let t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=ba(t%52)+n;return(ba(t%52)+n).replace(Wm,"$1-$2")}const si=5381,Ce=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},sc=e=>Ce(si,e);function ic(e){return Fi(sc(e)>>>0)}function Qm(e){return e.displayName||e.name||"Component"}function ii(e){return typeof e=="string"&&!0}function Xm(e){return ii(e)?`styled.${e}`:`Styled(${Qm(e)})`}const oc=Symbol.for("react.memo"),Ym=Symbol.for("react.forward_ref"),Jm={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Zm={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},ac={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},tp={[Ym]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[oc]:ac};function xa(e){return("type"in(t=e)&&t.type.$$typeof)===oc?ac:"$$typeof"in e?tp[e.$$typeof]:Jm;var t}const ep=Object.defineProperty,np=Object.getOwnPropertyNames,rp=Object.getOwnPropertySymbols,sp=Object.getOwnPropertyDescriptor,ip=Object.getPrototypeOf,op=Object.prototype;function lc(e,t,n){if(typeof t!="string"){const r=ip(t);r&&r!==op&&lc(e,r,n);const i=np(t).concat(rp(t)),o=xa(e),l=xa(t);for(let u=0;u<i.length;++u){const h=i[u];if(!(h in Zm||n&&n[h]||l&&h in l||o&&h in o)){const m=sp(t,h);try{ep(e,h,m)}catch{}}}}return e}function is(e){return typeof e=="function"}const ap=Symbol.for("react.forward_ref");function lp(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===ap&&(oi(e)||e.styledComponentId===!0)}function oi(e){const t=e.styledComponentId;return typeof t=="string"&&t.length>0}function Cn(e,t){return e&&t?e+" "+t:e||t||""}function ai(e,t){return e.join("")}function Kn(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function li(e,t,n=!1){if(!n&&!Kn(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let r=0;r<t.length;r++)e[r]=li(e[r],t[r]);else if(Kn(t))for(const r in t)e[r]=li(e[r],t[r]);return e}function ji(e,t){Object.defineProperty(e,"toString",{value:t})}const cp=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){const i=this.groupSizes,o=i.length;let l=o;for(;e>=l;)if(l<<=1,l<0)throw Oe(16,`${e}`);this.groupSizes=new Uint32Array(l),this.groupSizes.set(i),this.length=l;for(let u=o;u<l;u++)this.groupSizes[u]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,o=t.length;i<o;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){const t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let i=n;i<r;i++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t="";if(e>=this.length||this.groupSizes[e]===0)return t;const n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let o=r;o<i;o++)t+=this.tag.getRule(o)+Di;return t}},up=`style[${Ze}][${ec}="${ss}"]`,hp=new RegExp(`^${Ze}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Sa=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,ci=e=>{if(!e)return document;if(Sa(e))return e;if("getRootNode"in e){const t=e.getRootNode();if(Sa(t))return t}return document},dp=(e,t,n)=>{const r=n.split(",");let i;for(let o=0,l=r.length;o<l;o++)(i=r[o])&&e.registerName(t,i)},fp=(e,t)=>{var n;const r=((n=t.textContent)!==null&&n!==void 0?n:"").split(Di),i=[];for(let o=0,l=r.length;o<l;o++){const u=r[o].trim();if(!u)continue;const h=u.match(hp);if(h){const m=0|parseInt(h[1],10),w=h[2];m!==0&&(zm(w,m),dp(e,w,h[3]),e.getTag().insertRules(m,i)),i.length=0}else i.push(u)}},Ms=e=>{const n=ci(e.options.target).querySelectorAll(up);for(let r=0,i=n.length;r<i;r++){const o=n[r];o&&o.getAttribute(Ze)!==tc&&(fp(e,o),o.parentNode&&o.parentNode.removeChild(o))}};let An=!1;function mp(){if(An!==!1)return An;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return An=e.nonce||e.getAttribute("content")||void 0;const t=document.head.querySelector('meta[name="sc-nonce"]');if(t)return An=t.getAttribute("content")||void 0}return An=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const cc=(e,t)=>{if(typeof document>"u")throw Oe(20);const n=document.head,r=e||n,i=document.createElement("style"),o=(h=>{const m=Array.from(h.querySelectorAll(`style[${Ze}]`));return m[m.length-1]})(r),l=o!==void 0?o.nextSibling:null;i.setAttribute(Ze,tc),i.setAttribute(ec,ss);const u=t||mp();return u&&i.setAttribute("nonce",u),r.insertBefore(i,l),i},pp=class{constructor(e,t){this.element=cc(e,t),this.element.appendChild(document.createTextNode("")),this.sheet=(n=>{var r;if(n.sheet)return n.sheet;const i=(r=n.getRootNode().styleSheets)!==null&&r!==void 0?r:document.styleSheets;for(let o=0,l=i.length;o<l;o++){const u=i[o];if(u.ownerNode===n)return u}throw Oe(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:""}},gp=class{constructor(e,t){this.element=cc(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){const n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Ca=Dn;const yp={isServer:!Dn,useCSSOMInjection:!Um};class os{static registerId(t){return Sn(t)}constructor(t=tn,n={},r){this.options=Object.assign(Object.assign({},yp),t),this.gs=n,this.keyframeIds=new Set,this.names=new Map(r),this.server=!!t.isServer,!this.server&&Dn&&Ca&&(Ca=!1,Ms(this)),ji(this,()=>(i=>{const o=i.getTag(),{length:l}=o;let u="";for(let h=0;h<l;h++){const m=qm(h);if(m===void 0)continue;const w=i.names.get(m);if(w===void 0||!w.size)continue;const A=o.getGroup(h);if(A.length===0)continue;const x=Ze+".g"+h+'[id="'+m+'"]';let P="";for(const C of w)C.length>0&&(P+=C+",");u+=A+x+'{content:"'+P+'"}'+Di}return u})(this))}rehydrate(){!this.server&&Dn&&Ms(this)}reconstructWithOptions(t,n=!0){const r=new os(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Dn&&t.target!==this.options.target&&ci(this.options.target)!==ci(t.target)&&Ms(r),r}allocateGSInstance(t){return this.gs[t]=(this.gs[t]||0)+1}getTag(){return this.tag||(this.tag=(t=(({useCSSOMInjection:n,target:r,nonce:i})=>n?new pp(r,i):new gp(r,i))(this.options),new cp(t)));var t}hasNameForId(t,n){var r,i;return(i=(r=this.names.get(t))===null||r===void 0?void 0:r.has(n))!==null&&i!==void 0&&i}registerName(t,n){Sn(t),t.startsWith(nc)&&this.keyframeIds.add(t);const r=this.names.get(t);r?r.add(n):this.names.set(t,new Set([n]))}insertRules(t,n,r){this.registerName(t,n),this.getTag().insertRules(Sn(t),r)}clearNames(t){this.names.has(t)&&this.names.get(t).clear()}clearRules(t){this.getTag().clearGroup(Sn(t)),this.clearNames(t)}clearTag(){this.tag=void 0}}const uc=new WeakSet,_p=new Set("WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom".split(" "));function vp(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t!="number"||t===0||_p.has(e)||e.startsWith("--")?String(t).trim():t+"px"}const Ae=47;function Ra(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t="";for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);t+=r>=65&&r<=90?"-"+String.fromCharCode(r+32):e[n]}return t.startsWith("ms-")?"-"+t:t}const hc=Symbol.for("sc-keyframes");function Ep(e){return typeof e=="object"&&e!==null&&hc in e}function dc(e){return is(e)&&!(e.prototype&&e.prototype.isReactComponent)}const fc=e=>e==null||e===!1||e==="",wp=Symbol.for("react.client.reference");function Pa(e){return e.$$typeof===wp}function mc(e,t){for(const n in e){const r=e[n];e.hasOwnProperty(n)&&!fc(r)&&(Array.isArray(r)&&uc.has(r)||is(r)?t.push(Ra(n)+":",r,";"):Kn(r)?(t.push(n+" {"),mc(r,t),t.push("}")):t.push(Ra(n)+": "+vp(n,r)+";"))}}function Re(e,t,n,r,i=[]){if(fc(e))return i;if(typeof e=="string")return i.push(e),i;if(typeof e=="function"){if(Pa(e))return i;if(oi(e))return i.push(`.${e.styledComponentId}`),i;if(dc(e)&&t){const o=e(t);return Re(o,t,n,r,i)}return i.push(e),i}if(Array.isArray(e)){for(let o=0;o<e.length;o++)Re(e[o],t,n,r,i);return i}if(typeof e=="object"){if(Pa(e))return i;if(oi(e))return i.push(`.${e.styledComponentId}`),i;if(Ep(e))return n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i;if(Kn(e))return e.toString!==Object.prototype.toString?(i.push(e.toString()),i):(mc(e,i),i)}return i.push(e.toString()),i}const Tp=sc(ss);class Ip{constructor(t,n,r){this.rules=t,this.componentId=n,this.baseHash=Ce(Tp,n),this.baseStyle=r,os.registerId(n)}generateAndInjectStyles(t,n,r){let i=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,r):"";{let o="";for(let l=0;l<this.rules.length;l++){const u=this.rules[l];if(typeof u=="string")o+=u;else if(u)if(dc(u)){const h=u(t);typeof h=="string"?o+=h:h!=null&&h!==!1&&(o+=ai(Re(h,t,n,r)))}else o+=ai(Re(u,t,n,r))}if(o){this.dynamicNameCache||(this.dynamicNameCache=new Map);const l=r.hash?r.hash+o:o;let u=this.dynamicNameCache.get(l);if(!u){if(u=Fi(Ce(Ce(this.baseHash,r.hash),o)>>>0),this.dynamicNameCache.size>=200){const h=this.dynamicNameCache.keys().next().value;h!==void 0&&this.dynamicNameCache.delete(h)}this.dynamicNameCache.set(l,u)}if(!n.hasNameForId(this.componentId,u)){const h=r(o,"."+u,void 0,this.componentId);n.insertRules(this.componentId,u,h)}i=Cn(i,u)}}return i}}const Ap=/&/g;function pc(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function Ls(e){const t=e.length;let n="",r=0,i=0,o=0,l=!1,u=!1;for(let h=0;h<t;h++){const m=e.charCodeAt(h);if(o!==0||l||m!==Ae||e.charCodeAt(h+1)!==42)if(l)m===42&&e.charCodeAt(h+1)===Ae&&(l=!1,h++);else if(m!==34&&m!==39||pc(e,h)){if(o===0)if(m===123)i++;else if(m===125){if(i--,i<0){u=!0;let w=h+1;for(;w<t;){const A=e.charCodeAt(w);if(A===59||A===10)break;w++}w<t&&e.charCodeAt(w)===59&&w++,i=0,h=w-1,r=w;continue}i===0&&(n+=e.substring(r,h+1),r=h+1)}else m===59&&i===0&&(n+=e.substring(r,h+1),r=h+1)}else o===0?o=m:o===m&&(o=0);else l=!0,h++}return u||i!==0||o!==0?(r<t&&i===0&&o===0&&(n+=e.substring(r)),n):e}function gc(e,t){const n=t+" ",r=","+n;for(let i=0;i<e.length;i++){const o=e[i];if(o.type==="rule"){o.value=(n+o.value).replaceAll(",",r);const l=o.props,u=[];for(let h=0;h<l.length;h++)u[h]=n+l[h];o.props=u}Array.isArray(o.children)&&o.type!=="@keyframes"&&gc(o.children,t)}return e}function bp({options:e=tn,plugins:t=Oi}=tn){let n,r,i;const o=(x,P,C)=>C.startsWith(r)&&C.endsWith(r)&&C.replaceAll(r,"").length>0?`.${n}`:x,l=t.slice();l.push(x=>{x.type===ts&&x.value.includes("&")&&(i||(i=new RegExp(`\\${r}\\b`,"g")),x.props[0]=x.props[0].replace(Ap,r).replace(i,o))}),e.prefix&&l.push(Bm),l.push(Mm);let u=[];const h=Lm(l.concat($m(x=>u.push(x)))),m=(x,P="",C="",k="&")=>{n=k,r=P,i=void 0;const D=function(V){const $=V.indexOf("//")!==-1,W=V.indexOf("}")!==-1;if(!$&&!W)return V;if(!$)return Ls(V);const Q=V.length;let z="",y=0,f=0,g=0,v=0,E=0,T=!1;for(;f<Q;){const p=V.charCodeAt(f);if(p!==34&&p!==39||pc(V,f))if(g===0)if(p===Ae&&f+1<Q&&V.charCodeAt(f+1)===42){for(f+=2;f+1<Q&&(V.charCodeAt(f)!==42||V.charCodeAt(f+1)!==Ae);)f++;f+=2}else if(p!==40)if(p!==41)if(v>0)f++;else if(p===42&&f+1<Q&&V.charCodeAt(f+1)===Ae)z+=V.substring(y,f),f+=2,y=f,T=!0;else if(p===Ae&&f+1<Q&&V.charCodeAt(f+1)===Ae){for(z+=V.substring(y,f);f<Q&&V.charCodeAt(f)!==10;)f++;y=f,T=!0}else p===123?E++:p===125&&E--,f++;else v>0&&v--,f++;else v++,f++;else f++;else g===0?g=p:g===p&&(g=0),f++}return T?(y<Q&&(z+=V.substring(y)),E===0?z:Ls(z)):E===0?V:Ls(V)}(x);let j=Fm(C||P?C+" "+P+" { "+D+" }":D);return e.namespace&&(j=gc(j,e.namespace)),u=[],qr(j,h),u},w=e;let A=si;for(let x=0;x<t.length;x++){if(!t[x].name)throw Oe(15);A=Ce(A,t[x].name)}return w!=null&&w.namespace&&(A=Ce(A,w.namespace)),w!=null&&w.prefix&&(A=Ce(A,"p")),m.hash=A!==si?A.toString():"",m}const xp=new os,ui=bp(),yc=He.createContext({shouldForwardProp:void 0,styleSheet:xp,stylis:ui,stylisPlugins:void 0});yc.Consumer;function Sp(){return He.useContext(yc)}const _c=He.createContext(void 0);_c.Consumer;const $s={};function Cp(e,t){const n=typeof e!="string"?"sc":rc(e);$s[n]=($s[n]||0)+1;const r=n+"-"+ic(ss+n+$s[n]);return t?t+"-"+r:r}function Rp(e,t,n){const r=lp(e),i=e,o=!ii(e),{attrs:l=Oi,componentId:u=Cp(t.displayName,t.parentComponentId),displayName:h=Xm(e)}=t,m=t.displayName&&t.componentId?rc(t.displayName)+"-"+t.componentId:t.componentId||u,w=r&&i.attrs?i.attrs.concat(l).filter(Boolean):l;let{shouldForwardProp:A}=t;if(r&&i.shouldForwardProp){const k=i.shouldForwardProp;if(t.shouldForwardProp){const D=t.shouldForwardProp;A=(j,V)=>k(j,V)&&D(j,V)}else A=k}const x=new Ip(n,m,r?i.componentStyle:void 0);function P(k,D){return function(j,V,$){const{attrs:W,componentStyle:Q,defaultProps:z,foldedComponentIds:y,styledComponentId:f,target:g}=j,v=He.useContext(_c),E=Sp(),T=j.shouldForwardProp||E.shouldForwardProp,p=Gm(V,v,z)||tn,[q,Tt]=function(Dt,ft,ot){const rt=Object.assign(Object.assign({},ft),{className:void 0,theme:ot});let Mt=null;const ie=Dt.length>1;for(let Pt=0;Pt<Dt.length;Pt++){const ut=Dt[Pt],Yt=is(ut)?ut(ie?Object.assign({},rt):rt):ut;for(const F in Yt)F==="className"?rt.className=Cn(rt.className,Yt[F]):F==="style"?rt.style=Object.assign(Object.assign({},rt.style),Yt[F]):Yt[F]===void 0?F in rt&&(rt[F]!==void 0&&(Mt||(Mt=[])).push(F),rt[F]=void 0):rt[F]=Yt[F]}return"className"in ft&&typeof ft.className=="string"&&(rt.className=Cn(rt.className,ft.className)),[rt,Mt]}(W,V,p),ye=Q.generateAndInjectStyles(q,E.styleSheet,E.stylis),Ft=q.as||g,kt=ii(Ft),Xt=function(Dt,ft,ot,rt,Mt,ie){const Pt={};for(const ut in Dt)ut[0]==="$"||ut==="as"||ut==="theme"&&Dt.theme===ot||(ut==="forwardedAs"?Dt.forwardedAs!==void 0&&(Pt.as=Dt.forwardedAs):Dt[ut]===void 0?ut==="className"||Mt||ie!==null&&ie.indexOf(ut)!==-1||rt&&!rt(ut,ft)||(Pt[ut]=void 0):rt&&!rt(ut,ft)||(Pt[ut]=Dt[ut]));return Pt}(q,Ft,p,T,kt,Tt);let jt=Cn(y,f);return ye&&(jt+=" "+ye),q.className&&(jt+=" "+q.className),Xt[kt&&Ft.includes("-")?"class":"className"]=jt,$&&(Xt.ref=$),L.createElement(Ft,Xt)}(C,k,D)}P.displayName=h;let C=He.forwardRef(P);return C.attrs=w,C.componentStyle=x,C.displayName=h,C.shouldForwardProp=A,C.foldedComponentIds=r?Cn(i.foldedComponentIds,i.styledComponentId):"",C.styledComponentId=m,C.target=r?i.target:e,Object.defineProperty(C,"defaultProps",{get(){return this._foldedDefaultProps},set(k){this._foldedDefaultProps=r?function(D,...j){for(const V of j)li(D,V,!0);return D}({},i.defaultProps,k):k}}),ji(C,()=>`.${C.styledComponentId}`),o&&lc(C,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),C}var Pp=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Na(e,t){const n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}const Va=e=>(uc.add(e),e);function vc(e,...t){if(is(e)||Kn(e))return Va(Re(Na(Oi,[e,...t])));const n=e;return t.length===0&&n.length===1&&typeof n[0]=="string"?Re(n):Va(Re(Na(n,t)))}function hi(e,t,n=tn){if(!t)throw Oe(1,t);const r=(i,...o)=>e(t,n,vc(i,...o));return r.attrs=i=>hi(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,i).filter(Boolean)})),r.withConfig=i=>hi(e,t,Object.assign(Object.assign({},n),i)),r}const Ec=e=>hi(Rp,e),Fe=Ec;Pp.forEach(e=>{Fe[e]=Ec(e)});var wc;class Np{constructor(t,n){this[wc]=!0,this.inject=(r,i=ui)=>{const o=this.getName(i);if(!r.hasNameForId(this.id,o)){const l=i(this.rules,o,"@keyframes");r.insertRules(this.id,o,l)}},this.name=t,this.id=nc+t,this.rules=n,Sn(this.id),ji(this,()=>{throw Oe(12,String(this.name))})}getName(t=ui){return t.hash?this.name+Fi(+t.hash>>>0):this.name}}function Mi(e,...t){const n=ai(vc(e,...t)),r=ic(n);return new Np(r,n)}wc=hc;const Vp="#4fa94d",kp={"aria-busy":!0,role:"progressbar"},Dp=Fe.div`
  display: ${e=>e.$visible?"flex":"none"};
`,Op="http://www.w3.org/2000/svg",Ut=242.776657104492,Fp=1.6,jp=Mi`
12.5% {
  stroke-dasharray: ${Ut*.14}px, ${Ut}px;
  stroke-dashoffset: -${Ut*.11}px;
}
43.75% {
  stroke-dasharray: ${Ut*.35}px, ${Ut}px;
  stroke-dashoffset: -${Ut*.35}px;
}
100% {
  stroke-dasharray: ${Ut*.01}px, ${Ut}px;
  stroke-dashoffset: -${Ut*.99}px;
}
`;Fe.path`
  stroke-dasharray: ${Ut*.01}px, ${Ut};
  stroke-dashoffset: 0;
  animation: ${jp} ${Fp}s linear infinite;
`;const Mp=({height:e=80,width:t=80,radius:n=6,color:r=Vp,ariaLabel:i="rings-loading",wrapperStyle:o,wrapperClass:l,visible:u=!0})=>_.jsx(Dp,{style:o,$visible:u,className:l,"data-testid":"rings-loading","aria-label":i,...kp,children:_.jsx("svg",{width:t,height:e,viewBox:"0 0 45 45",xmlns:Op,stroke:r,"data-testid":"rings-svg",children:_.jsxs("g",{fill:"none",fillRule:"evenodd",transform:"translate(1 1)",strokeWidth:"2",children:[_.jsxs("circle",{cx:"22",cy:"22",r:n,strokeOpacity:"0",children:[_.jsx("animate",{attributeName:"r",begin:"1.5s",dur:"3s",values:"6;22",calcMode:"linear",repeatCount:"indefinite"}),_.jsx("animate",{attributeName:"stroke-opacity",begin:"1.5s",dur:"3s",values:"1;0",calcMode:"linear",repeatCount:"indefinite"}),_.jsx("animate",{attributeName:"stroke-width",begin:"1.5s",dur:"3s",values:"2;0",calcMode:"linear",repeatCount:"indefinite"})]}),_.jsxs("circle",{cx:"22",cy:"22",r:n,strokeOpacity:"0",children:[_.jsx("animate",{attributeName:"r",begin:"3s",dur:"3s",values:"6;22",calcMode:"linear",repeatCount:"indefinite"}),_.jsx("animate",{attributeName:"strokeOpacity",begin:"3s",dur:"3s",values:"1;0",calcMode:"linear",repeatCount:"indefinite"}),_.jsx("animate",{attributeName:"strokeWidth",begin:"3s",dur:"3s",values:"2;0",calcMode:"linear",repeatCount:"indefinite"})]}),_.jsx("circle",{cx:"22",cy:"22",r:Number(n)+2,children:_.jsx("animate",{attributeName:"r",begin:"0s",dur:"1.5s",values:"6;1;2;3;4;5;6",calcMode:"linear",repeatCount:"indefinite"})})]})})}),Lp=Mi`
to {
   transform: rotate(360deg);
 }
`;Fe.svg`
  animation: ${Lp} 0.75s steps(12, end) infinite;
  animation-duration: 0.75s;
`;Fe.polyline`
  stroke-width: ${e=>e.width}px;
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
`;const $p=Mi`
to {
   stroke-dashoffset: 136;
 }
`;Fe.polygon`
  stroke-dasharray: 17;
  animation: ${$p} 2.5s cubic-bezier(0.35, 0.04, 0.63, 0.95) infinite;
`;Fe.svg`
  transform-origin: 50% 65%;
`;function Tc({message:e}){return _.jsxs("div",{className:"flex flex-col justify-center items-center font-normal tracking-wider p-2 text-white",children:[e&&_.jsx("p",{children:e}),_.jsx(Mp,{height:"100",width:"100",radius:"9",color:"#8A1DFF",wrapperStyle:{padding:".2em"},visible:!0,ariaLabel:"rings-loading"})]})}function Bp(){const[e,t]=L.useState(!0),n=L.useRef(null);return _.jsx(Ss,{show:e,as:L.Fragment,children:_.jsxs(Yc,{as:"div",className:"relative z-10",initialFocus:n,onClose:t,children:[_.jsx(Ss.Child,{as:L.Fragment,enter:"ease-out duration-300",enterFrom:"opacity-0",enterTo:"opacity-100",leave:"ease-in duration-200",leaveFrom:"opacity-100",leaveTo:"opacity-0",children:_.jsx("div",{className:"fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"})}),_.jsx("div",{className:"fixed inset-0 z-10 w-screen overflow-y-auto",children:_.jsx("div",{className:"flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0",children:_.jsx(Ss.Child,{as:L.Fragment,enter:"ease-out duration-300",enterFrom:"opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",enterTo:"opacity-100 translate-y-0 sm:scale-100",leave:"ease-in duration-200",leaveFrom:"opacity-100 translate-y-0 sm:scale-100",leaveTo:"opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",children:_.jsxs(Jc,{className:"relative transform overflow-hidden rounded-lg bg-[#FBFCFD] text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg ",children:[_.jsx("div",{className:"bg-[#FBFCFD] px-4 pb-4 pt-5 sm:p-6 sm:pb-4",children:_.jsxs("div",{className:"sm:flex sm:items-start",children:[_.jsx("div",{className:"mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-emerald-200 sm:mx-0 sm:h-10 sm:w-10",children:_.jsx(su,{className:"h-6 w-6 ","aria-hidden":"true"})}),_.jsxs("div",{className:"mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left",children:[_.jsx(Zc,{as:"h3",className:"text-base font-semibold leading-6 text-gray-900",children:"Success!"}),_.jsx("div",{className:"mt-2",children:_.jsx("p",{className:"text-sm text-gray-500 montserrat-font",children:"Thank you! One of our trusted team memebers will contact you within 24-72 hours to begin your website journey. 😀"})})]})]})}),_.jsx("div",{className:"bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 ",children:_.jsx("button",{type:"button",className:"inline-flex w-full justify-center rounded-md bg-[#BFC3FF] hover:bg-[#8A1DFF] px-3 py-2 text-sm font-semibold text-white shadow-sm sm:ml-3 sm:w-auto",onClick:()=>t(!1),children:"close"})})]})})})})]})})}function Up(){const[e,t]=L.useState(window.innerWidth<640);return L.useEffect(()=>{const n=()=>{t(window.innerWidth<640)};return window.addEventListener("resize",n),()=>{window.removeEventListener("resize",n)}},[]),_.jsxs(_.Fragment,{children:[_.jsx("div",{className:"absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem] ","aria-hidden":"true",children:_.jsx("div",{className:"relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#F2E9FF] to-[#8A1DFF] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]",style:{clipPath:"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"}})}),_.jsx("div",{className:" max-sm:py-20 sm:py-20 lg:px-44 relative isolate ",children:_.jsxs("div",{className:"mx-auto max-w-4xl  ",children:[_.jsx("h2",{className:"lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900",children:"Start a Conversation"}),_.jsx("p",{className:"mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font",children:e?"Let’s connect. Request a free consultation or send us a question below. Once submitted, our team will review your details and respond promptly. We’re excited to collaborate and help your business grow.":"We’re excited to help you take the next step in your digital journey. Use the form below to request a free consultation or send us a general inquiry. Once submitted, our team will promptly review your information to provide the best possible guidance for your project. We believe in building lasting partnerships, and we can’t wait to see what we can achieve together."})]})})]})}const qp=()=>{const[e,t]=L.useState(!0),[n,r]=L.useState(window.innerWidth<690);L.useEffect(()=>{const o=setTimeout(()=>{t(!1)},500);return()=>{clearTimeout(o)}},[]);const i=()=>{window.location.reload()};return L.useEffect(()=>{const o=()=>{r(window.innerWidth<690)};return window.addEventListener("resize",o),()=>{window.removeEventListener("resize",o)}},[]),_.jsx(_.Fragment,{children:_.jsxs("div",{className:"mx-auto max-w-4xl ",children:[_.jsxs("div",{className:"text-center mb-10 ",children:[_.jsx("h2",{className:"text-3xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight text-center",children:n?"Let's get connected":"Great! Let's get you started."}),_.jsx("div",{className:"mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-6 items-center justify-center",children:_.jsx("div",{className:"mt-6 flex items-center text-sm justify-center mb-4",children:_.jsxs("button",{onClick:i,className:"group flex items-center text-sm text-[#b41dff]  hover:text-[#8A1DFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600  hover:underline",children:[_.jsx(nu,{className:"mr-1.5 h-4 w-4 flex-shrink-0  text-[#b41dff] group-hover:text-[#8A1DFF]","aria-hidden":"true"}),"Back to Form"]})})})]}),_.jsx("p",{className:"max-sm:mb-4 mt-4 text-lg leading-8 max-sm:text-[1rem] text-gray-600 montserrat-font text-center",children:"Book a free call with our expert technical team. We’ll discuss how our maintenance and development services align with your business goals and provide a tailored quote for your project."}),_.jsxs("div",{className:"relative shadow-sm bg-white overflow-auto md:overflow-hidden w-full h-[700px] md:h-[800px]",children:[e&&_.jsx("div",{className:"absolute inset-0 z-10 flex items-center justify-center bg-white/80",children:_.jsx(Tc,{message:"Loading Calendar..."})}),_.jsx("div",{className:"w-full h-[700px] md:h-[800px]",children:_.jsx("iframe",{title:"Calendly Booking",width:"100%",height:"100%",src:"https://calendly.com/bookings-iserviceweb/book?hide_event_type_details=1&hide_gdpr_banner=1"})})]})]})})},zp=[{question:"How do I choose a plan",answer:_.jsxs(_.Fragment,{children:[_.jsx("p",{children:"Choosing a plan is simple:"}),_.jsx("br",{}),_.jsxs("ol",{className:"",style:{listStyleType:"decimal",paddingLeft:"1.5rem"},children:[_.jsxs("li",{children:["Review the options on our",_.jsx("a",{className:"text-[#8A1DFF] hover:underline",href:"#/pricing",children:" Pricing page"}),", which outline the Essential, Standard, and Premium plans."]}),_.jsx("li",{children:"Consider your current website needs and the level of ongoing maintenance, updates, and support you require."}),_.jsx("li",{children:"Select the plan that best matches your goals and submit your choice through the contact form."}),_.jsx("li",{children:"Once submitted, we’ll follow up to confirm the plan and discuss any additional details to ensure it meets your needs."})]}),_.jsx("br",{}),"All plans include ongoing technical support and maintenance, so you can focus on your business while we keep your website running smoothly."]})},{question:"How can I contact iServiceWeb with a question?",answer:_.jsx(_.Fragment,{children:"To ask a general question, select “General Question” from the service dropdown. Once your message is submitted, we’ll respond promptly to address your inquiry or provide guidance as needed."})},{question:"How to book a Free Consultation",answer:_.jsxs(_.Fragment,{children:["Booking a free consultation is simple. You can schedule it directly through this form and selecting “Free Consultation” from the service dropdown. Once we receive your request, we’ll follow up to confirm a time and gather any details needed to make the session productive.",_.jsx("br",{}),_.jsx("br",{}),"During the consultation, we discuss your goals, review your current website or project needs, and provide guidance or recommendations tailored to your business."]})}],Gp=()=>{const[e,t]=L.useState(null),n=r=>{t(i=>i===r?null:r)};return _.jsxs("div",{className:"relative isolate overflow-hidden bg-[#FBFCFD]  lg:overflow-visible mx-auto  py-20 px-8 max-sm:py-6",children:[_.jsx("hr",{className:"mt-4"}),_.jsxs("div",{className:"max-w-4xl mx-auto py-10 ",children:[_.jsx("h1",{className:"text-center pb-10 tracking-tighter max-sm:text-[1.5rem] font-normal text-gray-900 lg:text-4xl md:text-3xl sm:text-[2rem] ",children:"Frequently Asked Questions"}),zp.map(r=>{const i=e===r.question;return _.jsxs("div",{className:"mb-4 border-b border-gray-200 montserrat-font",children:[_.jsxs("button",{onClick:()=>n(r.question),className:"w-full flex justify-between items-center py-5 text-left focus:outline-none hover:bg-gray-50 transition-colors",children:[_.jsx("span",{className:`text-xl max-sm:text-sm font-semibold ${i?"text-[#6A1FCC]":"text-gray-900"}`,children:r.question}),_.jsx("span",{className:`text-2xl ${i?"text-[#6A1FCC]":"text-[#8A1DFF]"}`,children:i?"-":"+"})]}),i&&_.jsx("div",{className:"pb-8 text-gray-800 montserrat-font animate-fadeIn leading-relaxed",children:r.answer})]},r.question)})]})]})},Hp=["SEO Services","Other Services","Digital Marketing","Free Consultation","Custom Website Build","Website Maintenance Plans","Cancel/Change Maintenance Plan"];function Kp({errors:e,handleSaveDraft:t,name:n,setName:r,last:i,setLastName:o,email:l,setEmail:u,message:h,setMessage:m,company:w,setCompany:A,country:x,setCountry:P,phone:C,setPhone:k,budget:D,setBudget:j,timeline:V,setTimeline:$,examples:W,setExamples:Q,preferredContact:z,setPreferedContact:y,selectedService:f,setSelectedService:g,privacyPolicyChecked:v,setPrivacyPolicyChecked:E}){const[T,p]=L.useState(window.innerWidth<640);return L.useEffect(()=>{const q=()=>{p(window.innerWidth<640)};return window.addEventListener("resize",q),()=>{window.removeEventListener("resize",q)}},[]),_.jsx("form",{onSubmit:t,className:"isolate px-6 lg:px-8",children:_.jsx("div",{className:"overflow-hidden mx-auto mt-16 max-w-5xl max-sm:px-2",children:_.jsxs("div",{className:" sm:p-6",children:[_.jsx("div",{className:"grid gap-6",children:_.jsxs("div",{className:"col-span-6 sm:col-span-3 ",children:[_.jsxs("div",{className:"col-span-6",children:[_.jsxs("label",{htmlFor:"selected-service",className:"truncate block text-sm max-sm:text-xs leading-6 text-gray-900 montserrat-font font-semibold",children:["Service Options"," "]}),_.jsxs("select",{value:f,onChange:q=>g(q.target.value),id:"selected-service",autoComplete:"off",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 pr-3.5 pl-3 py-2 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font bg-transparent bg-none max-sm:text-xs text-gray-900  montserrat-font ",children:[_.jsx("option",{value:"General Question",children:"General Question"}),Hp.map((q,Tt)=>_.jsx("option",{value:q,children:q},Tt))]}),e.selectedService&&_.jsx("span",{className:"text-xs  error-color tracking-wider font-normal",children:e.selectedService})]}),_.jsxs("div",{className:"grid grid-cols-2 gap-6",children:[_.jsxs("div",{children:[_.jsxs("label",{htmlFor:"first-name",className:"block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold",children:["First name"," ",_.jsx("span",{className:"required-field text-red-700",children:"*"})]}),_.jsx("input",{onChange:q=>r(q.target.value),required:!0,value:n,type:"text",name:"first-name",id:"first-name",placeholder:"Enter first name",autoComplete:"given-name",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),e.name&&_.jsx("span",{className:"text-xs  error-color font-normal tracking-wider",children:e.name})]}),_.jsxs("div",{className:"col-span-1",children:[_.jsxs("label",{htmlFor:"last-name",className:"block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold",children:["Last name"," ",_.jsx("span",{className:"required-field text-red-700",children:"*"})]}),_.jsx("input",{value:i,onChange:q=>o(q.target.value),required:!0,type:"text",name:"last-name",id:"last-name",placeholder:"Enter last name",autoComplete:"family-name",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),e.last&&_.jsx("span",{className:"text-xs  error-color font-normal tracking-wider",children:e.last})]})]}),_.jsxs("div",{children:[_.jsxs("label",{htmlFor:"email-address",className:"block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold",children:["Email address"," ",_.jsx("span",{className:"required-field text-red-700",children:"*"})]}),_.jsx("input",{value:l,onChange:q=>u(q.target.value),required:!0,type:"text",name:"email-address",id:"email-address",placeholder:"Enter email",autoComplete:"email",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),e.email&&_.jsx("span",{className:"text-xs  error-color tracking-wider font-normal",children:e.email})]}),_.jsx("div",{children:_.jsxs("div",{children:[_.jsxs("label",{htmlFor:"phone-number",className:"block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold",children:["Phone Number"," ",_.jsx("span",{className:"required-field text-red-700",children:"*"})]}),_.jsxs("div",{className:"relative mt-2.5",children:[_.jsxs("div",{className:"absolute inset-y-0 flex items-center",children:[_.jsx("label",{htmlFor:"country",className:"sr-only",children:"Country code"}),_.jsxs("select",{onChange:q=>P(q.target.value),id:"country",name:"country",value:x,autoComplete:"off",className:" h-full rounded-md border-0 bg-transparent bg-none py-0 pl-3.5 pr-2 text-gray-700 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm max-sm:text-xs montserrat-font",children:[_.jsx("option",{value:"US",children:"US"}),_.jsx("option",{value:"CA",children:"CA"}),_.jsx("option",{value:"EU",children:"EU"})]})]}),_.jsx("input",{value:C,onChange:q=>k(q.target.value),type:"tel",name:"phone-number",id:"phone-number",placeholder:"Enter phone",autoComplete:"tel",className:"truncate montserrat-font block w-full rounded-md border border-1 border-gray-300 px-3.5 py-2 pl-20 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 max-sm:text-xs montserrat-font"}),e.phone&&_.jsx("span",{className:"text-xs error-color tracking-wider font-normal",children:e.phone})]})]})}),_.jsxs("label",{htmlFor:"service-details",className:"block max-sm:text-xs text-sm leading-6 text-gray-900 mt-3 montserrat-font font-semibold",children:["Details",_.jsx("span",{className:"required-field text-red-700",children:" *"})]}),_.jsx("div",{className:"mt-2.5 shadow-md sm:col-span-2",children:_.jsx("textarea",{value:h,onChange:q=>m(q.target.value),required:!0,type:"text",name:"service-details",id:"service-details",autoComplete:"off",placeholder:"Service Details (provide as much information as possible)",className:"block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font",cols:"0",rows:"5",maxLength:"280"})}),e.message&&_.jsx("span",{className:"text-xs  error-color font-normal tracking-wider",children:e.message})]})}),_.jsx("div",{className:"col-span-6 mt-6",children:_.jsxs("label",{className:"flex items-center ",children:[_.jsx("input",{type:"checkbox",id:"privacyPolicyCheckbox",name:"privacyPolicyCheckbox",autoComplete:"off",onClick:console.log("click"),checked:v,onChange:()=>E(!v),className:"truncate form-checkbox h-5 w-5 accent-emerald-400"}),_.jsxs("span",{className:"ml-2  max-sm:text-xs text-sm text-gray-900 montserrat-font font-semibold",children:["By selecting this, you agree to our"," ",_.jsx(ka,{className:"text-[#8A1DFF] max-sm:text-xs hover:text-[#6A1FCC]",to:"/privacy",children:"privacy policy."})]})]})}),e.privacyPolicyChecked&&_.jsx("span",{className:"text-xs error-color font-normal tracking-wider",children:e.privacyPolicyChecked}),_.jsx("div",{className:"mt-10",children:_.jsx("button",{type:"button",onClick:t,className:"block w-4/6 mx-auto rounded-md px-3.5 py-2.5 text-center text-sm font-normal text-white shadow-sm bg-[#8A1DFF] hover:bg-[#6A1FCC]",children:"Save"})})]})})})}function Wp({handleSubmit:e,initialDetails:t}){return _.jsx("form",{onSubmit:e,className:"isolate lg:px-8",children:_.jsx("div",{className:"overflow-hidden mx-auto mt-5 max-w-5xl max-sm:px-2",children:_.jsxs("div",{className:" sm:p-6",children:[_.jsx("div",{className:"grid gap-6",children:_.jsxs("div",{className:"col-span-6 sm:col-span-3 ",children:[_.jsxs("div",{className:"col-span-6",children:[_.jsxs("label",{htmlFor:"selected-service",className:"truncate block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 ",children:["Service Options"," ",_.jsx("span",{className:"required-field text-red-700",children:"*"})]}),_.jsx("select",{value:t.selectedService,readOnly:!0,disabled:!0,id:"selected-service",autoComplete:"off",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 pr-3.5 pl-3 py-2 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font bg-transparent bg-none max-sm:text-xs text-gray-900  montserrat-font ",children:_.jsx("option",{value:t.selectedService,children:t.selectedService})})]}),_.jsxs("div",{className:"grid grid-cols-2 gap-6",children:[_.jsxs("div",{children:[_.jsxs("label",{htmlFor:"first-name",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2",children:["First name"," ",_.jsx("span",{className:"required-field text-red-700",children:"*"})]}),_.jsx("input",{required:!0,value:t.name,readOnly:!0,disabled:!0,type:"text",name:"first-name",id:"first-name",placeholder:"N/A",autoComplete:"given-name",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"})]}),_.jsxs("div",{className:"col-span-1",children:[_.jsx("label",{htmlFor:"last-name",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2",children:"Last name"}),_.jsx("input",{value:t.last,readOnly:!0,disabled:!0,required:!0,type:"text",name:"last-name",id:"last-name",placeholder:"N/A",autoComplete:"family-name",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"})]})]}),_.jsxs("div",{children:[_.jsxs("label",{htmlFor:"email-address",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3 ",children:["Email address"," ",_.jsx("span",{className:"required-field text-red-700",children:"*"})]}),_.jsx("input",{value:t.email,readOnly:!0,disabled:!0,required:!0,type:"text",name:"email-address",id:"email-address",placeholder:"N/A",autoComplete:"email",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"})]}),_.jsxs("div",{children:[_.jsxs("label",{htmlFor:"phone-number",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3",children:["Phone Number ","",_.jsx("span",{className:"required-field text-red-700",children:"*"})]}),_.jsxs("div",{className:"relative mt-2.5",children:[_.jsx("div",{className:"absolute inset-y-0 flex items-center",children:_.jsxs("select",{id:"country",name:"country",value:t.country,readOnly:!0,disabled:!0,autoComplete:"off",className:" h-full rounded-md border-0 bg-transparent bg-none py-0 pl-3.5 pr-2 text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm max-sm:text-xs montserrat-font",children:[_.jsx("option",{value:"US",children:"US"}),_.jsx("option",{value:"CA",children:"CA"}),_.jsx("option",{value:"EU",children:"EU"})]})}),_.jsx("input",{value:t.phone,readOnly:!0,disabled:!0,type:"tel",name:"phone-number",id:"phone-number",placeholder:"N/A",autoComplete:"tel",className:"truncate montserrat-font block w-full rounded-md border border-1 border-gray-300 px-3.5 py-2 pl-20 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 max-sm:text-xs montserrat-font"})]})]}),_.jsxs("label",{htmlFor:"service-details",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3",children:["Details",_.jsx("span",{className:"required-field text-red-700",children:" *"})]}),_.jsx("div",{className:"mt-2.5 shadow-md sm:col-span-2",children:_.jsx("textarea",{value:t.message,readOnly:!0,disabled:!0,required:!0,type:"text",name:"service-details",id:"service-details",autoComplete:"off",placeholder:"N/A",className:"block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font",cols:"0",rows:"5",maxLength:"280"})})]})}),_.jsx("div",{className:"col-span-6 mt-6",children:_.jsxs("label",{className:"flex items-center ",children:[_.jsx("input",{type:"checkbox",id:"privacyPolicyCheckbox",name:"privacyPolicyCheckbox",autoComplete:"off",disabled:!0,checked:t.privacyPolicyChecked,className:"truncate form-checkbox h-5 w-5 accent-emerald-400"}),_.jsxs("span",{className:"ml-2  max-sm:text-xs text-sm text-gray-900",children:["By selecting this, you agree to our"," ",_.jsx(ka,{className:"text-[#8A1DFF] max-sm:text-xs",to:"/privacy",children:"privacy policy."})]})]})}),_.jsx("div",{className:"mt-10",children:_.jsx("button",{type:"submit",className:"block w-4/6 mx-auto rounded-md px-3.5 py-2.5 text-center text-sm font-normal text-white shadow-sm bg-[#8A1DFF] hover:bg-[#6A1FCC]",children:"Submit"})})]})})})}function Qp(e){return tu({attr:{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true"},child:[{tag:"path",attr:{d:"M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32L19.513 8.2Z"},child:[]}]})(e)}function rg(){const[e,t]=L.useState(!0),[n,r]=L.useState(!1),i=Yf(ym,"formSubmit"),[o,l]=L.useState(!1),[u,h]=L.useState(""),[m,w]=L.useState(""),[A,x]=L.useState(""),[P,C]=L.useState(""),[k,D]=L.useState(""),[j,V]=L.useState("US"),[$,W]=L.useState(""),[Q,z]=L.useState(""),[y,f]=L.useState(""),[g,v]=L.useState(""),[E,T]=L.useState(""),[p,q]=L.useState(""),[Tt,ye]=L.useState(!1),[Ft,kt]=L.useState(!1),[Xt,jt]=L.useState({name:"",last:"",email:"",message:""}),Dt=Xc(),ft=`${j}-${$}`,[ot,rt]=L.useState(window.innerWidth<640);L.useEffect(()=>{const F=()=>{rt(window.innerWidth<640)};return window.addEventListener("resize",F),()=>{window.removeEventListener("resize",F)}},[]),L.useEffect(()=>{r(p==="Free Consultation"),p==="Subscribe Now"&&Dt("/pricing")},[p]);const Mt=()=>{ie()||t(!1)};function ie(){const F={};return u===""&&(F.name="required"),m===""&&(F.last="required"),$===""&&(F.phone="required"),A===""?F.email="required":/\S+@\S+\.\S+/.test(A)||(F.email="required"),p===""&&(F.selectedService="required"),P===""&&(F.message="required"),Tt===!1&&!Tt&&(F.privacyPolicyChecked="Please agree to our privacy policy before submitting."),console.log(F.name,F.last,F.email,F.phone,F.privacyPolicyChecked,F.selectedService,F.message),jt(F),F.name||F.email||F.phone||F.privacyPolicyChecked||F.selectedService||F.message?(console.log("Error??"),jt(F),kt(!1),setTimeout(()=>{jt({name:"",last:"",email:"",phone:"",privacyPolicyChecked:!1,selectedService:"",message:""})},1e4),!0):!1}async function Pt(F){t(!0),console.log("Form submitted!"),F.preventDefault(),kt(!0);const Jt=mm(),st={name:"",last:"",email:"",message:""};if(u===""&&(st.name="enter name."),$===""&&(st.phone="phone number."),A===""?st.email="enter email.":/\S+@\S+\.\S+/.test(A)||(st.email="enter a valid email address."),p===""&&(st.selectedService="select a service."),P===""&&(st.message="enter details."),Tt===!1&&!Tt&&(st.privacyPolicyChecked="Please agree to our privacy policy before submitting.",alert("Please agree to our privacy policy before submitting.")),st.name||st.last||st.email||st.phone||st.privacyPolicyChecked||st.budget||st.selectedService||st.message){console.log("Error??"),jt(st),kt(!1),setTimeout(()=>{jt({name:"",last:"",email:"",phone:"",budget:"",company:"",timeline:"",privacyPolicyChecked:!1,preferredContact:"",examples:"",selectedService:"",message:""})},1e4);return}try{await dm(i,{"first-name":u,"last-name":m,email:A,"phone-number":ft,company:k,"budget-range":Q,"project-timeline":y,"preferred-contact":E,examples:g,"selected-service":p,"service-details":P,time:Jt}),await Yt(u,m,A,ft,Q,k,y,E,g,p,P),ut(),setTimeout(()=>{kt(!1),l(!0),ye(!1),V("US")},2e3)}catch(_e){console.error("Error adding document: ",_e),alert("An error occurred while submitting the form. Please try again later."),kt(!1)}}function ut(){h(""),w(""),W(""),x(""),z(""),D(""),f(""),T(""),v(""),q(""),C(""),jt({name:"",last:"",email:"",message:""})}async function Yt(F,Jt,st,_e,on,an,Jn,as,ls,Zn,ln){try{await Tm.send("service_fjrtjo6","template_9gwbth9",{to_email:st,subject:`Service Request Confirmation - ${F} ${Jt}`,first_name:F,last_name:Jt,email:st,phone:_e,company:an,budget:on,timeline:Jn,preferredContact:as,examples:ls,selectedService:Zn,message:ln},"fhKiTQ4MUA5DjN9GO")}catch(tr){console.error("Error sending confirmation email: ",tr)}}return _.jsxs(_.Fragment,{children:[_.jsx("div",{className:" text-center isolate px-6 pt-12  lg:px-8 relative  sm:pt-32  ",children:_.jsx(Up,{})}),_.jsxs("div",{className:"bg-[#FBFCFD] isolate",children:[!n&&_.jsxs("div",{children:[_.jsx(Kp,{errors:Xt,handleSaveDraft:Mt,name:u,setName:h,last:m,setLastName:w,email:A,setEmail:x,message:P,setMessage:C,company:k,setCompany:D,country:j,setCountry:V,phone:$,setPhone:W,budget:Q,setBudget:z,timeline:y,setTimeline:f,examples:g,setExamples:v,preferredContact:E,setPreferedContact:T,selectedService:p,setSelectedService:q,privacyPolicyChecked:Tt,setPrivacyPolicyChecked:ye}),!e&&_.jsx("div",{className:"flex items-center justify-center fixed inset-0 z-50 bg-black bg-opacity-50 p-4 cursor-pointer",onClick:()=>{t(!0)},children:_.jsx("div",{className:"relative w-full max-w-3xl max-h-[70vh] mx-auto bg-gray-200 rounded-lg shadow-lg p-3 lg:p-10 overflow-y-auto mt-16",onClick:F=>F.stopPropagation(),children:_.jsxs("div",{className:"bg-gray-200",children:[_.jsx("div",{className:"flex items-center justify-center",children:ot?"Review Your Form":"Please Review Your Form Details Before Submitting"}),_.jsx("div",{className:"absolute top-6 right-3 lg:top-10 lg:right-10",onClick:()=>{t(!0)},children:_.jsx(Qp,{className:"w-6 h-6 text-[#0089f9] hover:text-indigo-500 hover:scale-110"})}),_.jsx(Wp,{handleSubmit:Pt,initialDetails:{selectedService:p,name:u,last:m,email:A,country:j,phone:$,company:k,examples:g,budget:Q,timeline:y,preferredContact:E,message:P,privacyPolicyChecked:Tt}})]})})})]}),_.jsx("div",{className:"overflow-hidden mx-auto  max-w-5xl px-6 ",children:n&&_.jsx(qp,{})}),Ft&&_.jsx("div",{className:"flex items-center justify-center fixed inset-0 z-50 bg-black bg-opacity-50",children:_.jsx(Tc,{message:"Submitting your form..."})}),!Ft&&o&&_.jsx(_.Fragment,{children:_.jsx(Bp,{})}),_.jsx(Gp,{})]})]})}export{rg as default};
