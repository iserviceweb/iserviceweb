import{r as j,R as $n,j as A,u as Ku,L as Wu}from"./index-_TM_jVtR.js";import{X as Mi,P as Fi}from"./dialog-Cbxsizf2.js";function Qu({title:n,titleId:t,...e},r){return j.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true","data-slot":"icon",ref:r,"aria-labelledby":t},e),n?j.createElement("title",{id:t},n):null,j.createElement("path",{fillRule:"evenodd",d:"M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z",clipRule:"evenodd"}))}const Xu=j.forwardRef(Qu);function Yu({title:n,titleId:t,...e},r){return j.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true","data-slot":"icon",ref:r,"aria-labelledby":t},e),n?j.createElement("title",{id:t},n):null,j.createElement("path",{fillRule:"evenodd",d:"m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z",clipRule:"evenodd"}))}const Ju=j.forwardRef(Yu);var Yo={};/**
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
 */const sc=function(n){const t=[];let e=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?t[e++]=s:s<2048?(t[e++]=s>>6|192,t[e++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),t[e++]=s>>18|240,t[e++]=s>>12&63|128,t[e++]=s>>6&63|128,t[e++]=s&63|128):(t[e++]=s>>12|224,t[e++]=s>>6&63|128,t[e++]=s&63|128)}return t},Zu=function(n){const t=[];let e=0,r=0;for(;e<n.length;){const s=n[e++];if(s<128)t[r++]=String.fromCharCode(s);else if(s>191&&s<224){const o=n[e++];t[r++]=String.fromCharCode((s&31)<<6|o&63)}else if(s>239&&s<365){const o=n[e++],c=n[e++],u=n[e++],h=((s&7)<<18|(o&63)<<12|(c&63)<<6|u&63)-65536;t[r++]=String.fromCharCode(55296+(h>>10)),t[r++]=String.fromCharCode(56320+(h&1023))}else{const o=n[e++],c=n[e++];t[r++]=String.fromCharCode((s&15)<<12|(o&63)<<6|c&63)}}return t.join("")},oc={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,t){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const e=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const o=n[s],c=s+1<n.length,u=c?n[s+1]:0,h=s+2<n.length,f=h?n[s+2]:0,v=o>>2,T=(o&3)<<4|u>>4;let x=(u&15)<<2|f>>6,S=f&63;h||(S=64,c||(x=64)),r.push(e[v],e[T],e[x],e[S])}return r.join("")},encodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(n):this.encodeByteArray(sc(n),t)},decodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(n):Zu(this.decodeStringToByteArray(n,t))},decodeStringToByteArray(n,t){this.init_();const e=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const o=e[n.charAt(s++)],u=s<n.length?e[n.charAt(s)]:0;++s;const f=s<n.length?e[n.charAt(s)]:64;++s;const T=s<n.length?e[n.charAt(s)]:64;if(++s,o==null||u==null||f==null||T==null)throw new th;const x=o<<2|u>>4;if(r.push(x),f!==64){const S=u<<4&240|f>>2;if(r.push(S),T!==64){const P=f<<6&192|T;r.push(P)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class th extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const eh=function(n){const t=sc(n);return oc.encodeByteArray(t,!0)},Or=function(n){return eh(n).replace(/\./g,"")},nh=function(n){try{return oc.decodeString(n,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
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
 */function rh(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const ih=()=>rh().__FIREBASE_DEFAULTS__,sh=()=>{if(typeof process>"u"||typeof Yo>"u")return;const n=Yo.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},oh=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=n&&nh(n[1]);return t&&JSON.parse(t)},ws=()=>{try{return ih()||sh()||oh()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},ah=n=>{var t,e;return(e=(t=ws())===null||t===void 0?void 0:t.emulatorHosts)===null||e===void 0?void 0:e[n]},ch=n=>{const t=ah(n);if(!t)return;const e=t.lastIndexOf(":");if(e<=0||e+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const r=parseInt(t.substring(e+1),10);return t[0]==="["?[t.substring(1,e-1),r]:[t.substring(0,e),r]},ac=()=>{var n;return(n=ws())===null||n===void 0?void 0:n.config};/**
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
 */class lh{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}wrapCallback(t){return(e,r)=>{e?this.reject(e):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(e):t(e,r))}}}/**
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
 */function uh(n,t){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const e={alg:"none",type:"JWT"},r=t||"demo-project",s=n.iat||0,o=n.sub||n.user_id;if(!o)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const c=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:o,user_id:o,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Or(JSON.stringify(e)),Or(JSON.stringify(c)),""].join(".")}/**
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
 */function hh(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function dh(){var n;const t=(n=ws())===null||n===void 0?void 0:n.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function fh(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function ph(){return!dh()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function cc(){try{return typeof indexedDB=="object"}catch{return!1}}function lc(){return new Promise((n,t)=>{try{let e=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),e||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{e=!1},s.onerror=()=>{var o;t(((o=s.error)===null||o===void 0?void 0:o.message)||"")}}catch(e){t(e)}})}function mh(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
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
 */const gh="FirebaseError";class Ie extends Error{constructor(t,e,r){super(e),this.code=t,this.customData=r,this.name=gh,Object.setPrototypeOf(this,Ie.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Jr.prototype.create)}}class Jr{constructor(t,e,r){this.service=t,this.serviceName=e,this.errors=r}create(t,...e){const r=e[0]||{},s=`${this.service}/${t}`,o=this.errors[t],c=o?yh(o,r):"Error",u=`${this.serviceName}: ${c} (${s}).`;return new Ie(s,u,r)}}function yh(n,t){return n.replace(_h,(e,r)=>{const s=t[r];return s!=null?String(s):`<${r}?>`})}const _h=/\{\$([^}]+)}/g;function Mr(n,t){if(n===t)return!0;const e=Object.keys(n),r=Object.keys(t);for(const s of e){if(!r.includes(s))return!1;const o=n[s],c=t[s];if(Jo(o)&&Jo(c)){if(!Mr(o,c))return!1}else if(o!==c)return!1}for(const s of r)if(!e.includes(s))return!1;return!0}function Jo(n){return n!==null&&typeof n=="object"}/**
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
 */const vh=1e3,wh=2,Eh=4*60*60*1e3,Ih=.5;function Zo(n,t=vh,e=wh){const r=t*Math.pow(e,n),s=Math.round(Ih*r*(Math.random()-.5)*2);return Math.min(Eh,r+s)}/**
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
 */const Re="[DEFAULT]";/**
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
 */class Th{constructor(t,e){this.name=t,this.container=e,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const e=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(e)){const r=new lh;if(this.instancesDeferred.set(e,r),this.isInitialized(e)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:e});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(e).promise}getImmediate(t){var e;const r=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),s=(e=t==null?void 0:t.optional)!==null&&e!==void 0?e:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(o){if(s)return null;throw o}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(bh(t))try{this.getOrInitializeService({instanceIdentifier:Re})}catch{}for(const[e,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(e);try{const o=this.getOrInitializeService({instanceIdentifier:s});r.resolve(o)}catch{}}}}clearInstance(t=Re){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(e=>"INTERNAL"in e).map(e=>e.INTERNAL.delete()),...t.filter(e=>"_delete"in e).map(e=>e._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=Re){return this.instances.has(t)}getOptions(t=Re){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:e={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:e});for(const[o,c]of this.instancesDeferred.entries()){const u=this.normalizeInstanceIdentifier(o);r===u&&c.resolve(s)}return s}onInit(t,e){var r;const s=this.normalizeInstanceIdentifier(e),o=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;o.add(t),this.onInitCallbacks.set(s,o);const c=this.instances.get(s);return c&&t(c,s),()=>{o.delete(t)}}invokeOnInitCallbacks(t,e){const r=this.onInitCallbacks.get(e);if(r)for(const s of r)try{s(t,e)}catch{}}getOrInitializeService({instanceIdentifier:t,options:e={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Ah(t),options:e}),this.instances.set(t,r),this.instancesOptions.set(t,e),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=Re){return this.component?this.component.multipleInstances?t:Re:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Ah(n){return n===Re?void 0:n}function bh(n){return n.instantiationMode==="EAGER"}/**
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
 */class xh{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const e=this.getProvider(t.name);if(e.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);e.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const e=new Th(t,this);return this.providers.set(t,e),e}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Q;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Q||(Q={}));const Sh={debug:Q.DEBUG,verbose:Q.VERBOSE,info:Q.INFO,warn:Q.WARN,error:Q.ERROR,silent:Q.SILENT},Rh=Q.INFO,Ch={[Q.DEBUG]:"log",[Q.VERBOSE]:"log",[Q.INFO]:"info",[Q.WARN]:"warn",[Q.ERROR]:"error"},Ph=(n,t,...e)=>{if(t<n.logLevel)return;const r=new Date().toISOString(),s=Ch[t];if(s)console[s](`[${r}]  ${n.name}:`,...e);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class Es{constructor(t){this.name=t,this._logLevel=Rh,this._logHandler=Ph,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in Q))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Sh[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,Q.DEBUG,...t),this._logHandler(this,Q.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,Q.VERBOSE,...t),this._logHandler(this,Q.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,Q.INFO,...t),this._logHandler(this,Q.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,Q.WARN,...t),this._logHandler(this,Q.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,Q.ERROR,...t),this._logHandler(this,Q.ERROR,...t)}}const Nh=(n,t)=>t.some(e=>n instanceof e);let ta,ea;function Dh(){return ta||(ta=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function kh(){return ea||(ea=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const uc=new WeakMap,Ji=new WeakMap,hc=new WeakMap,Li=new WeakMap,Is=new WeakMap;function Vh(n){const t=new Promise((e,r)=>{const s=()=>{n.removeEventListener("success",o),n.removeEventListener("error",c)},o=()=>{e(me(n.result)),s()},c=()=>{r(n.error),s()};n.addEventListener("success",o),n.addEventListener("error",c)});return t.then(e=>{e instanceof IDBCursor&&uc.set(e,n)}).catch(()=>{}),Is.set(t,n),t}function Oh(n){if(Ji.has(n))return;const t=new Promise((e,r)=>{const s=()=>{n.removeEventListener("complete",o),n.removeEventListener("error",c),n.removeEventListener("abort",c)},o=()=>{e(),s()},c=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",o),n.addEventListener("error",c),n.addEventListener("abort",c)});Ji.set(n,t)}let Zi={get(n,t,e){if(n instanceof IDBTransaction){if(t==="done")return Ji.get(n);if(t==="objectStoreNames")return n.objectStoreNames||hc.get(n);if(t==="store")return e.objectStoreNames[1]?void 0:e.objectStore(e.objectStoreNames[0])}return me(n[t])},set(n,t,e){return n[t]=e,!0},has(n,t){return n instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in n}};function Mh(n){Zi=n(Zi)}function Fh(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...e){const r=n.call(ji(this),t,...e);return hc.set(r,t.sort?t.sort():[t]),me(r)}:kh().includes(n)?function(...t){return n.apply(ji(this),t),me(uc.get(this))}:function(...t){return me(n.apply(ji(this),t))}}function Lh(n){return typeof n=="function"?Fh(n):(n instanceof IDBTransaction&&Oh(n),Nh(n,Dh())?new Proxy(n,Zi):n)}function me(n){if(n instanceof IDBRequest)return Vh(n);if(Li.has(n))return Li.get(n);const t=Lh(n);return t!==n&&(Li.set(n,t),Is.set(t,n)),t}const ji=n=>Is.get(n);function dc(n,t,{blocked:e,upgrade:r,blocking:s,terminated:o}={}){const c=indexedDB.open(n,t),u=me(c);return r&&c.addEventListener("upgradeneeded",h=>{r(me(c.result),h.oldVersion,h.newVersion,me(c.transaction),h)}),e&&c.addEventListener("blocked",h=>e(h.oldVersion,h.newVersion,h)),u.then(h=>{o&&h.addEventListener("close",()=>o()),s&&h.addEventListener("versionchange",f=>s(f.oldVersion,f.newVersion,f))}).catch(()=>{}),u}const jh=["get","getKey","getAll","getAllKeys","count"],$h=["put","add","delete","clear"],$i=new Map;function na(n,t){if(!(n instanceof IDBDatabase&&!(t in n)&&typeof t=="string"))return;if($i.get(t))return $i.get(t);const e=t.replace(/FromIndex$/,""),r=t!==e,s=$h.includes(e);if(!(e in(r?IDBIndex:IDBObjectStore).prototype)||!(s||jh.includes(e)))return;const o=async function(c,...u){const h=this.transaction(c,s?"readwrite":"readonly");let f=h.store;return r&&(f=f.index(u.shift())),(await Promise.all([f[e](...u),s&&h.done]))[0]};return $i.set(t,o),o}Mh(n=>({...n,get:(t,e,r)=>na(t,e)||n.get(t,e,r),has:(t,e)=>!!na(t,e)||n.has(t,e)}));/**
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
 */class Bh{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(Uh(e)){const r=e.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(e=>e).join(" ")}}function Uh(n){const t=n.getComponent();return(t==null?void 0:t.type)==="VERSION"}const ts="@firebase/app",ra="0.10.11";/**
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
 */const ue=new Es("@firebase/app"),qh="@firebase/app-compat",zh="@firebase/analytics-compat",Gh="@firebase/analytics",Hh="@firebase/app-check-compat",Kh="@firebase/app-check",Wh="@firebase/auth",Qh="@firebase/auth-compat",Xh="@firebase/database",Yh="@firebase/database-compat",Jh="@firebase/functions",Zh="@firebase/functions-compat",td="@firebase/installations",ed="@firebase/installations-compat",nd="@firebase/messaging",rd="@firebase/messaging-compat",id="@firebase/performance",sd="@firebase/performance-compat",od="@firebase/remote-config",ad="@firebase/remote-config-compat",cd="@firebase/storage",ld="@firebase/storage-compat",ud="@firebase/firestore",hd="@firebase/vertexai-preview",dd="@firebase/firestore-compat",fd="firebase",pd="10.13.2";/**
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
 */const es="[DEFAULT]",md={[ts]:"fire-core",[qh]:"fire-core-compat",[Gh]:"fire-analytics",[zh]:"fire-analytics-compat",[Kh]:"fire-app-check",[Hh]:"fire-app-check-compat",[Wh]:"fire-auth",[Qh]:"fire-auth-compat",[Xh]:"fire-rtdb",[Yh]:"fire-rtdb-compat",[Jh]:"fire-fn",[Zh]:"fire-fn-compat",[td]:"fire-iid",[ed]:"fire-iid-compat",[nd]:"fire-fcm",[rd]:"fire-fcm-compat",[id]:"fire-perf",[sd]:"fire-perf-compat",[od]:"fire-rc",[ad]:"fire-rc-compat",[cd]:"fire-gcs",[ld]:"fire-gcs-compat",[ud]:"fire-fst",[dd]:"fire-fst-compat",[hd]:"fire-vertex","fire-js":"fire-js",[fd]:"fire-js-all"};/**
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
 */const Fr=new Map,gd=new Map,ns=new Map;function ia(n,t){try{n.container.addComponent(t)}catch(e){ue.debug(`Component ${t.name} failed to register with FirebaseApp ${n.name}`,e)}}function _e(n){const t=n.name;if(ns.has(t))return ue.debug(`There were multiple attempts to register component ${t}.`),!1;ns.set(t,n);for(const e of Fr.values())ia(e,n);for(const e of gd.values())ia(e,n);return!0}function Jn(n,t){const e=n.container.getProvider("heartbeat").getImmediate({optional:!0});return e&&e.triggerHeartbeat(),n.container.getProvider(t)}/**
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
 */const yd={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ge=new Jr("app","Firebase",yd);/**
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
 */class _d{constructor(t,e,r){this._isDeleted=!1,this._options=Object.assign({},t),this._config=Object.assign({},e),this._name=e.name,this._automaticDataCollectionEnabled=e.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new le("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw ge.create("app-deleted",{appName:this._name})}}/**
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
 */const vd=pd;function fc(n,t={}){let e=n;typeof t!="object"&&(t={name:t});const r=Object.assign({name:es,automaticDataCollectionEnabled:!1},t),s=r.name;if(typeof s!="string"||!s)throw ge.create("bad-app-name",{appName:String(s)});if(e||(e=ac()),!e)throw ge.create("no-options");const o=Fr.get(s);if(o){if(Mr(e,o.options)&&Mr(r,o.config))return o;throw ge.create("duplicate-app",{appName:s})}const c=new xh(s);for(const h of ns.values())c.addComponent(h);const u=new _d(e,r,c);return Fr.set(s,u),u}function pc(n=es){const t=Fr.get(n);if(!t&&n===es&&ac())return fc();if(!t)throw ge.create("no-app",{appName:n});return t}function te(n,t,e){var r;let s=(r=md[n])!==null&&r!==void 0?r:n;e&&(s+=`-${e}`);const o=s.match(/\s|\//),c=t.match(/\s|\//);if(o||c){const u=[`Unable to register library "${s}" with version "${t}":`];o&&u.push(`library name "${s}" contains illegal characters (whitespace or "/")`),o&&c&&u.push("and"),c&&u.push(`version name "${t}" contains illegal characters (whitespace or "/")`),ue.warn(u.join(" "));return}_e(new le(`${s}-version`,()=>({library:s,version:t}),"VERSION"))}/**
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
 */const wd="firebase-heartbeat-database",Ed=1,Bn="firebase-heartbeat-store";let Bi=null;function mc(){return Bi||(Bi=dc(wd,Ed,{upgrade:(n,t)=>{switch(t){case 0:try{n.createObjectStore(Bn)}catch(e){console.warn(e)}}}}).catch(n=>{throw ge.create("idb-open",{originalErrorMessage:n.message})})),Bi}async function Id(n){try{const e=(await mc()).transaction(Bn),r=await e.objectStore(Bn).get(gc(n));return await e.done,r}catch(t){if(t instanceof Ie)ue.warn(t.message);else{const e=ge.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});ue.warn(e.message)}}}async function sa(n,t){try{const r=(await mc()).transaction(Bn,"readwrite");await r.objectStore(Bn).put(t,gc(n)),await r.done}catch(e){if(e instanceof Ie)ue.warn(e.message);else{const r=ge.create("idb-set",{originalErrorMessage:e==null?void 0:e.message});ue.warn(r.message)}}}function gc(n){return`${n.name}!${n.options.appId}`}/**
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
 */const Td=1024,Ad=30*24*60*60*1e3;class bd{constructor(t){this.container=t,this._heartbeatsCache=null;const e=this.container.getProvider("app").getImmediate();this._storage=new Sd(e),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,e;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=oa();return((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(c=>c.date===o)?void 0:(this._heartbeatsCache.heartbeats.push({date:o,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(c=>{const u=new Date(c.date).valueOf();return Date.now()-u<=Ad}),this._storage.overwrite(this._heartbeatsCache))}catch(r){ue.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=oa(),{heartbeatsToSend:r,unsentEntries:s}=xd(this._heartbeatsCache.heartbeats),o=Or(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=e,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(e){return ue.warn(e),""}}}function oa(){return new Date().toISOString().substring(0,10)}function xd(n,t=Td){const e=[];let r=n.slice();for(const s of n){const o=e.find(c=>c.agent===s.agent);if(o){if(o.dates.push(s.date),aa(e)>t){o.dates.pop();break}}else if(e.push({agent:s.agent,dates:[s.date]}),aa(e)>t){e.pop();break}r=r.slice(1)}return{heartbeatsToSend:e,unsentEntries:r}}class Sd{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return cc()?lc().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const e=await Id(this.app);return e!=null&&e.heartbeats?e:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var e;if(await this._canUseIndexedDBPromise){const s=await this.read();return sa(this.app,{lastSentHeartbeatDate:(e=t.lastSentHeartbeatDate)!==null&&e!==void 0?e:s.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var e;if(await this._canUseIndexedDBPromise){const s=await this.read();return sa(this.app,{lastSentHeartbeatDate:(e=t.lastSentHeartbeatDate)!==null&&e!==void 0?e:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...t.heartbeats]})}else return}}function aa(n){return Or(JSON.stringify({version:2,heartbeats:n})).length}/**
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
 */function Rd(n){_e(new le("platform-logger",t=>new Bh(t),"PRIVATE")),_e(new le("heartbeat",t=>new bd(t),"PRIVATE")),te(ts,ra,n),te(ts,ra,"esm2017"),te("fire-js","")}Rd("");var Cd="firebase",Pd="10.13.2";/**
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
 */te(Cd,Pd,"app");const yc="@firebase/installations",Ts="0.6.9";/**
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
 */const _c=1e4,vc=`w:${Ts}`,wc="FIS_v2",Nd="https://firebaseinstallations.googleapis.com/v1",Dd=60*60*1e3,kd="installations",Vd="Installations";/**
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
 */const Od={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},Fe=new Jr(kd,Vd,Od);function Ec(n){return n instanceof Ie&&n.code.includes("request-failed")}/**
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
 */function Ic({projectId:n}){return`${Nd}/projects/${n}/installations`}function Tc(n){return{token:n.token,requestStatus:2,expiresIn:Fd(n.expiresIn),creationTime:Date.now()}}async function Ac(n,t){const r=(await t.json()).error;return Fe.create("request-failed",{requestName:n,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function bc({apiKey:n}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":n})}function Md(n,{refreshToken:t}){const e=bc(n);return e.append("Authorization",Ld(t)),e}async function xc(n){const t=await n();return t.status>=500&&t.status<600?n():t}function Fd(n){return Number(n.replace("s","000"))}function Ld(n){return`${wc} ${n}`}/**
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
 */async function jd({appConfig:n,heartbeatServiceProvider:t},{fid:e}){const r=Ic(n),s=bc(n),o=t.getImmediate({optional:!0});if(o){const f=await o.getHeartbeatsHeader();f&&s.append("x-firebase-client",f)}const c={fid:e,authVersion:wc,appId:n.appId,sdkVersion:vc},u={method:"POST",headers:s,body:JSON.stringify(c)},h=await xc(()=>fetch(r,u));if(h.ok){const f=await h.json();return{fid:f.fid||e,registrationStatus:2,refreshToken:f.refreshToken,authToken:Tc(f.authToken)}}else throw await Ac("Create Installation",h)}/**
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
 */function Sc(n){return new Promise(t=>{setTimeout(t,n)})}/**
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
 */function $d(n){return btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_")}/**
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
 */const Bd=/^[cdef][\w-]{21}$/,rs="";function Ud(){try{const n=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(n),n[0]=112+n[0]%16;const e=qd(n);return Bd.test(e)?e:rs}catch{return rs}}function qd(n){return $d(n).substr(0,22)}/**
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
 */function Zr(n){return`${n.appName}!${n.appId}`}/**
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
 */const Rc=new Map;function Cc(n,t){const e=Zr(n);Pc(e,t),zd(e,t)}function Pc(n,t){const e=Rc.get(n);if(e)for(const r of e)r(t)}function zd(n,t){const e=Gd();e&&e.postMessage({key:n,fid:t}),Hd()}let Ce=null;function Gd(){return!Ce&&"BroadcastChannel"in self&&(Ce=new BroadcastChannel("[Firebase] FID Change"),Ce.onmessage=n=>{Pc(n.data.key,n.data.fid)}),Ce}function Hd(){Rc.size===0&&Ce&&(Ce.close(),Ce=null)}/**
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
 */const Kd="firebase-installations-database",Wd=1,Le="firebase-installations-store";let Ui=null;function As(){return Ui||(Ui=dc(Kd,Wd,{upgrade:(n,t)=>{switch(t){case 0:n.createObjectStore(Le)}}})),Ui}async function Lr(n,t){const e=Zr(n),s=(await As()).transaction(Le,"readwrite"),o=s.objectStore(Le),c=await o.get(e);return await o.put(t,e),await s.done,(!c||c.fid!==t.fid)&&Cc(n,t.fid),t}async function Nc(n){const t=Zr(n),r=(await As()).transaction(Le,"readwrite");await r.objectStore(Le).delete(t),await r.done}async function ti(n,t){const e=Zr(n),s=(await As()).transaction(Le,"readwrite"),o=s.objectStore(Le),c=await o.get(e),u=t(c);return u===void 0?await o.delete(e):await o.put(u,e),await s.done,u&&(!c||c.fid!==u.fid)&&Cc(n,u.fid),u}/**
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
 */async function bs(n){let t;const e=await ti(n.appConfig,r=>{const s=Qd(r),o=Xd(n,s);return t=o.registrationPromise,o.installationEntry});return e.fid===rs?{installationEntry:await t}:{installationEntry:e,registrationPromise:t}}function Qd(n){const t=n||{fid:Ud(),registrationStatus:0};return Dc(t)}function Xd(n,t){if(t.registrationStatus===0){if(!navigator.onLine){const s=Promise.reject(Fe.create("app-offline"));return{installationEntry:t,registrationPromise:s}}const e={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},r=Yd(n,e);return{installationEntry:e,registrationPromise:r}}else return t.registrationStatus===1?{installationEntry:t,registrationPromise:Jd(n)}:{installationEntry:t}}async function Yd(n,t){try{const e=await jd(n,t);return Lr(n.appConfig,e)}catch(e){throw Ec(e)&&e.customData.serverCode===409?await Nc(n.appConfig):await Lr(n.appConfig,{fid:t.fid,registrationStatus:0}),e}}async function Jd(n){let t=await ca(n.appConfig);for(;t.registrationStatus===1;)await Sc(100),t=await ca(n.appConfig);if(t.registrationStatus===0){const{installationEntry:e,registrationPromise:r}=await bs(n);return r||e}return t}function ca(n){return ti(n,t=>{if(!t)throw Fe.create("installation-not-found");return Dc(t)})}function Dc(n){return Zd(n)?{fid:n.fid,registrationStatus:0}:n}function Zd(n){return n.registrationStatus===1&&n.registrationTime+_c<Date.now()}/**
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
 */async function tf({appConfig:n,heartbeatServiceProvider:t},e){const r=ef(n,e),s=Md(n,e),o=t.getImmediate({optional:!0});if(o){const f=await o.getHeartbeatsHeader();f&&s.append("x-firebase-client",f)}const c={installation:{sdkVersion:vc,appId:n.appId}},u={method:"POST",headers:s,body:JSON.stringify(c)},h=await xc(()=>fetch(r,u));if(h.ok){const f=await h.json();return Tc(f)}else throw await Ac("Generate Auth Token",h)}function ef(n,{fid:t}){return`${Ic(n)}/${t}/authTokens:generate`}/**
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
 */async function xs(n,t=!1){let e;const r=await ti(n.appConfig,o=>{if(!kc(o))throw Fe.create("not-registered");const c=o.authToken;if(!t&&sf(c))return o;if(c.requestStatus===1)return e=nf(n,t),o;{if(!navigator.onLine)throw Fe.create("app-offline");const u=af(o);return e=rf(n,u),u}});return e?await e:r.authToken}async function nf(n,t){let e=await la(n.appConfig);for(;e.authToken.requestStatus===1;)await Sc(100),e=await la(n.appConfig);const r=e.authToken;return r.requestStatus===0?xs(n,t):r}function la(n){return ti(n,t=>{if(!kc(t))throw Fe.create("not-registered");const e=t.authToken;return cf(e)?Object.assign(Object.assign({},t),{authToken:{requestStatus:0}}):t})}async function rf(n,t){try{const e=await tf(n,t),r=Object.assign(Object.assign({},t),{authToken:e});return await Lr(n.appConfig,r),e}catch(e){if(Ec(e)&&(e.customData.serverCode===401||e.customData.serverCode===404))await Nc(n.appConfig);else{const r=Object.assign(Object.assign({},t),{authToken:{requestStatus:0}});await Lr(n.appConfig,r)}throw e}}function kc(n){return n!==void 0&&n.registrationStatus===2}function sf(n){return n.requestStatus===2&&!of(n)}function of(n){const t=Date.now();return t<n.creationTime||n.creationTime+n.expiresIn<t+Dd}function af(n){const t={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},n),{authToken:t})}function cf(n){return n.requestStatus===1&&n.requestTime+_c<Date.now()}/**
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
 */async function lf(n){const t=n,{installationEntry:e,registrationPromise:r}=await bs(t);return r?r.catch(console.error):xs(t).catch(console.error),e.fid}/**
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
 */async function uf(n,t=!1){const e=n;return await hf(e),(await xs(e,t)).token}async function hf(n){const{registrationPromise:t}=await bs(n);t&&await t}/**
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
 */function df(n){if(!n||!n.options)throw qi("App Configuration");if(!n.name)throw qi("App Name");const t=["projectId","apiKey","appId"];for(const e of t)if(!n.options[e])throw qi(e);return{appName:n.name,projectId:n.options.projectId,apiKey:n.options.apiKey,appId:n.options.appId}}function qi(n){return Fe.create("missing-app-config-values",{valueName:n})}/**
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
 */const Vc="installations",ff="installations-internal",pf=n=>{const t=n.getProvider("app").getImmediate(),e=df(t),r=Jn(t,"heartbeat");return{app:t,appConfig:e,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},mf=n=>{const t=n.getProvider("app").getImmediate(),e=Jn(t,Vc).getImmediate();return{getId:()=>lf(e),getToken:s=>uf(e,s)}};function gf(){_e(new le(Vc,pf,"PUBLIC")),_e(new le(ff,mf,"PRIVATE"))}gf();te(yc,Ts);te(yc,Ts,"esm2017");/**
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
 */const jr="analytics",yf="firebase_id",_f="origin",vf=60*1e3,wf="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",Ss="https://www.googletagmanager.com/gtag/js";/**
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
 */const kt=new Es("@firebase/analytics");/**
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
 */const Ef={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},jt=new Jr("analytics","Analytics",Ef);/**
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
 */function If(n){if(!n.startsWith(Ss)){const t=jt.create("invalid-gtag-resource",{gtagURL:n});return kt.warn(t.message),""}return n}function Oc(n){return Promise.all(n.map(t=>t.catch(e=>e)))}function Tf(n,t){let e;return window.trustedTypes&&(e=window.trustedTypes.createPolicy(n,t)),e}function Af(n,t){const e=Tf("firebase-js-sdk-policy",{createScriptURL:If}),r=document.createElement("script"),s=`${Ss}?l=${n}&id=${t}`;r.src=e?e==null?void 0:e.createScriptURL(s):s,r.async=!0,document.head.appendChild(r)}function bf(n){let t=[];return Array.isArray(window[n])?t=window[n]:window[n]=t,t}async function xf(n,t,e,r,s,o){const c=r[s];try{if(c)await t[c];else{const h=(await Oc(e)).find(f=>f.measurementId===s);h&&await t[h.appId]}}catch(u){kt.error(u)}n("config",s,o)}async function Sf(n,t,e,r,s){try{let o=[];if(s&&s.send_to){let c=s.send_to;Array.isArray(c)||(c=[c]);const u=await Oc(e);for(const h of c){const f=u.find(T=>T.measurementId===h),v=f&&t[f.appId];if(v)o.push(v);else{o=[];break}}}o.length===0&&(o=Object.values(t)),await Promise.all(o),n("event",r,s||{})}catch(o){kt.error(o)}}function Rf(n,t,e,r){async function s(o,...c){try{if(o==="event"){const[u,h]=c;await Sf(n,t,e,u,h)}else if(o==="config"){const[u,h]=c;await xf(n,t,e,r,u,h)}else if(o==="consent"){const[u,h]=c;n("consent",u,h)}else if(o==="get"){const[u,h,f]=c;n("get",u,h,f)}else if(o==="set"){const[u]=c;n("set",u)}else n(o,...c)}catch(u){kt.error(u)}}return s}function Cf(n,t,e,r,s){let o=function(...c){window[r].push(arguments)};return window[s]&&typeof window[s]=="function"&&(o=window[s]),window[s]=Rf(o,n,t,e),{gtagCore:o,wrappedGtag:window[s]}}function Pf(n){const t=window.document.getElementsByTagName("script");for(const e of Object.values(t))if(e.src&&e.src.includes(Ss)&&e.src.includes(n))return e;return null}/**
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
 */const Nf=30,Df=1e3;class kf{constructor(t={},e=Df){this.throttleMetadata=t,this.intervalMillis=e}getThrottleMetadata(t){return this.throttleMetadata[t]}setThrottleMetadata(t,e){this.throttleMetadata[t]=e}deleteThrottleMetadata(t){delete this.throttleMetadata[t]}}const Mc=new kf;function Vf(n){return new Headers({Accept:"application/json","x-goog-api-key":n})}async function Of(n){var t;const{appId:e,apiKey:r}=n,s={method:"GET",headers:Vf(r)},o=wf.replace("{app-id}",e),c=await fetch(o,s);if(c.status!==200&&c.status!==304){let u="";try{const h=await c.json();!((t=h.error)===null||t===void 0)&&t.message&&(u=h.error.message)}catch{}throw jt.create("config-fetch-failed",{httpStatus:c.status,responseMessage:u})}return c.json()}async function Mf(n,t=Mc,e){const{appId:r,apiKey:s,measurementId:o}=n.options;if(!r)throw jt.create("no-app-id");if(!s){if(o)return{measurementId:o,appId:r};throw jt.create("no-api-key")}const c=t.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},u=new jf;return setTimeout(async()=>{u.abort()},vf),Fc({appId:r,apiKey:s,measurementId:o},c,u,t)}async function Fc(n,{throttleEndTimeMillis:t,backoffCount:e},r,s=Mc){var o;const{appId:c,measurementId:u}=n;try{await Ff(r,t)}catch(h){if(u)return kt.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${u} provided in the "measurementId" field in the local Firebase config. [${h==null?void 0:h.message}]`),{appId:c,measurementId:u};throw h}try{const h=await Of(n);return s.deleteThrottleMetadata(c),h}catch(h){const f=h;if(!Lf(f)){if(s.deleteThrottleMetadata(c),u)return kt.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${u} provided in the "measurementId" field in the local Firebase config. [${f==null?void 0:f.message}]`),{appId:c,measurementId:u};throw h}const v=Number((o=f==null?void 0:f.customData)===null||o===void 0?void 0:o.httpStatus)===503?Zo(e,s.intervalMillis,Nf):Zo(e,s.intervalMillis),T={throttleEndTimeMillis:Date.now()+v,backoffCount:e+1};return s.setThrottleMetadata(c,T),kt.debug(`Calling attemptFetch again in ${v} millis`),Fc(n,T,r,s)}}function Ff(n,t){return new Promise((e,r)=>{const s=Math.max(t-Date.now(),0),o=setTimeout(e,s);n.addEventListener(()=>{clearTimeout(o),r(jt.create("fetch-throttle",{throttleEndTimeMillis:t}))})})}function Lf(n){if(!(n instanceof Ie)||!n.customData)return!1;const t=Number(n.customData.httpStatus);return t===429||t===500||t===503||t===504}class jf{constructor(){this.listeners=[]}addEventListener(t){this.listeners.push(t)}abort(){this.listeners.forEach(t=>t())}}async function $f(n,t,e,r,s){if(s&&s.global){n("event",e,r);return}else{const o=await t,c=Object.assign(Object.assign({},r),{send_to:o});n("event",e,c)}}/**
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
 */async function Bf(){if(cc())try{await lc()}catch(n){return kt.warn(jt.create("indexeddb-unavailable",{errorInfo:n==null?void 0:n.toString()}).message),!1}else return kt.warn(jt.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function Uf(n,t,e,r,s,o,c){var u;const h=Mf(n);h.then(S=>{e[S.measurementId]=S.appId,n.options.measurementId&&S.measurementId!==n.options.measurementId&&kt.warn(`The measurement ID in the local Firebase config (${n.options.measurementId}) does not match the measurement ID fetched from the server (${S.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(S=>kt.error(S)),t.push(h);const f=Bf().then(S=>{if(S)return r.getId()}),[v,T]=await Promise.all([h,f]);Pf(o)||Af(o,v.measurementId),s("js",new Date);const x=(u=c==null?void 0:c.config)!==null&&u!==void 0?u:{};return x[_f]="firebase",x.update=!0,T!=null&&(x[yf]=T),s("config",v.measurementId,x),v.measurementId}/**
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
 */class qf{constructor(t){this.app=t}_delete(){return delete Vn[this.app.options.appId],Promise.resolve()}}let Vn={},ua=[];const ha={};let zi="dataLayer",zf="gtag",da,Lc,fa=!1;function Gf(){const n=[];if(fh()&&n.push("This is a browser extension environment."),mh()||n.push("Cookies are not available."),n.length>0){const t=n.map((r,s)=>`(${s+1}) ${r}`).join(" "),e=jt.create("invalid-analytics-context",{errorInfo:t});kt.warn(e.message)}}function Hf(n,t,e){Gf();const r=n.options.appId;if(!r)throw jt.create("no-app-id");if(!n.options.apiKey)if(n.options.measurementId)kt.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${n.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw jt.create("no-api-key");if(Vn[r]!=null)throw jt.create("already-exists",{id:r});if(!fa){bf(zi);const{wrappedGtag:o,gtagCore:c}=Cf(Vn,ua,ha,zi,zf);Lc=o,da=c,fa=!0}return Vn[r]=Uf(n,ua,ha,t,da,zi,e),new qf(n)}function Kf(n=pc()){n=Me(n);const t=Jn(n,jr);return t.isInitialized()?t.getImmediate():Wf(n)}function Wf(n,t={}){const e=Jn(n,jr);if(e.isInitialized()){const s=e.getImmediate();if(Mr(t,e.getOptions()))return s;throw jt.create("already-initialized")}return e.initialize({options:t})}function Qf(n,t,e,r){n=Me(n),$f(Lc,Vn[n.app.options.appId],t,e,r).catch(s=>kt.error(s))}const pa="@firebase/analytics",ma="0.10.8";function Xf(){_e(new le(jr,(t,{options:e})=>{const r=t.getProvider("app").getImmediate(),s=t.getProvider("installations-internal").getImmediate();return Hf(r,s,e)},"PUBLIC")),_e(new le("analytics-internal",n,"PRIVATE")),te(pa,ma),te(pa,ma,"esm2017");function n(t){try{const e=t.getProvider(jr).getImmediate();return{logEvent:(r,s,o)=>Qf(e,r,s,o)}}catch(e){throw jt.create("interop-component-reg-failed",{reason:e})}}}Xf();var ga=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var jc;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(y,p){function g(){}g.prototype=p.prototype,y.D=p.prototype,y.prototype=new g,y.prototype.constructor=y,y.C=function(_,w,I){for(var m=Array(arguments.length-2),Pt=2;Pt<arguments.length;Pt++)m[Pt-2]=arguments[Pt];return p.prototype[w].apply(_,m)}}function e(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}t(r,e),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(y,p,g){g||(g=0);var _=Array(16);if(typeof p=="string")for(var w=0;16>w;++w)_[w]=p.charCodeAt(g++)|p.charCodeAt(g++)<<8|p.charCodeAt(g++)<<16|p.charCodeAt(g++)<<24;else for(w=0;16>w;++w)_[w]=p[g++]|p[g++]<<8|p[g++]<<16|p[g++]<<24;p=y.g[0],g=y.g[1],w=y.g[2];var I=y.g[3],m=p+(I^g&(w^I))+_[0]+3614090360&4294967295;p=g+(m<<7&4294967295|m>>>25),m=I+(w^p&(g^w))+_[1]+3905402710&4294967295,I=p+(m<<12&4294967295|m>>>20),m=w+(g^I&(p^g))+_[2]+606105819&4294967295,w=I+(m<<17&4294967295|m>>>15),m=g+(p^w&(I^p))+_[3]+3250441966&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(I^g&(w^I))+_[4]+4118548399&4294967295,p=g+(m<<7&4294967295|m>>>25),m=I+(w^p&(g^w))+_[5]+1200080426&4294967295,I=p+(m<<12&4294967295|m>>>20),m=w+(g^I&(p^g))+_[6]+2821735955&4294967295,w=I+(m<<17&4294967295|m>>>15),m=g+(p^w&(I^p))+_[7]+4249261313&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(I^g&(w^I))+_[8]+1770035416&4294967295,p=g+(m<<7&4294967295|m>>>25),m=I+(w^p&(g^w))+_[9]+2336552879&4294967295,I=p+(m<<12&4294967295|m>>>20),m=w+(g^I&(p^g))+_[10]+4294925233&4294967295,w=I+(m<<17&4294967295|m>>>15),m=g+(p^w&(I^p))+_[11]+2304563134&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(I^g&(w^I))+_[12]+1804603682&4294967295,p=g+(m<<7&4294967295|m>>>25),m=I+(w^p&(g^w))+_[13]+4254626195&4294967295,I=p+(m<<12&4294967295|m>>>20),m=w+(g^I&(p^g))+_[14]+2792965006&4294967295,w=I+(m<<17&4294967295|m>>>15),m=g+(p^w&(I^p))+_[15]+1236535329&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(w^I&(g^w))+_[1]+4129170786&4294967295,p=g+(m<<5&4294967295|m>>>27),m=I+(g^w&(p^g))+_[6]+3225465664&4294967295,I=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(I^p))+_[11]+643717713&4294967295,w=I+(m<<14&4294967295|m>>>18),m=g+(I^p&(w^I))+_[0]+3921069994&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(w^I&(g^w))+_[5]+3593408605&4294967295,p=g+(m<<5&4294967295|m>>>27),m=I+(g^w&(p^g))+_[10]+38016083&4294967295,I=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(I^p))+_[15]+3634488961&4294967295,w=I+(m<<14&4294967295|m>>>18),m=g+(I^p&(w^I))+_[4]+3889429448&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(w^I&(g^w))+_[9]+568446438&4294967295,p=g+(m<<5&4294967295|m>>>27),m=I+(g^w&(p^g))+_[14]+3275163606&4294967295,I=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(I^p))+_[3]+4107603335&4294967295,w=I+(m<<14&4294967295|m>>>18),m=g+(I^p&(w^I))+_[8]+1163531501&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(w^I&(g^w))+_[13]+2850285829&4294967295,p=g+(m<<5&4294967295|m>>>27),m=I+(g^w&(p^g))+_[2]+4243563512&4294967295,I=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(I^p))+_[7]+1735328473&4294967295,w=I+(m<<14&4294967295|m>>>18),m=g+(I^p&(w^I))+_[12]+2368359562&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(g^w^I)+_[5]+4294588738&4294967295,p=g+(m<<4&4294967295|m>>>28),m=I+(p^g^w)+_[8]+2272392833&4294967295,I=p+(m<<11&4294967295|m>>>21),m=w+(I^p^g)+_[11]+1839030562&4294967295,w=I+(m<<16&4294967295|m>>>16),m=g+(w^I^p)+_[14]+4259657740&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(g^w^I)+_[1]+2763975236&4294967295,p=g+(m<<4&4294967295|m>>>28),m=I+(p^g^w)+_[4]+1272893353&4294967295,I=p+(m<<11&4294967295|m>>>21),m=w+(I^p^g)+_[7]+4139469664&4294967295,w=I+(m<<16&4294967295|m>>>16),m=g+(w^I^p)+_[10]+3200236656&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(g^w^I)+_[13]+681279174&4294967295,p=g+(m<<4&4294967295|m>>>28),m=I+(p^g^w)+_[0]+3936430074&4294967295,I=p+(m<<11&4294967295|m>>>21),m=w+(I^p^g)+_[3]+3572445317&4294967295,w=I+(m<<16&4294967295|m>>>16),m=g+(w^I^p)+_[6]+76029189&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(g^w^I)+_[9]+3654602809&4294967295,p=g+(m<<4&4294967295|m>>>28),m=I+(p^g^w)+_[12]+3873151461&4294967295,I=p+(m<<11&4294967295|m>>>21),m=w+(I^p^g)+_[15]+530742520&4294967295,w=I+(m<<16&4294967295|m>>>16),m=g+(w^I^p)+_[2]+3299628645&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(w^(g|~I))+_[0]+4096336452&4294967295,p=g+(m<<6&4294967295|m>>>26),m=I+(g^(p|~w))+_[7]+1126891415&4294967295,I=p+(m<<10&4294967295|m>>>22),m=w+(p^(I|~g))+_[14]+2878612391&4294967295,w=I+(m<<15&4294967295|m>>>17),m=g+(I^(w|~p))+_[5]+4237533241&4294967295,g=w+(m<<21&4294967295|m>>>11),m=p+(w^(g|~I))+_[12]+1700485571&4294967295,p=g+(m<<6&4294967295|m>>>26),m=I+(g^(p|~w))+_[3]+2399980690&4294967295,I=p+(m<<10&4294967295|m>>>22),m=w+(p^(I|~g))+_[10]+4293915773&4294967295,w=I+(m<<15&4294967295|m>>>17),m=g+(I^(w|~p))+_[1]+2240044497&4294967295,g=w+(m<<21&4294967295|m>>>11),m=p+(w^(g|~I))+_[8]+1873313359&4294967295,p=g+(m<<6&4294967295|m>>>26),m=I+(g^(p|~w))+_[15]+4264355552&4294967295,I=p+(m<<10&4294967295|m>>>22),m=w+(p^(I|~g))+_[6]+2734768916&4294967295,w=I+(m<<15&4294967295|m>>>17),m=g+(I^(w|~p))+_[13]+1309151649&4294967295,g=w+(m<<21&4294967295|m>>>11),m=p+(w^(g|~I))+_[4]+4149444226&4294967295,p=g+(m<<6&4294967295|m>>>26),m=I+(g^(p|~w))+_[11]+3174756917&4294967295,I=p+(m<<10&4294967295|m>>>22),m=w+(p^(I|~g))+_[2]+718787259&4294967295,w=I+(m<<15&4294967295|m>>>17),m=g+(I^(w|~p))+_[9]+3951481745&4294967295,y.g[0]=y.g[0]+p&4294967295,y.g[1]=y.g[1]+(w+(m<<21&4294967295|m>>>11))&4294967295,y.g[2]=y.g[2]+w&4294967295,y.g[3]=y.g[3]+I&4294967295}r.prototype.u=function(y,p){p===void 0&&(p=y.length);for(var g=p-this.blockSize,_=this.B,w=this.h,I=0;I<p;){if(w==0)for(;I<=g;)s(this,y,I),I+=this.blockSize;if(typeof y=="string"){for(;I<p;)if(_[w++]=y.charCodeAt(I++),w==this.blockSize){s(this,_),w=0;break}}else for(;I<p;)if(_[w++]=y[I++],w==this.blockSize){s(this,_),w=0;break}}this.h=w,this.o+=p},r.prototype.v=function(){var y=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);y[0]=128;for(var p=1;p<y.length-8;++p)y[p]=0;var g=8*this.o;for(p=y.length-8;p<y.length;++p)y[p]=g&255,g/=256;for(this.u(y),y=Array(16),p=g=0;4>p;++p)for(var _=0;32>_;_+=8)y[g++]=this.g[p]>>>_&255;return y};function o(y,p){var g=u;return Object.prototype.hasOwnProperty.call(g,y)?g[y]:g[y]=p(y)}function c(y,p){this.h=p;for(var g=[],_=!0,w=y.length-1;0<=w;w--){var I=y[w]|0;_&&I==p||(g[w]=I,_=!1)}this.g=g}var u={};function h(y){return-128<=y&&128>y?o(y,function(p){return new c([p|0],0>p?-1:0)}):new c([y|0],0>y?-1:0)}function f(y){if(isNaN(y)||!isFinite(y))return T;if(0>y)return k(f(-y));for(var p=[],g=1,_=0;y>=g;_++)p[_]=y/g|0,g*=4294967296;return new c(p,0)}function v(y,p){if(y.length==0)throw Error("number format error: empty string");if(p=p||10,2>p||36<p)throw Error("radix out of range: "+p);if(y.charAt(0)=="-")return k(v(y.substring(1),p));if(0<=y.indexOf("-"))throw Error('number format error: interior "-" character');for(var g=f(Math.pow(p,8)),_=T,w=0;w<y.length;w+=8){var I=Math.min(8,y.length-w),m=parseInt(y.substring(w,w+I),p);8>I?(I=f(Math.pow(p,I)),_=_.j(I).add(f(m))):(_=_.j(g),_=_.add(f(m)))}return _}var T=h(0),x=h(1),S=h(16777216);n=c.prototype,n.m=function(){if(D(this))return-k(this).m();for(var y=0,p=1,g=0;g<this.g.length;g++){var _=this.i(g);y+=(0<=_?_:4294967296+_)*p,p*=4294967296}return y},n.toString=function(y){if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(P(this))return"0";if(D(this))return"-"+k(this).toString(y);for(var p=f(Math.pow(y,6)),g=this,_="";;){var w=B(g,p).g;g=L(g,w.j(p));var I=((0<g.g.length?g.g[0]:g.h)>>>0).toString(y);if(g=w,P(g))return I+_;for(;6>I.length;)I="0"+I;_=I+_}},n.i=function(y){return 0>y?0:y<this.g.length?this.g[y]:this.h};function P(y){if(y.h!=0)return!1;for(var p=0;p<y.g.length;p++)if(y.g[p]!=0)return!1;return!0}function D(y){return y.h==-1}n.l=function(y){return y=L(this,y),D(y)?-1:P(y)?0:1};function k(y){for(var p=y.g.length,g=[],_=0;_<p;_++)g[_]=~y.g[_];return new c(g,~y.h).add(x)}n.abs=function(){return D(this)?k(this):this},n.add=function(y){for(var p=Math.max(this.g.length,y.g.length),g=[],_=0,w=0;w<=p;w++){var I=_+(this.i(w)&65535)+(y.i(w)&65535),m=(I>>>16)+(this.i(w)>>>16)+(y.i(w)>>>16);_=m>>>16,I&=65535,m&=65535,g[w]=m<<16|I}return new c(g,g[g.length-1]&-2147483648?-1:0)};function L(y,p){return y.add(k(p))}n.j=function(y){if(P(this)||P(y))return T;if(D(this))return D(y)?k(this).j(k(y)):k(k(this).j(y));if(D(y))return k(this.j(k(y)));if(0>this.l(S)&&0>y.l(S))return f(this.m()*y.m());for(var p=this.g.length+y.g.length,g=[],_=0;_<2*p;_++)g[_]=0;for(_=0;_<this.g.length;_++)for(var w=0;w<y.g.length;w++){var I=this.i(_)>>>16,m=this.i(_)&65535,Pt=y.i(w)>>>16,$t=y.i(w)&65535;g[2*_+2*w]+=m*$t,O(g,2*_+2*w),g[2*_+2*w+1]+=I*$t,O(g,2*_+2*w+1),g[2*_+2*w+1]+=m*Pt,O(g,2*_+2*w+1),g[2*_+2*w+2]+=I*Pt,O(g,2*_+2*w+2)}for(_=0;_<p;_++)g[_]=g[2*_+1]<<16|g[2*_];for(_=p;_<2*p;_++)g[_]=0;return new c(g,0)};function O(y,p){for(;(y[p]&65535)!=y[p];)y[p+1]+=y[p]>>>16,y[p]&=65535,p++}function M(y,p){this.g=y,this.h=p}function B(y,p){if(P(p))throw Error("division by zero");if(P(y))return new M(T,T);if(D(y))return p=B(k(y),p),new M(k(p.g),k(p.h));if(D(p))return p=B(y,k(p)),new M(k(p.g),p.h);if(30<y.g.length){if(D(y)||D(p))throw Error("slowDivide_ only works with positive integers.");for(var g=x,_=p;0>=_.l(y);)g=Y(g),_=Y(_);var w=$(g,1),I=$(_,1);for(_=$(_,2),g=$(g,2);!P(_);){var m=I.add(_);0>=m.l(y)&&(w=w.add(g),I=m),_=$(_,1),g=$(g,1)}return p=L(y,w.j(p)),new M(w,p)}for(w=T;0<=y.l(p);){for(g=Math.max(1,Math.floor(y.m()/p.m())),_=Math.ceil(Math.log(g)/Math.LN2),_=48>=_?1:Math.pow(2,_-48),I=f(g),m=I.j(p);D(m)||0<m.l(y);)g-=_,I=f(g),m=I.j(p);P(I)&&(I=x),w=w.add(I),y=L(y,m)}return new M(w,y)}n.A=function(y){return B(this,y).h},n.and=function(y){for(var p=Math.max(this.g.length,y.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)&y.i(_);return new c(g,this.h&y.h)},n.or=function(y){for(var p=Math.max(this.g.length,y.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)|y.i(_);return new c(g,this.h|y.h)},n.xor=function(y){for(var p=Math.max(this.g.length,y.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)^y.i(_);return new c(g,this.h^y.h)};function Y(y){for(var p=y.g.length+1,g=[],_=0;_<p;_++)g[_]=y.i(_)<<1|y.i(_-1)>>>31;return new c(g,y.h)}function $(y,p){var g=p>>5;p%=32;for(var _=y.g.length-g,w=[],I=0;I<_;I++)w[I]=0<p?y.i(I+g)>>>p|y.i(I+g+1)<<32-p:y.i(I+g);return new c(w,y.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,c.prototype.add=c.prototype.add,c.prototype.multiply=c.prototype.j,c.prototype.modulo=c.prototype.A,c.prototype.compare=c.prototype.l,c.prototype.toNumber=c.prototype.m,c.prototype.toString=c.prototype.toString,c.prototype.getBits=c.prototype.i,c.fromNumber=f,c.fromString=v,jc=c}).apply(typeof ga<"u"?ga:typeof self<"u"?self:typeof window<"u"?window:{});var wr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var $c,Bc,Dn,Uc,Sr,is,qc,zc,Gc;(function(){var n,t=typeof Object.defineProperties=="function"?Object.defineProperty:function(i,a,l){return i==Array.prototype||i==Object.prototype||(i[a]=l.value),i};function e(i){i=[typeof globalThis=="object"&&globalThis,i,typeof window=="object"&&window,typeof self=="object"&&self,typeof wr=="object"&&wr];for(var a=0;a<i.length;++a){var l=i[a];if(l&&l.Math==Math)return l}throw Error("Cannot find global object")}var r=e(this);function s(i,a){if(a)t:{var l=r;i=i.split(".");for(var d=0;d<i.length-1;d++){var E=i[d];if(!(E in l))break t;l=l[E]}i=i[i.length-1],d=l[i],a=a(d),a!=d&&a!=null&&t(l,i,{configurable:!0,writable:!0,value:a})}}function o(i,a){i instanceof String&&(i+="");var l=0,d=!1,E={next:function(){if(!d&&l<i.length){var b=l++;return{value:a(b,i[b]),done:!1}}return d=!0,{done:!0,value:void 0}}};return E[Symbol.iterator]=function(){return E},E}s("Array.prototype.values",function(i){return i||function(){return o(this,function(a,l){return l})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var c=c||{},u=this||self;function h(i){var a=typeof i;return a=a!="object"?a:i?Array.isArray(i)?"array":a:"null",a=="array"||a=="object"&&typeof i.length=="number"}function f(i){var a=typeof i;return a=="object"&&i!=null||a=="function"}function v(i,a,l){return i.call.apply(i.bind,arguments)}function T(i,a,l){if(!i)throw Error();if(2<arguments.length){var d=Array.prototype.slice.call(arguments,2);return function(){var E=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(E,d),i.apply(a,E)}}return function(){return i.apply(a,arguments)}}function x(i,a,l){return x=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?v:T,x.apply(null,arguments)}function S(i,a){var l=Array.prototype.slice.call(arguments,1);return function(){var d=l.slice();return d.push.apply(d,arguments),i.apply(this,d)}}function P(i,a){function l(){}l.prototype=a.prototype,i.aa=a.prototype,i.prototype=new l,i.prototype.constructor=i,i.Qb=function(d,E,b){for(var N=Array(arguments.length-2),Z=2;Z<arguments.length;Z++)N[Z-2]=arguments[Z];return a.prototype[E].apply(d,N)}}function D(i){const a=i.length;if(0<a){const l=Array(a);for(let d=0;d<a;d++)l[d]=i[d];return l}return[]}function k(i,a){for(let l=1;l<arguments.length;l++){const d=arguments[l];if(h(d)){const E=i.length||0,b=d.length||0;i.length=E+b;for(let N=0;N<b;N++)i[E+N]=d[N]}else i.push(d)}}class L{constructor(a,l){this.i=a,this.j=l,this.h=0,this.g=null}get(){let a;return 0<this.h?(this.h--,a=this.g,this.g=a.next,a.next=null):a=this.i(),a}}function O(i){return/^[\s\xa0]*$/.test(i)}function M(){var i=u.navigator;return i&&(i=i.userAgent)?i:""}function B(i){return B[" "](i),i}B[" "]=function(){};var Y=M().indexOf("Gecko")!=-1&&!(M().toLowerCase().indexOf("webkit")!=-1&&M().indexOf("Edge")==-1)&&!(M().indexOf("Trident")!=-1||M().indexOf("MSIE")!=-1)&&M().indexOf("Edge")==-1;function $(i,a,l){for(const d in i)a.call(l,i[d],d,i)}function y(i,a){for(const l in i)a.call(void 0,i[l],l,i)}function p(i){const a={};for(const l in i)a[l]=i[l];return a}const g="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function _(i,a){let l,d;for(let E=1;E<arguments.length;E++){d=arguments[E];for(l in d)i[l]=d[l];for(let b=0;b<g.length;b++)l=g[b],Object.prototype.hasOwnProperty.call(d,l)&&(i[l]=d[l])}}function w(i){var a=1;i=i.split(":");const l=[];for(;0<a&&i.length;)l.push(i.shift()),a--;return i.length&&l.push(i.join(":")),l}function I(i){u.setTimeout(()=>{throw i},0)}function m(){var i=K;let a=null;return i.g&&(a=i.g,i.g=i.g.next,i.g||(i.h=null),a.next=null),a}class Pt{constructor(){this.h=this.g=null}add(a,l){const d=$t.get();d.set(a,l),this.h?this.h.next=d:this.g=d,this.h=d}}var $t=new L(()=>new ze,i=>i.reset());class ze{constructor(){this.next=this.g=this.h=null}set(a,l){this.h=a,this.g=l,this.next=null}reset(){this.next=this.g=this.h=null}}let Bt,Ot=!1,K=new Pt,zt=()=>{const i=u.Promise.resolve(void 0);Bt=()=>{i.then(re)}};var re=()=>{for(var i;i=m();){try{i.h.call(i.g)}catch(l){I(l)}var a=$t;a.j(i),100>a.h&&(a.h++,i.next=a.g,a.g=i)}Ot=!1};function ct(){this.s=this.s,this.C=this.C}ct.prototype.s=!1,ct.prototype.ma=function(){this.s||(this.s=!0,this.N())},ct.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function at(i,a){this.type=i,this.g=this.target=a,this.defaultPrevented=!1}at.prototype.h=function(){this.defaultPrevented=!0};var Te=function(){if(!u.addEventListener||!Object.defineProperty)return!1;var i=!1,a=Object.defineProperty({},"passive",{get:function(){i=!0}});try{const l=()=>{};u.addEventListener("test",l,a),u.removeEventListener("test",l,a)}catch{}return i}();function Ut(i,a){if(at.call(this,i?i.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,i){var l=this.type=i.type,d=i.changedTouches&&i.changedTouches.length?i.changedTouches[0]:null;if(this.target=i.target||i.srcElement,this.g=a,a=i.relatedTarget){if(Y){t:{try{B(a.nodeName);var E=!0;break t}catch{}E=!1}E||(a=null)}}else l=="mouseover"?a=i.fromElement:l=="mouseout"&&(a=i.toElement);this.relatedTarget=a,d?(this.clientX=d.clientX!==void 0?d.clientX:d.pageX,this.clientY=d.clientY!==void 0?d.clientY:d.pageY,this.screenX=d.screenX||0,this.screenY=d.screenY||0):(this.clientX=i.clientX!==void 0?i.clientX:i.pageX,this.clientY=i.clientY!==void 0?i.clientY:i.pageY,this.screenX=i.screenX||0,this.screenY=i.screenY||0),this.button=i.button,this.key=i.key||"",this.ctrlKey=i.ctrlKey,this.altKey=i.altKey,this.shiftKey=i.shiftKey,this.metaKey=i.metaKey,this.pointerId=i.pointerId||0,this.pointerType=typeof i.pointerType=="string"?i.pointerType:q[i.pointerType]||"",this.state=i.state,this.i=i,i.defaultPrevented&&Ut.aa.h.call(this)}}P(Ut,at);var q={2:"touch",3:"pen",4:"mouse"};Ut.prototype.h=function(){Ut.aa.h.call(this);var i=this.i;i.preventDefault?i.preventDefault():i.returnValue=!1};var wt="closure_listenable_"+(1e6*Math.random()|0),U=0;function Mt(i,a,l,d,E){this.listener=i,this.proxy=null,this.src=a,this.type=l,this.capture=!!d,this.ha=E,this.key=++U,this.da=this.fa=!1}function Jt(i){i.da=!0,i.listener=null,i.proxy=null,i.src=null,i.ha=null}function Gt(i){this.src=i,this.g={},this.h=0}Gt.prototype.add=function(i,a,l,d,E){var b=i.toString();i=this.g[b],i||(i=this.g[b]=[],this.h++);var N=fn(i,a,d,E);return-1<N?(a=i[N],l||(a.fa=!1)):(a=new Mt(a,this.src,b,!!d,E),a.fa=l,i.push(a)),a};function Nt(i,a){var l=a.type;if(l in i.g){var d=i.g[l],E=Array.prototype.indexOf.call(d,a,void 0),b;(b=0<=E)&&Array.prototype.splice.call(d,E,1),b&&(Jt(a),i.g[l].length==0&&(delete i.g[l],i.h--))}}function fn(i,a,l,d){for(var E=0;E<i.length;++E){var b=i[E];if(!b.da&&b.listener==a&&b.capture==!!l&&b.ha==d)return E}return-1}var pn="closure_lm_"+(1e6*Math.random()|0),mn={};function ir(i,a,l,d,E){if(Array.isArray(a)){for(var b=0;b<a.length;b++)ir(i,a[b],l,d,E);return null}return l=to(l),i&&i[wt]?i.K(a,l,f(d)?!!d.capture:!!d,E):gi(i,a,l,!1,d,E)}function gi(i,a,l,d,E,b){if(!a)throw Error("Invalid event type");var N=f(E)?!!E.capture:!!E,Z=_i(i);if(Z||(i[pn]=Z=new Gt(i)),l=Z.add(a,l,d,N,b),l.proxy)return l;if(d=vu(),l.proxy=d,d.src=i,d.listener=l,i.addEventListener)Te||(E=N),E===void 0&&(E=!1),i.addEventListener(a.toString(),d,E);else if(i.attachEvent)i.attachEvent(Zs(a.toString()),d);else if(i.addListener&&i.removeListener)i.addListener(d);else throw Error("addEventListener and attachEvent are unavailable.");return l}function vu(){function i(l){return a.call(i.src,i.listener,l)}const a=wu;return i}function Js(i,a,l,d,E){if(Array.isArray(a))for(var b=0;b<a.length;b++)Js(i,a[b],l,d,E);else d=f(d)?!!d.capture:!!d,l=to(l),i&&i[wt]?(i=i.i,a=String(a).toString(),a in i.g&&(b=i.g[a],l=fn(b,l,d,E),-1<l&&(Jt(b[l]),Array.prototype.splice.call(b,l,1),b.length==0&&(delete i.g[a],i.h--)))):i&&(i=_i(i))&&(a=i.g[a.toString()],i=-1,a&&(i=fn(a,l,d,E)),(l=-1<i?a[i]:null)&&yi(l))}function yi(i){if(typeof i!="number"&&i&&!i.da){var a=i.src;if(a&&a[wt])Nt(a.i,i);else{var l=i.type,d=i.proxy;a.removeEventListener?a.removeEventListener(l,d,i.capture):a.detachEvent?a.detachEvent(Zs(l),d):a.addListener&&a.removeListener&&a.removeListener(d),(l=_i(a))?(Nt(l,i),l.h==0&&(l.src=null,a[pn]=null)):Jt(i)}}}function Zs(i){return i in mn?mn[i]:mn[i]="on"+i}function wu(i,a){if(i.da)i=!0;else{a=new Ut(a,this);var l=i.listener,d=i.ha||i.src;i.fa&&yi(i),i=l.call(d,a)}return i}function _i(i){return i=i[pn],i instanceof Gt?i:null}var vi="__closure_events_fn_"+(1e9*Math.random()>>>0);function to(i){return typeof i=="function"?i:(i[vi]||(i[vi]=function(a){return i.handleEvent(a)}),i[vi])}function Et(){ct.call(this),this.i=new Gt(this),this.M=this,this.F=null}P(Et,ct),Et.prototype[wt]=!0,Et.prototype.removeEventListener=function(i,a,l,d){Js(this,i,a,l,d)};function Rt(i,a){var l,d=i.F;if(d)for(l=[];d;d=d.F)l.push(d);if(i=i.M,d=a.type||a,typeof a=="string")a=new at(a,i);else if(a instanceof at)a.target=a.target||i;else{var E=a;a=new at(d,i),_(a,E)}if(E=!0,l)for(var b=l.length-1;0<=b;b--){var N=a.g=l[b];E=sr(N,d,!0,a)&&E}if(N=a.g=i,E=sr(N,d,!0,a)&&E,E=sr(N,d,!1,a)&&E,l)for(b=0;b<l.length;b++)N=a.g=l[b],E=sr(N,d,!1,a)&&E}Et.prototype.N=function(){if(Et.aa.N.call(this),this.i){var i=this.i,a;for(a in i.g){for(var l=i.g[a],d=0;d<l.length;d++)Jt(l[d]);delete i.g[a],i.h--}}this.F=null},Et.prototype.K=function(i,a,l,d){return this.i.add(String(i),a,!1,l,d)},Et.prototype.L=function(i,a,l,d){return this.i.add(String(i),a,!0,l,d)};function sr(i,a,l,d){if(a=i.i.g[String(a)],!a)return!0;a=a.concat();for(var E=!0,b=0;b<a.length;++b){var N=a[b];if(N&&!N.da&&N.capture==l){var Z=N.listener,gt=N.ha||N.src;N.fa&&Nt(i.i,N),E=Z.call(gt,d)!==!1&&E}}return E&&!d.defaultPrevented}function eo(i,a,l){if(typeof i=="function")l&&(i=x(i,l));else if(i&&typeof i.handleEvent=="function")i=x(i.handleEvent,i);else throw Error("Invalid listener argument");return 2147483647<Number(a)?-1:u.setTimeout(i,a||0)}function no(i){i.g=eo(()=>{i.g=null,i.i&&(i.i=!1,no(i))},i.l);const a=i.h;i.h=null,i.m.apply(null,a)}class Eu extends ct{constructor(a,l){super(),this.m=a,this.l=l,this.h=null,this.i=!1,this.g=null}j(a){this.h=arguments,this.g?this.i=!0:no(this)}N(){super.N(),this.g&&(u.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function gn(i){ct.call(this),this.h=i,this.g={}}P(gn,ct);var ro=[];function io(i){$(i.g,function(a,l){this.g.hasOwnProperty(l)&&yi(a)},i),i.g={}}gn.prototype.N=function(){gn.aa.N.call(this),io(this)},gn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var wi=u.JSON.stringify,Iu=u.JSON.parse,Tu=class{stringify(i){return u.JSON.stringify(i,void 0)}parse(i){return u.JSON.parse(i,void 0)}};function Ei(){}Ei.prototype.h=null;function so(i){return i.h||(i.h=i.i())}function oo(){}var yn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Ii(){at.call(this,"d")}P(Ii,at);function Ti(){at.call(this,"c")}P(Ti,at);var Ae={},ao=null;function or(){return ao=ao||new Et}Ae.La="serverreachability";function co(i){at.call(this,Ae.La,i)}P(co,at);function _n(i){const a=or();Rt(a,new co(a))}Ae.STAT_EVENT="statevent";function lo(i,a){at.call(this,Ae.STAT_EVENT,i),this.stat=a}P(lo,at);function Ct(i){const a=or();Rt(a,new lo(a,i))}Ae.Ma="timingevent";function uo(i,a){at.call(this,Ae.Ma,i),this.size=a}P(uo,at);function vn(i,a){if(typeof i!="function")throw Error("Fn must not be null and must be a function");return u.setTimeout(function(){i()},a)}function wn(){this.g=!0}wn.prototype.xa=function(){this.g=!1};function Au(i,a,l,d,E,b){i.info(function(){if(i.g)if(b)for(var N="",Z=b.split("&"),gt=0;gt<Z.length;gt++){var X=Z[gt].split("=");if(1<X.length){var It=X[0];X=X[1];var Tt=It.split("_");N=2<=Tt.length&&Tt[1]=="type"?N+(It+"="+X+"&"):N+(It+"=redacted&")}}else N=null;else N=b;return"XMLHTTP REQ ("+d+") [attempt "+E+"]: "+a+`
`+l+`
`+N})}function bu(i,a,l,d,E,b,N){i.info(function(){return"XMLHTTP RESP ("+d+") [ attempt "+E+"]: "+a+`
`+l+`
`+b+" "+N})}function Ge(i,a,l,d){i.info(function(){return"XMLHTTP TEXT ("+a+"): "+Su(i,l)+(d?" "+d:"")})}function xu(i,a){i.info(function(){return"TIMEOUT: "+a})}wn.prototype.info=function(){};function Su(i,a){if(!i.g)return a;if(!a)return null;try{var l=JSON.parse(a);if(l){for(i=0;i<l.length;i++)if(Array.isArray(l[i])){var d=l[i];if(!(2>d.length)){var E=d[1];if(Array.isArray(E)&&!(1>E.length)){var b=E[0];if(b!="noop"&&b!="stop"&&b!="close")for(var N=1;N<E.length;N++)E[N]=""}}}}return wi(l)}catch{return a}}var ar={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},ho={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Ai;function cr(){}P(cr,Ei),cr.prototype.g=function(){return new XMLHttpRequest},cr.prototype.i=function(){return{}},Ai=new cr;function he(i,a,l,d){this.j=i,this.i=a,this.l=l,this.R=d||1,this.U=new gn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new fo}function fo(){this.i=null,this.g="",this.h=!1}var po={},bi={};function xi(i,a,l){i.L=1,i.v=dr(ie(a)),i.m=l,i.P=!0,mo(i,null)}function mo(i,a){i.F=Date.now(),lr(i),i.A=ie(i.v);var l=i.A,d=i.R;Array.isArray(d)||(d=[String(d)]),Co(l.i,"t",d),i.C=0,l=i.j.J,i.h=new fo,i.g=Ko(i.j,l?a:null,!i.m),0<i.O&&(i.M=new Eu(x(i.Y,i,i.g),i.O)),a=i.U,l=i.g,d=i.ca;var E="readystatechange";Array.isArray(E)||(E&&(ro[0]=E.toString()),E=ro);for(var b=0;b<E.length;b++){var N=ir(l,E[b],d||a.handleEvent,!1,a.h||a);if(!N)break;a.g[N.key]=N}a=i.H?p(i.H):{},i.m?(i.u||(i.u="POST"),a["Content-Type"]="application/x-www-form-urlencoded",i.g.ea(i.A,i.u,i.m,a)):(i.u="GET",i.g.ea(i.A,i.u,null,a)),_n(),Au(i.i,i.u,i.A,i.l,i.R,i.m)}he.prototype.ca=function(i){i=i.target;const a=this.M;a&&se(i)==3?a.j():this.Y(i)},he.prototype.Y=function(i){try{if(i==this.g)t:{const Tt=se(this.g);var a=this.g.Ba();const We=this.g.Z();if(!(3>Tt)&&(Tt!=3||this.g&&(this.h.h||this.g.oa()||Mo(this.g)))){this.J||Tt!=4||a==7||(a==8||0>=We?_n(3):_n(2)),Si(this);var l=this.g.Z();this.X=l;e:if(go(this)){var d=Mo(this.g);i="";var E=d.length,b=se(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){be(this),En(this);var N="";break e}this.h.i=new u.TextDecoder}for(a=0;a<E;a++)this.h.h=!0,i+=this.h.i.decode(d[a],{stream:!(b&&a==E-1)});d.length=0,this.h.g+=i,this.C=0,N=this.h.g}else N=this.g.oa();if(this.o=l==200,bu(this.i,this.u,this.A,this.l,this.R,Tt,l),this.o){if(this.T&&!this.K){e:{if(this.g){var Z,gt=this.g;if((Z=gt.g?gt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!O(Z)){var X=Z;break e}}X=null}if(l=X)Ge(this.i,this.l,l,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ri(this,l);else{this.o=!1,this.s=3,Ct(12),be(this),En(this);break t}}if(this.P){l=!0;let Ht;for(;!this.J&&this.C<N.length;)if(Ht=Ru(this,N),Ht==bi){Tt==4&&(this.s=4,Ct(14),l=!1),Ge(this.i,this.l,null,"[Incomplete Response]");break}else if(Ht==po){this.s=4,Ct(15),Ge(this.i,this.l,N,"[Invalid Chunk]"),l=!1;break}else Ge(this.i,this.l,Ht,null),Ri(this,Ht);if(go(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Tt!=4||N.length!=0||this.h.h||(this.s=1,Ct(16),l=!1),this.o=this.o&&l,!l)Ge(this.i,this.l,N,"[Invalid Chunked Response]"),be(this),En(this);else if(0<N.length&&!this.W){this.W=!0;var It=this.j;It.g==this&&It.ba&&!It.M&&(It.j.info("Great, no buffering proxy detected. Bytes received: "+N.length),Vi(It),It.M=!0,Ct(11))}}else Ge(this.i,this.l,N,null),Ri(this,N);Tt==4&&be(this),this.o&&!this.J&&(Tt==4?qo(this.j,this):(this.o=!1,lr(this)))}else Gu(this.g),l==400&&0<N.indexOf("Unknown SID")?(this.s=3,Ct(12)):(this.s=0,Ct(13)),be(this),En(this)}}}catch{}finally{}};function go(i){return i.g?i.u=="GET"&&i.L!=2&&i.j.Ca:!1}function Ru(i,a){var l=i.C,d=a.indexOf(`
`,l);return d==-1?bi:(l=Number(a.substring(l,d)),isNaN(l)?po:(d+=1,d+l>a.length?bi:(a=a.slice(d,d+l),i.C=d+l,a)))}he.prototype.cancel=function(){this.J=!0,be(this)};function lr(i){i.S=Date.now()+i.I,yo(i,i.I)}function yo(i,a){if(i.B!=null)throw Error("WatchDog timer not null");i.B=vn(x(i.ba,i),a)}function Si(i){i.B&&(u.clearTimeout(i.B),i.B=null)}he.prototype.ba=function(){this.B=null;const i=Date.now();0<=i-this.S?(xu(this.i,this.A),this.L!=2&&(_n(),Ct(17)),be(this),this.s=2,En(this)):yo(this,this.S-i)};function En(i){i.j.G==0||i.J||qo(i.j,i)}function be(i){Si(i);var a=i.M;a&&typeof a.ma=="function"&&a.ma(),i.M=null,io(i.U),i.g&&(a=i.g,i.g=null,a.abort(),a.ma())}function Ri(i,a){try{var l=i.j;if(l.G!=0&&(l.g==i||Ci(l.h,i))){if(!i.K&&Ci(l.h,i)&&l.G==3){try{var d=l.Da.g.parse(a)}catch{d=null}if(Array.isArray(d)&&d.length==3){var E=d;if(E[0]==0){t:if(!l.u){if(l.g)if(l.g.F+3e3<i.F)yr(l),mr(l);else break t;ki(l),Ct(18)}}else l.za=E[1],0<l.za-l.T&&37500>E[2]&&l.F&&l.v==0&&!l.C&&(l.C=vn(x(l.Za,l),6e3));if(1>=wo(l.h)&&l.ca){try{l.ca()}catch{}l.ca=void 0}}else Se(l,11)}else if((i.K||l.g==i)&&yr(l),!O(a))for(E=l.Da.g.parse(a),a=0;a<E.length;a++){let X=E[a];if(l.T=X[0],X=X[1],l.G==2)if(X[0]=="c"){l.K=X[1],l.ia=X[2];const It=X[3];It!=null&&(l.la=It,l.j.info("VER="+l.la));const Tt=X[4];Tt!=null&&(l.Aa=Tt,l.j.info("SVER="+l.Aa));const We=X[5];We!=null&&typeof We=="number"&&0<We&&(d=1.5*We,l.L=d,l.j.info("backChannelRequestTimeoutMs_="+d)),d=l;const Ht=i.g;if(Ht){const vr=Ht.g?Ht.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(vr){var b=d.h;b.g||vr.indexOf("spdy")==-1&&vr.indexOf("quic")==-1&&vr.indexOf("h2")==-1||(b.j=b.l,b.g=new Set,b.h&&(Pi(b,b.h),b.h=null))}if(d.D){const Oi=Ht.g?Ht.g.getResponseHeader("X-HTTP-Session-Id"):null;Oi&&(d.ya=Oi,nt(d.I,d.D,Oi))}}l.G=3,l.l&&l.l.ua(),l.ba&&(l.R=Date.now()-i.F,l.j.info("Handshake RTT: "+l.R+"ms")),d=l;var N=i;if(d.qa=Ho(d,d.J?d.ia:null,d.W),N.K){Eo(d.h,N);var Z=N,gt=d.L;gt&&(Z.I=gt),Z.B&&(Si(Z),lr(Z)),d.g=N}else Bo(d);0<l.i.length&&gr(l)}else X[0]!="stop"&&X[0]!="close"||Se(l,7);else l.G==3&&(X[0]=="stop"||X[0]=="close"?X[0]=="stop"?Se(l,7):Di(l):X[0]!="noop"&&l.l&&l.l.ta(X),l.v=0)}}_n(4)}catch{}}var Cu=class{constructor(i,a){this.g=i,this.map=a}};function _o(i){this.l=i||10,u.PerformanceNavigationTiming?(i=u.performance.getEntriesByType("navigation"),i=0<i.length&&(i[0].nextHopProtocol=="hq"||i[0].nextHopProtocol=="h2")):i=!!(u.chrome&&u.chrome.loadTimes&&u.chrome.loadTimes()&&u.chrome.loadTimes().wasFetchedViaSpdy),this.j=i?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function vo(i){return i.h?!0:i.g?i.g.size>=i.j:!1}function wo(i){return i.h?1:i.g?i.g.size:0}function Ci(i,a){return i.h?i.h==a:i.g?i.g.has(a):!1}function Pi(i,a){i.g?i.g.add(a):i.h=a}function Eo(i,a){i.h&&i.h==a?i.h=null:i.g&&i.g.has(a)&&i.g.delete(a)}_o.prototype.cancel=function(){if(this.i=Io(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const i of this.g.values())i.cancel();this.g.clear()}};function Io(i){if(i.h!=null)return i.i.concat(i.h.D);if(i.g!=null&&i.g.size!==0){let a=i.i;for(const l of i.g.values())a=a.concat(l.D);return a}return D(i.i)}function Pu(i){if(i.V&&typeof i.V=="function")return i.V();if(typeof Map<"u"&&i instanceof Map||typeof Set<"u"&&i instanceof Set)return Array.from(i.values());if(typeof i=="string")return i.split("");if(h(i)){for(var a=[],l=i.length,d=0;d<l;d++)a.push(i[d]);return a}a=[],l=0;for(d in i)a[l++]=i[d];return a}function Nu(i){if(i.na&&typeof i.na=="function")return i.na();if(!i.V||typeof i.V!="function"){if(typeof Map<"u"&&i instanceof Map)return Array.from(i.keys());if(!(typeof Set<"u"&&i instanceof Set)){if(h(i)||typeof i=="string"){var a=[];i=i.length;for(var l=0;l<i;l++)a.push(l);return a}a=[],l=0;for(const d in i)a[l++]=d;return a}}}function To(i,a){if(i.forEach&&typeof i.forEach=="function")i.forEach(a,void 0);else if(h(i)||typeof i=="string")Array.prototype.forEach.call(i,a,void 0);else for(var l=Nu(i),d=Pu(i),E=d.length,b=0;b<E;b++)a.call(void 0,d[b],l&&l[b],i)}var Ao=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Du(i,a){if(i){i=i.split("&");for(var l=0;l<i.length;l++){var d=i[l].indexOf("="),E=null;if(0<=d){var b=i[l].substring(0,d);E=i[l].substring(d+1)}else b=i[l];a(b,E?decodeURIComponent(E.replace(/\+/g," ")):"")}}}function xe(i){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,i instanceof xe){this.h=i.h,ur(this,i.j),this.o=i.o,this.g=i.g,hr(this,i.s),this.l=i.l;var a=i.i,l=new An;l.i=a.i,a.g&&(l.g=new Map(a.g),l.h=a.h),bo(this,l),this.m=i.m}else i&&(a=String(i).match(Ao))?(this.h=!1,ur(this,a[1]||"",!0),this.o=In(a[2]||""),this.g=In(a[3]||"",!0),hr(this,a[4]),this.l=In(a[5]||"",!0),bo(this,a[6]||"",!0),this.m=In(a[7]||"")):(this.h=!1,this.i=new An(null,this.h))}xe.prototype.toString=function(){var i=[],a=this.j;a&&i.push(Tn(a,xo,!0),":");var l=this.g;return(l||a=="file")&&(i.push("//"),(a=this.o)&&i.push(Tn(a,xo,!0),"@"),i.push(encodeURIComponent(String(l)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),l=this.s,l!=null&&i.push(":",String(l))),(l=this.l)&&(this.g&&l.charAt(0)!="/"&&i.push("/"),i.push(Tn(l,l.charAt(0)=="/"?Ou:Vu,!0))),(l=this.i.toString())&&i.push("?",l),(l=this.m)&&i.push("#",Tn(l,Fu)),i.join("")};function ie(i){return new xe(i)}function ur(i,a,l){i.j=l?In(a,!0):a,i.j&&(i.j=i.j.replace(/:$/,""))}function hr(i,a){if(a){if(a=Number(a),isNaN(a)||0>a)throw Error("Bad port number "+a);i.s=a}else i.s=null}function bo(i,a,l){a instanceof An?(i.i=a,Lu(i.i,i.h)):(l||(a=Tn(a,Mu)),i.i=new An(a,i.h))}function nt(i,a,l){i.i.set(a,l)}function dr(i){return nt(i,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),i}function In(i,a){return i?a?decodeURI(i.replace(/%25/g,"%2525")):decodeURIComponent(i):""}function Tn(i,a,l){return typeof i=="string"?(i=encodeURI(i).replace(a,ku),l&&(i=i.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),i):null}function ku(i){return i=i.charCodeAt(0),"%"+(i>>4&15).toString(16)+(i&15).toString(16)}var xo=/[#\/\?@]/g,Vu=/[#\?:]/g,Ou=/[#\?]/g,Mu=/[#\?@]/g,Fu=/#/g;function An(i,a){this.h=this.g=null,this.i=i||null,this.j=!!a}function de(i){i.g||(i.g=new Map,i.h=0,i.i&&Du(i.i,function(a,l){i.add(decodeURIComponent(a.replace(/\+/g," ")),l)}))}n=An.prototype,n.add=function(i,a){de(this),this.i=null,i=He(this,i);var l=this.g.get(i);return l||this.g.set(i,l=[]),l.push(a),this.h+=1,this};function So(i,a){de(i),a=He(i,a),i.g.has(a)&&(i.i=null,i.h-=i.g.get(a).length,i.g.delete(a))}function Ro(i,a){return de(i),a=He(i,a),i.g.has(a)}n.forEach=function(i,a){de(this),this.g.forEach(function(l,d){l.forEach(function(E){i.call(a,E,d,this)},this)},this)},n.na=function(){de(this);const i=Array.from(this.g.values()),a=Array.from(this.g.keys()),l=[];for(let d=0;d<a.length;d++){const E=i[d];for(let b=0;b<E.length;b++)l.push(a[d])}return l},n.V=function(i){de(this);let a=[];if(typeof i=="string")Ro(this,i)&&(a=a.concat(this.g.get(He(this,i))));else{i=Array.from(this.g.values());for(let l=0;l<i.length;l++)a=a.concat(i[l])}return a},n.set=function(i,a){return de(this),this.i=null,i=He(this,i),Ro(this,i)&&(this.h-=this.g.get(i).length),this.g.set(i,[a]),this.h+=1,this},n.get=function(i,a){return i?(i=this.V(i),0<i.length?String(i[0]):a):a};function Co(i,a,l){So(i,a),0<l.length&&(i.i=null,i.g.set(He(i,a),D(l)),i.h+=l.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const i=[],a=Array.from(this.g.keys());for(var l=0;l<a.length;l++){var d=a[l];const b=encodeURIComponent(String(d)),N=this.V(d);for(d=0;d<N.length;d++){var E=b;N[d]!==""&&(E+="="+encodeURIComponent(String(N[d]))),i.push(E)}}return this.i=i.join("&")};function He(i,a){return a=String(a),i.j&&(a=a.toLowerCase()),a}function Lu(i,a){a&&!i.j&&(de(i),i.i=null,i.g.forEach(function(l,d){var E=d.toLowerCase();d!=E&&(So(this,d),Co(this,E,l))},i)),i.j=a}function ju(i,a){const l=new wn;if(u.Image){const d=new Image;d.onload=S(fe,l,"TestLoadImage: loaded",!0,a,d),d.onerror=S(fe,l,"TestLoadImage: error",!1,a,d),d.onabort=S(fe,l,"TestLoadImage: abort",!1,a,d),d.ontimeout=S(fe,l,"TestLoadImage: timeout",!1,a,d),u.setTimeout(function(){d.ontimeout&&d.ontimeout()},1e4),d.src=i}else a(!1)}function $u(i,a){const l=new wn,d=new AbortController,E=setTimeout(()=>{d.abort(),fe(l,"TestPingServer: timeout",!1,a)},1e4);fetch(i,{signal:d.signal}).then(b=>{clearTimeout(E),b.ok?fe(l,"TestPingServer: ok",!0,a):fe(l,"TestPingServer: server error",!1,a)}).catch(()=>{clearTimeout(E),fe(l,"TestPingServer: error",!1,a)})}function fe(i,a,l,d,E){try{E&&(E.onload=null,E.onerror=null,E.onabort=null,E.ontimeout=null),d(l)}catch{}}function Bu(){this.g=new Tu}function Uu(i,a,l){const d=l||"";try{To(i,function(E,b){let N=E;f(E)&&(N=wi(E)),a.push(d+b+"="+encodeURIComponent(N))})}catch(E){throw a.push(d+"type="+encodeURIComponent("_badmap")),E}}function bn(i){this.l=i.Ub||null,this.j=i.eb||!1}P(bn,Ei),bn.prototype.g=function(){return new fr(this.l,this.j)},bn.prototype.i=function(i){return function(){return i}}({});function fr(i,a){Et.call(this),this.D=i,this.o=a,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}P(fr,Et),n=fr.prototype,n.open=function(i,a){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=i,this.A=a,this.readyState=1,Sn(this)},n.send=function(i){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const a={headers:this.u,method:this.B,credentials:this.m,cache:void 0};i&&(a.body=i),(this.D||u).fetch(new Request(this.A,a)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,xn(this)),this.readyState=0},n.Sa=function(i){if(this.g&&(this.l=i,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=i.headers,this.readyState=2,Sn(this)),this.g&&(this.readyState=3,Sn(this),this.g)))if(this.responseType==="arraybuffer")i.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof u.ReadableStream<"u"&&"body"in i){if(this.j=i.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Po(this)}else i.text().then(this.Ra.bind(this),this.ga.bind(this))};function Po(i){i.j.read().then(i.Pa.bind(i)).catch(i.ga.bind(i))}n.Pa=function(i){if(this.g){if(this.o&&i.value)this.response.push(i.value);else if(!this.o){var a=i.value?i.value:new Uint8Array(0);(a=this.v.decode(a,{stream:!i.done}))&&(this.response=this.responseText+=a)}i.done?xn(this):Sn(this),this.readyState==3&&Po(this)}},n.Ra=function(i){this.g&&(this.response=this.responseText=i,xn(this))},n.Qa=function(i){this.g&&(this.response=i,xn(this))},n.ga=function(){this.g&&xn(this)};function xn(i){i.readyState=4,i.l=null,i.j=null,i.v=null,Sn(i)}n.setRequestHeader=function(i,a){this.u.append(i,a)},n.getResponseHeader=function(i){return this.h&&this.h.get(i.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const i=[],a=this.h.entries();for(var l=a.next();!l.done;)l=l.value,i.push(l[0]+": "+l[1]),l=a.next();return i.join(`\r
`)};function Sn(i){i.onreadystatechange&&i.onreadystatechange.call(i)}Object.defineProperty(fr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(i){this.m=i?"include":"same-origin"}});function No(i){let a="";return $(i,function(l,d){a+=d,a+=":",a+=l,a+=`\r
`}),a}function Ni(i,a,l){t:{for(d in l){var d=!1;break t}d=!0}d||(l=No(l),typeof i=="string"?l!=null&&encodeURIComponent(String(l)):nt(i,a,l))}function st(i){Et.call(this),this.headers=new Map,this.o=i||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}P(st,Et);var qu=/^https?$/i,zu=["POST","PUT"];n=st.prototype,n.Ha=function(i){this.J=i},n.ea=function(i,a,l,d){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+i);a=a?a.toUpperCase():"GET",this.D=i,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Ai.g(),this.v=this.o?so(this.o):so(Ai),this.g.onreadystatechange=x(this.Ea,this);try{this.B=!0,this.g.open(a,String(i),!0),this.B=!1}catch(b){Do(this,b);return}if(i=l||"",l=new Map(this.headers),d)if(Object.getPrototypeOf(d)===Object.prototype)for(var E in d)l.set(E,d[E]);else if(typeof d.keys=="function"&&typeof d.get=="function")for(const b of d.keys())l.set(b,d.get(b));else throw Error("Unknown input type for opt_headers: "+String(d));d=Array.from(l.keys()).find(b=>b.toLowerCase()=="content-type"),E=u.FormData&&i instanceof u.FormData,!(0<=Array.prototype.indexOf.call(zu,a,void 0))||d||E||l.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[b,N]of l)this.g.setRequestHeader(b,N);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Oo(this),this.u=!0,this.g.send(i),this.u=!1}catch(b){Do(this,b)}};function Do(i,a){i.h=!1,i.g&&(i.j=!0,i.g.abort(),i.j=!1),i.l=a,i.m=5,ko(i),pr(i)}function ko(i){i.A||(i.A=!0,Rt(i,"complete"),Rt(i,"error"))}n.abort=function(i){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=i||7,Rt(this,"complete"),Rt(this,"abort"),pr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),pr(this,!0)),st.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Vo(this):this.bb())},n.bb=function(){Vo(this)};function Vo(i){if(i.h&&typeof c<"u"&&(!i.v[1]||se(i)!=4||i.Z()!=2)){if(i.u&&se(i)==4)eo(i.Ea,0,i);else if(Rt(i,"readystatechange"),se(i)==4){i.h=!1;try{const N=i.Z();t:switch(N){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var a=!0;break t;default:a=!1}var l;if(!(l=a)){var d;if(d=N===0){var E=String(i.D).match(Ao)[1]||null;!E&&u.self&&u.self.location&&(E=u.self.location.protocol.slice(0,-1)),d=!qu.test(E?E.toLowerCase():"")}l=d}if(l)Rt(i,"complete"),Rt(i,"success");else{i.m=6;try{var b=2<se(i)?i.g.statusText:""}catch{b=""}i.l=b+" ["+i.Z()+"]",ko(i)}}finally{pr(i)}}}}function pr(i,a){if(i.g){Oo(i);const l=i.g,d=i.v[0]?()=>{}:null;i.g=null,i.v=null,a||Rt(i,"ready");try{l.onreadystatechange=d}catch{}}}function Oo(i){i.I&&(u.clearTimeout(i.I),i.I=null)}n.isActive=function(){return!!this.g};function se(i){return i.g?i.g.readyState:0}n.Z=function(){try{return 2<se(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(i){if(this.g){var a=this.g.responseText;return i&&a.indexOf(i)==0&&(a=a.substring(i.length)),Iu(a)}};function Mo(i){try{if(!i.g)return null;if("response"in i.g)return i.g.response;switch(i.H){case"":case"text":return i.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in i.g)return i.g.mozResponseArrayBuffer}return null}catch{return null}}function Gu(i){const a={};i=(i.g&&2<=se(i)&&i.g.getAllResponseHeaders()||"").split(`\r
`);for(let d=0;d<i.length;d++){if(O(i[d]))continue;var l=w(i[d]);const E=l[0];if(l=l[1],typeof l!="string")continue;l=l.trim();const b=a[E]||[];a[E]=b,b.push(l)}y(a,function(d){return d.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Rn(i,a,l){return l&&l.internalChannelParams&&l.internalChannelParams[i]||a}function Fo(i){this.Aa=0,this.i=[],this.j=new wn,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Rn("failFast",!1,i),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Rn("baseRetryDelayMs",5e3,i),this.cb=Rn("retryDelaySeedMs",1e4,i),this.Wa=Rn("forwardChannelMaxRetries",2,i),this.wa=Rn("forwardChannelRequestTimeoutMs",2e4,i),this.pa=i&&i.xmlHttpFactory||void 0,this.Xa=i&&i.Tb||void 0,this.Ca=i&&i.useFetchStreams||!1,this.L=void 0,this.J=i&&i.supportsCrossDomainXhr||!1,this.K="",this.h=new _o(i&&i.concurrentRequestLimit),this.Da=new Bu,this.P=i&&i.fastHandshake||!1,this.O=i&&i.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=i&&i.Rb||!1,i&&i.xa&&this.j.xa(),i&&i.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&i&&i.detectBufferingProxy||!1,this.ja=void 0,i&&i.longPollingTimeout&&0<i.longPollingTimeout&&(this.ja=i.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Fo.prototype,n.la=8,n.G=1,n.connect=function(i,a,l,d){Ct(0),this.W=i,this.H=a||{},l&&d!==void 0&&(this.H.OSID=l,this.H.OAID=d),this.F=this.X,this.I=Ho(this,null,this.W),gr(this)};function Di(i){if(Lo(i),i.G==3){var a=i.U++,l=ie(i.I);if(nt(l,"SID",i.K),nt(l,"RID",a),nt(l,"TYPE","terminate"),Cn(i,l),a=new he(i,i.j,a),a.L=2,a.v=dr(ie(l)),l=!1,u.navigator&&u.navigator.sendBeacon)try{l=u.navigator.sendBeacon(a.v.toString(),"")}catch{}!l&&u.Image&&(new Image().src=a.v,l=!0),l||(a.g=Ko(a.j,null),a.g.ea(a.v)),a.F=Date.now(),lr(a)}Go(i)}function mr(i){i.g&&(Vi(i),i.g.cancel(),i.g=null)}function Lo(i){mr(i),i.u&&(u.clearTimeout(i.u),i.u=null),yr(i),i.h.cancel(),i.s&&(typeof i.s=="number"&&u.clearTimeout(i.s),i.s=null)}function gr(i){if(!vo(i.h)&&!i.s){i.s=!0;var a=i.Ga;Bt||zt(),Ot||(Bt(),Ot=!0),K.add(a,i),i.B=0}}function Hu(i,a){return wo(i.h)>=i.h.j-(i.s?1:0)?!1:i.s?(i.i=a.D.concat(i.i),!0):i.G==1||i.G==2||i.B>=(i.Va?0:i.Wa)?!1:(i.s=vn(x(i.Ga,i,a),zo(i,i.B)),i.B++,!0)}n.Ga=function(i){if(this.s)if(this.s=null,this.G==1){if(!i){this.U=Math.floor(1e5*Math.random()),i=this.U++;const E=new he(this,this.j,i);let b=this.o;if(this.S&&(b?(b=p(b),_(b,this.S)):b=this.S),this.m!==null||this.O||(E.H=b,b=null),this.P)t:{for(var a=0,l=0;l<this.i.length;l++){e:{var d=this.i[l];if("__data__"in d.map&&(d=d.map.__data__,typeof d=="string")){d=d.length;break e}d=void 0}if(d===void 0)break;if(a+=d,4096<a){a=l;break t}if(a===4096||l===this.i.length-1){a=l+1;break t}}a=1e3}else a=1e3;a=$o(this,E,a),l=ie(this.I),nt(l,"RID",i),nt(l,"CVER",22),this.D&&nt(l,"X-HTTP-Session-Id",this.D),Cn(this,l),b&&(this.O?a="headers="+encodeURIComponent(String(No(b)))+"&"+a:this.m&&Ni(l,this.m,b)),Pi(this.h,E),this.Ua&&nt(l,"TYPE","init"),this.P?(nt(l,"$req",a),nt(l,"SID","null"),E.T=!0,xi(E,l,null)):xi(E,l,a),this.G=2}}else this.G==3&&(i?jo(this,i):this.i.length==0||vo(this.h)||jo(this))};function jo(i,a){var l;a?l=a.l:l=i.U++;const d=ie(i.I);nt(d,"SID",i.K),nt(d,"RID",l),nt(d,"AID",i.T),Cn(i,d),i.m&&i.o&&Ni(d,i.m,i.o),l=new he(i,i.j,l,i.B+1),i.m===null&&(l.H=i.o),a&&(i.i=a.D.concat(i.i)),a=$o(i,l,1e3),l.I=Math.round(.5*i.wa)+Math.round(.5*i.wa*Math.random()),Pi(i.h,l),xi(l,d,a)}function Cn(i,a){i.H&&$(i.H,function(l,d){nt(a,d,l)}),i.l&&To({},function(l,d){nt(a,d,l)})}function $o(i,a,l){l=Math.min(i.i.length,l);var d=i.l?x(i.l.Na,i.l,i):null;t:{var E=i.i;let b=-1;for(;;){const N=["count="+l];b==-1?0<l?(b=E[0].g,N.push("ofs="+b)):b=0:N.push("ofs="+b);let Z=!0;for(let gt=0;gt<l;gt++){let X=E[gt].g;const It=E[gt].map;if(X-=b,0>X)b=Math.max(0,E[gt].g-100),Z=!1;else try{Uu(It,N,"req"+X+"_")}catch{d&&d(It)}}if(Z){d=N.join("&");break t}}}return i=i.i.splice(0,l),a.D=i,d}function Bo(i){if(!i.g&&!i.u){i.Y=1;var a=i.Fa;Bt||zt(),Ot||(Bt(),Ot=!0),K.add(a,i),i.v=0}}function ki(i){return i.g||i.u||3<=i.v?!1:(i.Y++,i.u=vn(x(i.Fa,i),zo(i,i.v)),i.v++,!0)}n.Fa=function(){if(this.u=null,Uo(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var i=2*this.R;this.j.info("BP detection timer enabled: "+i),this.A=vn(x(this.ab,this),i)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Ct(10),mr(this),Uo(this))};function Vi(i){i.A!=null&&(u.clearTimeout(i.A),i.A=null)}function Uo(i){i.g=new he(i,i.j,"rpc",i.Y),i.m===null&&(i.g.H=i.o),i.g.O=0;var a=ie(i.qa);nt(a,"RID","rpc"),nt(a,"SID",i.K),nt(a,"AID",i.T),nt(a,"CI",i.F?"0":"1"),!i.F&&i.ja&&nt(a,"TO",i.ja),nt(a,"TYPE","xmlhttp"),Cn(i,a),i.m&&i.o&&Ni(a,i.m,i.o),i.L&&(i.g.I=i.L);var l=i.g;i=i.ia,l.L=1,l.v=dr(ie(a)),l.m=null,l.P=!0,mo(l,i)}n.Za=function(){this.C!=null&&(this.C=null,mr(this),ki(this),Ct(19))};function yr(i){i.C!=null&&(u.clearTimeout(i.C),i.C=null)}function qo(i,a){var l=null;if(i.g==a){yr(i),Vi(i),i.g=null;var d=2}else if(Ci(i.h,a))l=a.D,Eo(i.h,a),d=1;else return;if(i.G!=0){if(a.o)if(d==1){l=a.m?a.m.length:0,a=Date.now()-a.F;var E=i.B;d=or(),Rt(d,new uo(d,l)),gr(i)}else Bo(i);else if(E=a.s,E==3||E==0&&0<a.X||!(d==1&&Hu(i,a)||d==2&&ki(i)))switch(l&&0<l.length&&(a=i.h,a.i=a.i.concat(l)),E){case 1:Se(i,5);break;case 4:Se(i,10);break;case 3:Se(i,6);break;default:Se(i,2)}}}function zo(i,a){let l=i.Ta+Math.floor(Math.random()*i.cb);return i.isActive()||(l*=2),l*a}function Se(i,a){if(i.j.info("Error code "+a),a==2){var l=x(i.fb,i),d=i.Xa;const E=!d;d=new xe(d||"//www.google.com/images/cleardot.gif"),u.location&&u.location.protocol=="http"||ur(d,"https"),dr(d),E?ju(d.toString(),l):$u(d.toString(),l)}else Ct(2);i.G=0,i.l&&i.l.sa(a),Go(i),Lo(i)}n.fb=function(i){i?(this.j.info("Successfully pinged google.com"),Ct(2)):(this.j.info("Failed to ping google.com"),Ct(1))};function Go(i){if(i.G=0,i.ka=[],i.l){const a=Io(i.h);(a.length!=0||i.i.length!=0)&&(k(i.ka,a),k(i.ka,i.i),i.h.i.length=0,D(i.i),i.i.length=0),i.l.ra()}}function Ho(i,a,l){var d=l instanceof xe?ie(l):new xe(l);if(d.g!="")a&&(d.g=a+"."+d.g),hr(d,d.s);else{var E=u.location;d=E.protocol,a=a?a+"."+E.hostname:E.hostname,E=+E.port;var b=new xe(null);d&&ur(b,d),a&&(b.g=a),E&&hr(b,E),l&&(b.l=l),d=b}return l=i.D,a=i.ya,l&&a&&nt(d,l,a),nt(d,"VER",i.la),Cn(i,d),d}function Ko(i,a,l){if(a&&!i.J)throw Error("Can't create secondary domain capable XhrIo object.");return a=i.Ca&&!i.pa?new st(new bn({eb:l})):new st(i.pa),a.Ha(i.J),a}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Wo(){}n=Wo.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function _r(){}_r.prototype.g=function(i,a){return new Ft(i,a)};function Ft(i,a){Et.call(this),this.g=new Fo(a),this.l=i,this.h=a&&a.messageUrlParams||null,i=a&&a.messageHeaders||null,a&&a.clientProtocolHeaderRequired&&(i?i["X-Client-Protocol"]="webchannel":i={"X-Client-Protocol":"webchannel"}),this.g.o=i,i=a&&a.initMessageHeaders||null,a&&a.messageContentType&&(i?i["X-WebChannel-Content-Type"]=a.messageContentType:i={"X-WebChannel-Content-Type":a.messageContentType}),a&&a.va&&(i?i["X-WebChannel-Client-Profile"]=a.va:i={"X-WebChannel-Client-Profile":a.va}),this.g.S=i,(i=a&&a.Sb)&&!O(i)&&(this.g.m=i),this.v=a&&a.supportsCrossDomainXhr||!1,this.u=a&&a.sendRawJson||!1,(a=a&&a.httpSessionIdParam)&&!O(a)&&(this.g.D=a,i=this.h,i!==null&&a in i&&(i=this.h,a in i&&delete i[a])),this.j=new Ke(this)}P(Ft,Et),Ft.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Ft.prototype.close=function(){Di(this.g)},Ft.prototype.o=function(i){var a=this.g;if(typeof i=="string"){var l={};l.__data__=i,i=l}else this.u&&(l={},l.__data__=wi(i),i=l);a.i.push(new Cu(a.Ya++,i)),a.G==3&&gr(a)},Ft.prototype.N=function(){this.g.l=null,delete this.j,Di(this.g),delete this.g,Ft.aa.N.call(this)};function Qo(i){Ii.call(this),i.__headers__&&(this.headers=i.__headers__,this.statusCode=i.__status__,delete i.__headers__,delete i.__status__);var a=i.__sm__;if(a){t:{for(const l in a){i=l;break t}i=void 0}(this.i=i)&&(i=this.i,a=a!==null&&i in a?a[i]:void 0),this.data=a}else this.data=i}P(Qo,Ii);function Xo(){Ti.call(this),this.status=1}P(Xo,Ti);function Ke(i){this.g=i}P(Ke,Wo),Ke.prototype.ua=function(){Rt(this.g,"a")},Ke.prototype.ta=function(i){Rt(this.g,new Qo(i))},Ke.prototype.sa=function(i){Rt(this.g,new Xo)},Ke.prototype.ra=function(){Rt(this.g,"b")},_r.prototype.createWebChannel=_r.prototype.g,Ft.prototype.send=Ft.prototype.o,Ft.prototype.open=Ft.prototype.m,Ft.prototype.close=Ft.prototype.close,Gc=function(){return new _r},zc=function(){return or()},qc=Ae,is={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ar.NO_ERROR=0,ar.TIMEOUT=8,ar.HTTP_ERROR=6,Sr=ar,ho.COMPLETE="complete",Uc=ho,oo.EventType=yn,yn.OPEN="a",yn.CLOSE="b",yn.ERROR="c",yn.MESSAGE="d",Et.prototype.listen=Et.prototype.K,Dn=oo,Bc=bn,st.prototype.listenOnce=st.prototype.L,st.prototype.getLastError=st.prototype.Ka,st.prototype.getLastErrorCode=st.prototype.Ba,st.prototype.getStatus=st.prototype.Z,st.prototype.getResponseJson=st.prototype.Oa,st.prototype.getResponseText=st.prototype.oa,st.prototype.send=st.prototype.ea,st.prototype.setWithCredentials=st.prototype.Ha,$c=st}).apply(typeof wr<"u"?wr:typeof self<"u"?self:typeof window<"u"?window:{});const ya="@firebase/firestore";/**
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
 */class bt{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}}bt.UNAUTHENTICATED=new bt(null),bt.GOOGLE_CREDENTIALS=new bt("google-credentials-uid"),bt.FIRST_PARTY=new bt("first-party-uid"),bt.MOCK_USER=new bt("mock-user");/**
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
 */let un="10.13.2";/**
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
 */const je=new Es("@firebase/firestore");function Pn(){return je.logLevel}function V(n,...t){if(je.logLevel<=Q.DEBUG){const e=t.map(Rs);je.debug(`Firestore (${un}): ${n}`,...e)}}function $e(n,...t){if(je.logLevel<=Q.ERROR){const e=t.map(Rs);je.error(`Firestore (${un}): ${n}`,...e)}}function $r(n,...t){if(je.logLevel<=Q.WARN){const e=t.map(Rs);je.warn(`Firestore (${un}): ${n}`,...e)}}function Rs(n){if(typeof n=="string")return n;try{/**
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
 */function H(n="Unexpected state"){const t=`FIRESTORE (${un}) INTERNAL ASSERTION FAILED: `+n;throw $e(t),new Error(t)}function ht(n,t){n||H()}function et(n,t){return n}/**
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
 */const C={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class F extends Ie{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Hc{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}}class Yf{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable(()=>e(bt.UNAUTHENTICATED))}shutdown(){}}class Jf{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,e){this.changeListener=e,t.enqueueRetryable(()=>e(this.token.user))}shutdown(){this.changeListener=null}}class Zf{constructor(t){this.t=t,this.currentUser=bt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,e){let r=this.i;const s=h=>this.i!==r?(r=this.i,e(h)):Promise.resolve();let o=new De;this.o=()=>{this.i++,this.currentUser=this.u(),o.resolve(),o=new De,t.enqueueRetryable(()=>s(this.currentUser))};const c=()=>{const h=o;t.enqueueRetryable(async()=>{await h.promise,await s(this.currentUser)})},u=h=>{V("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=h,this.auth.addAuthTokenListener(this.o),c()};this.t.onInit(h=>u(h)),setTimeout(()=>{if(!this.auth){const h=this.t.getImmediate({optional:!0});h?u(h):(V("FirebaseAuthCredentialsProvider","Auth not yet detected"),o.resolve(),o=new De)}},0),c()}getToken(){const t=this.i,e=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(e).then(r=>this.i!==t?(V("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ht(typeof r.accessToken=="string"),new Hc(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.auth.removeAuthTokenListener(this.o)}u(){const t=this.auth&&this.auth.getUid();return ht(t===null||typeof t=="string"),new bt(t)}}class tp{constructor(t,e,r){this.l=t,this.h=e,this.P=r,this.type="FirstParty",this.user=bt.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const t=this.T();return t&&this.I.set("Authorization",t),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class ep{constructor(t,e,r){this.l=t,this.h=e,this.P=r}getToken(){return Promise.resolve(new tp(this.l,this.h,this.P))}start(t,e){t.enqueueRetryable(()=>e(bt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class np{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class rp{constructor(t){this.A=t,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(t,e){const r=o=>{o.error!=null&&V("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${o.error.message}`);const c=o.token!==this.R;return this.R=o.token,V("FirebaseAppCheckTokenProvider",`Received ${c?"new":"existing"} token.`),c?e(o.token):Promise.resolve()};this.o=o=>{t.enqueueRetryable(()=>r(o))};const s=o=>{V("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=o,this.appCheck.addTokenListener(this.o)};this.A.onInit(o=>s(o)),setTimeout(()=>{if(!this.appCheck){const o=this.A.getImmediate({optional:!0});o?s(o):V("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then(e=>e?(ht(typeof e.token=="string"),this.R=e.token,new np(e.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.appCheck.removeTokenListener(this.o)}}/**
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
 */function ip(n){const t=typeof self<"u"&&(self.crypto||self.msCrypto),e=new Uint8Array(n);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let r=0;r<n;r++)e[r]=Math.floor(256*Math.random());return e}/**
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
 */class Kc{static newId(){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=Math.floor(256/t.length)*t.length;let r="";for(;r.length<20;){const s=ip(40);for(let o=0;o<s.length;++o)r.length<20&&s[o]<e&&(r+=t.charAt(s[o]%t.length))}return r}}function tt(n,t){return n<t?-1:n>t?1:0}function Ze(n,t,e){return n.length===t.length&&n.every((r,s)=>e(r,t[s]))}/**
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
 */class mt{constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new F(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new F(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<-62135596800)throw new F(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new F(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}static now(){return mt.fromMillis(Date.now())}static fromDate(t){return mt.fromMillis(t.getTime())}static fromMillis(t){const e=Math.floor(t/1e3),r=Math.floor(1e6*(t-1e3*e));return new mt(e,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(t){return this.seconds===t.seconds?tt(this.nanoseconds,t.nanoseconds):tt(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const t=this.seconds- -62135596800;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class it{constructor(t){this.timestamp=t}static fromTimestamp(t){return new it(t)}static min(){return new it(new mt(0,0))}static max(){return new it(new mt(253402300799,999999999))}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class Un{constructor(t,e,r){e===void 0?e=0:e>t.length&&H(),r===void 0?r=t.length-e:r>t.length-e&&H(),this.segments=t,this.offset=e,this.len=r}get length(){return this.len}isEqual(t){return Un.comparator(this,t)===0}child(t){const e=this.segments.slice(this.offset,this.limit());return t instanceof Un?t.forEach(r=>{e.push(r)}):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,r=this.limit();e<r;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){const r=Math.min(t.length,e.length);for(let s=0;s<r;s++){const o=t.get(s),c=e.get(s);if(o<c)return-1;if(o>c)return 1}return t.length<e.length?-1:t.length>e.length?1:0}}class ot extends Un{construct(t,e,r){return new ot(t,e,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){const e=[];for(const r of t){if(r.indexOf("//")>=0)throw new F(C.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);e.push(...r.split("/").filter(s=>s.length>0))}return new ot(e)}static emptyPath(){return new ot([])}}const sp=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class vt extends Un{construct(t,e,r){return new vt(t,e,r)}static isValidIdentifier(t){return sp.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),vt.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new vt(["__name__"])}static fromServerFormat(t){const e=[];let r="",s=0;const o=()=>{if(r.length===0)throw new F(C.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);e.push(r),r=""};let c=!1;for(;s<t.length;){const u=t[s];if(u==="\\"){if(s+1===t.length)throw new F(C.INVALID_ARGUMENT,"Path has trailing escape character: "+t);const h=t[s+1];if(h!=="\\"&&h!=="."&&h!=="`")throw new F(C.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);r+=h,s+=2}else u==="`"?(c=!c,s++):u!=="."||c?(r+=u,s++):(o(),s++)}if(o(),c)throw new F(C.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new vt(e)}static emptyPath(){return new vt([])}}/**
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
 */class G{constructor(t){this.path=t}static fromPath(t){return new G(ot.fromString(t))}static fromName(t){return new G(ot.fromString(t).popFirst(5))}static empty(){return new G(ot.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&ot.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return ot.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new G(new ot(t.slice()))}}function op(n,t){const e=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=it.fromTimestamp(r===1e9?new mt(e+1,0):new mt(e,r));return new ve(s,G.empty(),t)}function ap(n){return new ve(n.readTime,n.key,-1)}class ve{constructor(t,e,r){this.readTime=t,this.documentKey=e,this.largestBatchId=r}static min(){return new ve(it.min(),G.empty(),-1)}static max(){return new ve(it.max(),G.empty(),-1)}}function cp(n,t){let e=n.readTime.compareTo(t.readTime);return e!==0?e:(e=G.comparator(n.documentKey,t.documentKey),e!==0?e:tt(n.largestBatchId,t.largestBatchId))}/**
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
 */const lp="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class up{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(t=>t())}}/**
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
 */async function Wc(n){if(n.code!==C.FAILED_PRECONDITION||n.message!==lp)throw n;V("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class R{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t(e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)},e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)})}catch(t){return this.next(void 0,t)}next(t,e){return this.callbackAttached&&H(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(e,this.error):this.wrapSuccess(t,this.result):new R((r,s)=>{this.nextCallback=o=>{this.wrapSuccess(t,o).next(r,s)},this.catchCallback=o=>{this.wrapFailure(e,o).next(r,s)}})}toPromise(){return new Promise((t,e)=>{this.next(t,e)})}wrapUserFunction(t){try{const e=t();return e instanceof R?e:R.resolve(e)}catch(e){return R.reject(e)}}wrapSuccess(t,e){return t?this.wrapUserFunction(()=>t(e)):R.resolve(e)}wrapFailure(t,e){return t?this.wrapUserFunction(()=>t(e)):R.reject(e)}static resolve(t){return new R((e,r)=>{e(t)})}static reject(t){return new R((e,r)=>{r(t)})}static waitFor(t){return new R((e,r)=>{let s=0,o=0,c=!1;t.forEach(u=>{++s,u.next(()=>{++o,c&&o===s&&e()},h=>r(h))}),c=!0,o===s&&e()})}static or(t){let e=R.resolve(!1);for(const r of t)e=e.next(s=>s?R.resolve(s):r());return e}static forEach(t,e){const r=[];return t.forEach((s,o)=>{r.push(e.call(this,s,o))}),this.waitFor(r)}static mapArray(t,e){return new R((r,s)=>{const o=t.length,c=new Array(o);let u=0;for(let h=0;h<o;h++){const f=h;e(t[f]).next(v=>{c[f]=v,++u,u===o&&r(c)},v=>s(v))}})}static doWhile(t,e){return new R((r,s)=>{const o=()=>{t()===!0?e().next(()=>{o()},s):r()};o()})}}function hp(n){const t=n.match(/Android ([\d.]+)/i),e=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(e)}function ei(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class Qc{constructor(t,e){this.previousValue=t,e&&(e.sequenceNumberHandler=r=>this.ie(r),this.se=r=>e.writeSequenceNumber(r))}ie(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){const t=++this.previousValue;return this.se&&this.se(t),t}}Qc.oe=-1;function Cs(n){return n==null}function Br(n){return n===0&&1/n==-1/0}function dp(n){return typeof n=="number"&&Number.isInteger(n)&&!Br(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */function _a(n){let t=0;for(const e in n)Object.prototype.hasOwnProperty.call(n,e)&&t++;return t}function Zn(n,t){for(const e in n)Object.prototype.hasOwnProperty.call(n,e)&&t(e,n[e])}function Xc(n){for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t))return!1;return!0}/**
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
 */class Vt{constructor(t,e){this.comparator=t,this.root=e||yt.EMPTY}insert(t,e){return new Vt(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,yt.BLACK,null,null))}remove(t){return new Vt(this.comparator,this.root.remove(t,this.comparator).copy(null,null,yt.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){const r=this.comparator(t,e.key);if(r===0)return e.value;r<0?e=e.left:r>0&&(e=e.right)}return null}indexOf(t){let e=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(t,r.key);if(s===0)return e+r.left.size;s<0?r=r.left:(e+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((e,r)=>(t(e,r),!1))}toString(){const t=[];return this.inorderTraversal((e,r)=>(t.push(`${e}:${r}`),!1)),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new Er(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new Er(this.root,t,this.comparator,!1)}getReverseIterator(){return new Er(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new Er(this.root,t,this.comparator,!0)}}class Er{constructor(t,e,r,s){this.isReverse=s,this.nodeStack=[];let o=1;for(;!t.isEmpty();)if(o=e?r(t.key,e):1,e&&s&&(o*=-1),o<0)t=this.isReverse?t.left:t.right;else{if(o===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop();const e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}}class yt{constructor(t,e,r,s,o){this.key=t,this.value=e,this.color=r??yt.RED,this.left=s??yt.EMPTY,this.right=o??yt.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,r,s,o){return new yt(t??this.key,e??this.value,r??this.color,s??this.left,o??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,r){let s=this;const o=r(t,s.key);return s=o<0?s.copy(null,null,null,s.left.insert(t,e,r),null):o===0?s.copy(null,e,null,null,null):s.copy(null,null,null,null,s.right.insert(t,e,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return yt.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let r,s=this;if(e(t,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(t,e),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),e(t,s.key)===0){if(s.right.isEmpty())return yt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(t,e))}return s.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){const t=this.copy(null,null,yt.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){const t=this.copy(null,null,yt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){const t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){const t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw H();const t=this.left.check();if(t!==this.right.check())throw H();return t+(this.isRed()?0:1)}}yt.EMPTY=null,yt.RED=!0,yt.BLACK=!1;yt.EMPTY=new class{constructor(){this.size=0}get key(){throw H()}get value(){throw H()}get color(){throw H()}get left(){throw H()}get right(){throw H()}copy(t,e,r,s,o){return this}insert(t,e,r){return new yt(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class St{constructor(t){this.comparator=t,this.data=new Vt(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((e,r)=>(t(e),!1))}forEachInRange(t,e){const r=this.data.getIteratorFrom(t[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,t[1])>=0)return;e(s.key)}}forEachWhile(t,e){let r;for(r=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();r.hasNext();)if(!t(r.getNext().key))return}firstAfterOrEqual(t){const e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new va(this.data.getIterator())}getIteratorFrom(t){return new va(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach(r=>{e=e.add(r)}),e}isEqual(t){if(!(t instanceof St)||this.size!==t.size)return!1;const e=this.data.getIterator(),r=t.data.getIterator();for(;e.hasNext();){const s=e.getNext().key,o=r.getNext().key;if(this.comparator(s,o)!==0)return!1}return!0}toArray(){const t=[];return this.forEach(e=>{t.push(e)}),t}toString(){const t=[];return this.forEach(e=>t.push(e)),"SortedSet("+t.toString()+")"}copy(t){const e=new St(this.comparator);return e.data=t,e}}class va{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Xt{constructor(t){this.fields=t,t.sort(vt.comparator)}static empty(){return new Xt([])}unionWith(t){let e=new St(vt.comparator);for(const r of this.fields)e=e.add(r);for(const r of t)e=e.add(r);return new Xt(e.toArray())}covers(t){for(const e of this.fields)if(e.isPrefixOf(t))return!0;return!1}isEqual(t){return Ze(this.fields,t.fields,(e,r)=>e.isEqual(r))}}/**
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
 */class fp extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class ee{constructor(t){this.binaryString=t}static fromBase64String(t){const e=function(s){try{return atob(s)}catch(o){throw typeof DOMException<"u"&&o instanceof DOMException?new fp("Invalid base64 string: "+o):o}}(t);return new ee(e)}static fromUint8Array(t){const e=function(s){let o="";for(let c=0;c<s.length;++c)o+=String.fromCharCode(s[c]);return o}(t);return new ee(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(e){return btoa(e)}(this.binaryString)}toUint8Array(){return function(e){const r=new Uint8Array(e.length);for(let s=0;s<e.length;s++)r[s]=e.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return tt(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}}ee.EMPTY_BYTE_STRING=new ee("");const pp=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Be(n){if(ht(!!n),typeof n=="string"){let t=0;const e=pp.exec(n);if(ht(!!e),e[1]){let s=e[1];s=(s+"000000000").substr(0,9),t=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:t}}return{seconds:_t(n.seconds),nanos:_t(n.nanos)}}function _t(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function qn(n){return typeof n=="string"?ee.fromBase64String(n):ee.fromUint8Array(n)}/**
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
 */function Ps(n){var t,e;return((e=(((t=n==null?void 0:n.mapValue)===null||t===void 0?void 0:t.fields)||{}).__type__)===null||e===void 0?void 0:e.stringValue)==="server_timestamp"}function Yc(n){const t=n.mapValue.fields.__previous_value__;return Ps(t)?Yc(t):t}function Ur(n){const t=Be(n.mapValue.fields.__local_write_time__.timestampValue);return new mt(t.seconds,t.nanos)}/**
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
 */class mp{constructor(t,e,r,s,o,c,u,h,f){this.databaseId=t,this.appId=e,this.persistenceKey=r,this.host=s,this.ssl=o,this.forceLongPolling=c,this.autoDetectLongPolling=u,this.longPollingOptions=h,this.useFetchStreams=f}}class qr{constructor(t,e){this.projectId=t,this.database=e||"(default)"}static empty(){return new qr("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(t){return t instanceof qr&&t.projectId===this.projectId&&t.database===this.database}}/**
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
 */const Ir={mapValue:{fields:{__type__:{stringValue:"__max__"}}}};function tn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Ps(n)?4:yp(n)?9007199254740991:gp(n)?10:11:H()}function ne(n,t){if(n===t)return!0;const e=tn(n);if(e!==tn(t))return!1;switch(e){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===t.booleanValue;case 4:return Ur(n).isEqual(Ur(t));case 3:return function(s,o){if(typeof s.timestampValue=="string"&&typeof o.timestampValue=="string"&&s.timestampValue.length===o.timestampValue.length)return s.timestampValue===o.timestampValue;const c=Be(s.timestampValue),u=Be(o.timestampValue);return c.seconds===u.seconds&&c.nanos===u.nanos}(n,t);case 5:return n.stringValue===t.stringValue;case 6:return function(s,o){return qn(s.bytesValue).isEqual(qn(o.bytesValue))}(n,t);case 7:return n.referenceValue===t.referenceValue;case 8:return function(s,o){return _t(s.geoPointValue.latitude)===_t(o.geoPointValue.latitude)&&_t(s.geoPointValue.longitude)===_t(o.geoPointValue.longitude)}(n,t);case 2:return function(s,o){if("integerValue"in s&&"integerValue"in o)return _t(s.integerValue)===_t(o.integerValue);if("doubleValue"in s&&"doubleValue"in o){const c=_t(s.doubleValue),u=_t(o.doubleValue);return c===u?Br(c)===Br(u):isNaN(c)&&isNaN(u)}return!1}(n,t);case 9:return Ze(n.arrayValue.values||[],t.arrayValue.values||[],ne);case 10:case 11:return function(s,o){const c=s.mapValue.fields||{},u=o.mapValue.fields||{};if(_a(c)!==_a(u))return!1;for(const h in c)if(c.hasOwnProperty(h)&&(u[h]===void 0||!ne(c[h],u[h])))return!1;return!0}(n,t);default:return H()}}function zn(n,t){return(n.values||[]).find(e=>ne(e,t))!==void 0}function en(n,t){if(n===t)return 0;const e=tn(n),r=tn(t);if(e!==r)return tt(e,r);switch(e){case 0:case 9007199254740991:return 0;case 1:return tt(n.booleanValue,t.booleanValue);case 2:return function(o,c){const u=_t(o.integerValue||o.doubleValue),h=_t(c.integerValue||c.doubleValue);return u<h?-1:u>h?1:u===h?0:isNaN(u)?isNaN(h)?0:-1:1}(n,t);case 3:return wa(n.timestampValue,t.timestampValue);case 4:return wa(Ur(n),Ur(t));case 5:return tt(n.stringValue,t.stringValue);case 6:return function(o,c){const u=qn(o),h=qn(c);return u.compareTo(h)}(n.bytesValue,t.bytesValue);case 7:return function(o,c){const u=o.split("/"),h=c.split("/");for(let f=0;f<u.length&&f<h.length;f++){const v=tt(u[f],h[f]);if(v!==0)return v}return tt(u.length,h.length)}(n.referenceValue,t.referenceValue);case 8:return function(o,c){const u=tt(_t(o.latitude),_t(c.latitude));return u!==0?u:tt(_t(o.longitude),_t(c.longitude))}(n.geoPointValue,t.geoPointValue);case 9:return Ea(n.arrayValue,t.arrayValue);case 10:return function(o,c){var u,h,f,v;const T=o.fields||{},x=c.fields||{},S=(u=T.value)===null||u===void 0?void 0:u.arrayValue,P=(h=x.value)===null||h===void 0?void 0:h.arrayValue,D=tt(((f=S==null?void 0:S.values)===null||f===void 0?void 0:f.length)||0,((v=P==null?void 0:P.values)===null||v===void 0?void 0:v.length)||0);return D!==0?D:Ea(S,P)}(n.mapValue,t.mapValue);case 11:return function(o,c){if(o===Ir.mapValue&&c===Ir.mapValue)return 0;if(o===Ir.mapValue)return 1;if(c===Ir.mapValue)return-1;const u=o.fields||{},h=Object.keys(u),f=c.fields||{},v=Object.keys(f);h.sort(),v.sort();for(let T=0;T<h.length&&T<v.length;++T){const x=tt(h[T],v[T]);if(x!==0)return x;const S=en(u[h[T]],f[v[T]]);if(S!==0)return S}return tt(h.length,v.length)}(n.mapValue,t.mapValue);default:throw H()}}function wa(n,t){if(typeof n=="string"&&typeof t=="string"&&n.length===t.length)return tt(n,t);const e=Be(n),r=Be(t),s=tt(e.seconds,r.seconds);return s!==0?s:tt(e.nanos,r.nanos)}function Ea(n,t){const e=n.values||[],r=t.values||[];for(let s=0;s<e.length&&s<r.length;++s){const o=en(e[s],r[s]);if(o)return o}return tt(e.length,r.length)}function nn(n){return ss(n)}function ss(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(e){const r=Be(e);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(e){return qn(e).toBase64()}(n.bytesValue):"referenceValue"in n?function(e){return G.fromName(e).toString()}(n.referenceValue):"geoPointValue"in n?function(e){return`geo(${e.latitude},${e.longitude})`}(n.geoPointValue):"arrayValue"in n?function(e){let r="[",s=!0;for(const o of e.values||[])s?s=!1:r+=",",r+=ss(o);return r+"]"}(n.arrayValue):"mapValue"in n?function(e){const r=Object.keys(e.fields||{}).sort();let s="{",o=!0;for(const c of r)o?o=!1:s+=",",s+=`${c}:${ss(e.fields[c])}`;return s+"}"}(n.mapValue):H()}function os(n){return!!n&&"integerValue"in n}function Ns(n){return!!n&&"arrayValue"in n}function Rr(n){return!!n&&"mapValue"in n}function gp(n){var t,e;return((e=(((t=n==null?void 0:n.mapValue)===null||t===void 0?void 0:t.fields)||{}).__type__)===null||e===void 0?void 0:e.stringValue)==="__vector__"}function On(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const t={mapValue:{fields:{}}};return Zn(n.mapValue.fields,(e,r)=>t.mapValue.fields[e]=On(r)),t}if(n.arrayValue){const t={arrayValue:{values:[]}};for(let e=0;e<(n.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=On(n.arrayValue.values[e]);return t}return Object.assign({},n)}function yp(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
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
 */class Qt{constructor(t){this.value=t}static empty(){return new Qt({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let r=0;r<t.length-1;++r)if(e=(e.mapValue.fields||{})[t.get(r)],!Rr(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=On(e)}setAll(t){let e=vt.emptyPath(),r={},s=[];t.forEach((c,u)=>{if(!e.isImmediateParentOf(u)){const h=this.getFieldsMap(e);this.applyChanges(h,r,s),r={},s=[],e=u.popLast()}c?r[u.lastSegment()]=On(c):s.push(u.lastSegment())});const o=this.getFieldsMap(e);this.applyChanges(o,r,s)}delete(t){const e=this.field(t.popLast());Rr(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return ne(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let r=0;r<t.length;++r){let s=e.mapValue.fields[t.get(r)];Rr(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},e.mapValue.fields[t.get(r)]=s),e=s}return e.mapValue.fields}applyChanges(t,e,r){Zn(e,(s,o)=>t[s]=o);for(const s of r)delete t[s]}clone(){return new Qt(On(this.value))}}function Jc(n){const t=[];return Zn(n.fields,(e,r)=>{const s=new vt([e]);if(Rr(r)){const o=Jc(r.mapValue).fields;if(o.length===0)t.push(s);else for(const c of o)t.push(s.child(c))}else t.push(s)}),new Xt(t)}/**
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
 */class Wt{constructor(t,e,r,s,o,c,u){this.key=t,this.documentType=e,this.version=r,this.readTime=s,this.createTime=o,this.data=c,this.documentState=u}static newInvalidDocument(t){return new Wt(t,0,it.min(),it.min(),it.min(),Qt.empty(),0)}static newFoundDocument(t,e,r,s){return new Wt(t,1,e,it.min(),r,s,0)}static newNoDocument(t,e){return new Wt(t,2,e,it.min(),it.min(),Qt.empty(),0)}static newUnknownDocument(t,e){return new Wt(t,3,e,it.min(),it.min(),Qt.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(it.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=Qt.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=Qt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=it.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof Wt&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new Wt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class zr{constructor(t,e){this.position=t,this.inclusive=e}}function Ia(n,t,e){let r=0;for(let s=0;s<n.position.length;s++){const o=t[s],c=n.position[s];if(o.field.isKeyField()?r=G.comparator(G.fromName(c.referenceValue),e.key):r=en(c,e.data.field(o.field)),o.dir==="desc"&&(r*=-1),r!==0)break}return r}function Ta(n,t){if(n===null)return t===null;if(t===null||n.inclusive!==t.inclusive||n.position.length!==t.position.length)return!1;for(let e=0;e<n.position.length;e++)if(!ne(n.position[e],t.position[e]))return!1;return!0}/**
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
 */class Gr{constructor(t,e="asc"){this.field=t,this.dir=e}}function _p(n,t){return n.dir===t.dir&&n.field.isEqual(t.field)}/**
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
 */class Zc{}class pt extends Zc{constructor(t,e,r){super(),this.field=t,this.op=e,this.value=r}static create(t,e,r){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,r):new wp(t,e,r):e==="array-contains"?new Tp(t,r):e==="in"?new Ap(t,r):e==="not-in"?new bp(t,r):e==="array-contains-any"?new xp(t,r):new pt(t,e,r)}static createKeyFieldInFilter(t,e,r){return e==="in"?new Ep(t,r):new Ip(t,r)}matches(t){const e=t.data.field(this.field);return this.op==="!="?e!==null&&this.matchesComparison(en(e,this.value)):e!==null&&tn(this.value)===tn(e)&&this.matchesComparison(en(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return H()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class we extends Zc{constructor(t,e){super(),this.filters=t,this.op=e,this.ae=null}static create(t,e){return new we(t,e)}matches(t){return tl(this)?this.filters.find(e=>!e.matches(t))===void 0:this.filters.find(e=>e.matches(t))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((t,e)=>t.concat(e.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function tl(n){return n.op==="and"}function el(n){return vp(n)&&tl(n)}function vp(n){for(const t of n.filters)if(t instanceof we)return!1;return!0}function as(n){if(n instanceof pt)return n.field.canonicalString()+n.op.toString()+nn(n.value);if(el(n))return n.filters.map(t=>as(t)).join(",");{const t=n.filters.map(e=>as(e)).join(",");return`${n.op}(${t})`}}function nl(n,t){return n instanceof pt?function(r,s){return s instanceof pt&&r.op===s.op&&r.field.isEqual(s.field)&&ne(r.value,s.value)}(n,t):n instanceof we?function(r,s){return s instanceof we&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((o,c,u)=>o&&nl(c,s.filters[u]),!0):!1}(n,t):void H()}function rl(n){return n instanceof pt?function(e){return`${e.field.canonicalString()} ${e.op} ${nn(e.value)}`}(n):n instanceof we?function(e){return e.op.toString()+" {"+e.getFilters().map(rl).join(" ,")+"}"}(n):"Filter"}class wp extends pt{constructor(t,e,r){super(t,e,r),this.key=G.fromName(r.referenceValue)}matches(t){const e=G.comparator(t.key,this.key);return this.matchesComparison(e)}}class Ep extends pt{constructor(t,e){super(t,"in",e),this.keys=il("in",e)}matches(t){return this.keys.some(e=>e.isEqual(t.key))}}class Ip extends pt{constructor(t,e){super(t,"not-in",e),this.keys=il("not-in",e)}matches(t){return!this.keys.some(e=>e.isEqual(t.key))}}function il(n,t){var e;return(((e=t.arrayValue)===null||e===void 0?void 0:e.values)||[]).map(r=>G.fromName(r.referenceValue))}class Tp extends pt{constructor(t,e){super(t,"array-contains",e)}matches(t){const e=t.data.field(this.field);return Ns(e)&&zn(e.arrayValue,this.value)}}class Ap extends pt{constructor(t,e){super(t,"in",e)}matches(t){const e=t.data.field(this.field);return e!==null&&zn(this.value.arrayValue,e)}}class bp extends pt{constructor(t,e){super(t,"not-in",e)}matches(t){if(zn(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const e=t.data.field(this.field);return e!==null&&!zn(this.value.arrayValue,e)}}class xp extends pt{constructor(t,e){super(t,"array-contains-any",e)}matches(t){const e=t.data.field(this.field);return!(!Ns(e)||!e.arrayValue.values)&&e.arrayValue.values.some(r=>zn(this.value.arrayValue,r))}}/**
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
 */class Sp{constructor(t,e=null,r=[],s=[],o=null,c=null,u=null){this.path=t,this.collectionGroup=e,this.orderBy=r,this.filters=s,this.limit=o,this.startAt=c,this.endAt=u,this.ue=null}}function Aa(n,t=null,e=[],r=[],s=null,o=null,c=null){return new Sp(n,t,e,r,s,o,c)}function Ds(n){const t=et(n);if(t.ue===null){let e=t.path.canonicalString();t.collectionGroup!==null&&(e+="|cg:"+t.collectionGroup),e+="|f:",e+=t.filters.map(r=>as(r)).join(","),e+="|ob:",e+=t.orderBy.map(r=>function(o){return o.field.canonicalString()+o.dir}(r)).join(","),Cs(t.limit)||(e+="|l:",e+=t.limit),t.startAt&&(e+="|lb:",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map(r=>nn(r)).join(",")),t.endAt&&(e+="|ub:",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map(r=>nn(r)).join(",")),t.ue=e}return t.ue}function ks(n,t){if(n.limit!==t.limit||n.orderBy.length!==t.orderBy.length)return!1;for(let e=0;e<n.orderBy.length;e++)if(!_p(n.orderBy[e],t.orderBy[e]))return!1;if(n.filters.length!==t.filters.length)return!1;for(let e=0;e<n.filters.length;e++)if(!nl(n.filters[e],t.filters[e]))return!1;return n.collectionGroup===t.collectionGroup&&!!n.path.isEqual(t.path)&&!!Ta(n.startAt,t.startAt)&&Ta(n.endAt,t.endAt)}/**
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
 */class ni{constructor(t,e=null,r=[],s=[],o=null,c="F",u=null,h=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=r,this.filters=s,this.limit=o,this.limitType=c,this.startAt=u,this.endAt=h,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function Rp(n,t,e,r,s,o,c,u){return new ni(n,t,e,r,s,o,c,u)}function Cp(n){return new ni(n)}function ba(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Pp(n){return n.collectionGroup!==null}function Mn(n){const t=et(n);if(t.ce===null){t.ce=[];const e=new Set;for(const o of t.explicitOrderBy)t.ce.push(o),e.add(o.field.canonicalString());const r=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(c){let u=new St(vt.comparator);return c.filters.forEach(h=>{h.getFlattenedFilters().forEach(f=>{f.isInequality()&&(u=u.add(f.field))})}),u})(t).forEach(o=>{e.has(o.canonicalString())||o.isKeyField()||t.ce.push(new Gr(o,r))}),e.has(vt.keyField().canonicalString())||t.ce.push(new Gr(vt.keyField(),r))}return t.ce}function ke(n){const t=et(n);return t.le||(t.le=Np(t,Mn(n))),t.le}function Np(n,t){if(n.limitType==="F")return Aa(n.path,n.collectionGroup,t,n.filters,n.limit,n.startAt,n.endAt);{t=t.map(s=>{const o=s.dir==="desc"?"asc":"desc";return new Gr(s.field,o)});const e=n.endAt?new zr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new zr(n.startAt.position,n.startAt.inclusive):null;return Aa(n.path,n.collectionGroup,t,n.filters,n.limit,e,r)}}function cs(n,t,e){return new ni(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),t,e,n.startAt,n.endAt)}function sl(n,t){return ks(ke(n),ke(t))&&n.limitType===t.limitType}function ol(n){return`${Ds(ke(n))}|lt:${n.limitType}`}function Nn(n){return`Query(target=${function(e){let r=e.path.canonicalString();return e.collectionGroup!==null&&(r+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(r+=`, filters: [${e.filters.map(s=>rl(s)).join(", ")}]`),Cs(e.limit)||(r+=", limit: "+e.limit),e.orderBy.length>0&&(r+=`, orderBy: [${e.orderBy.map(s=>function(c){return`${c.field.canonicalString()} (${c.dir})`}(s)).join(", ")}]`),e.startAt&&(r+=", startAt: ",r+=e.startAt.inclusive?"b:":"a:",r+=e.startAt.position.map(s=>nn(s)).join(",")),e.endAt&&(r+=", endAt: ",r+=e.endAt.inclusive?"a:":"b:",r+=e.endAt.position.map(s=>nn(s)).join(",")),`Target(${r})`}(ke(n))}; limitType=${n.limitType})`}function Vs(n,t){return t.isFoundDocument()&&function(r,s){const o=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(o):G.isDocumentKey(r.path)?r.path.isEqual(o):r.path.isImmediateParentOf(o)}(n,t)&&function(r,s){for(const o of Mn(r))if(!o.field.isKeyField()&&s.data.field(o.field)===null)return!1;return!0}(n,t)&&function(r,s){for(const o of r.filters)if(!o.matches(s))return!1;return!0}(n,t)&&function(r,s){return!(r.startAt&&!function(c,u,h){const f=Ia(c,u,h);return c.inclusive?f<=0:f<0}(r.startAt,Mn(r),s)||r.endAt&&!function(c,u,h){const f=Ia(c,u,h);return c.inclusive?f>=0:f>0}(r.endAt,Mn(r),s))}(n,t)}function Dp(n){return(t,e)=>{let r=!1;for(const s of Mn(n)){const o=kp(s,t,e);if(o!==0)return o;r=r||s.field.isKeyField()}return 0}}function kp(n,t,e){const r=n.field.isKeyField()?G.comparator(t.key,e.key):function(o,c,u){const h=c.data.field(o),f=u.data.field(o);return h!==null&&f!==null?en(h,f):H()}(n.field,t,e);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return H()}}/**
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
 */class hn{constructor(t,e){this.mapKeyFn=t,this.equalsFn=e,this.inner={},this.innerSize=0}get(t){const e=this.mapKeyFn(t),r=this.inner[e];if(r!==void 0){for(const[s,o]of r)if(this.equalsFn(s,t))return o}}has(t){return this.get(t)!==void 0}set(t,e){const r=this.mapKeyFn(t),s=this.inner[r];if(s===void 0)return this.inner[r]=[[t,e]],void this.innerSize++;for(let o=0;o<s.length;o++)if(this.equalsFn(s[o][0],t))return void(s[o]=[t,e]);s.push([t,e]),this.innerSize++}delete(t){const e=this.mapKeyFn(t),r=this.inner[e];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],t))return r.length===1?delete this.inner[e]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(t){Zn(this.inner,(e,r)=>{for(const[s,o]of r)t(s,o)})}isEmpty(){return Xc(this.inner)}size(){return this.innerSize}}/**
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
 */const Vp=new Vt(G.comparator);function Hr(){return Vp}const al=new Vt(G.comparator);function Tr(...n){let t=al;for(const e of n)t=t.insert(e.key,e);return t}function cl(n){let t=al;return n.forEach((e,r)=>t=t.insert(e,r.overlayedDocument)),t}function Pe(){return Fn()}function ll(){return Fn()}function Fn(){return new hn(n=>n.toString(),(n,t)=>n.isEqual(t))}const Op=new Vt(G.comparator),Mp=new St(G.comparator);function xt(...n){let t=Mp;for(const e of n)t=t.add(e);return t}const Fp=new St(tt);function Lp(){return Fp}/**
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
 */function Os(n,t){if(n.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Br(t)?"-0":t}}function ul(n){return{integerValue:""+n}}function jp(n,t){return dp(t)?ul(t):Os(n,t)}/**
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
 */class ri{constructor(){this._=void 0}}function $p(n,t,e){return n instanceof Gn?function(s,o){const c={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return o&&Ps(o)&&(o=Yc(o)),o&&(c.fields.__previous_value__=o),{mapValue:c}}(e,t):n instanceof Hn?dl(n,t):n instanceof Kn?fl(n,t):function(s,o){const c=hl(s,o),u=xa(c)+xa(s.Pe);return os(c)&&os(s.Pe)?ul(u):Os(s.serializer,u)}(n,t)}function Bp(n,t,e){return n instanceof Hn?dl(n,t):n instanceof Kn?fl(n,t):e}function hl(n,t){return n instanceof Kr?function(r){return os(r)||function(o){return!!o&&"doubleValue"in o}(r)}(t)?t:{integerValue:0}:null}class Gn extends ri{}class Hn extends ri{constructor(t){super(),this.elements=t}}function dl(n,t){const e=pl(t);for(const r of n.elements)e.some(s=>ne(s,r))||e.push(r);return{arrayValue:{values:e}}}class Kn extends ri{constructor(t){super(),this.elements=t}}function fl(n,t){let e=pl(t);for(const r of n.elements)e=e.filter(s=>!ne(s,r));return{arrayValue:{values:e}}}class Kr extends ri{constructor(t,e){super(),this.serializer=t,this.Pe=e}}function xa(n){return _t(n.integerValue||n.doubleValue)}function pl(n){return Ns(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class Up{constructor(t,e){this.field=t,this.transform=e}}function qp(n,t){return n.field.isEqual(t.field)&&function(r,s){return r instanceof Hn&&s instanceof Hn||r instanceof Kn&&s instanceof Kn?Ze(r.elements,s.elements,ne):r instanceof Kr&&s instanceof Kr?ne(r.Pe,s.Pe):r instanceof Gn&&s instanceof Gn}(n.transform,t.transform)}class zp{constructor(t,e){this.version=t,this.transformResults=e}}class ae{constructor(t,e){this.updateTime=t,this.exists=e}static none(){return new ae}static exists(t){return new ae(void 0,t)}static updateTime(t){return new ae(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}}function Cr(n,t){return n.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(n.updateTime):n.exists===void 0||n.exists===t.isFoundDocument()}class ii{}function ml(n,t){if(!n.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return n.isNoDocument()?new yl(n.key,ae.none()):new tr(n.key,n.data,ae.none());{const e=n.data,r=Qt.empty();let s=new St(vt.comparator);for(let o of t.fields)if(!s.has(o)){let c=e.field(o);c===null&&o.length>1&&(o=o.popLast(),c=e.field(o)),c===null?r.delete(o):r.set(o,c),s=s.add(o)}return new Ue(n.key,r,new Xt(s.toArray()),ae.none())}}function Gp(n,t,e){n instanceof tr?function(s,o,c){const u=s.value.clone(),h=Ra(s.fieldTransforms,o,c.transformResults);u.setAll(h),o.convertToFoundDocument(c.version,u).setHasCommittedMutations()}(n,t,e):n instanceof Ue?function(s,o,c){if(!Cr(s.precondition,o))return void o.convertToUnknownDocument(c.version);const u=Ra(s.fieldTransforms,o,c.transformResults),h=o.data;h.setAll(gl(s)),h.setAll(u),o.convertToFoundDocument(c.version,h).setHasCommittedMutations()}(n,t,e):function(s,o,c){o.convertToNoDocument(c.version).setHasCommittedMutations()}(0,t,e)}function Ln(n,t,e,r){return n instanceof tr?function(o,c,u,h){if(!Cr(o.precondition,c))return u;const f=o.value.clone(),v=Ca(o.fieldTransforms,h,c);return f.setAll(v),c.convertToFoundDocument(c.version,f).setHasLocalMutations(),null}(n,t,e,r):n instanceof Ue?function(o,c,u,h){if(!Cr(o.precondition,c))return u;const f=Ca(o.fieldTransforms,h,c),v=c.data;return v.setAll(gl(o)),v.setAll(f),c.convertToFoundDocument(c.version,v).setHasLocalMutations(),u===null?null:u.unionWith(o.fieldMask.fields).unionWith(o.fieldTransforms.map(T=>T.field))}(n,t,e,r):function(o,c,u){return Cr(o.precondition,c)?(c.convertToNoDocument(c.version).setHasLocalMutations(),null):u}(n,t,e)}function Hp(n,t){let e=null;for(const r of n.fieldTransforms){const s=t.data.field(r.field),o=hl(r.transform,s||null);o!=null&&(e===null&&(e=Qt.empty()),e.set(r.field,o))}return e||null}function Sa(n,t){return n.type===t.type&&!!n.key.isEqual(t.key)&&!!n.precondition.isEqual(t.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Ze(r,s,(o,c)=>qp(o,c))}(n.fieldTransforms,t.fieldTransforms)&&(n.type===0?n.value.isEqual(t.value):n.type!==1||n.data.isEqual(t.data)&&n.fieldMask.isEqual(t.fieldMask))}class tr extends ii{constructor(t,e,r,s=[]){super(),this.key=t,this.value=e,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class Ue extends ii{constructor(t,e,r,s,o=[]){super(),this.key=t,this.data=e,this.fieldMask=r,this.precondition=s,this.fieldTransforms=o,this.type=1}getFieldMask(){return this.fieldMask}}function gl(n){const t=new Map;return n.fieldMask.fields.forEach(e=>{if(!e.isEmpty()){const r=n.data.field(e);t.set(e,r)}}),t}function Ra(n,t,e){const r=new Map;ht(n.length===e.length);for(let s=0;s<e.length;s++){const o=n[s],c=o.transform,u=t.data.field(o.field);r.set(o.field,Bp(c,u,e[s]))}return r}function Ca(n,t,e){const r=new Map;for(const s of n){const o=s.transform,c=e.data.field(s.field);r.set(s.field,$p(o,c,t))}return r}class yl extends ii{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Kp extends ii{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Wp{constructor(t,e,r,s){this.batchId=t,this.localWriteTime=e,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(t,e){const r=e.mutationResults;for(let s=0;s<this.mutations.length;s++){const o=this.mutations[s];o.key.isEqual(t.key)&&Gp(o,t,r[s])}}applyToLocalView(t,e){for(const r of this.baseMutations)r.key.isEqual(t.key)&&(e=Ln(r,t,e,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(t.key)&&(e=Ln(r,t,e,this.localWriteTime));return e}applyToLocalDocumentSet(t,e){const r=ll();return this.mutations.forEach(s=>{const o=t.get(s.key),c=o.overlayedDocument;let u=this.applyToLocalView(c,o.mutatedFields);u=e.has(s.key)?null:u;const h=ml(c,u);h!==null&&r.set(s.key,h),c.isValidDocument()||c.convertToNoDocument(it.min())}),r}keys(){return this.mutations.reduce((t,e)=>t.add(e.key),xt())}isEqual(t){return this.batchId===t.batchId&&Ze(this.mutations,t.mutations,(e,r)=>Sa(e,r))&&Ze(this.baseMutations,t.baseMutations,(e,r)=>Sa(e,r))}}class Ms{constructor(t,e,r,s){this.batch=t,this.commitVersion=e,this.mutationResults=r,this.docVersions=s}static from(t,e,r){ht(t.mutations.length===r.length);let s=function(){return Op}();const o=t.mutations;for(let c=0;c<o.length;c++)s=s.insert(o[c].key,r[c].version);return new Ms(t,e,r,s)}}/**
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
 */class Qp{constructor(t,e){this.largestBatchId=t,this.mutation=e}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return`Overlay{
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
 */var lt,W;function Xp(n){switch(n){default:return H();case C.CANCELLED:case C.UNKNOWN:case C.DEADLINE_EXCEEDED:case C.RESOURCE_EXHAUSTED:case C.INTERNAL:case C.UNAVAILABLE:case C.UNAUTHENTICATED:return!1;case C.INVALID_ARGUMENT:case C.NOT_FOUND:case C.ALREADY_EXISTS:case C.PERMISSION_DENIED:case C.FAILED_PRECONDITION:case C.ABORTED:case C.OUT_OF_RANGE:case C.UNIMPLEMENTED:case C.DATA_LOSS:return!0}}function Yp(n){if(n===void 0)return $e("GRPC error has no .code"),C.UNKNOWN;switch(n){case lt.OK:return C.OK;case lt.CANCELLED:return C.CANCELLED;case lt.UNKNOWN:return C.UNKNOWN;case lt.DEADLINE_EXCEEDED:return C.DEADLINE_EXCEEDED;case lt.RESOURCE_EXHAUSTED:return C.RESOURCE_EXHAUSTED;case lt.INTERNAL:return C.INTERNAL;case lt.UNAVAILABLE:return C.UNAVAILABLE;case lt.UNAUTHENTICATED:return C.UNAUTHENTICATED;case lt.INVALID_ARGUMENT:return C.INVALID_ARGUMENT;case lt.NOT_FOUND:return C.NOT_FOUND;case lt.ALREADY_EXISTS:return C.ALREADY_EXISTS;case lt.PERMISSION_DENIED:return C.PERMISSION_DENIED;case lt.FAILED_PRECONDITION:return C.FAILED_PRECONDITION;case lt.ABORTED:return C.ABORTED;case lt.OUT_OF_RANGE:return C.OUT_OF_RANGE;case lt.UNIMPLEMENTED:return C.UNIMPLEMENTED;case lt.DATA_LOSS:return C.DATA_LOSS;default:return H()}}(W=lt||(lt={}))[W.OK=0]="OK",W[W.CANCELLED=1]="CANCELLED",W[W.UNKNOWN=2]="UNKNOWN",W[W.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",W[W.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",W[W.NOT_FOUND=5]="NOT_FOUND",W[W.ALREADY_EXISTS=6]="ALREADY_EXISTS",W[W.PERMISSION_DENIED=7]="PERMISSION_DENIED",W[W.UNAUTHENTICATED=16]="UNAUTHENTICATED",W[W.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",W[W.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",W[W.ABORTED=10]="ABORTED",W[W.OUT_OF_RANGE=11]="OUT_OF_RANGE",W[W.UNIMPLEMENTED=12]="UNIMPLEMENTED",W[W.INTERNAL=13]="INTERNAL",W[W.UNAVAILABLE=14]="UNAVAILABLE",W[W.DATA_LOSS=15]="DATA_LOSS";/**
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
 */new jc([4294967295,4294967295],0);class Jp{constructor(t,e){this.databaseId=t,this.useProto3Json=e}}function ls(n,t){return n.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function Zp(n,t){return n.useProto3Json?t.toBase64():t.toUint8Array()}function tm(n,t){return ls(n,t.toTimestamp())}function Je(n){return ht(!!n),it.fromTimestamp(function(e){const r=Be(e);return new mt(r.seconds,r.nanos)}(n))}function _l(n,t){return us(n,t).canonicalString()}function us(n,t){const e=function(s){return new ot(["projects",s.projectId,"databases",s.database])}(n).child("documents");return t===void 0?e:e.child(t)}function em(n){const t=ot.fromString(n);return ht(lm(t)),t}function hs(n,t){return _l(n.databaseId,t.path)}function nm(n){const t=em(n);return t.length===4?ot.emptyPath():im(t)}function rm(n){return new ot(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function im(n){return ht(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function Pa(n,t,e){return{name:hs(n,t),fields:e.value.mapValue.fields}}function sm(n,t){let e;if(t instanceof tr)e={update:Pa(n,t.key,t.value)};else if(t instanceof yl)e={delete:hs(n,t.key)};else if(t instanceof Ue)e={update:Pa(n,t.key,t.data),updateMask:cm(t.fieldMask)};else{if(!(t instanceof Kp))return H();e={verify:hs(n,t.key)}}return t.fieldTransforms.length>0&&(e.updateTransforms=t.fieldTransforms.map(r=>function(o,c){const u=c.transform;if(u instanceof Gn)return{fieldPath:c.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(u instanceof Hn)return{fieldPath:c.field.canonicalString(),appendMissingElements:{values:u.elements}};if(u instanceof Kn)return{fieldPath:c.field.canonicalString(),removeAllFromArray:{values:u.elements}};if(u instanceof Kr)return{fieldPath:c.field.canonicalString(),increment:u.Pe};throw H()}(0,r))),t.precondition.isNone||(e.currentDocument=function(s,o){return o.updateTime!==void 0?{updateTime:tm(s,o.updateTime)}:o.exists!==void 0?{exists:o.exists}:H()}(n,t.precondition)),e}function om(n,t){return n&&n.length>0?(ht(t!==void 0),n.map(e=>function(s,o){let c=s.updateTime?Je(s.updateTime):Je(o);return c.isEqual(it.min())&&(c=Je(o)),new zp(c,s.transformResults||[])}(e,t))):[]}function am(n){let t=nm(n.parent);const e=n.structuredQuery,r=e.from?e.from.length:0;let s=null;if(r>0){ht(r===1);const v=e.from[0];v.allDescendants?s=v.collectionId:t=t.child(v.collectionId)}let o=[];e.where&&(o=function(T){const x=vl(T);return x instanceof we&&el(x)?x.getFilters():[x]}(e.where));let c=[];e.orderBy&&(c=function(T){return T.map(x=>function(P){return new Gr(Xe(P.field),function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(P.direction))}(x))}(e.orderBy));let u=null;e.limit&&(u=function(T){let x;return x=typeof T=="object"?T.value:T,Cs(x)?null:x}(e.limit));let h=null;e.startAt&&(h=function(T){const x=!!T.before,S=T.values||[];return new zr(S,x)}(e.startAt));let f=null;return e.endAt&&(f=function(T){const x=!T.before,S=T.values||[];return new zr(S,x)}(e.endAt)),Rp(t,s,c,o,u,"F",h,f)}function vl(n){return n.unaryFilter!==void 0?function(e){switch(e.unaryFilter.op){case"IS_NAN":const r=Xe(e.unaryFilter.field);return pt.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Xe(e.unaryFilter.field);return pt.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const o=Xe(e.unaryFilter.field);return pt.create(o,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const c=Xe(e.unaryFilter.field);return pt.create(c,"!=",{nullValue:"NULL_VALUE"});default:return H()}}(n):n.fieldFilter!==void 0?function(e){return pt.create(Xe(e.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return H()}}(e.fieldFilter.op),e.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(e){return we.create(e.compositeFilter.filters.map(r=>vl(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return H()}}(e.compositeFilter.op))}(n):H()}function Xe(n){return vt.fromServerFormat(n.fieldPath)}function cm(n){const t=[];return n.fields.forEach(e=>t.push(e.canonicalString())),{fieldPaths:t}}function lm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class um{constructor(t){this.ct=t}}function hm(n){const t=am({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?cs(t,t.limit,"L"):t}/**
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
 */class dm{constructor(){this.un=new fm}addToCollectionParentIndex(t,e){return this.un.add(e),R.resolve()}getCollectionParents(t,e){return R.resolve(this.un.getEntries(e))}addFieldIndex(t,e){return R.resolve()}deleteFieldIndex(t,e){return R.resolve()}deleteAllFieldIndexes(t){return R.resolve()}createTargetIndexes(t,e){return R.resolve()}getDocumentsMatchingTarget(t,e){return R.resolve(null)}getIndexType(t,e){return R.resolve(0)}getFieldIndexes(t,e){return R.resolve([])}getNextCollectionGroupToUpdate(t){return R.resolve(null)}getMinOffset(t,e){return R.resolve(ve.min())}getMinOffsetFromCollectionGroup(t,e){return R.resolve(ve.min())}updateCollectionGroup(t,e,r){return R.resolve()}updateIndexEntries(t,e){return R.resolve()}}class fm{constructor(){this.index={}}add(t){const e=t.lastSegment(),r=t.popLast(),s=this.index[e]||new St(ot.comparator),o=!s.has(r);return this.index[e]=s.add(r),o}has(t){const e=t.lastSegment(),r=t.popLast(),s=this.index[e];return s&&s.has(r)}getEntries(t){return(this.index[t]||new St(ot.comparator)).toArray()}}/**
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
 */class rn{constructor(t){this.Ln=t}next(){return this.Ln+=2,this.Ln}static Bn(){return new rn(0)}static kn(){return new rn(-1)}}/**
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
 */class pm{constructor(){this.changes=new hn(t=>t.toString(),(t,e)=>t.isEqual(e)),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,e){this.assertNotApplied(),this.changes.set(t,Wt.newInvalidDocument(t).setReadTime(e))}getEntry(t,e){this.assertNotApplied();const r=this.changes.get(e);return r!==void 0?R.resolve(r):this.getFromCache(t,e)}getEntries(t,e){return this.getAllFromCache(t,e)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}}/**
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
 */class mm{constructor(t,e){this.overlayedDocument=t,this.mutatedFields=e}}/**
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
 */class gm{constructor(t,e,r,s){this.remoteDocumentCache=t,this.mutationQueue=e,this.documentOverlayCache=r,this.indexManager=s}getDocument(t,e){let r=null;return this.documentOverlayCache.getOverlay(t,e).next(s=>(r=s,this.remoteDocumentCache.getEntry(t,e))).next(s=>(r!==null&&Ln(r.mutation,s,Xt.empty(),mt.now()),s))}getDocuments(t,e){return this.remoteDocumentCache.getEntries(t,e).next(r=>this.getLocalViewOfDocuments(t,r,xt()).next(()=>r))}getLocalViewOfDocuments(t,e,r=xt()){const s=Pe();return this.populateOverlays(t,s,e).next(()=>this.computeViews(t,e,s,r).next(o=>{let c=Tr();return o.forEach((u,h)=>{c=c.insert(u,h.overlayedDocument)}),c}))}getOverlayedDocuments(t,e){const r=Pe();return this.populateOverlays(t,r,e).next(()=>this.computeViews(t,e,r,xt()))}populateOverlays(t,e,r){const s=[];return r.forEach(o=>{e.has(o)||s.push(o)}),this.documentOverlayCache.getOverlays(t,s).next(o=>{o.forEach((c,u)=>{e.set(c,u)})})}computeViews(t,e,r,s){let o=Hr();const c=Fn(),u=function(){return Fn()}();return e.forEach((h,f)=>{const v=r.get(f.key);s.has(f.key)&&(v===void 0||v.mutation instanceof Ue)?o=o.insert(f.key,f):v!==void 0?(c.set(f.key,v.mutation.getFieldMask()),Ln(v.mutation,f,v.mutation.getFieldMask(),mt.now())):c.set(f.key,Xt.empty())}),this.recalculateAndSaveOverlays(t,o).next(h=>(h.forEach((f,v)=>c.set(f,v)),e.forEach((f,v)=>{var T;return u.set(f,new mm(v,(T=c.get(f))!==null&&T!==void 0?T:null))}),u))}recalculateAndSaveOverlays(t,e){const r=Fn();let s=new Vt((c,u)=>c-u),o=xt();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,e).next(c=>{for(const u of c)u.keys().forEach(h=>{const f=e.get(h);if(f===null)return;let v=r.get(h)||Xt.empty();v=u.applyToLocalView(f,v),r.set(h,v);const T=(s.get(u.batchId)||xt()).add(h);s=s.insert(u.batchId,T)})}).next(()=>{const c=[],u=s.getReverseIterator();for(;u.hasNext();){const h=u.getNext(),f=h.key,v=h.value,T=ll();v.forEach(x=>{if(!o.has(x)){const S=ml(e.get(x),r.get(x));S!==null&&T.set(x,S),o=o.add(x)}}),c.push(this.documentOverlayCache.saveOverlays(t,f,T))}return R.waitFor(c)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(t,e){return this.remoteDocumentCache.getEntries(t,e).next(r=>this.recalculateAndSaveOverlays(t,r))}getDocumentsMatchingQuery(t,e,r,s){return function(c){return G.isDocumentKey(c.path)&&c.collectionGroup===null&&c.filters.length===0}(e)?this.getDocumentsMatchingDocumentQuery(t,e.path):Pp(e)?this.getDocumentsMatchingCollectionGroupQuery(t,e,r,s):this.getDocumentsMatchingCollectionQuery(t,e,r,s)}getNextDocuments(t,e,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(t,e,r,s).next(o=>{const c=s-o.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,e,r.largestBatchId,s-o.size):R.resolve(Pe());let u=-1,h=o;return c.next(f=>R.forEach(f,(v,T)=>(u<T.largestBatchId&&(u=T.largestBatchId),o.get(v)?R.resolve():this.remoteDocumentCache.getEntry(t,v).next(x=>{h=h.insert(v,x)}))).next(()=>this.populateOverlays(t,f,o)).next(()=>this.computeViews(t,h,f,xt())).next(v=>({batchId:u,changes:cl(v)})))})}getDocumentsMatchingDocumentQuery(t,e){return this.getDocument(t,new G(e)).next(r=>{let s=Tr();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(t,e,r,s){const o=e.collectionGroup;let c=Tr();return this.indexManager.getCollectionParents(t,o).next(u=>R.forEach(u,h=>{const f=function(T,x){return new ni(x,null,T.explicitOrderBy.slice(),T.filters.slice(),T.limit,T.limitType,T.startAt,T.endAt)}(e,h.child(o));return this.getDocumentsMatchingCollectionQuery(t,f,r,s).next(v=>{v.forEach((T,x)=>{c=c.insert(T,x)})})}).next(()=>c))}getDocumentsMatchingCollectionQuery(t,e,r,s){let o;return this.documentOverlayCache.getOverlaysForCollection(t,e.path,r.largestBatchId).next(c=>(o=c,this.remoteDocumentCache.getDocumentsMatchingQuery(t,e,r,o,s))).next(c=>{o.forEach((h,f)=>{const v=f.getKey();c.get(v)===null&&(c=c.insert(v,Wt.newInvalidDocument(v)))});let u=Tr();return c.forEach((h,f)=>{const v=o.get(h);v!==void 0&&Ln(v.mutation,f,Xt.empty(),mt.now()),Vs(e,f)&&(u=u.insert(h,f))}),u})}}/**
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
 */class ym{constructor(t){this.serializer=t,this.hr=new Map,this.Pr=new Map}getBundleMetadata(t,e){return R.resolve(this.hr.get(e))}saveBundleMetadata(t,e){return this.hr.set(e.id,function(s){return{id:s.id,version:s.version,createTime:Je(s.createTime)}}(e)),R.resolve()}getNamedQuery(t,e){return R.resolve(this.Pr.get(e))}saveNamedQuery(t,e){return this.Pr.set(e.name,function(s){return{name:s.name,query:hm(s.bundledQuery),readTime:Je(s.readTime)}}(e)),R.resolve()}}/**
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
 */class _m{constructor(){this.overlays=new Vt(G.comparator),this.Ir=new Map}getOverlay(t,e){return R.resolve(this.overlays.get(e))}getOverlays(t,e){const r=Pe();return R.forEach(e,s=>this.getOverlay(t,s).next(o=>{o!==null&&r.set(s,o)})).next(()=>r)}saveOverlays(t,e,r){return r.forEach((s,o)=>{this.ht(t,e,o)}),R.resolve()}removeOverlaysForBatchId(t,e,r){const s=this.Ir.get(r);return s!==void 0&&(s.forEach(o=>this.overlays=this.overlays.remove(o)),this.Ir.delete(r)),R.resolve()}getOverlaysForCollection(t,e,r){const s=Pe(),o=e.length+1,c=new G(e.child("")),u=this.overlays.getIteratorFrom(c);for(;u.hasNext();){const h=u.getNext().value,f=h.getKey();if(!e.isPrefixOf(f.path))break;f.path.length===o&&h.largestBatchId>r&&s.set(h.getKey(),h)}return R.resolve(s)}getOverlaysForCollectionGroup(t,e,r,s){let o=new Vt((f,v)=>f-v);const c=this.overlays.getIterator();for(;c.hasNext();){const f=c.getNext().value;if(f.getKey().getCollectionGroup()===e&&f.largestBatchId>r){let v=o.get(f.largestBatchId);v===null&&(v=Pe(),o=o.insert(f.largestBatchId,v)),v.set(f.getKey(),f)}}const u=Pe(),h=o.getIterator();for(;h.hasNext()&&(h.getNext().value.forEach((f,v)=>u.set(f,v)),!(u.size()>=s)););return R.resolve(u)}ht(t,e,r){const s=this.overlays.get(r.key);if(s!==null){const c=this.Ir.get(s.largestBatchId).delete(r.key);this.Ir.set(s.largestBatchId,c)}this.overlays=this.overlays.insert(r.key,new Qp(e,r));let o=this.Ir.get(e);o===void 0&&(o=xt(),this.Ir.set(e,o)),this.Ir.set(e,o.add(r.key))}}/**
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
 */class vm{constructor(){this.sessionToken=ee.EMPTY_BYTE_STRING}getSessionToken(t){return R.resolve(this.sessionToken)}setSessionToken(t,e){return this.sessionToken=e,R.resolve()}}/**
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
 */class Fs{constructor(){this.Tr=new St(dt.Er),this.dr=new St(dt.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(t,e){const r=new dt(t,e);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(t,e){t.forEach(r=>this.addReference(r,e))}removeReference(t,e){this.Vr(new dt(t,e))}mr(t,e){t.forEach(r=>this.removeReference(r,e))}gr(t){const e=new G(new ot([])),r=new dt(e,t),s=new dt(e,t+1),o=[];return this.dr.forEachInRange([r,s],c=>{this.Vr(c),o.push(c.key)}),o}pr(){this.Tr.forEach(t=>this.Vr(t))}Vr(t){this.Tr=this.Tr.delete(t),this.dr=this.dr.delete(t)}yr(t){const e=new G(new ot([])),r=new dt(e,t),s=new dt(e,t+1);let o=xt();return this.dr.forEachInRange([r,s],c=>{o=o.add(c.key)}),o}containsKey(t){const e=new dt(t,0),r=this.Tr.firstAfterOrEqual(e);return r!==null&&t.isEqual(r.key)}}class dt{constructor(t,e){this.key=t,this.wr=e}static Er(t,e){return G.comparator(t.key,e.key)||tt(t.wr,e.wr)}static Ar(t,e){return tt(t.wr,e.wr)||G.comparator(t.key,e.key)}}/**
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
 */class wm{constructor(t,e){this.indexManager=t,this.referenceDelegate=e,this.mutationQueue=[],this.Sr=1,this.br=new St(dt.Er)}checkEmpty(t){return R.resolve(this.mutationQueue.length===0)}addMutationBatch(t,e,r,s){const o=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const c=new Wp(o,e,r,s);this.mutationQueue.push(c);for(const u of s)this.br=this.br.add(new dt(u.key,o)),this.indexManager.addToCollectionParentIndex(t,u.key.path.popLast());return R.resolve(c)}lookupMutationBatch(t,e){return R.resolve(this.Dr(e))}getNextMutationBatchAfterBatchId(t,e){const r=e+1,s=this.vr(r),o=s<0?0:s;return R.resolve(this.mutationQueue.length>o?this.mutationQueue[o]:null)}getHighestUnacknowledgedBatchId(){return R.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(t){return R.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,e){const r=new dt(e,0),s=new dt(e,Number.POSITIVE_INFINITY),o=[];return this.br.forEachInRange([r,s],c=>{const u=this.Dr(c.wr);o.push(u)}),R.resolve(o)}getAllMutationBatchesAffectingDocumentKeys(t,e){let r=new St(tt);return e.forEach(s=>{const o=new dt(s,0),c=new dt(s,Number.POSITIVE_INFINITY);this.br.forEachInRange([o,c],u=>{r=r.add(u.wr)})}),R.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(t,e){const r=e.path,s=r.length+1;let o=r;G.isDocumentKey(o)||(o=o.child(""));const c=new dt(new G(o),0);let u=new St(tt);return this.br.forEachWhile(h=>{const f=h.key.path;return!!r.isPrefixOf(f)&&(f.length===s&&(u=u.add(h.wr)),!0)},c),R.resolve(this.Cr(u))}Cr(t){const e=[];return t.forEach(r=>{const s=this.Dr(r);s!==null&&e.push(s)}),e}removeMutationBatch(t,e){ht(this.Fr(e.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return R.forEach(e.mutations,s=>{const o=new dt(s.key,e.batchId);return r=r.delete(o),this.referenceDelegate.markPotentiallyOrphaned(t,s.key)}).next(()=>{this.br=r})}On(t){}containsKey(t,e){const r=new dt(e,0),s=this.br.firstAfterOrEqual(r);return R.resolve(e.isEqual(s&&s.key))}performConsistencyCheck(t){return this.mutationQueue.length,R.resolve()}Fr(t,e){return this.vr(t)}vr(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}Dr(t){const e=this.vr(t);return e<0||e>=this.mutationQueue.length?null:this.mutationQueue[e]}}/**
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
 */class Em{constructor(t){this.Mr=t,this.docs=function(){return new Vt(G.comparator)}(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,e){const r=e.key,s=this.docs.get(r),o=s?s.size:0,c=this.Mr(e);return this.docs=this.docs.insert(r,{document:e.mutableCopy(),size:c}),this.size+=c-o,this.indexManager.addToCollectionParentIndex(t,r.path.popLast())}removeEntry(t){const e=this.docs.get(t);e&&(this.docs=this.docs.remove(t),this.size-=e.size)}getEntry(t,e){const r=this.docs.get(e);return R.resolve(r?r.document.mutableCopy():Wt.newInvalidDocument(e))}getEntries(t,e){let r=Hr();return e.forEach(s=>{const o=this.docs.get(s);r=r.insert(s,o?o.document.mutableCopy():Wt.newInvalidDocument(s))}),R.resolve(r)}getDocumentsMatchingQuery(t,e,r,s){let o=Hr();const c=e.path,u=new G(c.child("")),h=this.docs.getIteratorFrom(u);for(;h.hasNext();){const{key:f,value:{document:v}}=h.getNext();if(!c.isPrefixOf(f.path))break;f.path.length>c.length+1||cp(ap(v),r)<=0||(s.has(v.key)||Vs(e,v))&&(o=o.insert(v.key,v.mutableCopy()))}return R.resolve(o)}getAllFromCollectionGroup(t,e,r,s){H()}Or(t,e){return R.forEach(this.docs,r=>e(r))}newChangeBuffer(t){return new Im(this)}getSize(t){return R.resolve(this.size)}}class Im extends pm{constructor(t){super(),this.cr=t}applyChanges(t){const e=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?e.push(this.cr.addEntry(t,s)):this.cr.removeEntry(r)}),R.waitFor(e)}getFromCache(t,e){return this.cr.getEntry(t,e)}getAllFromCache(t,e){return this.cr.getEntries(t,e)}}/**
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
 */class Tm{constructor(t){this.persistence=t,this.Nr=new hn(e=>Ds(e),ks),this.lastRemoteSnapshotVersion=it.min(),this.highestTargetId=0,this.Lr=0,this.Br=new Fs,this.targetCount=0,this.kr=rn.Bn()}forEachTarget(t,e){return this.Nr.forEach((r,s)=>e(s)),R.resolve()}getLastRemoteSnapshotVersion(t){return R.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return R.resolve(this.Lr)}allocateTargetId(t){return this.highestTargetId=this.kr.next(),R.resolve(this.highestTargetId)}setTargetsMetadata(t,e,r){return r&&(this.lastRemoteSnapshotVersion=r),e>this.Lr&&(this.Lr=e),R.resolve()}Kn(t){this.Nr.set(t.target,t);const e=t.targetId;e>this.highestTargetId&&(this.kr=new rn(e),this.highestTargetId=e),t.sequenceNumber>this.Lr&&(this.Lr=t.sequenceNumber)}addTargetData(t,e){return this.Kn(e),this.targetCount+=1,R.resolve()}updateTargetData(t,e){return this.Kn(e),R.resolve()}removeTargetData(t,e){return this.Nr.delete(e.target),this.Br.gr(e.targetId),this.targetCount-=1,R.resolve()}removeTargets(t,e,r){let s=0;const o=[];return this.Nr.forEach((c,u)=>{u.sequenceNumber<=e&&r.get(u.targetId)===null&&(this.Nr.delete(c),o.push(this.removeMatchingKeysForTargetId(t,u.targetId)),s++)}),R.waitFor(o).next(()=>s)}getTargetCount(t){return R.resolve(this.targetCount)}getTargetData(t,e){const r=this.Nr.get(e)||null;return R.resolve(r)}addMatchingKeys(t,e,r){return this.Br.Rr(e,r),R.resolve()}removeMatchingKeys(t,e,r){this.Br.mr(e,r);const s=this.persistence.referenceDelegate,o=[];return s&&e.forEach(c=>{o.push(s.markPotentiallyOrphaned(t,c))}),R.waitFor(o)}removeMatchingKeysForTargetId(t,e){return this.Br.gr(e),R.resolve()}getMatchingKeysForTargetId(t,e){const r=this.Br.yr(e);return R.resolve(r)}containsKey(t,e){return R.resolve(this.Br.containsKey(e))}}/**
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
 */class Am{constructor(t,e){this.qr={},this.overlays={},this.Qr=new Qc(0),this.Kr=!1,this.Kr=!0,this.$r=new vm,this.referenceDelegate=t(this),this.Ur=new Tm(this),this.indexManager=new dm,this.remoteDocumentCache=function(s){return new Em(s)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new um(e),this.Gr=new ym(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let e=this.overlays[t.toKey()];return e||(e=new _m,this.overlays[t.toKey()]=e),e}getMutationQueue(t,e){let r=this.qr[t.toKey()];return r||(r=new wm(e,this.referenceDelegate),this.qr[t.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(t,e,r){V("MemoryPersistence","Starting transaction:",t);const s=new bm(this.Qr.next());return this.referenceDelegate.zr(),r(s).next(o=>this.referenceDelegate.jr(s).next(()=>o)).toPromise().then(o=>(s.raiseOnCommittedEvent(),o))}Hr(t,e){return R.or(Object.values(this.qr).map(r=>()=>r.containsKey(t,e)))}}class bm extends up{constructor(t){super(),this.currentSequenceNumber=t}}class Ls{constructor(t){this.persistence=t,this.Jr=new Fs,this.Yr=null}static Zr(t){return new Ls(t)}get Xr(){if(this.Yr)return this.Yr;throw H()}addReference(t,e,r){return this.Jr.addReference(r,e),this.Xr.delete(r.toString()),R.resolve()}removeReference(t,e,r){return this.Jr.removeReference(r,e),this.Xr.add(r.toString()),R.resolve()}markPotentiallyOrphaned(t,e){return this.Xr.add(e.toString()),R.resolve()}removeTarget(t,e){this.Jr.gr(e.targetId).forEach(s=>this.Xr.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(t,e.targetId).next(s=>{s.forEach(o=>this.Xr.add(o.toString()))}).next(()=>r.removeTargetData(t,e))}zr(){this.Yr=new Set}jr(t){const e=this.persistence.getRemoteDocumentCache().newChangeBuffer();return R.forEach(this.Xr,r=>{const s=G.fromPath(r);return this.ei(t,s).next(o=>{o||e.removeEntry(s,it.min())})}).next(()=>(this.Yr=null,e.apply(t)))}updateLimboDocument(t,e){return this.ei(t,e).next(r=>{r?this.Xr.delete(e.toString()):this.Xr.add(e.toString())})}Wr(t){return 0}ei(t,e){return R.or([()=>R.resolve(this.Jr.containsKey(e)),()=>this.persistence.getTargetCache().containsKey(t,e),()=>this.persistence.Hr(t,e)])}}/**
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
 */class js{constructor(t,e,r,s){this.targetId=t,this.fromCache=e,this.$i=r,this.Ui=s}static Wi(t,e){let r=xt(),s=xt();for(const o of e.docChanges)switch(o.type){case 0:r=r.add(o.doc.key);break;case 1:s=s.add(o.doc.key)}return new js(t,e.fromCache,r,s)}}/**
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
 */class xm{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}}/**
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
 */class Sm{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return ph()?8:hp(hh())>0?6:4}()}initialize(t,e){this.Ji=t,this.indexManager=e,this.Gi=!0}getDocumentsMatchingQuery(t,e,r,s){const o={result:null};return this.Yi(t,e).next(c=>{o.result=c}).next(()=>{if(!o.result)return this.Zi(t,e,s,r).next(c=>{o.result=c})}).next(()=>{if(o.result)return;const c=new xm;return this.Xi(t,e,c).next(u=>{if(o.result=u,this.zi)return this.es(t,e,c,u.size)})}).next(()=>o.result)}es(t,e,r,s){return r.documentReadCount<this.ji?(Pn()<=Q.DEBUG&&V("QueryEngine","SDK will not create cache indexes for query:",Nn(e),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),R.resolve()):(Pn()<=Q.DEBUG&&V("QueryEngine","Query:",Nn(e),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Hi*s?(Pn()<=Q.DEBUG&&V("QueryEngine","The SDK decides to create cache indexes for query:",Nn(e),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,ke(e))):R.resolve())}Yi(t,e){if(ba(e))return R.resolve(null);let r=ke(e);return this.indexManager.getIndexType(t,r).next(s=>s===0?null:(e.limit!==null&&s===1&&(e=cs(e,null,"F"),r=ke(e)),this.indexManager.getDocumentsMatchingTarget(t,r).next(o=>{const c=xt(...o);return this.Ji.getDocuments(t,c).next(u=>this.indexManager.getMinOffset(t,r).next(h=>{const f=this.ts(e,u);return this.ns(e,f,c,h.readTime)?this.Yi(t,cs(e,null,"F")):this.rs(t,f,e,h)}))})))}Zi(t,e,r,s){return ba(e)||s.isEqual(it.min())?R.resolve(null):this.Ji.getDocuments(t,r).next(o=>{const c=this.ts(e,o);return this.ns(e,c,r,s)?R.resolve(null):(Pn()<=Q.DEBUG&&V("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Nn(e)),this.rs(t,c,e,op(s,-1)).next(u=>u))})}ts(t,e){let r=new St(Dp(t));return e.forEach((s,o)=>{Vs(t,o)&&(r=r.add(o))}),r}ns(t,e,r,s){if(t.limit===null)return!1;if(r.size!==e.size)return!0;const o=t.limitType==="F"?e.last():e.first();return!!o&&(o.hasPendingWrites||o.version.compareTo(s)>0)}Xi(t,e,r){return Pn()<=Q.DEBUG&&V("QueryEngine","Using full collection scan to execute query:",Nn(e)),this.Ji.getDocumentsMatchingQuery(t,e,ve.min(),r)}rs(t,e,r,s){return this.Ji.getDocumentsMatchingQuery(t,r,s).next(o=>(e.forEach(c=>{o=o.insert(c.key,c)}),o))}}/**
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
 */class Rm{constructor(t,e,r,s){this.persistence=t,this.ss=e,this.serializer=s,this.os=new Vt(tt),this._s=new hn(o=>Ds(o),ks),this.us=new Map,this.cs=t.getRemoteDocumentCache(),this.Ur=t.getTargetCache(),this.Gr=t.getBundleCache(),this.ls(r)}ls(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new gm(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",e=>t.collect(e,this.os))}}function Cm(n,t,e,r){return new Rm(n,t,e,r)}async function wl(n,t){const e=et(n);return await e.persistence.runTransaction("Handle user change","readonly",r=>{let s;return e.mutationQueue.getAllMutationBatches(r).next(o=>(s=o,e.ls(t),e.mutationQueue.getAllMutationBatches(r))).next(o=>{const c=[],u=[];let h=xt();for(const f of s){c.push(f.batchId);for(const v of f.mutations)h=h.add(v.key)}for(const f of o){u.push(f.batchId);for(const v of f.mutations)h=h.add(v.key)}return e.localDocuments.getDocuments(r,h).next(f=>({hs:f,removedBatchIds:c,addedBatchIds:u}))})})}function Pm(n,t){const e=et(n);return e.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=t.batch.keys(),o=e.cs.newChangeBuffer({trackRemovals:!0});return function(u,h,f,v){const T=f.batch,x=T.keys();let S=R.resolve();return x.forEach(P=>{S=S.next(()=>v.getEntry(h,P)).next(D=>{const k=f.docVersions.get(P);ht(k!==null),D.version.compareTo(k)<0&&(T.applyToRemoteDocument(D,f),D.isValidDocument()&&(D.setReadTime(f.commitVersion),v.addEntry(D)))})}),S.next(()=>u.mutationQueue.removeMutationBatch(h,T))}(e,r,t,o).next(()=>o.apply(r)).next(()=>e.mutationQueue.performConsistencyCheck(r)).next(()=>e.documentOverlayCache.removeOverlaysForBatchId(r,s,t.batch.batchId)).next(()=>e.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(u){let h=xt();for(let f=0;f<u.mutationResults.length;++f)u.mutationResults[f].transformResults.length>0&&(h=h.add(u.batch.mutations[f].key));return h}(t))).next(()=>e.localDocuments.getDocuments(r,s))})}function Nm(n){const t=et(n);return t.persistence.runTransaction("Get last remote snapshot version","readonly",e=>t.Ur.getLastRemoteSnapshotVersion(e))}function Dm(n,t){const e=et(n);return e.persistence.runTransaction("Get next mutation batch","readonly",r=>(t===void 0&&(t=-1),e.mutationQueue.getNextMutationBatchAfterBatchId(r,t)))}class Na{constructor(){this.activeTargetIds=Lp()}fs(t){this.activeTargetIds=this.activeTargetIds.add(t)}gs(t){this.activeTargetIds=this.activeTargetIds.delete(t)}Vs(){const t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}}class km{constructor(){this.so=new Na,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,e,r){}addLocalQueryTarget(t,e=!0){return e&&this.so.fs(t),this.oo[t]||"not-current"}updateQueryState(t,e,r){this.oo[t]=e}removeLocalQueryTarget(t){this.so.gs(t)}isLocalQueryTarget(t){return this.so.activeTargetIds.has(t)}clearQueryState(t){delete this.oo[t]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(t){return this.so.activeTargetIds.has(t)}start(){return this.so=new Na,Promise.resolve()}handleUserChange(t,e,r){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}}/**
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
 */class Vm{_o(t){}shutdown(){}}/**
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
 */class Da{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(t){this.ho.push(t)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){V("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const t of this.ho)t(0)}lo(){V("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const t of this.ho)t(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Ar=null;function Gi(){return Ar===null?Ar=function(){return 268435456+Math.round(2147483648*Math.random())}():Ar++,"0x"+Ar.toString(16)}/**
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
 */const Om={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class Mm{constructor(t){this.Io=t.Io,this.To=t.To}Eo(t){this.Ao=t}Ro(t){this.Vo=t}mo(t){this.fo=t}onMessage(t){this.po=t}close(){this.To()}send(t){this.Io(t)}yo(){this.Ao()}wo(){this.Vo()}So(t){this.fo(t)}bo(t){this.po(t)}}/**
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
 */const At="WebChannelConnection";class Fm extends class{constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const r=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),o=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+e.host,this.vo=`projects/${s}/databases/${o}`,this.Co=this.databaseId.database==="(default)"?`project_id=${s}`:`project_id=${s}&database_id=${o}`}get Fo(){return!1}Mo(e,r,s,o,c){const u=Gi(),h=this.xo(e,r.toUriEncodedString());V("RestConnection",`Sending RPC '${e}' ${u}:`,h,s);const f={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(f,o,c),this.No(e,h,f,s).then(v=>(V("RestConnection",`Received RPC '${e}' ${u}: `,v),v),v=>{throw $r("RestConnection",`RPC '${e}' ${u} failed with error: `,v,"url: ",h,"request:",s),v})}Lo(e,r,s,o,c,u){return this.Mo(e,r,s,o,c)}Oo(e,r,s){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+un}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((o,c)=>e[c]=o),s&&s.headers.forEach((o,c)=>e[c]=o)}xo(e,r){const s=Om[e];return`${this.Do}/v1/${r}:${s}`}terminate(){}}{constructor(t){super(t),this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}No(t,e,r,s){const o=Gi();return new Promise((c,u)=>{const h=new $c;h.setWithCredentials(!0),h.listenOnce(Uc.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case Sr.NO_ERROR:const v=h.getResponseJson();V(At,`XHR for RPC '${t}' ${o} received:`,JSON.stringify(v)),c(v);break;case Sr.TIMEOUT:V(At,`RPC '${t}' ${o} timed out`),u(new F(C.DEADLINE_EXCEEDED,"Request time out"));break;case Sr.HTTP_ERROR:const T=h.getStatus();if(V(At,`RPC '${t}' ${o} failed with status:`,T,"response text:",h.getResponseText()),T>0){let x=h.getResponseJson();Array.isArray(x)&&(x=x[0]);const S=x==null?void 0:x.error;if(S&&S.status&&S.message){const P=function(k){const L=k.toLowerCase().replace(/_/g,"-");return Object.values(C).indexOf(L)>=0?L:C.UNKNOWN}(S.status);u(new F(P,S.message))}else u(new F(C.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new F(C.UNAVAILABLE,"Connection failed."));break;default:H()}}finally{V(At,`RPC '${t}' ${o} completed.`)}});const f=JSON.stringify(s);V(At,`RPC '${t}' ${o} sending request:`,s),h.send(e,"POST",f,r,15)})}Bo(t,e,r){const s=Gi(),o=[this.Do,"/","google.firestore.v1.Firestore","/",t,"/channel"],c=Gc(),u=zc(),h={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},f=this.longPollingOptions.timeoutSeconds;f!==void 0&&(h.longPollingTimeout=Math.round(1e3*f)),this.useFetchStreams&&(h.xmlHttpFactory=new Bc({})),this.Oo(h.initMessageHeaders,e,r),h.encodeInitMessageHeaders=!0;const v=o.join("");V(At,`Creating RPC '${t}' stream ${s}: ${v}`,h);const T=c.createWebChannel(v,h);let x=!1,S=!1;const P=new Mm({Io:k=>{S?V(At,`Not sending because RPC '${t}' stream ${s} is closed:`,k):(x||(V(At,`Opening RPC '${t}' stream ${s} transport.`),T.open(),x=!0),V(At,`RPC '${t}' stream ${s} sending:`,k),T.send(k))},To:()=>T.close()}),D=(k,L,O)=>{k.listen(L,M=>{try{O(M)}catch(B){setTimeout(()=>{throw B},0)}})};return D(T,Dn.EventType.OPEN,()=>{S||(V(At,`RPC '${t}' stream ${s} transport opened.`),P.yo())}),D(T,Dn.EventType.CLOSE,()=>{S||(S=!0,V(At,`RPC '${t}' stream ${s} transport closed`),P.So())}),D(T,Dn.EventType.ERROR,k=>{S||(S=!0,$r(At,`RPC '${t}' stream ${s} transport errored:`,k),P.So(new F(C.UNAVAILABLE,"The operation could not be completed")))}),D(T,Dn.EventType.MESSAGE,k=>{var L;if(!S){const O=k.data[0];ht(!!O);const M=O,B=M.error||((L=M[0])===null||L===void 0?void 0:L.error);if(B){V(At,`RPC '${t}' stream ${s} received error:`,B);const Y=B.status;let $=function(g){const _=lt[g];if(_!==void 0)return Yp(_)}(Y),y=B.message;$===void 0&&($=C.INTERNAL,y="Unknown error status: "+Y+" with message "+B.message),S=!0,P.So(new F($,y)),T.close()}else V(At,`RPC '${t}' stream ${s} received:`,O),P.bo(O)}}),D(u,qc.STAT_EVENT,k=>{k.stat===is.PROXY?V(At,`RPC '${t}' stream ${s} detected buffering proxy`):k.stat===is.NOPROXY&&V(At,`RPC '${t}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{P.wo()},0),P}}function Hi(){return typeof document<"u"?document:null}/**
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
 */function si(n){return new Jp(n,!0)}/**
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
 */class El{constructor(t,e,r=1e3,s=1.5,o=6e4){this.ui=t,this.timerId=e,this.ko=r,this.qo=s,this.Qo=o,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(t){this.cancel();const e=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),s=Math.max(0,e-r);s>0&&V("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ko} ms, delay with jitter: ${e} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,s,()=>(this.Uo=Date.now(),t())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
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
 */class Lm{constructor(t,e,r,s,o,c,u,h){this.ui=t,this.Ho=r,this.Jo=s,this.connection=o,this.authCredentialsProvider=c,this.appCheckCredentialsProvider=u,this.listener=h,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new El(t,e)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(t){this.u_(),this.stream.send(t)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(t,e){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,t!==4?this.t_.reset():e&&e.code===C.RESOURCE_EXHAUSTED?($e(e.toString()),$e("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):e&&e.code===C.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=t,await this.listener.mo(e)}l_(){}auth(){this.state=1;const t=this.h_(this.Yo),e=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.Yo===e&&this.P_(r,s)},r=>{t(()=>{const s=new F(C.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(s)})})}P_(t,e){const r=this.h_(this.Yo);this.stream=this.T_(t,e),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(s=>{r(()=>this.I_(s))}),this.stream.onMessage(s=>{r(()=>++this.e_==1?this.E_(s):this.onNext(s))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(t){return V("PersistentStream",`close with error: ${t}`),this.stream=null,this.close(4,t)}h_(t){return e=>{this.ui.enqueueAndForget(()=>this.Yo===t?e():(V("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class jm extends Lm{constructor(t,e,r,s,o,c){super(t,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",e,r,s,c),this.serializer=o}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(t,e){return this.connection.Bo("Write",t,e)}E_(t){return ht(!!t.streamToken),this.lastStreamToken=t.streamToken,ht(!t.writeResults||t.writeResults.length===0),this.listener.f_()}onNext(t){ht(!!t.streamToken),this.lastStreamToken=t.streamToken,this.t_.reset();const e=om(t.writeResults,t.commitTime),r=Je(t.commitTime);return this.listener.g_(r,e)}p_(){const t={};t.database=rm(this.serializer),this.a_(t)}m_(t){const e={streamToken:this.lastStreamToken,writes:t.map(r=>sm(this.serializer,r))};this.a_(e)}}/**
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
 */class $m extends class{}{constructor(t,e,r,s){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=r,this.serializer=s,this.y_=!1}w_(){if(this.y_)throw new F(C.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(t,e,r,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Mo(t,us(e,r),s,o,c)).catch(o=>{throw o.name==="FirebaseError"?(o.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new F(C.UNKNOWN,o.toString())})}Lo(t,e,r,s,o){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([c,u])=>this.connection.Lo(t,us(e,r),s,c,u,o)).catch(c=>{throw c.name==="FirebaseError"?(c.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),c):new F(C.UNKNOWN,c.toString())})}terminate(){this.y_=!0,this.connection.terminate()}}class Bm{constructor(t,e){this.asyncQueue=t,this.onlineStateHandler=e,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(t){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${t.toString()}`),this.C_("Offline")))}set(t){this.x_(),this.S_=0,t==="Online"&&(this.D_=!1),this.C_(t)}C_(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}F_(t){const e=`Could not reach Cloud Firestore backend. ${t}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?($e(e),this.D_=!1):V("OnlineStateTracker",e)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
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
 */class Um{constructor(t,e,r,s,o){this.localStore=t,this.datastore=e,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=o,this.k_._o(c=>{r.enqueueAndForget(async()=>{nr(this)&&(V("RemoteStore","Restarting streams for network reachability change."),await async function(h){const f=et(h);f.L_.add(4),await er(f),f.q_.set("Unknown"),f.L_.delete(4),await oi(f)}(this))})}),this.q_=new Bm(r,s)}}async function oi(n){if(nr(n))for(const t of n.B_)await t(!0)}async function er(n){for(const t of n.B_)await t(!1)}function nr(n){return et(n).L_.size===0}async function Il(n,t,e){if(!ei(t))throw t;n.L_.add(1),await er(n),n.q_.set("Offline"),e||(e=()=>Nm(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{V("RemoteStore","Retrying IndexedDB access"),await e(),n.L_.delete(1),await oi(n)})}function Tl(n,t){return t().catch(e=>Il(n,e,t))}async function ai(n){const t=et(n),e=Ee(t);let r=t.O_.length>0?t.O_[t.O_.length-1].batchId:-1;for(;qm(t);)try{const s=await Dm(t.localStore,r);if(s===null){t.O_.length===0&&e.o_();break}r=s.batchId,zm(t,s)}catch(s){await Il(t,s)}Al(t)&&bl(t)}function qm(n){return nr(n)&&n.O_.length<10}function zm(n,t){n.O_.push(t);const e=Ee(n);e.r_()&&e.V_&&e.m_(t.mutations)}function Al(n){return nr(n)&&!Ee(n).n_()&&n.O_.length>0}function bl(n){Ee(n).start()}async function Gm(n){Ee(n).p_()}async function Hm(n){const t=Ee(n);for(const e of n.O_)t.m_(e.mutations)}async function Km(n,t,e){const r=n.O_.shift(),s=Ms.from(r,t,e);await Tl(n,()=>n.remoteSyncer.applySuccessfulWrite(s)),await ai(n)}async function Wm(n,t){t&&Ee(n).V_&&await async function(r,s){if(function(c){return Xp(c)&&c!==C.ABORTED}(s.code)){const o=r.O_.shift();Ee(r).s_(),await Tl(r,()=>r.remoteSyncer.rejectFailedWrite(o.batchId,s)),await ai(r)}}(n,t),Al(n)&&bl(n)}async function ka(n,t){const e=et(n);e.asyncQueue.verifyOperationInProgress(),V("RemoteStore","RemoteStore received new credentials");const r=nr(e);e.L_.add(3),await er(e),r&&e.q_.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.L_.delete(3),await oi(e)}async function Qm(n,t){const e=et(n);t?(e.L_.delete(2),await oi(e)):t||(e.L_.add(2),await er(e),e.q_.set("Unknown"))}function Ee(n){return n.U_||(n.U_=function(e,r,s){const o=et(e);return o.w_(),new jm(r,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,s)}(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:Gm.bind(null,n),mo:Wm.bind(null,n),f_:Hm.bind(null,n),g_:Km.bind(null,n)}),n.B_.push(async t=>{t?(n.U_.s_(),await ai(n)):(await n.U_.stop(),n.O_.length>0&&(V("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))})),n.U_}/**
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
 */class $s{constructor(t,e,r,s,o){this.asyncQueue=t,this.timerId=e,this.targetTimeMs=r,this.op=s,this.removalCallback=o,this.deferred=new De,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(c=>{})}get promise(){return this.deferred.promise}static createAndSchedule(t,e,r,s,o){const c=Date.now()+r,u=new $s(t,e,c,s,o);return u.start(r),u}start(t){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new F(C.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(t=>this.deferred.resolve(t))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function xl(n,t){if($e("AsyncQueue",`${t}: ${n}`),ei(n))return new F(C.UNAVAILABLE,`${t}: ${n}`);throw n}class Xm{constructor(){this.queries=Va(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(e,r){const s=et(e),o=s.queries;s.queries=Va(),o.forEach((c,u)=>{for(const h of u.j_)h.onError(r)})})(this,new F(C.ABORTED,"Firestore shutting down"))}}function Va(){return new hn(n=>ol(n),sl)}function Ym(n){n.Y_.forEach(t=>{t.next()})}var Oa,Ma;(Ma=Oa||(Oa={})).ea="default",Ma.Cache="cache";class Jm{constructor(t,e,r,s,o,c){this.localStore=t,this.remoteStore=e,this.eventManager=r,this.sharedClientState=s,this.currentUser=o,this.maxConcurrentLimboResolutions=c,this.Ca={},this.Fa=new hn(u=>ol(u),sl),this.Ma=new Map,this.xa=new Set,this.Oa=new Vt(G.comparator),this.Na=new Map,this.La=new Fs,this.Ba={},this.ka=new Map,this.qa=rn.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function Zm(n,t,e){const r=rg(n);try{const s=await function(c,u){const h=et(c),f=mt.now(),v=u.reduce((S,P)=>S.add(P.key),xt());let T,x;return h.persistence.runTransaction("Locally write mutations","readwrite",S=>{let P=Hr(),D=xt();return h.cs.getEntries(S,v).next(k=>{P=k,P.forEach((L,O)=>{O.isValidDocument()||(D=D.add(L))})}).next(()=>h.localDocuments.getOverlayedDocuments(S,P)).next(k=>{T=k;const L=[];for(const O of u){const M=Hp(O,T.get(O.key).overlayedDocument);M!=null&&L.push(new Ue(O.key,M,Jc(M.value.mapValue),ae.exists(!0)))}return h.mutationQueue.addMutationBatch(S,f,L,u)}).next(k=>{x=k;const L=k.applyToLocalDocumentSet(T,D);return h.documentOverlayCache.saveOverlays(S,k.batchId,L)})}).then(()=>({batchId:x.batchId,changes:cl(T)}))}(r.localStore,t);r.sharedClientState.addPendingMutation(s.batchId),function(c,u,h){let f=c.Ba[c.currentUser.toKey()];f||(f=new Vt(tt)),f=f.insert(u,h),c.Ba[c.currentUser.toKey()]=f}(r,s.batchId,e),await ci(r,s.changes),await ai(r.remoteStore)}catch(s){const o=xl(s,"Failed to persist write");e.reject(o)}}function Fa(n,t,e){const r=et(n);if(r.isPrimaryClient&&e===0||!r.isPrimaryClient&&e===1){const s=[];r.Fa.forEach((o,c)=>{const u=c.view.Z_(t);u.snapshot&&s.push(u.snapshot)}),function(c,u){const h=et(c);h.onlineState=u;let f=!1;h.queries.forEach((v,T)=>{for(const x of T.j_)x.Z_(u)&&(f=!0)}),f&&Ym(h)}(r.eventManager,t),s.length&&r.Ca.d_(s),r.onlineState=t,r.isPrimaryClient&&r.sharedClientState.setOnlineState(t)}}async function tg(n,t){const e=et(n),r=t.batch.batchId;try{const s=await Pm(e.localStore,t);Rl(e,r,null),Sl(e,r),e.sharedClientState.updateMutationState(r,"acknowledged"),await ci(e,s)}catch(s){await Wc(s)}}async function eg(n,t,e){const r=et(n);try{const s=await function(c,u){const h=et(c);return h.persistence.runTransaction("Reject batch","readwrite-primary",f=>{let v;return h.mutationQueue.lookupMutationBatch(f,u).next(T=>(ht(T!==null),v=T.keys(),h.mutationQueue.removeMutationBatch(f,T))).next(()=>h.mutationQueue.performConsistencyCheck(f)).next(()=>h.documentOverlayCache.removeOverlaysForBatchId(f,v,u)).next(()=>h.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(f,v)).next(()=>h.localDocuments.getDocuments(f,v))})}(r.localStore,t);Rl(r,t,e),Sl(r,t),r.sharedClientState.updateMutationState(t,"rejected",e),await ci(r,s)}catch(s){await Wc(s)}}function Sl(n,t){(n.ka.get(t)||[]).forEach(e=>{e.resolve()}),n.ka.delete(t)}function Rl(n,t,e){const r=et(n);let s=r.Ba[r.currentUser.toKey()];if(s){const o=s.get(t);o&&(e?o.reject(e):o.resolve(),s=s.remove(t)),r.Ba[r.currentUser.toKey()]=s}}async function ci(n,t,e){const r=et(n),s=[],o=[],c=[];r.Fa.isEmpty()||(r.Fa.forEach((u,h)=>{c.push(r.Ka(h,t,e).then(f=>{var v;if((f||e)&&r.isPrimaryClient){const T=f?!f.fromCache:(v=void 0)===null||v===void 0?void 0:v.current;r.sharedClientState.updateQueryState(h.targetId,T?"current":"not-current")}if(f){s.push(f);const T=js.Wi(h.targetId,f);o.push(T)}}))}),await Promise.all(c),r.Ca.d_(s),await async function(h,f){const v=et(h);try{await v.persistence.runTransaction("notifyLocalViewChanges","readwrite",T=>R.forEach(f,x=>R.forEach(x.$i,S=>v.persistence.referenceDelegate.addReference(T,x.targetId,S)).next(()=>R.forEach(x.Ui,S=>v.persistence.referenceDelegate.removeReference(T,x.targetId,S)))))}catch(T){if(!ei(T))throw T;V("LocalStore","Failed to update sequence numbers: "+T)}for(const T of f){const x=T.targetId;if(!T.fromCache){const S=v.os.get(x),P=S.snapshotVersion,D=S.withLastLimboFreeSnapshotVersion(P);v.os=v.os.insert(x,D)}}}(r.localStore,o))}async function ng(n,t){const e=et(n);if(!e.currentUser.isEqual(t)){V("SyncEngine","User change. New user:",t.toKey());const r=await wl(e.localStore,t);e.currentUser=t,function(o,c){o.ka.forEach(u=>{u.forEach(h=>{h.reject(new F(C.CANCELLED,c))})}),o.ka.clear()}(e,"'waitForPendingWrites' promise is rejected due to a user change."),e.sharedClientState.handleUserChange(t,r.removedBatchIds,r.addedBatchIds),await ci(e,r.hs)}}function rg(n){const t=et(n);return t.remoteStore.remoteSyncer.applySuccessfulWrite=tg.bind(null,t),t.remoteStore.remoteSyncer.rejectFailedWrite=eg.bind(null,t),t}class La{constructor(){this.synchronizeTabs=!1}async initialize(t){this.serializer=si(t.databaseInfo.databaseId),this.sharedClientState=this.createSharedClientState(t),this.persistence=this.createPersistence(t),await this.persistence.start(),this.localStore=this.createLocalStore(t),this.gcScheduler=this.createGarbageCollectionScheduler(t,this.localStore),this.indexBackfillerScheduler=this.createIndexBackfillerScheduler(t,this.localStore)}createGarbageCollectionScheduler(t,e){return null}createIndexBackfillerScheduler(t,e){return null}createLocalStore(t){return Cm(this.persistence,new Sm,t.initialUser,this.serializer)}createPersistence(t){return new Am(Ls.Zr,this.serializer)}createSharedClientState(t){return new km}async terminate(){var t,e;(t=this.gcScheduler)===null||t===void 0||t.stop(),(e=this.indexBackfillerScheduler)===null||e===void 0||e.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}class ig{async initialize(t,e){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(e),this.remoteStore=this.createRemoteStore(e),this.eventManager=this.createEventManager(e),this.syncEngine=this.createSyncEngine(e,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Fa(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=ng.bind(null,this.syncEngine),await Qm(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return function(){return new Xm}()}createDatastore(t){const e=si(t.databaseInfo.databaseId),r=function(o){return new Fm(o)}(t.databaseInfo);return function(o,c,u,h){return new $m(o,c,u,h)}(t.authCredentials,t.appCheckCredentials,r,e)}createRemoteStore(t){return function(r,s,o,c,u){return new Um(r,s,o,c,u)}(this.localStore,this.datastore,t.asyncQueue,e=>Fa(this.syncEngine,e,0),function(){return Da.D()?new Da:new Vm}())}createSyncEngine(t,e){return function(s,o,c,u,h,f,v){const T=new Jm(s,o,c,u,h,f);return v&&(T.Qa=!0),T}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,e)}async terminate(){var t,e;await async function(s){const o=et(s);V("RemoteStore","RemoteStore shutting down."),o.L_.add(5),await er(o),o.k_.shutdown(),o.q_.set("Unknown")}(this.remoteStore),(t=this.datastore)===null||t===void 0||t.terminate(),(e=this.eventManager)===null||e===void 0||e.terminate()}}/**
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
 */class sg{constructor(t,e,r,s){this.authCredentials=t,this.appCheckCredentials=e,this.asyncQueue=r,this.databaseInfo=s,this.user=bt.UNAUTHENTICATED,this.clientId=Kc.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this.authCredentials.start(r,async o=>{V("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(V("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}verifyNotTerminated(){if(this.asyncQueue.isShuttingDown)throw new F(C.FAILED_PRECONDITION,"The client has already been terminated.")}terminate(){this.asyncQueue.enterRestrictedMode();const t=new De;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(e){const r=xl(e,"Failed to shutdown persistence");t.reject(r)}}),t.promise}}async function Ki(n,t){n.asyncQueue.verifyOperationInProgress(),V("FirestoreClient","Initializing OfflineComponentProvider");const e=n.configuration;await t.initialize(e);let r=e.initialUser;n.setCredentialChangeListener(async s=>{r.isEqual(s)||(await wl(t.localStore,s),r=s)}),t.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=t}async function ja(n,t){n.asyncQueue.verifyOperationInProgress();const e=await ag(n);V("FirestoreClient","Initializing OnlineComponentProvider"),await t.initialize(e,n.configuration),n.setCredentialChangeListener(r=>ka(t.remoteStore,r)),n.setAppCheckTokenChangeListener((r,s)=>ka(t.remoteStore,s)),n._onlineComponents=t}function og(n){return n.name==="FirebaseError"?n.code===C.FAILED_PRECONDITION||n.code===C.UNIMPLEMENTED:!(typeof DOMException<"u"&&n instanceof DOMException)||n.code===22||n.code===20||n.code===11}async function ag(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){V("FirestoreClient","Using user provided OfflineComponentProvider");try{await Ki(n,n._uninitializedComponentsProvider._offline)}catch(t){const e=t;if(!og(e))throw e;$r("Error using user provided cache. Falling back to memory cache: "+e),await Ki(n,new La)}}else V("FirestoreClient","Using default OfflineComponentProvider"),await Ki(n,new La);return n._offlineComponents}async function cg(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(V("FirestoreClient","Using user provided OnlineComponentProvider"),await ja(n,n._uninitializedComponentsProvider._online)):(V("FirestoreClient","Using default OnlineComponentProvider"),await ja(n,new ig))),n._onlineComponents}function lg(n){return cg(n).then(t=>t.syncEngine)}/**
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
 */function Cl(n){const t={};return n.timeoutSeconds!==void 0&&(t.timeoutSeconds=n.timeoutSeconds),t}/**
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
 */function Pl(n,t,e){if(!e)throw new F(C.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${t}.`)}function ug(n,t,e,r){if(t===!0&&r===!0)throw new F(C.INVALID_ARGUMENT,`${n} and ${e} cannot be used together.`)}function Ba(n){if(!G.isDocumentKey(n))throw new F(C.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Ua(n){if(G.isDocumentKey(n))throw new F(C.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Bs(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const t=function(r){return r.constructor?r.constructor.name:null}(n);return t?`a custom ${t} object`:"an object"}}return typeof n=="function"?"a function":H()}function Nl(n,t){if("_delegate"in n&&(n=n._delegate),!(n instanceof t)){if(t.name===n.constructor.name)throw new F(C.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const e=Bs(n);throw new F(C.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${e}`)}}return n}/**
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
 */class qa{constructor(t){var e,r;if(t.host===void 0){if(t.ssl!==void 0)throw new F(C.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=t.host,this.ssl=(e=t.ssl)===null||e===void 0||e;if(this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<1048576)throw new F(C.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}ug("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Cl((r=t.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(o){if(o.timeoutSeconds!==void 0){if(isNaN(o.timeoutSeconds))throw new F(C.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (must not be NaN)`);if(o.timeoutSeconds<5)throw new F(C.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (minimum allowed value is 5)`);if(o.timeoutSeconds>30)throw new F(C.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}}class li{constructor(t,e,r,s){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new qa({}),this._settingsFrozen=!1}get app(){if(!this._app)throw new F(C.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!==void 0}_setSettings(t){if(this._settingsFrozen)throw new F(C.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new qa(t),t.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new Yf;switch(r.type){case"firstParty":return new ep(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new F(C.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(t.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask||(this._terminateTask=this._terminate()),this._terminateTask}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){const r=$a.get(e);r&&(V("ComponentProvider","Removing Datastore"),$a.delete(e),r.terminate())}(this),Promise.resolve()}}function hg(n,t,e,r={}){var s;const o=(n=Nl(n,li))._getSettings(),c=`${t}:${e}`;if(o.host!=="firestore.googleapis.com"&&o.host!==c&&$r("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),n._setSettings(Object.assign(Object.assign({},o),{host:c,ssl:!1})),r.mockUserToken){let u,h;if(typeof r.mockUserToken=="string")u=r.mockUserToken,h=bt.MOCK_USER;else{u=uh(r.mockUserToken,(s=n._app)===null||s===void 0?void 0:s.options.projectId);const f=r.mockUserToken.sub||r.mockUserToken.user_id;if(!f)throw new F(C.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");h=new bt(f)}n._authCredentials=new Jf(new Hc(u,h))}}/**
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
 */class Us{constructor(t,e,r){this.converter=e,this._query=r,this.type="query",this.firestore=t}withConverter(t){return new Us(this.firestore,t,this._query)}}class ce{constructor(t,e,r){this.converter=e,this._key=r,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ye(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new ce(this.firestore,t,this._key)}}class ye extends Us{constructor(t,e,r){super(t,e,Cp(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const t=this._path.popLast();return t.isEmpty()?null:new ce(this.firestore,null,new G(t))}withConverter(t){return new ye(this.firestore,t,this._path)}}function dg(n,t,...e){if(n=Me(n),Pl("collection","path",t),n instanceof li){const r=ot.fromString(t,...e);return Ua(r),new ye(n,null,r)}{if(!(n instanceof ce||n instanceof ye))throw new F(C.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ot.fromString(t,...e));return Ua(r),new ye(n.firestore,null,r)}}function fg(n,t,...e){if(n=Me(n),arguments.length===1&&(t=Kc.newId()),Pl("doc","path",t),n instanceof li){const r=ot.fromString(t,...e);return Ba(r),new ce(n,null,new G(r))}{if(!(n instanceof ce||n instanceof ye))throw new F(C.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ot.fromString(t,...e));return Ba(r),new ce(n.firestore,n instanceof ye?n.converter:null,new G(r))}}/**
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
 */class pg{constructor(){this.au=Promise.resolve(),this.uu=[],this.cu=!1,this.lu=[],this.hu=null,this.Pu=!1,this.Iu=!1,this.Tu=[],this.t_=new El(this,"async_queue_retry"),this.Eu=()=>{const e=Hi();e&&V("AsyncQueue","Visibility state changed to "+e.visibilityState),this.t_.jo()};const t=Hi();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Eu)}get isShuttingDown(){return this.cu}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.du(),this.Au(t)}enterRestrictedMode(t){if(!this.cu){this.cu=!0,this.Iu=t||!1;const e=Hi();e&&typeof e.removeEventListener=="function"&&e.removeEventListener("visibilitychange",this.Eu)}}enqueue(t){if(this.du(),this.cu)return new Promise(()=>{});const e=new De;return this.Au(()=>this.cu&&this.Iu?Promise.resolve():(t().then(e.resolve,e.reject),e.promise)).then(()=>e.promise)}enqueueRetryable(t){this.enqueueAndForget(()=>(this.uu.push(t),this.Ru()))}async Ru(){if(this.uu.length!==0){try{await this.uu[0](),this.uu.shift(),this.t_.reset()}catch(t){if(!ei(t))throw t;V("AsyncQueue","Operation failed with retryable error: "+t)}this.uu.length>0&&this.t_.Go(()=>this.Ru())}}Au(t){const e=this.au.then(()=>(this.Pu=!0,t().catch(r=>{this.hu=r,this.Pu=!1;const s=function(c){let u=c.message||"";return c.stack&&(u=c.stack.includes(c.message)?c.stack:c.message+`
`+c.stack),u}(r);throw $e("INTERNAL UNHANDLED ERROR: ",s),r}).then(r=>(this.Pu=!1,r))));return this.au=e,e}enqueueAfterDelay(t,e,r){this.du(),this.Tu.indexOf(t)>-1&&(e=0);const s=$s.createAndSchedule(this,t,e,r,o=>this.Vu(o));return this.lu.push(s),s}du(){this.hu&&H()}verifyOperationInProgress(){}async mu(){let t;do t=this.au,await t;while(t!==this.au)}fu(t){for(const e of this.lu)if(e.timerId===t)return!0;return!1}gu(t){return this.mu().then(()=>{this.lu.sort((e,r)=>e.targetTimeMs-r.targetTimeMs);for(const e of this.lu)if(e.skipDelay(),t!=="all"&&e.timerId===t)break;return this.mu()})}pu(t){this.Tu.push(t)}Vu(t){const e=this.lu.indexOf(t);this.lu.splice(e,1)}}class Dl extends li{constructor(t,e,r,s){super(t,e,r,s),this.type="firestore",this._queue=function(){return new pg}(),this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}_terminate(){return this._firestoreClient||kl(this),this._firestoreClient.terminate()}}function mg(n,t){const e=typeof n=="object"?n:pc(),r=typeof n=="string"?n:"(default)",s=Jn(e,"firestore").getImmediate({identifier:r});if(!s._initialized){const o=ch("firestore");o&&hg(s,...o)}return s}function gg(n){return n._firestoreClient||kl(n),n._firestoreClient.verifyNotTerminated(),n._firestoreClient}function kl(n){var t,e,r;const s=n._freezeSettings(),o=function(u,h,f,v){return new mp(u,h,f,v.host,v.ssl,v.experimentalForceLongPolling,v.experimentalAutoDetectLongPolling,Cl(v.experimentalLongPollingOptions),v.useFetchStreams)}(n._databaseId,((t=n._app)===null||t===void 0?void 0:t.options.appId)||"",n._persistenceKey,s);n._firestoreClient=new sg(n._authCredentials,n._appCheckCredentials,n._queue,o),!((e=s.localCache)===null||e===void 0)&&e._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._firestoreClient._uninitializedComponentsProvider={_offlineKind:s.localCache.kind,_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider})}/**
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
 */class Wn{constructor(t){this._byteString=t}static fromBase64String(t){try{return new Wn(ee.fromBase64String(t))}catch(e){throw new F(C.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(t){return new Wn(ee.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}}/**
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
 */class Vl{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new F(C.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new vt(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}}/**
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
 */class qs{constructor(t){this._methodName=t}}/**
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
 */class Ol{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new F(C.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new F(C.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(t){return tt(this._lat,t._lat)||tt(this._long,t._long)}}/**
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
 */class Ml{constructor(t){this._values=(t||[]).map(e=>e)}toArray(){return this._values.map(t=>t)}isEqual(t){return function(r,s){if(r.length!==s.length)return!1;for(let o=0;o<r.length;++o)if(r[o]!==s[o])return!1;return!0}(this._values,t._values)}}/**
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
 */const yg=/^__.*__$/;class _g{constructor(t,e,r){this.data=t,this.fieldMask=e,this.fieldTransforms=r}toMutation(t,e){return this.fieldMask!==null?new Ue(t,this.data,this.fieldMask,e,this.fieldTransforms):new tr(t,this.data,e,this.fieldTransforms)}}function Fl(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw H()}}class zs{constructor(t,e,r,s,o,c){this.settings=t,this.databaseId=e,this.serializer=r,this.ignoreUndefinedProperties=s,o===void 0&&this.yu(),this.fieldTransforms=o||[],this.fieldMask=c||[]}get path(){return this.settings.path}get wu(){return this.settings.wu}Su(t){return new zs(Object.assign(Object.assign({},this.settings),t),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}bu(t){var e;const r=(e=this.path)===null||e===void 0?void 0:e.child(t),s=this.Su({path:r,Du:!1});return s.vu(t),s}Cu(t){var e;const r=(e=this.path)===null||e===void 0?void 0:e.child(t),s=this.Su({path:r,Du:!1});return s.yu(),s}Fu(t){return this.Su({path:void 0,Du:!0})}Mu(t){return Wr(t,this.settings.methodName,this.settings.xu||!1,this.path,this.settings.Ou)}contains(t){return this.fieldMask.find(e=>t.isPrefixOf(e))!==void 0||this.fieldTransforms.find(e=>t.isPrefixOf(e.field))!==void 0}yu(){if(this.path)for(let t=0;t<this.path.length;t++)this.vu(this.path.get(t))}vu(t){if(t.length===0)throw this.Mu("Document fields must not be empty");if(Fl(this.wu)&&yg.test(t))throw this.Mu('Document fields cannot begin and end with "__"')}}class vg{constructor(t,e,r){this.databaseId=t,this.ignoreUndefinedProperties=e,this.serializer=r||si(t)}Nu(t,e,r,s=!1){return new zs({wu:t,methodName:e,Ou:r,path:vt.emptyPath(),Du:!1,xu:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function wg(n){const t=n._freezeSettings(),e=si(n._databaseId);return new vg(n._databaseId,!!t.ignoreUndefinedProperties,e)}function Eg(n,t,e,r,s,o={}){const c=n.Nu(o.merge||o.mergeFields?2:0,t,e,s);Bl("Data must be an object, but it was:",c,r);const u=jl(r,c);let h,f;if(o.merge)h=new Xt(c.fieldMask),f=c.fieldTransforms;else if(o.mergeFields){const v=[];for(const T of o.mergeFields){const x=Ig(t,T,e);if(!c.contains(x))throw new F(C.INVALID_ARGUMENT,`Field '${x}' is specified in your field mask but missing from your input data.`);bg(v,x)||v.push(x)}h=new Xt(v),f=c.fieldTransforms.filter(T=>h.covers(T.field))}else h=null,f=c.fieldTransforms;return new _g(new Qt(u),h,f)}class Gs extends qs{_toFieldTransform(t){return new Up(t.path,new Gn)}isEqual(t){return t instanceof Gs}}function Ll(n,t){if($l(n=Me(n)))return Bl("Unsupported field value:",t,n),jl(n,t);if(n instanceof qs)return function(r,s){if(!Fl(s.wu))throw s.Mu(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Mu(`${r._methodName}() is not currently supported inside arrays`);const o=r._toFieldTransform(s);o&&s.fieldTransforms.push(o)}(n,t),null;if(n===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),n instanceof Array){if(t.settings.Du&&t.wu!==4)throw t.Mu("Nested arrays are not supported");return function(r,s){const o=[];let c=0;for(const u of r){let h=Ll(u,s.Fu(c));h==null&&(h={nullValue:"NULL_VALUE"}),o.push(h),c++}return{arrayValue:{values:o}}}(n,t)}return function(r,s){if((r=Me(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return jp(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const o=mt.fromDate(r);return{timestampValue:ls(s.serializer,o)}}if(r instanceof mt){const o=new mt(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:ls(s.serializer,o)}}if(r instanceof Ol)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Wn)return{bytesValue:Zp(s.serializer,r._byteString)};if(r instanceof ce){const o=s.databaseId,c=r.firestore._databaseId;if(!c.isEqual(o))throw s.Mu(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:_l(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Ml)return function(c,u){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:c.toArray().map(h=>{if(typeof h!="number")throw u.Mu("VectorValues must only contain numeric values.");return Os(u.serializer,h)})}}}}}}(r,s);throw s.Mu(`Unsupported field value: ${Bs(r)}`)}(n,t)}function jl(n,t){const e={};return Xc(n)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):Zn(n,(r,s)=>{const o=Ll(s,t.bu(r));o!=null&&(e[r]=o)}),{mapValue:{fields:e}}}function $l(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof mt||n instanceof Ol||n instanceof Wn||n instanceof ce||n instanceof qs||n instanceof Ml)}function Bl(n,t,e){if(!$l(e)||!function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)}(e)){const r=Bs(e);throw r==="an object"?t.Mu(n+" a custom object"):t.Mu(n+" "+r)}}function Ig(n,t,e){if((t=Me(t))instanceof Vl)return t._internalPath;if(typeof t=="string")return Ag(n,t);throw Wr("Field path arguments must be of type string or ",n,!1,void 0,e)}const Tg=new RegExp("[~\\*/\\[\\]]");function Ag(n,t,e){if(t.search(Tg)>=0)throw Wr(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,e);try{return new Vl(...t.split("."))._internalPath}catch{throw Wr(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,e)}}function Wr(n,t,e,r,s){const o=r&&!r.isEmpty(),c=s!==void 0;let u=`Function ${t}() called with invalid data`;e&&(u+=" (via `toFirestore()`)"),u+=". ";let h="";return(o||c)&&(h+=" (found",o&&(h+=` in field ${r}`),c&&(h+=` in document ${s}`),h+=")"),new F(C.INVALID_ARGUMENT,u+n+h)}function bg(n,t){return n.some(e=>e.isEqual(t))}/**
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
 */function xg(n,t,e){let r;return r=n?n.toFirestore(t):t,r}function Sg(n,t){const e=Nl(n.firestore,Dl),r=fg(n),s=xg(n.converter,t);return Rg(e,[Eg(wg(n.firestore),"addDoc",r._key,s,n.converter!==null,{}).toMutation(r._key,ae.exists(!1))]).then(()=>r)}function Rg(n,t){return function(r,s){const o=new De;return r.asyncQueue.enqueueAndForget(async()=>Zm(await lg(r),s,o)),o.promise}(gg(n),t)}function Cg(){return new Gs("serverTimestamp")}(function(t,e=!0){(function(s){un=s})(vd),_e(new le("firestore",(r,{instanceIdentifier:s,options:o})=>{const c=r.getProvider("app").getImmediate(),u=new Dl(new Zf(r.getProvider("auth-internal")),new rp(r.getProvider("app-check-internal")),function(f,v){if(!Object.prototype.hasOwnProperty.apply(f.options,["projectId"]))throw new F(C.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new qr(f.options.projectId,v)}(c,s),c);return o=Object.assign({useFetchStreams:e},o),u._setSettings(o),u},"PUBLIC").setMultipleInstances(!0)),te(ya,"4.7.2",t),te(ya,"4.7.2","esm2017")})();const Pg={apiKey:"AIzaSyCo0CCZO1dWl_VtzDKIM9YgeSRHuIV_ZI0",authDomain:"iserviceweb-101ba.firebaseapp.com",projectId:"iserviceweb-101ba",storageBucket:"iserviceweb-101ba.appspot.com",messagingSenderId:"430589400135",appId:"1:430589400135:web:ff7487b4fc2fbcb1180d62",measurementId:"G-NBQE7PCG7X"},Ul=fc(Pg);Kf(Ul);const Ng=mg(Ul),Qn={_origin:"https://api.emailjs.com"},Dg=(n,t="https://api.emailjs.com")=>{Qn._userID=n,Qn._origin=t},ql=(n,t,e)=>{if(!n)throw"The user ID is required. Visit https://dashboard.emailjs.com/admin/integration";if(!t)throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!e)throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates";return!0};class za{constructor(t){this.status=t.status,this.text=t.responseText}}const zl=(n,t,e={})=>new Promise((r,s)=>{const o=new XMLHttpRequest;o.addEventListener("load",({target:c})=>{const u=new za(c);u.status===200||u.text==="OK"?r(u):s(u)}),o.addEventListener("error",({target:c})=>{s(new za(c))}),o.open("POST",Qn._origin+n,!0),Object.keys(e).forEach(c=>{o.setRequestHeader(c,e[c])}),o.send(t)}),kg=(n,t,e,r)=>{const s=r||Qn._userID;return ql(s,n,t),zl("/api/v1.0/email/send",JSON.stringify({lib_version:"3.2.0",user_id:s,service_id:n,template_id:t,template_params:e}),{"Content-type":"application/json"})},Vg=n=>{let t;if(typeof n=="string"?t=document.querySelector(n):t=n,!t||t.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of form";return t},Og=(n,t,e,r)=>{const s=r||Qn._userID,o=Vg(e);ql(s,n,t);const c=new FormData(o);return c.append("lib_version","3.2.0"),c.append("service_id",n),c.append("template_id",t),c.append("user_id",s),zl("/api/v1.0/email/send-form",c)},Mg={init:Dg,send:kg,sendForm:Og};var Dt=function(){return Dt=Object.assign||function(t){for(var e,r=1,s=arguments.length;r<s;r++){e=arguments[r];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},Dt.apply(this,arguments)};function Xn(n,t,e){if(e||arguments.length===2)for(var r=0,s=t.length,o;r<s;r++)(o||!(r in t))&&(o||(o=Array.prototype.slice.call(t,0,r)),o[r]=t[r]);return n.concat(o||Array.prototype.slice.call(t))}var rt="-ms-",jn="-moz-",J="-webkit-",Gl="comm",ui="rule",Hs="decl",Fg="@import",Hl="@keyframes",Lg="@layer",Kl=Math.abs,Ks=String.fromCharCode,ds=Object.assign;function jg(n,t){return ft(n,0)^45?(((t<<2^ft(n,0))<<2^ft(n,1))<<2^ft(n,2))<<2^ft(n,3):0}function Wl(n){return n.trim()}function oe(n,t){return(n=t.exec(n))?n[0]:n}function z(n,t,e){return n.replace(t,e)}function Pr(n,t,e){return n.indexOf(t,e)}function ft(n,t){return n.charCodeAt(t)|0}function sn(n,t,e){return n.slice(t,e)}function Zt(n){return n.length}function Ql(n){return n.length}function kn(n,t){return t.push(n),n}function $g(n,t){return n.map(t).join("")}function Ga(n,t){return n.filter(function(e){return!oe(e,t)})}var hi=1,on=1,Xl=0,qt=0,ut=0,dn="";function di(n,t,e,r,s,o,c,u){return{value:n,root:t,parent:e,type:r,props:s,children:o,line:hi,column:on,length:c,return:"",siblings:u}}function pe(n,t){return ds(di("",null,null,"",null,null,0,n.siblings),n,{length:-n.length},t)}function Qe(n){for(;n.root;)n=pe(n.root,{children:[n]});kn(n,n.siblings)}function Bg(){return ut}function Ug(){return ut=qt>0?ft(dn,--qt):0,on--,ut===10&&(on=1,hi--),ut}function Yt(){return ut=qt<Xl?ft(dn,qt++):0,on++,ut===10&&(on=1,hi++),ut}function Ve(){return ft(dn,qt)}function Nr(){return qt}function fi(n,t){return sn(dn,n,t)}function fs(n){switch(n){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function qg(n){return hi=on=1,Xl=Zt(dn=n),qt=0,[]}function zg(n){return dn="",n}function Wi(n){return Wl(fi(qt-1,ps(n===91?n+2:n===40?n+1:n)))}function Gg(n){for(;(ut=Ve())&&ut<33;)Yt();return fs(n)>2||fs(ut)>3?"":" "}function Hg(n,t){for(;--t&&Yt()&&!(ut<48||ut>102||ut>57&&ut<65||ut>70&&ut<97););return fi(n,Nr()+(t<6&&Ve()==32&&Yt()==32))}function ps(n){for(;Yt();)switch(ut){case n:return qt;case 34:case 39:n!==34&&n!==39&&ps(ut);break;case 40:n===41&&ps(n);break;case 92:Yt();break}return qt}function Kg(n,t){for(;Yt()&&n+ut!==57;)if(n+ut===84&&Ve()===47)break;return"/*"+fi(t,qt-1)+"*"+Ks(n===47?n:Yt())}function Wg(n){for(;!fs(Ve());)Yt();return fi(n,qt)}function Qg(n){return zg(Dr("",null,null,null,[""],n=qg(n),0,[0],n))}function Dr(n,t,e,r,s,o,c,u,h){for(var f=0,v=0,T=c,x=0,S=0,P=0,D=1,k=1,L=1,O=0,M="",B=s,Y=o,$=r,y=M;k;)switch(P=O,O=Yt()){case 40:if(P!=108&&ft(y,T-1)==58){Pr(y+=z(Wi(O),"&","&\f"),"&\f",Kl(f?u[f-1]:0))!=-1&&(L=-1);break}case 34:case 39:case 91:y+=Wi(O);break;case 9:case 10:case 13:case 32:y+=Gg(P);break;case 92:y+=Hg(Nr()-1,7);continue;case 47:switch(Ve()){case 42:case 47:kn(Xg(Kg(Yt(),Nr()),t,e,h),h);break;default:y+="/"}break;case 123*D:u[f++]=Zt(y)*L;case 125*D:case 59:case 0:switch(O){case 0:case 125:k=0;case 59+v:L==-1&&(y=z(y,/\f/g,"")),S>0&&Zt(y)-T&&kn(S>32?Ka(y+";",r,e,T-1,h):Ka(z(y," ","")+";",r,e,T-2,h),h);break;case 59:y+=";";default:if(kn($=Ha(y,t,e,f,v,s,u,M,B=[],Y=[],T,o),o),O===123)if(v===0)Dr(y,t,$,$,B,o,T,u,Y);else switch(x===99&&ft(y,3)===110?100:x){case 100:case 108:case 109:case 115:Dr(n,$,$,r&&kn(Ha(n,$,$,0,0,s,u,M,s,B=[],T,Y),Y),s,Y,T,u,r?B:Y);break;default:Dr(y,$,$,$,[""],Y,0,u,Y)}}f=v=S=0,D=L=1,M=y="",T=c;break;case 58:T=1+Zt(y),S=P;default:if(D<1){if(O==123)--D;else if(O==125&&D++==0&&Ug()==125)continue}switch(y+=Ks(O),O*D){case 38:L=v>0?1:(y+="\f",-1);break;case 44:u[f++]=(Zt(y)-1)*L,L=1;break;case 64:Ve()===45&&(y+=Wi(Yt())),x=Ve(),v=T=Zt(M=y+=Wg(Nr())),O++;break;case 45:P===45&&Zt(y)==2&&(D=0)}}return o}function Ha(n,t,e,r,s,o,c,u,h,f,v,T){for(var x=s-1,S=s===0?o:[""],P=Ql(S),D=0,k=0,L=0;D<r;++D)for(var O=0,M=sn(n,x+1,x=Kl(k=c[D])),B=n;O<P;++O)(B=Wl(k>0?S[O]+" "+M:z(M,/&\f/g,S[O])))&&(h[L++]=B);return di(n,t,e,s===0?ui:u,h,f,v,T)}function Xg(n,t,e,r){return di(n,t,e,Gl,Ks(Bg()),sn(n,2,-2),0,r)}function Ka(n,t,e,r,s){return di(n,t,e,Hs,sn(n,0,r),sn(n,r+1,-1),r,s)}function Yl(n,t,e){switch(jg(n,t)){case 5103:return J+"print-"+n+n;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return J+n+n;case 4789:return jn+n+n;case 5349:case 4246:case 4810:case 6968:case 2756:return J+n+jn+n+rt+n+n;case 5936:switch(ft(n,t+11)){case 114:return J+n+rt+z(n,/[svh]\w+-[tblr]{2}/,"tb")+n;case 108:return J+n+rt+z(n,/[svh]\w+-[tblr]{2}/,"tb-rl")+n;case 45:return J+n+rt+z(n,/[svh]\w+-[tblr]{2}/,"lr")+n}case 6828:case 4268:case 2903:return J+n+rt+n+n;case 6165:return J+n+rt+"flex-"+n+n;case 5187:return J+n+z(n,/(\w+).+(:[^]+)/,J+"box-$1$2"+rt+"flex-$1$2")+n;case 5443:return J+n+rt+"flex-item-"+z(n,/flex-|-self/g,"")+(oe(n,/flex-|baseline/)?"":rt+"grid-row-"+z(n,/flex-|-self/g,""))+n;case 4675:return J+n+rt+"flex-line-pack"+z(n,/align-content|flex-|-self/g,"")+n;case 5548:return J+n+rt+z(n,"shrink","negative")+n;case 5292:return J+n+rt+z(n,"basis","preferred-size")+n;case 6060:return J+"box-"+z(n,"-grow","")+J+n+rt+z(n,"grow","positive")+n;case 4554:return J+z(n,/([^-])(transform)/g,"$1"+J+"$2")+n;case 6187:return z(z(z(n,/(zoom-|grab)/,J+"$1"),/(image-set)/,J+"$1"),n,"")+n;case 5495:case 3959:return z(n,/(image-set\([^]*)/,J+"$1$`$1");case 4968:return z(z(n,/(.+:)(flex-)?(.*)/,J+"box-pack:$3"+rt+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+J+n+n;case 4200:if(!oe(n,/flex-|baseline/))return rt+"grid-column-align"+sn(n,t)+n;break;case 2592:case 3360:return rt+z(n,"template-","")+n;case 4384:case 3616:return e&&e.some(function(r,s){return t=s,oe(r.props,/grid-\w+-end/)})?~Pr(n+(e=e[t].value),"span",0)?n:rt+z(n,"-start","")+n+rt+"grid-row-span:"+(~Pr(e,"span",0)?oe(e,/\d+/):+oe(e,/\d+/)-+oe(n,/\d+/))+";":rt+z(n,"-start","")+n;case 4896:case 4128:return e&&e.some(function(r){return oe(r.props,/grid-\w+-start/)})?n:rt+z(z(n,"-end","-span"),"span ","")+n;case 4095:case 3583:case 4068:case 2532:return z(n,/(.+)-inline(.+)/,J+"$1$2")+n;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Zt(n)-1-t>6)switch(ft(n,t+1)){case 109:if(ft(n,t+4)!==45)break;case 102:return z(n,/(.+:)(.+)-([^]+)/,"$1"+J+"$2-$3$1"+jn+(ft(n,t+3)==108?"$3":"$2-$3"))+n;case 115:return~Pr(n,"stretch",0)?Yl(z(n,"stretch","fill-available"),t,e)+n:n}break;case 5152:case 5920:return z(n,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,s,o,c,u,h,f){return rt+s+":"+o+f+(c?rt+s+"-span:"+(u?h:+h-+o)+f:"")+n});case 4949:if(ft(n,t+6)===121)return z(n,":",":"+J)+n;break;case 6444:switch(ft(n,ft(n,14)===45?18:11)){case 120:return z(n,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+J+(ft(n,14)===45?"inline-":"")+"box$3$1"+J+"$2$3$1"+rt+"$2box$3")+n;case 100:return z(n,":",":"+rt)+n}break;case 5719:case 2647:case 2135:case 3927:case 2391:return z(n,"scroll-","scroll-snap-")+n}return n}function Qr(n,t){for(var e="",r=0;r<n.length;r++)e+=t(n[r],r,n,t)||"";return e}function Yg(n,t,e,r){switch(n.type){case Lg:if(n.children.length)break;case Fg:case Hs:return n.return=n.return||n.value;case Gl:return"";case Hl:return n.return=n.value+"{"+Qr(n.children,r)+"}";case ui:if(!Zt(n.value=n.props.join(",")))return""}return Zt(e=Qr(n.children,r))?n.return=n.value+"{"+e+"}":""}function Jg(n){var t=Ql(n);return function(e,r,s,o){for(var c="",u=0;u<t;u++)c+=n[u](e,r,s,o)||"";return c}}function Zg(n){return function(t){t.root||(t=t.return)&&n(t)}}function ty(n,t,e,r){if(n.length>-1&&!n.return)switch(n.type){case Hs:n.return=Yl(n.value,n.length,e);return;case Hl:return Qr([pe(n,{value:z(n.value,"@","@"+J)})],r);case ui:if(n.length)return $g(e=n.props,function(s){switch(oe(s,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Qe(pe(n,{props:[z(s,/:(read-\w+)/,":"+jn+"$1")]})),Qe(pe(n,{props:[s]})),ds(n,{props:Ga(e,r)});break;case"::placeholder":Qe(pe(n,{props:[z(s,/:(plac\w+)/,":"+J+"input-$1")]})),Qe(pe(n,{props:[z(s,/:(plac\w+)/,":"+jn+"$1")]})),Qe(pe(n,{props:[z(s,/:(plac\w+)/,rt+"input-$1")]})),Qe(pe(n,{props:[s]})),ds(n,{props:Ga(e,r)});break}return""})}}var ey={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},Lt={},an=typeof process<"u"&&Lt!==void 0&&(Lt.REACT_APP_SC_ATTR||Lt.SC_ATTR)||"data-styled",Jl="active",Zl="data-styled-version",pi="6.1.13",Ws=`/*!sc*/
`,Xr=typeof window<"u"&&"HTMLElement"in window,ny=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&Lt!==void 0&&Lt.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&Lt.REACT_APP_SC_DISABLE_SPEEDY!==""?Lt.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&Lt.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&Lt!==void 0&&Lt.SC_DISABLE_SPEEDY!==void 0&&Lt.SC_DISABLE_SPEEDY!==""&&Lt.SC_DISABLE_SPEEDY!=="false"&&Lt.SC_DISABLE_SPEEDY),mi=Object.freeze([]),cn=Object.freeze({});function ry(n,t,e){return e===void 0&&(e=cn),n.theme!==e.theme&&n.theme||t||e.theme}var tu=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),iy=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,sy=/(^-|-$)/g;function Wa(n){return n.replace(iy,"-").replace(sy,"")}var oy=/(a)(d)/gi,br=52,Qa=function(n){return String.fromCharCode(n+(n>25?39:97))};function ms(n){var t,e="";for(t=Math.abs(n);t>br;t=t/br|0)e=Qa(t%br)+e;return(Qa(t%br)+e).replace(oy,"$1-$2")}var Qi,eu=5381,Ye=function(n,t){for(var e=t.length;e;)n=33*n^t.charCodeAt(--e);return n},nu=function(n){return Ye(eu,n)};function ru(n){return ms(nu(n)>>>0)}function ay(n){return n.displayName||n.name||"Component"}function Xi(n){return typeof n=="string"&&!0}var iu=typeof Symbol=="function"&&Symbol.for,su=iu?Symbol.for("react.memo"):60115,cy=iu?Symbol.for("react.forward_ref"):60112,ly={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},uy={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},ou={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},hy=((Qi={})[cy]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Qi[su]=ou,Qi);function Xa(n){return("type"in(t=n)&&t.type.$$typeof)===su?ou:"$$typeof"in n?hy[n.$$typeof]:ly;var t}var dy=Object.defineProperty,fy=Object.getOwnPropertyNames,Ya=Object.getOwnPropertySymbols,py=Object.getOwnPropertyDescriptor,my=Object.getPrototypeOf,Ja=Object.prototype;function au(n,t,e){if(typeof t!="string"){if(Ja){var r=my(t);r&&r!==Ja&&au(n,r,e)}var s=fy(t);Ya&&(s=s.concat(Ya(t)));for(var o=Xa(n),c=Xa(t),u=0;u<s.length;++u){var h=s[u];if(!(h in uy||e&&e[h]||c&&h in c||o&&h in o)){var f=py(t,h);try{dy(n,h,f)}catch{}}}}return n}function ln(n){return typeof n=="function"}function Qs(n){return typeof n=="object"&&"styledComponentId"in n}function Ne(n,t){return n&&t?"".concat(n," ").concat(t):n||t||""}function gs(n,t){if(n.length===0)return"";for(var e=n[0],r=1;r<n.length;r++)e+=n[r];return e}function Yn(n){return n!==null&&typeof n=="object"&&n.constructor.name===Object.name&&!("props"in n&&n.$$typeof)}function ys(n,t,e){if(e===void 0&&(e=!1),!e&&!Yn(n)&&!Array.isArray(n))return t;if(Array.isArray(t))for(var r=0;r<t.length;r++)n[r]=ys(n[r],t[r]);else if(Yn(t))for(var r in t)n[r]=ys(n[r],t[r]);return n}function Xs(n,t){Object.defineProperty(n,"toString",{value:t})}function rr(n){for(var t=[],e=1;e<arguments.length;e++)t[e-1]=arguments[e];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(n," for more information.").concat(t.length>0?" Args: ".concat(t.join(", ")):""))}var gy=function(){function n(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t}return n.prototype.indexOfGroup=function(t){for(var e=0,r=0;r<t;r++)e+=this.groupSizes[r];return e},n.prototype.insertRules=function(t,e){if(t>=this.groupSizes.length){for(var r=this.groupSizes,s=r.length,o=s;t>=o;)if((o<<=1)<0)throw rr(16,"".concat(t));this.groupSizes=new Uint32Array(o),this.groupSizes.set(r),this.length=o;for(var c=s;c<o;c++)this.groupSizes[c]=0}for(var u=this.indexOfGroup(t+1),h=(c=0,e.length);c<h;c++)this.tag.insertRule(u,e[c])&&(this.groupSizes[t]++,u++)},n.prototype.clearGroup=function(t){if(t<this.length){var e=this.groupSizes[t],r=this.indexOfGroup(t),s=r+e;this.groupSizes[t]=0;for(var o=r;o<s;o++)this.tag.deleteRule(r)}},n.prototype.getGroup=function(t){var e="";if(t>=this.length||this.groupSizes[t]===0)return e;for(var r=this.groupSizes[t],s=this.indexOfGroup(t),o=s+r,c=s;c<o;c++)e+="".concat(this.tag.getRule(c)).concat(Ws);return e},n}(),kr=new Map,Yr=new Map,Vr=1,xr=function(n){if(kr.has(n))return kr.get(n);for(;Yr.has(Vr);)Vr++;var t=Vr++;return kr.set(n,t),Yr.set(t,n),t},yy=function(n,t){Vr=t+1,kr.set(n,t),Yr.set(t,n)},_y="style[".concat(an,"][").concat(Zl,'="').concat(pi,'"]'),vy=new RegExp("^".concat(an,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),wy=function(n,t,e){for(var r,s=e.split(","),o=0,c=s.length;o<c;o++)(r=s[o])&&n.registerName(t,r)},Ey=function(n,t){for(var e,r=((e=t.textContent)!==null&&e!==void 0?e:"").split(Ws),s=[],o=0,c=r.length;o<c;o++){var u=r[o].trim();if(u){var h=u.match(vy);if(h){var f=0|parseInt(h[1],10),v=h[2];f!==0&&(yy(v,f),wy(n,v,h[3]),n.getTag().insertRules(f,s)),s.length=0}else s.push(u)}}},Za=function(n){for(var t=document.querySelectorAll(_y),e=0,r=t.length;e<r;e++){var s=t[e];s&&s.getAttribute(an)!==Jl&&(Ey(n,s),s.parentNode&&s.parentNode.removeChild(s))}};function Iy(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var cu=function(n){var t=document.head,e=n||t,r=document.createElement("style"),s=function(u){var h=Array.from(u.querySelectorAll("style[".concat(an,"]")));return h[h.length-1]}(e),o=s!==void 0?s.nextSibling:null;r.setAttribute(an,Jl),r.setAttribute(Zl,pi);var c=Iy();return c&&r.setAttribute("nonce",c),e.insertBefore(r,o),r},Ty=function(){function n(t){this.element=cu(t),this.element.appendChild(document.createTextNode("")),this.sheet=function(e){if(e.sheet)return e.sheet;for(var r=document.styleSheets,s=0,o=r.length;s<o;s++){var c=r[s];if(c.ownerNode===e)return c}throw rr(17)}(this.element),this.length=0}return n.prototype.insertRule=function(t,e){try{return this.sheet.insertRule(e,t),this.length++,!0}catch{return!1}},n.prototype.deleteRule=function(t){this.sheet.deleteRule(t),this.length--},n.prototype.getRule=function(t){var e=this.sheet.cssRules[t];return e&&e.cssText?e.cssText:""},n}(),Ay=function(){function n(t){this.element=cu(t),this.nodes=this.element.childNodes,this.length=0}return n.prototype.insertRule=function(t,e){if(t<=this.length&&t>=0){var r=document.createTextNode(e);return this.element.insertBefore(r,this.nodes[t]||null),this.length++,!0}return!1},n.prototype.deleteRule=function(t){this.element.removeChild(this.nodes[t]),this.length--},n.prototype.getRule=function(t){return t<this.length?this.nodes[t].textContent:""},n}(),by=function(){function n(t){this.rules=[],this.length=0}return n.prototype.insertRule=function(t,e){return t<=this.length&&(this.rules.splice(t,0,e),this.length++,!0)},n.prototype.deleteRule=function(t){this.rules.splice(t,1),this.length--},n.prototype.getRule=function(t){return t<this.length?this.rules[t]:""},n}(),tc=Xr,xy={isServer:!Xr,useCSSOMInjection:!ny},lu=function(){function n(t,e,r){t===void 0&&(t=cn),e===void 0&&(e={});var s=this;this.options=Dt(Dt({},xy),t),this.gs=e,this.names=new Map(r),this.server=!!t.isServer,!this.server&&Xr&&tc&&(tc=!1,Za(this)),Xs(this,function(){return function(o){for(var c=o.getTag(),u=c.length,h="",f=function(T){var x=function(L){return Yr.get(L)}(T);if(x===void 0)return"continue";var S=o.names.get(x),P=c.getGroup(T);if(S===void 0||!S.size||P.length===0)return"continue";var D="".concat(an,".g").concat(T,'[id="').concat(x,'"]'),k="";S!==void 0&&S.forEach(function(L){L.length>0&&(k+="".concat(L,","))}),h+="".concat(P).concat(D,'{content:"').concat(k,'"}').concat(Ws)},v=0;v<u;v++)f(v);return h}(s)})}return n.registerId=function(t){return xr(t)},n.prototype.rehydrate=function(){!this.server&&Xr&&Za(this)},n.prototype.reconstructWithOptions=function(t,e){return e===void 0&&(e=!0),new n(Dt(Dt({},this.options),t),this.gs,e&&this.names||void 0)},n.prototype.allocateGSInstance=function(t){return this.gs[t]=(this.gs[t]||0)+1},n.prototype.getTag=function(){return this.tag||(this.tag=(t=function(e){var r=e.useCSSOMInjection,s=e.target;return e.isServer?new by(s):r?new Ty(s):new Ay(s)}(this.options),new gy(t)));var t},n.prototype.hasNameForId=function(t,e){return this.names.has(t)&&this.names.get(t).has(e)},n.prototype.registerName=function(t,e){if(xr(t),this.names.has(t))this.names.get(t).add(e);else{var r=new Set;r.add(e),this.names.set(t,r)}},n.prototype.insertRules=function(t,e,r){this.registerName(t,e),this.getTag().insertRules(xr(t),r)},n.prototype.clearNames=function(t){this.names.has(t)&&this.names.get(t).clear()},n.prototype.clearRules=function(t){this.getTag().clearGroup(xr(t)),this.clearNames(t)},n.prototype.clearTag=function(){this.tag=void 0},n}(),Sy=/&/g,Ry=/^\s*\/\/.*$/gm;function uu(n,t){return n.map(function(e){return e.type==="rule"&&(e.value="".concat(t," ").concat(e.value),e.value=e.value.replaceAll(",",",".concat(t," ")),e.props=e.props.map(function(r){return"".concat(t," ").concat(r)})),Array.isArray(e.children)&&e.type!=="@keyframes"&&(e.children=uu(e.children,t)),e})}function Cy(n){var t,e,r,s=cn,o=s.options,c=o===void 0?cn:o,u=s.plugins,h=u===void 0?mi:u,f=function(x,S,P){return P.startsWith(e)&&P.endsWith(e)&&P.replaceAll(e,"").length>0?".".concat(t):x},v=h.slice();v.push(function(x){x.type===ui&&x.value.includes("&")&&(x.props[0]=x.props[0].replace(Sy,e).replace(r,f))}),c.prefix&&v.push(ty),v.push(Yg);var T=function(x,S,P,D){S===void 0&&(S=""),P===void 0&&(P=""),D===void 0&&(D="&"),t=D,e=S,r=new RegExp("\\".concat(e,"\\b"),"g");var k=x.replace(Ry,""),L=Qg(P||S?"".concat(P," ").concat(S," { ").concat(k," }"):k);c.namespace&&(L=uu(L,c.namespace));var O=[];return Qr(L,Jg(v.concat(Zg(function(M){return O.push(M)})))),O};return T.hash=h.length?h.reduce(function(x,S){return S.name||rr(15),Ye(x,S.name)},eu).toString():"",T}var Py=new lu,_s=Cy(),hu=$n.createContext({shouldForwardProp:void 0,styleSheet:Py,stylis:_s});hu.Consumer;$n.createContext(void 0);function ec(){return j.useContext(hu)}var du=function(){function n(t,e){var r=this;this.inject=function(s,o){o===void 0&&(o=_s);var c=r.name+o.hash;s.hasNameForId(r.id,c)||s.insertRules(r.id,c,o(r.rules,c,"@keyframes"))},this.name=t,this.id="sc-keyframes-".concat(t),this.rules=e,Xs(this,function(){throw rr(12,String(r.name))})}return n.prototype.getName=function(t){return t===void 0&&(t=_s),this.name+t.hash},n}(),Ny=function(n){return n>="A"&&n<="Z"};function nc(n){for(var t="",e=0;e<n.length;e++){var r=n[e];if(e===1&&r==="-"&&n[0]==="-")return n;Ny(r)?t+="-"+r.toLowerCase():t+=r}return t.startsWith("ms-")?"-"+t:t}var fu=function(n){return n==null||n===!1||n===""},pu=function(n){var t,e,r=[];for(var s in n){var o=n[s];n.hasOwnProperty(s)&&!fu(o)&&(Array.isArray(o)&&o.isCss||ln(o)?r.push("".concat(nc(s),":"),o,";"):Yn(o)?r.push.apply(r,Xn(Xn(["".concat(s," {")],pu(o),!1),["}"],!1)):r.push("".concat(nc(s),": ").concat((t=s,(e=o)==null||typeof e=="boolean"||e===""?"":typeof e!="number"||e===0||t in ey||t.startsWith("--")?String(e).trim():"".concat(e,"px")),";")))}return r};function Oe(n,t,e,r){if(fu(n))return[];if(Qs(n))return[".".concat(n.styledComponentId)];if(ln(n)){if(!ln(o=n)||o.prototype&&o.prototype.isReactComponent||!t)return[n];var s=n(t);return Oe(s,t,e,r)}var o;return n instanceof du?e?(n.inject(e,r),[n.getName(r)]):[n]:Yn(n)?pu(n):Array.isArray(n)?Array.prototype.concat.apply(mi,n.map(function(c){return Oe(c,t,e,r)})):[n.toString()]}function Dy(n){for(var t=0;t<n.length;t+=1){var e=n[t];if(ln(e)&&!Qs(e))return!1}return!0}var ky=nu(pi),Vy=function(){function n(t,e,r){this.rules=t,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&Dy(t),this.componentId=e,this.baseHash=Ye(ky,e),this.baseStyle=r,lu.registerId(e)}return n.prototype.generateAndInjectStyles=function(t,e,r){var s=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,e,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&e.hasNameForId(this.componentId,this.staticRulesId))s=Ne(s,this.staticRulesId);else{var o=gs(Oe(this.rules,t,e,r)),c=ms(Ye(this.baseHash,o)>>>0);if(!e.hasNameForId(this.componentId,c)){var u=r(o,".".concat(c),void 0,this.componentId);e.insertRules(this.componentId,c,u)}s=Ne(s,c),this.staticRulesId=c}else{for(var h=Ye(this.baseHash,r.hash),f="",v=0;v<this.rules.length;v++){var T=this.rules[v];if(typeof T=="string")f+=T;else if(T){var x=gs(Oe(T,t,e,r));h=Ye(h,x+v),f+=x}}if(f){var S=ms(h>>>0);e.hasNameForId(this.componentId,S)||e.insertRules(this.componentId,S,r(f,".".concat(S),void 0,this.componentId)),s=Ne(s,S)}}return s},n}(),mu=$n.createContext(void 0);mu.Consumer;var Yi={};function Oy(n,t,e){var r=Qs(n),s=n,o=!Xi(n),c=t.attrs,u=c===void 0?mi:c,h=t.componentId,f=h===void 0?function(B,Y){var $=typeof B!="string"?"sc":Wa(B);Yi[$]=(Yi[$]||0)+1;var y="".concat($,"-").concat(ru(pi+$+Yi[$]));return Y?"".concat(Y,"-").concat(y):y}(t.displayName,t.parentComponentId):h,v=t.displayName,T=v===void 0?function(B){return Xi(B)?"styled.".concat(B):"Styled(".concat(ay(B),")")}(n):v,x=t.displayName&&t.componentId?"".concat(Wa(t.displayName),"-").concat(t.componentId):t.componentId||f,S=r&&s.attrs?s.attrs.concat(u).filter(Boolean):u,P=t.shouldForwardProp;if(r&&s.shouldForwardProp){var D=s.shouldForwardProp;if(t.shouldForwardProp){var k=t.shouldForwardProp;P=function(B,Y){return D(B,Y)&&k(B,Y)}}else P=D}var L=new Vy(e,x,r?s.componentStyle:void 0);function O(B,Y){return function($,y,p){var g=$.attrs,_=$.componentStyle,w=$.defaultProps,I=$.foldedComponentIds,m=$.styledComponentId,Pt=$.target,$t=$n.useContext(mu),ze=ec(),Bt=$.shouldForwardProp||ze.shouldForwardProp,Ot=ry(y,$t,w)||cn,K=function(Ut,q,wt){for(var U,Mt=Dt(Dt({},q),{className:void 0,theme:wt}),Jt=0;Jt<Ut.length;Jt+=1){var Gt=ln(U=Ut[Jt])?U(Mt):U;for(var Nt in Gt)Mt[Nt]=Nt==="className"?Ne(Mt[Nt],Gt[Nt]):Nt==="style"?Dt(Dt({},Mt[Nt]),Gt[Nt]):Gt[Nt]}return q.className&&(Mt.className=Ne(Mt.className,q.className)),Mt}(g,y,Ot),zt=K.as||Pt,re={};for(var ct in K)K[ct]===void 0||ct[0]==="$"||ct==="as"||ct==="theme"&&K.theme===Ot||(ct==="forwardedAs"?re.as=K.forwardedAs:Bt&&!Bt(ct,zt)||(re[ct]=K[ct]));var at=function(Ut,q){var wt=ec(),U=Ut.generateAndInjectStyles(q,wt.styleSheet,wt.stylis);return U}(_,K),Te=Ne(I,m);return at&&(Te+=" "+at),K.className&&(Te+=" "+K.className),re[Xi(zt)&&!tu.has(zt)?"class":"className"]=Te,re.ref=p,j.createElement(zt,re)}(M,B,Y)}O.displayName=T;var M=$n.forwardRef(O);return M.attrs=S,M.componentStyle=L,M.displayName=T,M.shouldForwardProp=P,M.foldedComponentIds=r?Ne(s.foldedComponentIds,s.styledComponentId):"",M.styledComponentId=x,M.target=r?s.target:n,Object.defineProperty(M,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(B){this._foldedDefaultProps=r?function(Y){for(var $=[],y=1;y<arguments.length;y++)$[y-1]=arguments[y];for(var p=0,g=$;p<g.length;p++)ys(Y,g[p],!0);return Y}({},s.defaultProps,B):B}}),Xs(M,function(){return".".concat(M.styledComponentId)}),o&&au(M,n,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),M}function rc(n,t){for(var e=[n[0]],r=0,s=t.length;r<s;r+=1)e.push(t[r],n[r+1]);return e}var ic=function(n){return Object.assign(n,{isCss:!0})};function gu(n){for(var t=[],e=1;e<arguments.length;e++)t[e-1]=arguments[e];if(ln(n)||Yn(n))return ic(Oe(rc(mi,Xn([n],t,!0))));var r=n;return t.length===0&&r.length===1&&typeof r[0]=="string"?Oe(r):ic(Oe(rc(r,t)))}function vs(n,t,e){if(e===void 0&&(e=cn),!t)throw rr(1,t);var r=function(s){for(var o=[],c=1;c<arguments.length;c++)o[c-1]=arguments[c];return n(t,e,gu.apply(void 0,Xn([s],o,!1)))};return r.attrs=function(s){return vs(n,t,Dt(Dt({},e),{attrs:Array.prototype.concat(e.attrs,s).filter(Boolean)}))},r.withConfig=function(s){return vs(n,t,Dt(Dt({},e),s))},r}var yu=function(n){return vs(Oy,n)},qe=yu;tu.forEach(function(n){qe[n]=yu(n)});function Ys(n){for(var t=[],e=1;e<arguments.length;e++)t[e-1]=arguments[e];var r=gs(gu.apply(void 0,Xn([n],t,!1))),s=ru(r);return new du(s,r)}const My="#4fa94d",Fy={"aria-busy":!0,role:"progressbar"},Ly=qe.div`
  display: ${n=>n.$visible?"flex":"none"};
`,jy="http://www.w3.org/2000/svg",Kt=242.776657104492,$y=1.6,By=Ys`
12.5% {
  stroke-dasharray: ${Kt*.14}px, ${Kt}px;
  stroke-dashoffset: -${Kt*.11}px;
}
43.75% {
  stroke-dasharray: ${Kt*.35}px, ${Kt}px;
  stroke-dashoffset: -${Kt*.35}px;
}
100% {
  stroke-dasharray: ${Kt*.01}px, ${Kt}px;
  stroke-dashoffset: -${Kt*.99}px;
}
`;qe.path`
  stroke-dasharray: ${Kt*.01}px, ${Kt};
  stroke-dashoffset: 0;
  animation: ${By} ${$y}s linear infinite;
`;const Uy=({height:n=80,width:t=80,radius:e=6,color:r=My,ariaLabel:s="rings-loading",wrapperStyle:o,wrapperClass:c,visible:u=!0})=>A.jsx(Ly,{style:o,$visible:u,className:c,"data-testid":"rings-loading","aria-label":s,...Fy,children:A.jsx("svg",{width:t,height:n,viewBox:"0 0 45 45",xmlns:jy,stroke:r,"data-testid":"rings-svg",children:A.jsxs("g",{fill:"none",fillRule:"evenodd",transform:"translate(1 1)",strokeWidth:"2",children:[A.jsxs("circle",{cx:"22",cy:"22",r:e,strokeOpacity:"0",children:[A.jsx("animate",{attributeName:"r",begin:"1.5s",dur:"3s",values:"6;22",calcMode:"linear",repeatCount:"indefinite"}),A.jsx("animate",{attributeName:"stroke-opacity",begin:"1.5s",dur:"3s",values:"1;0",calcMode:"linear",repeatCount:"indefinite"}),A.jsx("animate",{attributeName:"stroke-width",begin:"1.5s",dur:"3s",values:"2;0",calcMode:"linear",repeatCount:"indefinite"})]}),A.jsxs("circle",{cx:"22",cy:"22",r:e,strokeOpacity:"0",children:[A.jsx("animate",{attributeName:"r",begin:"3s",dur:"3s",values:"6;22",calcMode:"linear",repeatCount:"indefinite"}),A.jsx("animate",{attributeName:"strokeOpacity",begin:"3s",dur:"3s",values:"1;0",calcMode:"linear",repeatCount:"indefinite"}),A.jsx("animate",{attributeName:"strokeWidth",begin:"3s",dur:"3s",values:"2;0",calcMode:"linear",repeatCount:"indefinite"})]}),A.jsx("circle",{cx:"22",cy:"22",r:Number(e)+2,children:A.jsx("animate",{attributeName:"r",begin:"0s",dur:"1.5s",values:"6;1;2;3;4;5;6",calcMode:"linear",repeatCount:"indefinite"})})]})})}),qy=Ys`
to {
   transform: rotate(360deg);
 }
`;qe.svg`
  animation: ${qy} 0.75s steps(12, end) infinite;
  animation-duration: 0.75s;
`;qe.polyline`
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
`;const zy=Ys`
to {
   stroke-dashoffset: 136;
 }
`;qe.polygon`
  stroke-dasharray: 17;
  animation: ${zy} 2.5s cubic-bezier(0.35, 0.04, 0.63, 0.95) infinite;
`;qe.svg`
  transform-origin: 50% 65%;
`;function _u({message:n}){return A.jsxs("div",{className:"flex flex-col justify-center items-center font-normal tracking-wider p-2",children:[n&&A.jsx("p",{children:n}),A.jsx(Uy,{height:"50",width:"50",radius:"9",color:"#7df50d",wrapperStyle:{padding:".2em"},visible:!0,ariaLabel:"rings-loading"})]})}function Gy({title:n,titleId:t,...e},r){return j.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:r,"aria-labelledby":t},e),n?j.createElement("title",{id:t},n):null,j.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"}))}const Hy=j.forwardRef(Gy);function Ky(){const[n,t]=j.useState(!0),e=j.useRef(null);return A.jsx(Mi.Root,{show:n,as:j.Fragment,children:A.jsxs(Fi,{as:"div",className:"relative z-10",initialFocus:e,onClose:t,children:[A.jsx(Mi.Child,{as:j.Fragment,enter:"ease-out duration-300",enterFrom:"opacity-0",enterTo:"opacity-100",leave:"ease-in duration-200",leaveFrom:"opacity-100",leaveTo:"opacity-0",children:A.jsx("div",{className:"fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"})}),A.jsx("div",{className:"fixed inset-0 z-10 w-screen overflow-y-auto",children:A.jsx("div",{className:"flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0",children:A.jsx(Mi.Child,{as:j.Fragment,enter:"ease-out duration-300",enterFrom:"opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",enterTo:"opacity-100 translate-y-0 sm:scale-100",leave:"ease-in duration-200",leaveFrom:"opacity-100 translate-y-0 sm:scale-100",leaveTo:"opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",children:A.jsxs(Fi.Panel,{className:"relative transform overflow-hidden rounded-lg bg-[#FBFCFD] text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg ",children:[A.jsx("div",{className:"bg-[#FBFCFD] px-4 pb-4 pt-5 sm:p-6 sm:pb-4",children:A.jsxs("div",{className:"sm:flex sm:items-start",children:[A.jsx("div",{className:"mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-emerald-300 sm:mx-0 sm:h-10 sm:w-10",children:A.jsx(Hy,{className:"h-6 w-6 ","aria-hidden":"true"})}),A.jsxs("div",{className:"mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left",children:[A.jsx(Fi.Title,{as:"h3",className:"text-base font-semibold leading-6 text-gray-900",children:"Success!"}),A.jsx("div",{className:"mt-2",children:A.jsx("p",{className:"text-sm text-gray-500 montserrat-font",children:"Congradulations your form has been submitted successfully."})})]})]})}),A.jsx("div",{className:"bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 ",children:A.jsx("button",{type:"button",className:"inline-flex w-full justify-center rounded-md bg-emerald-400  px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-600 sm:ml-3 sm:w-auto",onClick:()=>t(!1),children:"close"})})]})})})})]})})}function Wy(){const[n,t]=j.useState(window.innerWidth<640);return j.useEffect(()=>{const e=()=>{t(window.innerWidth<640)};return window.addEventListener("resize",e),()=>{window.removeEventListener("resize",e)}},[]),A.jsxs(A.Fragment,{children:[A.jsx("div",{className:"absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem] ","aria-hidden":"true",children:A.jsx("div",{className:"relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#3AB6FF] to-[#8C52FF] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]",style:{clipPath:"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"}})}),A.jsx("div",{className:" max-sm:py-20 sm:py-20 lg:px-44 relative isolate ",children:A.jsxs("div",{className:"mx-auto max-w-4xl  ",children:[A.jsx("h2",{className:"lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900",children:"Service Request and Pricing"}),A.jsx("p",{className:"mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font",children:n?"Explore our inquiry and pricing form. Choose a plan, request a consultation, or ask a question. Fill in your info, select from options, and submit. Our team will respond promptly. We're here for you and excited to collaborate!":"Welcome to our versatile inquiry and pricing form page! Whether you're ready to select one of our three plans, request a free consultation, or simply have a general question, you're in the right place. Complete the form below with your basic information and choose the relevant option from the select options drop-down menu. After submitting the form, our team will review your request promptly and get back to you. We're here to assist you in every aspect of your journey. Your success matters to us, and we can't wait to collaborate with you!"})]})})]})}const Qy=()=>{const[n,t]=j.useState(!0),[e,r]=j.useState(window.innerWidth<690);j.useEffect(()=>{const o=setTimeout(()=>{t(!1)},500);return()=>{clearTimeout(o)}},[]);const s=()=>{window.location.reload()};return j.useEffect(()=>{const o=()=>{r(window.innerWidth<690)};return window.addEventListener("resize",o),()=>{window.removeEventListener("resize",o)}},[]),A.jsxs(A.Fragment,{children:[A.jsx("div",{className:"lg:flex lg:items-center lg:justify-between ",children:A.jsxs("div",{className:"min-w-0 flex-1 ",children:[A.jsx("h2",{className:"text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight text-center",children:e?"Let's get connected":"Great! Let's connect you with a pro."}),A.jsxs("div",{className:"mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-6 items-center justify-center",children:[A.jsx("div",{className:"mt-2 flex items-center text-sm text-gray-500",children:A.jsxs("button",{onClick:s,className:"flex items-center text-sm  hover:text-[#b41dff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600  hover:underline",children:[A.jsx(Xu,{className:"mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400","aria-hidden":"true"}),"Back to Form"]})}),A.jsxs("div",{className:"mt-2 flex items-center text-sm text-gray-500",children:[A.jsx(Ju,{className:"mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400","aria-hidden":"true"}),"Remote Consultation"]})]})]})}),A.jsx("p",{className:"mt-4 text-lg leading-8 max-sm:text-[1rem] text-gray-600 montserrat-font text-center",children:"Book a free consultation call with our network of experienced developers."}),A.jsx("p",{className:"max-sm:mb-4 text-lg leading-8 max-sm:text-[1rem] text-gray-600 montserrat-font text-center",children:"Your pro will discuss how our services fit your needs and provide a quote for customizing your website."}),A.jsxs("div",{className:"overflow-auto md:overflow-hidden ",children:[n&&A.jsx(_u,{message:"Loading... Calendly"}),A.jsx("iframe",{title:"Calendly Booking",width:"100%",height:"800",src:"https://calendly.com/bookings-iserviceweb/30min?month=2023-12"})]})]})},Xy=[{question:"How does the versatile form work?",answer:"Our versatile form serves multiple purposes, providing a seamless experience for different requests. Simply choose your options through our service options drop-down and fill out the necessary information. One of our team members will get back to you as soon as possible."},{question:"How to choose our plan",answer:"Fill out the form to initiate your project plan. Choose from our affordable subscription-based plans, including Starter, Standard, and Premium. After the initial signup fee, we charge a reasonable monthly maintenance fee."},{question:"How to ask a General Question",answer:"Have a specific inquiry or need general information? Use the form to ask your question, and our team will provide you with the necessary details."},{question:"How to book a Free Consultation",answer:"Interested in discussing your project with one of our developers? Schedule a free consultation through the form service option, and our experts will guide you in getting started."}],Yy=()=>{const[n,t]=j.useState(-1),e=r=>{t(s=>s===r?-1:r)};return A.jsxs("div",{className:"relative isolate overflow-hidden bg-[#FBFCFD]  lg:overflow-visible mx-auto  py-20 px-8 max-sm:py-6",children:[A.jsx("hr",{className:"mt-4"}),A.jsxs("div",{className:"max-w-4xl mx-auto py-10 ",children:[A.jsx("h1",{className:"text-center pb-10 tracking-tighter max-sm:text-[1.5rem] font-normal text-gray-900 lg:text-4xl md:text-3xl sm:text-[2rem] ",children:"Frequently Asked Questions"}),Xy.map((r,s)=>A.jsxs("div",{className:"mb-8 ",children:[A.jsx("h2",{className:"text-xl max-sm:text-sm max-sm:text-left font-semibold mb-4",children:r.question}),A.jsx("hr",{}),A.jsxs("div",{className:`mb-4 max-sm:text-sm flex justify-between items-center ${n===s?" flex justify-between flex-wrap items-center ":""}`,children:[A.jsx("button",{onClick:()=>e(s),className:` mt-6 montserrat-font  ${n===s?"text-indigo-600 ":"text-[#8a1dff]"} max-sm:text-sm rounded-full px-4 max-sm:px-2  py-2 font-semibold hover:bg-gray-100 focus:outline-none`,children:r.question}),A.jsx("span",{className:`text-2xl montserrat-font  ${n===s?"text-indigo-600":"text-[#8a1dff]"}`,children:n===s?"-":"+"}),n===s&&A.jsx("div",{className:"mt-2 text-gray-800 montserrat-font",children:r.answer})]})]},s))]})]})},Jy=["Free Consultation","Starter($20/Mo or $240/yr)","Standard ($40/Mo or $480/yr)","Premium ($60/Mo or $720/yr)","General Question?"];function i_(){const[n,t]=j.useState(window.innerWidth<640),[e,r]=j.useState(!1),s=dg(Ng,"formSubmit"),[o,c]=j.useState(!1),[u,h]=j.useState(""),[f,v]=j.useState(""),[T,x]=j.useState(""),[S,P]=j.useState(""),[D,k]=j.useState(""),[L,O]=j.useState("US"),[M,B]=j.useState(""),[Y,$]=j.useState(""),[y,p]=j.useState(""),[g,_]=j.useState(""),[w,I]=j.useState(""),[m,Pt]=j.useState(""),[$t,ze]=j.useState(!1),[Bt,Ot]=j.useState(!1),[K,zt]=j.useState({name:"",last:"",email:"",message:""}),re=Ku(),ct=`${L}-${M}`;j.useEffect(()=>{r(m==="Free Consultation"),m==="Subscribe Now"&&re("/pricing")},[m]),j.useEffect(()=>{const q=()=>{t(window.innerWidth<640)};return window.addEventListener("resize",q),()=>{window.removeEventListener("resize",q)}},[]);async function at(q){console.log("Form submitted!"),q.preventDefault(),Ot(!0);const wt=Cg();let U={name:"",last:"",email:"",message:""};if(u===""&&(U.name="Please enter your first name."),T===""?U.email="Please enter your email.":/\S+@\S+\.\S+/.test(T)||(U.email="Please enter a valid email address."),Y===""&&(U.budget="Please add a budget range."),y===""&&(U.timeline="Please add a project timeline."),m===""&&(U.selectedService="Please select a service."),$t===!1&&!$t&&(U.privacyPolicyChecked="Please agree to our privacy policy before submitting.",alert("Please agree to our privacy policy before submitting.")),console.log(U.name,U.last,U.email,U.phone,U.company,U.privacyPolicyChecked,U.budget,U.timeline,U.preferredContact,U.examples,U.selectedService,U["service-details"]),U.name||U.last||U.email||U.phone||U.company||U.privacyPolicyChecked||U.timeline||U.preferredContact||U.examples||U.selectedService||U["service-details"]){console.log("Error??"),zt(U),Ot(!1),setTimeout(()=>{zt({name:"",last:"",email:"",phone:"",budget:"",company:"",timeline:"",privacyPolicyChecked:!1,preferredContact:"",examples:"",selectedService:"",message:""})},1e4);return}try{await Sg(s,{"first-name":u,"last-name":f,email:T,"phone-number":ct,company:D,"budget-range":Y,"project-timeline":y,"preferred-contact":w,examples:g,"selected-service":m,"service-details":S,time:wt}),await Ut(u,f,T,ct,Y,D,y,w,g,m,S),Te(),setTimeout(()=>{Ot(!1),c(!0),ze(!1),O("US")},2e3)}catch(Mt){console.error("Error adding document: ",Mt),alert("An error occurred while submitting the form. Please try again later."),Ot(!1)}}function Te(){h(""),v(""),B(""),x(""),$(""),k(""),p(""),I(""),_(""),Pt(""),P(""),zt({name:"",last:"",email:"",message:""})}async function Ut(q,wt,U,Mt,Jt,Gt,Nt,fn,pn,mn,ir){try{await Mg.send("service_dqb8hgp","template_9gwbth9",{to_email:U,subject:`Service Request Confirmation - ${q} ${wt}`,first_name:q,last_name:wt,email:U,phone:Mt,company:Gt,budget:Jt,timeline:Nt,preferredContact:fn,examples:pn,selectedService:mn,message:ir},"fhKiTQ4MUA5DjN9GO")}catch(gi){console.error("Error sending confirmation email: ",gi)}}return A.jsxs(A.Fragment,{children:[A.jsx("div",{className:" text-center isolate px-6 pt-12  lg:px-8 relative  sm:pt-32  ",children:A.jsx(Wy,{})}),A.jsxs("div",{className:"bg-[#FBFCFD] isolate  ",children:[!e&&A.jsx("form",{onSubmit:at,className:"isolate px-6   lg:px-8",children:A.jsx("div",{className:"overflow-hidden mx-auto mt-16 max-w-5xl max-sm:px-2",children:A.jsxs("div",{className:" sm:p-6",children:[A.jsx("div",{className:"grid gap-6",children:A.jsxs("div",{className:"col-span-6 sm:col-span-3 ",children:[A.jsxs("div",{className:"col-span-6",children:[A.jsxs("label",{htmlFor:"selected-service",className:"truncate block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 ",children:["Service Options"," ",A.jsx("span",{className:"required-field text-red-500",children:"*"})]}),A.jsxs("select",{value:m,onChange:q=>Pt(q.target.value),id:"selected-service",autoComplete:"off",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 pr-3.5 pl-3 py-2 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font bg-transparent bg-none max-sm:text-xs text-gray-900  montserrat-font ",children:[A.jsx("option",{value:"service-options",children:"Service Options"}),Jy.map((q,wt)=>A.jsx("option",{value:q,children:q},wt))]}),K.selectedService&&A.jsx("span",{className:"text-sm  error-color tracking-wider font-normal",children:K.selectedService})]}),A.jsxs("div",{className:"grid grid-cols-2 gap-6",children:[A.jsxs("div",{children:[A.jsxs("label",{htmlFor:"first-name",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2",children:["First name"," ",A.jsx("span",{className:"required-field text-red-500",children:"*"})]}),A.jsx("input",{onChange:q=>h(q.target.value),required:!0,value:u,type:"text",name:"first-name",id:"first-name",placeholder:"Enter first name",autoComplete:"given-name",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),K.name&&A.jsx("span",{className:"text-sm  error-color font-normal tracking-wider",children:K.name})]}),A.jsxs("div",{className:"col-span-1",children:[A.jsx("label",{htmlFor:"last-name",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2",children:"Last name"}),A.jsx("input",{value:f,onChange:q=>v(q.target.value),required:!0,type:"text",name:"last-name",id:"last-name",placeholder:"Enter last name",autoComplete:"family-name",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),K.last&&A.jsx("span",{className:"text-sm  error-color font-normal tracking-wider",children:K.last})]})]}),A.jsxs("div",{children:[A.jsxs("label",{htmlFor:"email-address",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3 ",children:["Email address"," ",A.jsx("span",{className:"required-field text-red-500",children:"*"})]}),A.jsx("input",{value:T,onChange:q=>x(q.target.value),required:!0,type:"text",name:"email-address",id:"email-address",placeholder:"Enter email",autoComplete:"email",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),K.email&&A.jsx("span",{className:" text-sm  error-color tracking-wider font-normal",children:K.email})]}),A.jsxs("div",{children:[A.jsx("label",{htmlFor:"phone-number",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3",children:"Phone Number"}),A.jsxs("div",{className:"relative mt-2.5",children:[A.jsx("div",{className:"absolute inset-y-0 flex items-center",children:A.jsxs("select",{onChange:q=>O(q.target.value),id:"country",name:"country",value:L,autoComplete:"off",className:" h-full rounded-md border-0 bg-transparent bg-none py-0 pl-3.5 pr-2 text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm max-sm:text-xs montserrat-font",children:[A.jsx("option",{value:"US",children:"US"}),A.jsx("option",{value:"CA",children:"CA"}),A.jsx("option",{value:"EU",children:"EU"})]})}),A.jsx("input",{value:M,onChange:q=>B(q.target.value),type:"tel",name:"phone-number",id:"phone-number",placeholder:"Enter phone",autoComplete:"tel",className:"truncate montserrat-font block w-full rounded-md border border-1 border-gray-300 px-3.5 py-2 pl-20 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 max-sm:text-xs montserrat-font"}),K.phone&&A.jsx("span",{className:" text-sm  error-color tracking-wider font-normal",children:K.phone})]})]}),A.jsx("label",{htmlFor:"company",className:"block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3 ",children:"Business Name"}),A.jsx("input",{value:D,onChange:q=>k(q.target.value),required:!0,type:"text",name:"company",id:"company",autoComplete:"off",placeholder:"Enter company",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),K.company&&A.jsx("span",{className:" text-sm  error-color tracking-wider font-normal",children:K.company}),A.jsxs("div",{className:"col-span-6 sm:col-span-3",children:[A.jsxs("label",{htmlFor:"project-examples",className:"block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3",children:["Project Examples"," "]}),A.jsx("input",{value:g,onChange:q=>_(q.target.value),type:"text",name:"project-examples",id:"project-examples",autoComplete:"url",placeholder:"Project Examples (e.g., www.example.com)",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),K.examples&&A.jsx("span",{className:"text-sm  error-color tracking-wider font-normal ",children:K.examples})]}),A.jsxs("div",{className:"col-span-6 sm:col-span-3 grid grid-cols-2 gap-3",children:[A.jsxs("div",{children:[A.jsxs("label",{htmlFor:"project-timeline",className:"truncate block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3",children:[n?"Timeline":"Project Timeline"," ",A.jsx("span",{className:"required-field text-red-500",children:"*"})]}),A.jsx("input",{value:y,onChange:q=>p(q.target.value),type:"text",name:"project-timeline",id:"project-timeline",autoComplete:"off",placeholder:"Estimated Duration (e.g., 3 to 4 months)",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),K.timeline&&A.jsx("span",{className:"text-sm  error-color tracking-wider font-normal",children:K.timeline})]}),A.jsxs("div",{children:[A.jsx("label",{htmlFor:"preferred-contact",className:"truncate max-sm:text-xs block text-sm font-normal leading-6 text-gray-900 mt-3",children:n?"Contact":"Preferred Contact"}),A.jsx("input",{value:w,onChange:q=>I(q.target.value),type:"text",name:"preferred-contact",id:"preferred-contact",autoComplete:"off",placeholder:"Preferred Contact (e.g., email, phone)",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),K.preferredContact&&A.jsx("span",{className:"text-sm  error-color tracking-wider font-normal",children:K.preferredContact})]})]}),A.jsx("label",{htmlFor:"service-details",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3",children:"Details"}),A.jsx("div",{className:"mt-2.5 shadow-md sm:col-span-2",children:A.jsx("textarea",{value:S,onChange:q=>P(q.target.value),required:!0,type:"text",name:"service-details",id:"service-details",autoComplete:"off",placeholder:"Service Details (provide as much information as possible)",className:"block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font",cols:"0",rows:"5",maxLength:"280"})}),K.message&&A.jsx("span",{className:"text-sm  error-color font-normal tracking-wider",children:K.message})]})}),A.jsx("div",{className:"col-span-6 mt-6",children:A.jsxs("label",{className:"flex items-center ",children:[A.jsx("input",{type:"checkbox",id:"privacyPolicyCheckbox",name:"privacyPolicyCheckbox",autoComplete:"off",onClick:console.log("click"),checked:$t,onChange:()=>ze(!$t),className:"truncate form-checkbox h-5 w-5 accent-emerald-400"}),A.jsxs("span",{className:"ml-2  max-sm:text-xs text-sm text-gray-900",children:["By selecting this, you agree to our"," ",A.jsx(Wu,{className:"text-[#b41dff] max-sm:text-xs",to:"/privacy",children:"privacy policy."})]})]})}),A.jsx("div",{className:"mt-10",children:A.jsx("button",{type:"submit",className:"block w-4/6 mx-auto rounded-md px-3.5 py-2.5 text-center text-sm font-normal text-white shadow-sm bg-[#0089f9] hover:bg-indigo-500",children:"Submit"})})]})})}),A.jsx("div",{className:"overflow-hidden mx-auto  max-w-5xl px-6 ",children:e&&A.jsx(Qy,{})}),Bt&&A.jsx(_u,{message:"Submitting your form..."}),!Bt&&o&&A.jsx(A.Fragment,{children:A.jsx(Ky,{})}),A.jsx(Yy,{})]})]})}export{i_ as default};
