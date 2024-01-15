import{r as T,g as cd,R as Y,j as f,_ as ud,L as hd}from"./index-9e949470.js";import{f as qs,u as _e,o as Hs,p as ec,s as In,l as hs,S as dd,D as Gs,y as nc,j as Oe,a as rc,b as ve,t as Jo,c as fd,d as ye,X as ic,C as sc,_ as ji}from"./dialog-008edd90.js";function md({title:e,titleId:t,...n},r){return T.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true",ref:r,"aria-labelledby":t},n),e?T.createElement("title",{id:t},e):null,T.createElement("path",{fillRule:"evenodd",d:"M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z",clipRule:"evenodd"}))}const pd=T.forwardRef(md),gd=pd;function yd({title:e,titleId:t,...n},r){return T.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true",ref:r,"aria-labelledby":t},n),e?T.createElement("title",{id:t},e):null,T.createElement("path",{d:"M10.75 10.818v2.614A3.13 3.13 0 0011.888 13c.482-.315.612-.648.612-.875 0-.227-.13-.56-.612-.875a3.13 3.13 0 00-1.138-.432zM8.33 8.62c.053.055.115.11.184.164.208.16.46.284.736.363V6.603a2.45 2.45 0 00-.35.13c-.14.065-.27.143-.386.233-.377.292-.514.627-.514.909 0 .184.058.39.202.592.037.051.08.102.128.152z"}),T.createElement("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-6a.75.75 0 01.75.75v.316a3.78 3.78 0 011.653.713c.426.33.744.74.925 1.2a.75.75 0 01-1.395.55 1.35 1.35 0 00-.447-.563 2.187 2.187 0 00-.736-.363V9.3c.698.093 1.383.32 1.959.696.787.514 1.29 1.27 1.29 2.13 0 .86-.504 1.616-1.29 2.13-.576.377-1.261.603-1.96.696v.299a.75.75 0 11-1.5 0v-.3c-.697-.092-1.382-.318-1.958-.695-.482-.315-.857-.717-1.078-1.188a.75.75 0 111.359-.636c.08.173.245.376.54.569.313.205.706.353 1.138.432v-2.748a3.782 3.782 0 01-1.653-.713C6.9 9.433 6.5 8.681 6.5 7.875c0-.805.4-1.558 1.097-2.096a3.78 3.78 0 011.653-.713V4.75A.75.75 0 0110 4z",clipRule:"evenodd"}))}const _d=T.forwardRef(yd),vd=_d;function wd({title:e,titleId:t,...n},r){return T.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true",ref:r,"aria-labelledby":t},n),e?T.createElement("title",{id:t},e):null,T.createElement("path",{fillRule:"evenodd",d:"M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z",clipRule:"evenodd"}))}const Ed=T.forwardRef(wd),Td=Ed;/**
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
 */const oc=function(e){const t=[];let n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t},Id=function(e){const t=[];let n=0,r=0;for(;n<e.length;){const i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=e[n++];t[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=e[n++],o=e[n++],a=e[n++],l=((i&7)<<18|(s&63)<<12|(o&63)<<6|a&63)-65536;t[r++]=String.fromCharCode(55296+(l>>10)),t[r++]=String.fromCharCode(56320+(l&1023))}else{const s=e[n++],o=e[n++];t[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return t.join("")},ac={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<e.length;i+=3){const s=e[i],o=i+1<e.length,a=o?e[i+1]:0,l=i+2<e.length,c=l?e[i+2]:0,u=s>>2,h=(s&3)<<4|a>>4;let m=(a&15)<<2|c>>6,p=c&63;l||(p=64,o||(m=64)),r.push(n[u],n[h],n[m],n[p])}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(oc(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):Id(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<e.length;){const s=n[e.charAt(i++)],a=i<e.length?n[e.charAt(i)]:0;++i;const c=i<e.length?n[e.charAt(i)]:64;++i;const h=i<e.length?n[e.charAt(i)]:64;if(++i,s==null||a==null||c==null||h==null)throw new Ad;const m=s<<2|a>>4;if(r.push(m),c!==64){const p=a<<4&240|c>>2;if(r.push(p),h!==64){const v=c<<6&192|h;r.push(v)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};class Ad extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const bd=function(e){const t=oc(e);return ac.encodeByteArray(t,!0)},Sr=function(e){return bd(e).replace(/\./g,"")},xd=function(e){try{return ac.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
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
 */function Sd(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Cd=()=>Sd().__FIREBASE_DEFAULTS__,Rd=()=>{if(typeof process>"u"||typeof process.env>"u")return;const e={}.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},Pd=()=>{if(typeof document>"u")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=e&&xd(e[1]);return t&&JSON.parse(t)},lc=()=>{try{return Cd()||Rd()||Pd()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}},kd=e=>{var t,n;return(n=(t=lc())===null||t===void 0?void 0:t.emulatorHosts)===null||n===void 0?void 0:n[e]},Dd=e=>{const t=kd(e);if(!t)return;const n=t.lastIndexOf(":");if(n<=0||n+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const r=parseInt(t.substring(n+1),10);return t[0]==="["?[t.substring(1,n-1),r]:[t.substring(0,n),r]},cc=()=>{var e;return(e=lc())===null||e===void 0?void 0:e.config};/**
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
 */class Od{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,r))}}}/**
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
 */function Nd(e,t){if(e.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=t||"demo-project",i=e.iat||0,s=e.sub||e.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},e),a="";return[Sr(JSON.stringify(n)),Sr(JSON.stringify(o)),a].join(".")}function Vd(){const e=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof e=="object"&&e.id!==void 0}function uc(){try{return typeof indexedDB=="object"}catch{return!1}}function hc(){return new Promise((e,t)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var s;t(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(n){t(n)}})}function Md(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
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
 */const Fd="FirebaseError";class Re extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=Fd,Object.setPrototypeOf(this,Re.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Qr.prototype.create)}}class Qr{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){const r=n[0]||{},i=`${this.service}/${t}`,s=this.errors[t],o=s?jd(s,r):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new Re(i,a,r)}}function jd(e,t){return e.replace(Ld,(n,r)=>{const i=t[r];return i!=null?String(i):`<${r}?>`})}const Ld=/\{\$([^}]+)}/g;function Cr(e,t){if(e===t)return!0;const n=Object.keys(e),r=Object.keys(t);for(const i of n){if(!r.includes(i))return!1;const s=e[i],o=t[i];if(Zo(s)&&Zo(o)){if(!Cr(s,o))return!1}else if(s!==o)return!1}for(const i of r)if(!n.includes(i))return!1;return!0}function Zo(e){return e!==null&&typeof e=="object"}/**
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
 */const $d=1e3,Bd=2,Ud=4*60*60*1e3,zd=.5;function ta(e,t=$d,n=Bd){const r=t*Math.pow(n,e),i=Math.round(zd*r*(Math.random()-.5)*2);return Math.min(Ud,r+i)}/**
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
 */function Be(e){return e&&e._delegate?e._delegate:e}class de{constructor(t,n,r){this.name=t,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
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
 */const De="[DEFAULT]";/**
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
 */class qd{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){const r=new Od;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){var n;const r=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),i=(n=t==null?void 0:t.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(Gd(t))try{this.getOrInitializeService({instanceIdentifier:De})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(t=De){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=De){return this.instances.has(t)}getOptions(t=De){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:n={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[s,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(s);r===a&&o.resolve(i)}return i}onInit(t,n){var r;const i=this.normalizeInstanceIdentifier(n),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(t),this.onInitCallbacks.set(i,s);const o=this.instances.get(i);return o&&t(o,i),()=>{s.delete(t)}}invokeOnInitCallbacks(t,n){const r=this.onInitCallbacks.get(n);if(r)for(const i of r)try{i(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Hd(t),options:n}),this.instances.set(t,r),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=De){return this.component?this.component.multipleInstances?t:De:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Hd(e){return e===De?void 0:e}function Gd(e){return e.instantiationMode==="EAGER"}/**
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
 */class Kd{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const n=new qd(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var B;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(B||(B={}));const Wd={debug:B.DEBUG,verbose:B.VERBOSE,info:B.INFO,warn:B.WARN,error:B.ERROR,silent:B.SILENT},Qd=B.INFO,Yd={[B.DEBUG]:"log",[B.VERBOSE]:"log",[B.INFO]:"info",[B.WARN]:"warn",[B.ERROR]:"error"},Xd=(e,t,...n)=>{if(t<e.logLevel)return;const r=new Date().toISOString(),i=Yd[t];if(i)console[i](`[${r}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class Ks{constructor(t){this.name=t,this._logLevel=Qd,this._logHandler=Xd,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in B))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Wd[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,B.DEBUG,...t),this._logHandler(this,B.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,B.VERBOSE,...t),this._logHandler(this,B.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,B.INFO,...t),this._logHandler(this,B.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,B.WARN,...t),this._logHandler(this,B.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,B.ERROR,...t),this._logHandler(this,B.ERROR,...t)}}const Jd=(e,t)=>t.some(n=>e instanceof n);let ea,na;function Zd(){return ea||(ea=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function tf(){return na||(na=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const dc=new WeakMap,ds=new WeakMap,fc=new WeakMap,Li=new WeakMap,Ws=new WeakMap;function ef(e){const t=new Promise((n,r)=>{const i=()=>{e.removeEventListener("success",s),e.removeEventListener("error",o)},s=()=>{n(we(e.result)),i()},o=()=>{r(e.error),i()};e.addEventListener("success",s),e.addEventListener("error",o)});return t.then(n=>{n instanceof IDBCursor&&dc.set(n,e)}).catch(()=>{}),Ws.set(t,e),t}function nf(e){if(ds.has(e))return;const t=new Promise((n,r)=>{const i=()=>{e.removeEventListener("complete",s),e.removeEventListener("error",o),e.removeEventListener("abort",o)},s=()=>{n(),i()},o=()=>{r(e.error||new DOMException("AbortError","AbortError")),i()};e.addEventListener("complete",s),e.addEventListener("error",o),e.addEventListener("abort",o)});ds.set(e,t)}let fs={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return ds.get(e);if(t==="objectStoreNames")return e.objectStoreNames||fc.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return we(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function rf(e){fs=e(fs)}function sf(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){const r=e.call($i(this),t,...n);return fc.set(r,t.sort?t.sort():[t]),we(r)}:tf().includes(e)?function(...t){return e.apply($i(this),t),we(dc.get(this))}:function(...t){return we(e.apply($i(this),t))}}function of(e){return typeof e=="function"?sf(e):(e instanceof IDBTransaction&&nf(e),Jd(e,Zd())?new Proxy(e,fs):e)}function we(e){if(e instanceof IDBRequest)return ef(e);if(Li.has(e))return Li.get(e);const t=of(e);return t!==e&&(Li.set(e,t),Ws.set(t,e)),t}const $i=e=>Ws.get(e);function af(e,t,{blocked:n,upgrade:r,blocking:i,terminated:s}={}){const o=indexedDB.open(e,t),a=we(o);return r&&o.addEventListener("upgradeneeded",l=>{r(we(o.result),l.oldVersion,l.newVersion,we(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{s&&l.addEventListener("close",()=>s()),i&&l.addEventListener("versionchange",c=>i(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const lf=["get","getKey","getAll","getAllKeys","count"],cf=["put","add","delete","clear"],Bi=new Map;function ra(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(Bi.get(t))return Bi.get(t);const n=t.replace(/FromIndex$/,""),r=t!==n,i=cf.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||lf.includes(n)))return;const s=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return r&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),i&&l.done]))[0]};return Bi.set(t,s),s}rf(e=>({...e,get:(t,n,r)=>ra(t,n)||e.get(t,n,r),has:(t,n)=>!!ra(t,n)||e.has(t,n)}));/**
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
 */class uf{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(hf(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function hf(e){const t=e.getComponent();return(t==null?void 0:t.type)==="VERSION"}const ms="@firebase/app",ia="0.9.19";/**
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
 */const Ue=new Ks("@firebase/app"),df="@firebase/app-compat",ff="@firebase/analytics-compat",mf="@firebase/analytics",pf="@firebase/app-check-compat",gf="@firebase/app-check",yf="@firebase/auth",_f="@firebase/auth-compat",vf="@firebase/database",wf="@firebase/database-compat",Ef="@firebase/functions",Tf="@firebase/functions-compat",If="@firebase/installations",Af="@firebase/installations-compat",bf="@firebase/messaging",xf="@firebase/messaging-compat",Sf="@firebase/performance",Cf="@firebase/performance-compat",Rf="@firebase/remote-config",Pf="@firebase/remote-config-compat",kf="@firebase/storage",Df="@firebase/storage-compat",Of="@firebase/firestore",Nf="@firebase/firestore-compat",Vf="firebase",Mf="10.4.0";/**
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
 */const ps="[DEFAULT]",Ff={[ms]:"fire-core",[df]:"fire-core-compat",[mf]:"fire-analytics",[ff]:"fire-analytics-compat",[gf]:"fire-app-check",[pf]:"fire-app-check-compat",[yf]:"fire-auth",[_f]:"fire-auth-compat",[vf]:"fire-rtdb",[wf]:"fire-rtdb-compat",[Ef]:"fire-fn",[Tf]:"fire-fn-compat",[If]:"fire-iid",[Af]:"fire-iid-compat",[bf]:"fire-fcm",[xf]:"fire-fcm-compat",[Sf]:"fire-perf",[Cf]:"fire-perf-compat",[Rf]:"fire-rc",[Pf]:"fire-rc-compat",[kf]:"fire-gcs",[Df]:"fire-gcs-compat",[Of]:"fire-fst",[Nf]:"fire-fst-compat","fire-js":"fire-js",[Vf]:"fire-js-all"};/**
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
 */const Rr=new Map,gs=new Map;function jf(e,t){try{e.container.addComponent(t)}catch(n){Ue.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function be(e){const t=e.name;if(gs.has(t))return Ue.debug(`There were multiple attempts to register component ${t}.`),!1;gs.set(t,e);for(const n of Rr.values())jf(n,e);return!0}function Xn(e,t){const n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}/**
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
 */const Lf={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."},Ee=new Qr("app","Firebase",Lf);/**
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
 */class $f{constructor(t,n,r){this._isDeleted=!1,this._options=Object.assign({},t),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new de("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw Ee.create("app-deleted",{appName:this._name})}}/**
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
 */const Bf=Mf;function mc(e,t={}){let n=e;typeof t!="object"&&(t={name:t});const r=Object.assign({name:ps,automaticDataCollectionEnabled:!1},t),i=r.name;if(typeof i!="string"||!i)throw Ee.create("bad-app-name",{appName:String(i)});if(n||(n=cc()),!n)throw Ee.create("no-options");const s=Rr.get(i);if(s){if(Cr(n,s.options)&&Cr(r,s.config))return s;throw Ee.create("duplicate-app",{appName:i})}const o=new Kd(i);for(const l of gs.values())o.addComponent(l);const a=new $f(n,r,o);return Rr.set(i,a),a}function pc(e=ps){const t=Rr.get(e);if(!t&&e===ps&&cc())return mc();if(!t)throw Ee.create("no-app",{appName:e});return t}function se(e,t,n){var r;let i=(r=Ff[e])!==null&&r!==void 0?r:e;n&&(i+=`-${n}`);const s=i.match(/\s|\//),o=t.match(/\s|\//);if(s||o){const a=[`Unable to register library "${i}" with version "${t}":`];s&&a.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&a.push("and"),o&&a.push(`version name "${t}" contains illegal characters (whitespace or "/")`),Ue.warn(a.join(" "));return}be(new de(`${i}-version`,()=>({library:i,version:t}),"VERSION"))}/**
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
 */const Uf="firebase-heartbeat-database",zf=1,On="firebase-heartbeat-store";let Ui=null;function gc(){return Ui||(Ui=af(Uf,zf,{upgrade:(e,t)=>{switch(t){case 0:e.createObjectStore(On)}}}).catch(e=>{throw Ee.create("idb-open",{originalErrorMessage:e.message})})),Ui}async function qf(e){try{return await(await gc()).transaction(On).objectStore(On).get(yc(e))}catch(t){if(t instanceof Re)Ue.warn(t.message);else{const n=Ee.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});Ue.warn(n.message)}}}async function sa(e,t){try{const r=(await gc()).transaction(On,"readwrite");await r.objectStore(On).put(t,yc(e)),await r.done}catch(n){if(n instanceof Re)Ue.warn(n.message);else{const r=Ee.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Ue.warn(r.message)}}}function yc(e){return`${e.name}!${e.options.appId}`}/**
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
 */const Hf=1024,Gf=30*24*60*60*1e3;class Kf{constructor(t){this.container=t,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Qf(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=oa();if(this._heartbeatsCache===null&&(this._heartbeatsCache=await this._heartbeatsCachePromise),!(this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r)))return this._heartbeatsCache.heartbeats.push({date:r,agent:n}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(i=>{const s=new Date(i.date).valueOf();return Date.now()-s<=Gf}),this._storage.overwrite(this._heartbeatsCache)}async getHeartbeatsHeader(){if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache===null||this._heartbeatsCache.heartbeats.length===0)return"";const t=oa(),{heartbeatsToSend:n,unsentEntries:r}=Wf(this._heartbeatsCache.heartbeats),i=Sr(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}}function oa(){return new Date().toISOString().substring(0,10)}function Wf(e,t=Hf){const n=[];let r=e.slice();for(const i of e){const s=n.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),aa(n)>t){s.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),aa(n)>t){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class Qf{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return uc()?hc().then(()=>!0).catch(()=>!1):!1}async read(){return await this._canUseIndexedDBPromise?await qf(this.app)||{heartbeats:[]}:{heartbeats:[]}}async overwrite(t){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return sa(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return sa(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}}function aa(e){return Sr(JSON.stringify({version:2,heartbeats:e})).length}/**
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
 */function Yf(e){be(new de("platform-logger",t=>new uf(t),"PRIVATE")),be(new de("heartbeat",t=>new Kf(t),"PRIVATE")),se(ms,ia,e),se(ms,ia,"esm2017"),se("fire-js","")}Yf("");var Xf="firebase",Jf="10.4.0";/**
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
 */se(Xf,Jf,"app");const Zf=(e,t)=>t.some(n=>e instanceof n);let la,ca;function tm(){return la||(la=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function em(){return ca||(ca=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const _c=new WeakMap,ys=new WeakMap,vc=new WeakMap,zi=new WeakMap,Qs=new WeakMap;function nm(e){const t=new Promise((n,r)=>{const i=()=>{e.removeEventListener("success",s),e.removeEventListener("error",o)},s=()=>{n(Te(e.result)),i()},o=()=>{r(e.error),i()};e.addEventListener("success",s),e.addEventListener("error",o)});return t.then(n=>{n instanceof IDBCursor&&_c.set(n,e)}).catch(()=>{}),Qs.set(t,e),t}function rm(e){if(ys.has(e))return;const t=new Promise((n,r)=>{const i=()=>{e.removeEventListener("complete",s),e.removeEventListener("error",o),e.removeEventListener("abort",o)},s=()=>{n(),i()},o=()=>{r(e.error||new DOMException("AbortError","AbortError")),i()};e.addEventListener("complete",s),e.addEventListener("error",o),e.addEventListener("abort",o)});ys.set(e,t)}let _s={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return ys.get(e);if(t==="objectStoreNames")return e.objectStoreNames||vc.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Te(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function im(e){_s=e(_s)}function sm(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){const r=e.call(qi(this),t,...n);return vc.set(r,t.sort?t.sort():[t]),Te(r)}:em().includes(e)?function(...t){return e.apply(qi(this),t),Te(_c.get(this))}:function(...t){return Te(e.apply(qi(this),t))}}function om(e){return typeof e=="function"?sm(e):(e instanceof IDBTransaction&&rm(e),Zf(e,tm())?new Proxy(e,_s):e)}function Te(e){if(e instanceof IDBRequest)return nm(e);if(zi.has(e))return zi.get(e);const t=om(e);return t!==e&&(zi.set(e,t),Qs.set(t,e)),t}const qi=e=>Qs.get(e);function am(e,t,{blocked:n,upgrade:r,blocking:i,terminated:s}={}){const o=indexedDB.open(e,t),a=Te(o);return r&&o.addEventListener("upgradeneeded",l=>{r(Te(o.result),l.oldVersion,l.newVersion,Te(o.transaction))}),n&&o.addEventListener("blocked",()=>n()),a.then(l=>{s&&l.addEventListener("close",()=>s()),i&&l.addEventListener("versionchange",()=>i())}).catch(()=>{}),a}const lm=["get","getKey","getAll","getAllKeys","count"],cm=["put","add","delete","clear"],Hi=new Map;function ua(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(Hi.get(t))return Hi.get(t);const n=t.replace(/FromIndex$/,""),r=t!==n,i=cm.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||lm.includes(n)))return;const s=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return r&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),i&&l.done]))[0]};return Hi.set(t,s),s}im(e=>({...e,get:(t,n,r)=>ua(t,n)||e.get(t,n,r),has:(t,n)=>!!ua(t,n)||e.has(t,n)}));const wc="@firebase/installations",Ys="0.6.4";/**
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
 */const Ec=1e4,Tc=`w:${Ys}`,Ic="FIS_v2",um="https://firebaseinstallations.googleapis.com/v1",hm=60*60*1e3,dm="installations",fm="Installations";/**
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
 */const mm={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},ze=new Qr(dm,fm,mm);function Ac(e){return e instanceof Re&&e.code.includes("request-failed")}/**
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
 */function bc({projectId:e}){return`${um}/projects/${e}/installations`}function xc(e){return{token:e.token,requestStatus:2,expiresIn:gm(e.expiresIn),creationTime:Date.now()}}async function Sc(e,t){const r=(await t.json()).error;return ze.create("request-failed",{requestName:e,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function Cc({apiKey:e}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e})}function pm(e,{refreshToken:t}){const n=Cc(e);return n.append("Authorization",ym(t)),n}async function Rc(e){const t=await e();return t.status>=500&&t.status<600?e():t}function gm(e){return Number(e.replace("s","000"))}function ym(e){return`${Ic} ${e}`}/**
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
 */async function _m({appConfig:e,heartbeatServiceProvider:t},{fid:n}){const r=bc(e),i=Cc(e),s=t.getImmediate({optional:!0});if(s){const c=await s.getHeartbeatsHeader();c&&i.append("x-firebase-client",c)}const o={fid:n,authVersion:Ic,appId:e.appId,sdkVersion:Tc},a={method:"POST",headers:i,body:JSON.stringify(o)},l=await Rc(()=>fetch(r,a));if(l.ok){const c=await l.json();return{fid:c.fid||n,registrationStatus:2,refreshToken:c.refreshToken,authToken:xc(c.authToken)}}else throw await Sc("Create Installation",l)}/**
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
 */function Pc(e){return new Promise(t=>{setTimeout(t,e)})}/**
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
 */function vm(e){return btoa(String.fromCharCode(...e)).replace(/\+/g,"-").replace(/\//g,"_")}/**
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
 */const wm=/^[cdef][\w-]{21}$/,vs="";function Em(){try{const e=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(e),e[0]=112+e[0]%16;const n=Tm(e);return wm.test(n)?n:vs}catch{return vs}}function Tm(e){return vm(e).substr(0,22)}/**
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
 */function Yr(e){return`${e.appName}!${e.appId}`}/**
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
 */const kc=new Map;function Dc(e,t){const n=Yr(e);Oc(n,t),Im(n,t)}function Oc(e,t){const n=kc.get(e);if(n)for(const r of n)r(t)}function Im(e,t){const n=Am();n&&n.postMessage({key:e,fid:t}),bm()}let Ne=null;function Am(){return!Ne&&"BroadcastChannel"in self&&(Ne=new BroadcastChannel("[Firebase] FID Change"),Ne.onmessage=e=>{Oc(e.data.key,e.data.fid)}),Ne}function bm(){kc.size===0&&Ne&&(Ne.close(),Ne=null)}/**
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
 */const xm="firebase-installations-database",Sm=1,qe="firebase-installations-store";let Gi=null;function Xs(){return Gi||(Gi=am(xm,Sm,{upgrade:(e,t)=>{switch(t){case 0:e.createObjectStore(qe)}}})),Gi}async function Pr(e,t){const n=Yr(e),i=(await Xs()).transaction(qe,"readwrite"),s=i.objectStore(qe),o=await s.get(n);return await s.put(t,n),await i.done,(!o||o.fid!==t.fid)&&Dc(e,t.fid),t}async function Nc(e){const t=Yr(e),r=(await Xs()).transaction(qe,"readwrite");await r.objectStore(qe).delete(t),await r.done}async function Xr(e,t){const n=Yr(e),i=(await Xs()).transaction(qe,"readwrite"),s=i.objectStore(qe),o=await s.get(n),a=t(o);return a===void 0?await s.delete(n):await s.put(a,n),await i.done,a&&(!o||o.fid!==a.fid)&&Dc(e,a.fid),a}/**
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
 */async function Js(e){let t;const n=await Xr(e.appConfig,r=>{const i=Cm(r),s=Rm(e,i);return t=s.registrationPromise,s.installationEntry});return n.fid===vs?{installationEntry:await t}:{installationEntry:n,registrationPromise:t}}function Cm(e){const t=e||{fid:Em(),registrationStatus:0};return Vc(t)}function Rm(e,t){if(t.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(ze.create("app-offline"));return{installationEntry:t,registrationPromise:i}}const n={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},r=Pm(e,n);return{installationEntry:n,registrationPromise:r}}else return t.registrationStatus===1?{installationEntry:t,registrationPromise:km(e)}:{installationEntry:t}}async function Pm(e,t){try{const n=await _m(e,t);return Pr(e.appConfig,n)}catch(n){throw Ac(n)&&n.customData.serverCode===409?await Nc(e.appConfig):await Pr(e.appConfig,{fid:t.fid,registrationStatus:0}),n}}async function km(e){let t=await ha(e.appConfig);for(;t.registrationStatus===1;)await Pc(100),t=await ha(e.appConfig);if(t.registrationStatus===0){const{installationEntry:n,registrationPromise:r}=await Js(e);return r||n}return t}function ha(e){return Xr(e,t=>{if(!t)throw ze.create("installation-not-found");return Vc(t)})}function Vc(e){return Dm(e)?{fid:e.fid,registrationStatus:0}:e}function Dm(e){return e.registrationStatus===1&&e.registrationTime+Ec<Date.now()}/**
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
 */async function Om({appConfig:e,heartbeatServiceProvider:t},n){const r=Nm(e,n),i=pm(e,n),s=t.getImmediate({optional:!0});if(s){const c=await s.getHeartbeatsHeader();c&&i.append("x-firebase-client",c)}const o={installation:{sdkVersion:Tc,appId:e.appId}},a={method:"POST",headers:i,body:JSON.stringify(o)},l=await Rc(()=>fetch(r,a));if(l.ok){const c=await l.json();return xc(c)}else throw await Sc("Generate Auth Token",l)}function Nm(e,{fid:t}){return`${bc(e)}/${t}/authTokens:generate`}/**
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
 */async function Zs(e,t=!1){let n;const r=await Xr(e.appConfig,s=>{if(!Mc(s))throw ze.create("not-registered");const o=s.authToken;if(!t&&Fm(o))return s;if(o.requestStatus===1)return n=Vm(e,t),s;{if(!navigator.onLine)throw ze.create("app-offline");const a=Lm(s);return n=Mm(e,a),a}});return n?await n:r.authToken}async function Vm(e,t){let n=await da(e.appConfig);for(;n.authToken.requestStatus===1;)await Pc(100),n=await da(e.appConfig);const r=n.authToken;return r.requestStatus===0?Zs(e,t):r}function da(e){return Xr(e,t=>{if(!Mc(t))throw ze.create("not-registered");const n=t.authToken;return $m(n)?Object.assign(Object.assign({},t),{authToken:{requestStatus:0}}):t})}async function Mm(e,t){try{const n=await Om(e,t),r=Object.assign(Object.assign({},t),{authToken:n});return await Pr(e.appConfig,r),n}catch(n){if(Ac(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await Nc(e.appConfig);else{const r=Object.assign(Object.assign({},t),{authToken:{requestStatus:0}});await Pr(e.appConfig,r)}throw n}}function Mc(e){return e!==void 0&&e.registrationStatus===2}function Fm(e){return e.requestStatus===2&&!jm(e)}function jm(e){const t=Date.now();return t<e.creationTime||e.creationTime+e.expiresIn<t+hm}function Lm(e){const t={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},e),{authToken:t})}function $m(e){return e.requestStatus===1&&e.requestTime+Ec<Date.now()}/**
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
 */async function Bm(e){const t=e,{installationEntry:n,registrationPromise:r}=await Js(t);return r?r.catch(console.error):Zs(t).catch(console.error),n.fid}/**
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
 */async function Um(e,t=!1){const n=e;return await zm(n),(await Zs(n,t)).token}async function zm(e){const{registrationPromise:t}=await Js(e);t&&await t}/**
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
 */function qm(e){if(!e||!e.options)throw Ki("App Configuration");if(!e.name)throw Ki("App Name");const t=["projectId","apiKey","appId"];for(const n of t)if(!e.options[n])throw Ki(n);return{appName:e.name,projectId:e.options.projectId,apiKey:e.options.apiKey,appId:e.options.appId}}function Ki(e){return ze.create("missing-app-config-values",{valueName:e})}/**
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
 */const Fc="installations",Hm="installations-internal",Gm=e=>{const t=e.getProvider("app").getImmediate(),n=qm(t),r=Xn(t,"heartbeat");return{app:t,appConfig:n,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},Km=e=>{const t=e.getProvider("app").getImmediate(),n=Xn(t,Fc).getImmediate();return{getId:()=>Bm(n),getToken:i=>Um(n,i)}};function Wm(){be(new de(Fc,Gm,"PUBLIC")),be(new de(Hm,Km,"PRIVATE"))}Wm();se(wc,Ys);se(wc,Ys,"esm2017");/**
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
 */const kr="analytics",Qm="firebase_id",Ym="origin",Xm=60*1e3,Jm="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",to="https://www.googletagmanager.com/gtag/js";/**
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
 */const zt=new Ks("@firebase/analytics");/**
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
 */const Zm={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-intialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},Ht=new Qr("analytics","Analytics",Zm);/**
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
 */function tp(e){if(!e.startsWith(to)){const t=Ht.create("invalid-gtag-resource",{gtagURL:e});return zt.warn(t.message),""}return e}function jc(e){return Promise.all(e.map(t=>t.catch(n=>n)))}function ep(e,t){let n;return window.trustedTypes&&(n=window.trustedTypes.createPolicy(e,t)),n}function np(e,t){const n=ep("firebase-js-sdk-policy",{createScriptURL:tp}),r=document.createElement("script"),i=`${to}?l=${e}&id=${t}`;r.src=n?n==null?void 0:n.createScriptURL(i):i,r.async=!0,document.head.appendChild(r)}function rp(e){let t=[];return Array.isArray(window[e])?t=window[e]:window[e]=t,t}async function ip(e,t,n,r,i,s){const o=r[i];try{if(o)await t[o];else{const l=(await jc(n)).find(c=>c.measurementId===i);l&&await t[l.appId]}}catch(a){zt.error(a)}e("config",i,s)}async function sp(e,t,n,r,i){try{let s=[];if(i&&i.send_to){let o=i.send_to;Array.isArray(o)||(o=[o]);const a=await jc(n);for(const l of o){const c=a.find(h=>h.measurementId===l),u=c&&t[c.appId];if(u)s.push(u);else{s=[];break}}}s.length===0&&(s=Object.values(t)),await Promise.all(s),e("event",r,i||{})}catch(s){zt.error(s)}}function op(e,t,n,r){async function i(s,...o){try{if(s==="event"){const[a,l]=o;await sp(e,t,n,a,l)}else if(s==="config"){const[a,l]=o;await ip(e,t,n,r,a,l)}else if(s==="consent"){const[a]=o;e("consent","update",a)}else if(s==="get"){const[a,l,c]=o;e("get",a,l,c)}else if(s==="set"){const[a]=o;e("set",a)}else e(s,...o)}catch(a){zt.error(a)}}return i}function ap(e,t,n,r,i){let s=function(...o){window[r].push(arguments)};return window[i]&&typeof window[i]=="function"&&(s=window[i]),window[i]=op(s,e,t,n),{gtagCore:s,wrappedGtag:window[i]}}function lp(e){const t=window.document.getElementsByTagName("script");for(const n of Object.values(t))if(n.src&&n.src.includes(to)&&n.src.includes(e))return n;return null}/**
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
 */const cp=30,up=1e3;class hp{constructor(t={},n=up){this.throttleMetadata=t,this.intervalMillis=n}getThrottleMetadata(t){return this.throttleMetadata[t]}setThrottleMetadata(t,n){this.throttleMetadata[t]=n}deleteThrottleMetadata(t){delete this.throttleMetadata[t]}}const Lc=new hp;function dp(e){return new Headers({Accept:"application/json","x-goog-api-key":e})}async function fp(e){var t;const{appId:n,apiKey:r}=e,i={method:"GET",headers:dp(r)},s=Jm.replace("{app-id}",n),o=await fetch(s,i);if(o.status!==200&&o.status!==304){let a="";try{const l=await o.json();!((t=l.error)===null||t===void 0)&&t.message&&(a=l.error.message)}catch{}throw Ht.create("config-fetch-failed",{httpStatus:o.status,responseMessage:a})}return o.json()}async function mp(e,t=Lc,n){const{appId:r,apiKey:i,measurementId:s}=e.options;if(!r)throw Ht.create("no-app-id");if(!i){if(s)return{measurementId:s,appId:r};throw Ht.create("no-api-key")}const o=t.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},a=new yp;return setTimeout(async()=>{a.abort()},n!==void 0?n:Xm),$c({appId:r,apiKey:i,measurementId:s},o,a,t)}async function $c(e,{throttleEndTimeMillis:t,backoffCount:n},r,i=Lc){var s;const{appId:o,measurementId:a}=e;try{await pp(r,t)}catch(l){if(a)return zt.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${a} provided in the "measurementId" field in the local Firebase config. [${l==null?void 0:l.message}]`),{appId:o,measurementId:a};throw l}try{const l=await fp(e);return i.deleteThrottleMetadata(o),l}catch(l){const c=l;if(!gp(c)){if(i.deleteThrottleMetadata(o),a)return zt.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${a} provided in the "measurementId" field in the local Firebase config. [${c==null?void 0:c.message}]`),{appId:o,measurementId:a};throw l}const u=Number((s=c==null?void 0:c.customData)===null||s===void 0?void 0:s.httpStatus)===503?ta(n,i.intervalMillis,cp):ta(n,i.intervalMillis),h={throttleEndTimeMillis:Date.now()+u,backoffCount:n+1};return i.setThrottleMetadata(o,h),zt.debug(`Calling attemptFetch again in ${u} millis`),$c(e,h,r,i)}}function pp(e,t){return new Promise((n,r)=>{const i=Math.max(t-Date.now(),0),s=setTimeout(n,i);e.addEventListener(()=>{clearTimeout(s),r(Ht.create("fetch-throttle",{throttleEndTimeMillis:t}))})})}function gp(e){if(!(e instanceof Re)||!e.customData)return!1;const t=Number(e.customData.httpStatus);return t===429||t===500||t===503||t===504}class yp{constructor(){this.listeners=[]}addEventListener(t){this.listeners.push(t)}abort(){this.listeners.forEach(t=>t())}}async function _p(e,t,n,r,i){if(i&&i.global){e("event",n,r);return}else{const s=await t,o=Object.assign(Object.assign({},r),{send_to:s});e("event",n,o)}}/**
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
 */async function vp(){if(uc())try{await hc()}catch(e){return zt.warn(Ht.create("indexeddb-unavailable",{errorInfo:e==null?void 0:e.toString()}).message),!1}else return zt.warn(Ht.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function wp(e,t,n,r,i,s,o){var a;const l=mp(e);l.then(p=>{n[p.measurementId]=p.appId,e.options.measurementId&&p.measurementId!==e.options.measurementId&&zt.warn(`The measurement ID in the local Firebase config (${e.options.measurementId}) does not match the measurement ID fetched from the server (${p.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(p=>zt.error(p)),t.push(l);const c=vp().then(p=>{if(p)return r.getId()}),[u,h]=await Promise.all([l,c]);lp(s)||np(s,u.measurementId),i("js",new Date);const m=(a=o==null?void 0:o.config)!==null&&a!==void 0?a:{};return m[Ym]="firebase",m.update=!0,h!=null&&(m[Qm]=h),i("config",u.measurementId,m),u.measurementId}/**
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
 */class Ep{constructor(t){this.app=t}_delete(){return delete An[this.app.options.appId],Promise.resolve()}}let An={},fa=[];const ma={};let Wi="dataLayer",Tp="gtag",pa,Bc,ga=!1;function Ip(){const e=[];if(Vd()&&e.push("This is a browser extension environment."),Md()||e.push("Cookies are not available."),e.length>0){const t=e.map((r,i)=>`(${i+1}) ${r}`).join(" "),n=Ht.create("invalid-analytics-context",{errorInfo:t});zt.warn(n.message)}}function Ap(e,t,n){Ip();const r=e.options.appId;if(!r)throw Ht.create("no-app-id");if(!e.options.apiKey)if(e.options.measurementId)zt.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${e.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw Ht.create("no-api-key");if(An[r]!=null)throw Ht.create("already-exists",{id:r});if(!ga){rp(Wi);const{wrappedGtag:s,gtagCore:o}=ap(An,fa,ma,Wi,Tp);Bc=s,pa=o,ga=!0}return An[r]=wp(e,fa,ma,t,pa,Wi,n),new Ep(e)}function bp(e=pc()){e=Be(e);const t=Xn(e,kr);return t.isInitialized()?t.getImmediate():xp(e)}function xp(e,t={}){const n=Xn(e,kr);if(n.isInitialized()){const i=n.getImmediate();if(Cr(t,n.getOptions()))return i;throw Ht.create("already-initialized")}return n.initialize({options:t})}function Sp(e,t,n,r){e=Be(e),_p(Bc,An[e.app.options.appId],t,n,r).catch(i=>zt.error(i))}const ya="@firebase/analytics",_a="0.10.0";function Cp(){be(new de(kr,(t,{options:n})=>{const r=t.getProvider("app").getImmediate(),i=t.getProvider("installations-internal").getImmediate();return Ap(r,i,n)},"PUBLIC")),be(new de("analytics-internal",e,"PRIVATE")),se(ya,_a),se(ya,_a,"esm2017");function e(t){try{const n=t.getProvider(kr).getImmediate();return{logEvent:(r,i,s)=>Sp(n,r,i,s)}}catch(n){throw Ht.create("interop-component-reg-failed",{reason:n})}}}Cp();var Rp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},A,eo=eo||{},O=Rp||self;function Jr(e){var t=typeof e;return t=t!="object"?t:e?Array.isArray(e)?"array":t:"null",t=="array"||t=="object"&&typeof e.length=="number"}function Jn(e){var t=typeof e;return t=="object"&&e!=null||t=="function"}function Pp(e){return Object.prototype.hasOwnProperty.call(e,Qi)&&e[Qi]||(e[Qi]=++kp)}var Qi="closure_uid_"+(1e9*Math.random()>>>0),kp=0;function Dp(e,t,n){return e.call.apply(e.bind,arguments)}function Op(e,t,n){if(!e)throw Error();if(2<arguments.length){var r=Array.prototype.slice.call(arguments,2);return function(){var i=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(i,r),e.apply(t,i)}}return function(){return e.apply(t,arguments)}}function Mt(e,t,n){return Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?Mt=Dp:Mt=Op,Mt.apply(null,arguments)}function fr(e,t){var n=Array.prototype.slice.call(arguments,1);return function(){var r=n.slice();return r.push.apply(r,arguments),e.apply(this,r)}}function wt(e,t){function n(){}n.prototype=t.prototype,e.$=t.prototype,e.prototype=new n,e.prototype.constructor=e,e.ac=function(r,i,s){for(var o=Array(arguments.length-2),a=2;a<arguments.length;a++)o[a-2]=arguments[a];return t.prototype[i].apply(r,o)}}function Pe(){this.s=this.s,this.o=this.o}var Np=0;Pe.prototype.s=!1;Pe.prototype.sa=function(){!this.s&&(this.s=!0,this.N(),Np!=0)&&Pp(this)};Pe.prototype.N=function(){if(this.o)for(;this.o.length;)this.o.shift()()};const Uc=Array.prototype.indexOf?function(e,t){return Array.prototype.indexOf.call(e,t,void 0)}:function(e,t){if(typeof e=="string")return typeof t!="string"||t.length!=1?-1:e.indexOf(t,0);for(let n=0;n<e.length;n++)if(n in e&&e[n]===t)return n;return-1};function no(e){const t=e.length;if(0<t){const n=Array(t);for(let r=0;r<t;r++)n[r]=e[r];return n}return[]}function va(e,t){for(let n=1;n<arguments.length;n++){const r=arguments[n];if(Jr(r)){const i=e.length||0,s=r.length||0;e.length=i+s;for(let o=0;o<s;o++)e[i+o]=r[o]}else e.push(r)}}function Ft(e,t){this.type=e,this.g=this.target=t,this.defaultPrevented=!1}Ft.prototype.h=function(){this.defaultPrevented=!0};var Vp=function(){if(!O.addEventListener||!Object.defineProperty)return!1;var e=!1,t=Object.defineProperty({},"passive",{get:function(){e=!0}});try{O.addEventListener("test",()=>{},t),O.removeEventListener("test",()=>{},t)}catch{}return e}();function Nn(e){return/^[\s\xa0]*$/.test(e)}function Zr(){var e=O.navigator;return e&&(e=e.userAgent)?e:""}function ne(e){return Zr().indexOf(e)!=-1}function ro(e){return ro[" "](e),e}ro[" "]=function(){};function Mp(e,t){var n=Cg;return Object.prototype.hasOwnProperty.call(n,e)?n[e]:n[e]=t(e)}var Fp=ne("Opera"),nn=ne("Trident")||ne("MSIE"),zc=ne("Edge"),ws=zc||nn,qc=ne("Gecko")&&!(Zr().toLowerCase().indexOf("webkit")!=-1&&!ne("Edge"))&&!(ne("Trident")||ne("MSIE"))&&!ne("Edge"),jp=Zr().toLowerCase().indexOf("webkit")!=-1&&!ne("Edge");function Hc(){var e=O.document;return e?e.documentMode:void 0}var Es;t:{var Yi="",Xi=function(){var e=Zr();if(qc)return/rv:([^\);]+)(\)|;)/.exec(e);if(zc)return/Edge\/([\d\.]+)/.exec(e);if(nn)return/\b(?:MSIE|rv)[: ]([^\);]+)(\)|;)/.exec(e);if(jp)return/WebKit\/(\S+)/.exec(e);if(Fp)return/(?:Version)[ \/]?(\S+)/.exec(e)}();if(Xi&&(Yi=Xi?Xi[1]:""),nn){var Ji=Hc();if(Ji!=null&&Ji>parseFloat(Yi)){Es=String(Ji);break t}}Es=Yi}var Ts;if(O.document&&nn){var wa=Hc();Ts=wa||parseInt(Es,10)||void 0}else Ts=void 0;var Lp=Ts;function Vn(e,t){if(Ft.call(this,e?e.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,e){var n=this.type=e.type,r=e.changedTouches&&e.changedTouches.length?e.changedTouches[0]:null;if(this.target=e.target||e.srcElement,this.g=t,t=e.relatedTarget){if(qc){t:{try{ro(t.nodeName);var i=!0;break t}catch{}i=!1}i||(t=null)}}else n=="mouseover"?t=e.fromElement:n=="mouseout"&&(t=e.toElement);this.relatedTarget=t,r?(this.clientX=r.clientX!==void 0?r.clientX:r.pageX,this.clientY=r.clientY!==void 0?r.clientY:r.pageY,this.screenX=r.screenX||0,this.screenY=r.screenY||0):(this.clientX=e.clientX!==void 0?e.clientX:e.pageX,this.clientY=e.clientY!==void 0?e.clientY:e.pageY,this.screenX=e.screenX||0,this.screenY=e.screenY||0),this.button=e.button,this.key=e.key||"",this.ctrlKey=e.ctrlKey,this.altKey=e.altKey,this.shiftKey=e.shiftKey,this.metaKey=e.metaKey,this.pointerId=e.pointerId||0,this.pointerType=typeof e.pointerType=="string"?e.pointerType:$p[e.pointerType]||"",this.state=e.state,this.i=e,e.defaultPrevented&&Vn.$.h.call(this)}}wt(Vn,Ft);var $p={2:"touch",3:"pen",4:"mouse"};Vn.prototype.h=function(){Vn.$.h.call(this);var e=this.i;e.preventDefault?e.preventDefault():e.returnValue=!1};var Zn="closure_listenable_"+(1e6*Math.random()|0),Bp=0;function Up(e,t,n,r,i){this.listener=e,this.proxy=null,this.src=t,this.type=n,this.capture=!!r,this.la=i,this.key=++Bp,this.fa=this.ia=!1}function ti(e){e.fa=!0,e.listener=null,e.proxy=null,e.src=null,e.la=null}function io(e,t,n){for(const r in e)t.call(n,e[r],r,e)}function zp(e,t){for(const n in e)t.call(void 0,e[n],n,e)}function Gc(e){const t={};for(const n in e)t[n]=e[n];return t}const Ea="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Kc(e,t){let n,r;for(let i=1;i<arguments.length;i++){r=arguments[i];for(n in r)e[n]=r[n];for(let s=0;s<Ea.length;s++)n=Ea[s],Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}}function ei(e){this.src=e,this.g={},this.h=0}ei.prototype.add=function(e,t,n,r,i){var s=e.toString();e=this.g[s],e||(e=this.g[s]=[],this.h++);var o=As(e,t,r,i);return-1<o?(t=e[o],n||(t.ia=!1)):(t=new Up(t,this.src,s,!!r,i),t.ia=n,e.push(t)),t};function Is(e,t){var n=t.type;if(n in e.g){var r=e.g[n],i=Uc(r,t),s;(s=0<=i)&&Array.prototype.splice.call(r,i,1),s&&(ti(t),e.g[n].length==0&&(delete e.g[n],e.h--))}}function As(e,t,n,r){for(var i=0;i<e.length;++i){var s=e[i];if(!s.fa&&s.listener==t&&s.capture==!!n&&s.la==r)return i}return-1}var so="closure_lm_"+(1e6*Math.random()|0),Zi={};function Wc(e,t,n,r,i){if(r&&r.once)return Yc(e,t,n,r,i);if(Array.isArray(t)){for(var s=0;s<t.length;s++)Wc(e,t[s],n,r,i);return null}return n=lo(n),e&&e[Zn]?e.O(t,n,Jn(r)?!!r.capture:!!r,i):Qc(e,t,n,!1,r,i)}function Qc(e,t,n,r,i,s){if(!t)throw Error("Invalid event type");var o=Jn(i)?!!i.capture:!!i,a=ao(e);if(a||(e[so]=a=new ei(e)),n=a.add(t,n,r,o,s),n.proxy)return n;if(r=qp(),n.proxy=r,r.src=e,r.listener=n,e.addEventListener)Vp||(i=o),i===void 0&&(i=!1),e.addEventListener(t.toString(),r,i);else if(e.attachEvent)e.attachEvent(Jc(t.toString()),r);else if(e.addListener&&e.removeListener)e.addListener(r);else throw Error("addEventListener and attachEvent are unavailable.");return n}function qp(){function e(n){return t.call(e.src,e.listener,n)}const t=Hp;return e}function Yc(e,t,n,r,i){if(Array.isArray(t)){for(var s=0;s<t.length;s++)Yc(e,t[s],n,r,i);return null}return n=lo(n),e&&e[Zn]?e.P(t,n,Jn(r)?!!r.capture:!!r,i):Qc(e,t,n,!0,r,i)}function Xc(e,t,n,r,i){if(Array.isArray(t))for(var s=0;s<t.length;s++)Xc(e,t[s],n,r,i);else r=Jn(r)?!!r.capture:!!r,n=lo(n),e&&e[Zn]?(e=e.i,t=String(t).toString(),t in e.g&&(s=e.g[t],n=As(s,n,r,i),-1<n&&(ti(s[n]),Array.prototype.splice.call(s,n,1),s.length==0&&(delete e.g[t],e.h--)))):e&&(e=ao(e))&&(t=e.g[t.toString()],e=-1,t&&(e=As(t,n,r,i)),(n=-1<e?t[e]:null)&&oo(n))}function oo(e){if(typeof e!="number"&&e&&!e.fa){var t=e.src;if(t&&t[Zn])Is(t.i,e);else{var n=e.type,r=e.proxy;t.removeEventListener?t.removeEventListener(n,r,e.capture):t.detachEvent?t.detachEvent(Jc(n),r):t.addListener&&t.removeListener&&t.removeListener(r),(n=ao(t))?(Is(n,e),n.h==0&&(n.src=null,t[so]=null)):ti(e)}}}function Jc(e){return e in Zi?Zi[e]:Zi[e]="on"+e}function Hp(e,t){if(e.fa)e=!0;else{t=new Vn(t,this);var n=e.listener,r=e.la||e.src;e.ia&&oo(e),e=n.call(r,t)}return e}function ao(e){return e=e[so],e instanceof ei?e:null}var ts="__closure_events_fn_"+(1e9*Math.random()>>>0);function lo(e){return typeof e=="function"?e:(e[ts]||(e[ts]=function(t){return e.handleEvent(t)}),e[ts])}function _t(){Pe.call(this),this.i=new ei(this),this.S=this,this.J=null}wt(_t,Pe);_t.prototype[Zn]=!0;_t.prototype.removeEventListener=function(e,t,n,r){Xc(this,e,t,n,r)};function Rt(e,t){var n,r=e.J;if(r)for(n=[];r;r=r.J)n.push(r);if(e=e.S,r=t.type||t,typeof t=="string")t=new Ft(t,e);else if(t instanceof Ft)t.target=t.target||e;else{var i=t;t=new Ft(r,e),Kc(t,i)}if(i=!0,n)for(var s=n.length-1;0<=s;s--){var o=t.g=n[s];i=mr(o,r,!0,t)&&i}if(o=t.g=e,i=mr(o,r,!0,t)&&i,i=mr(o,r,!1,t)&&i,n)for(s=0;s<n.length;s++)o=t.g=n[s],i=mr(o,r,!1,t)&&i}_t.prototype.N=function(){if(_t.$.N.call(this),this.i){var e=this.i,t;for(t in e.g){for(var n=e.g[t],r=0;r<n.length;r++)ti(n[r]);delete e.g[t],e.h--}}this.J=null};_t.prototype.O=function(e,t,n,r){return this.i.add(String(e),t,!1,n,r)};_t.prototype.P=function(e,t,n,r){return this.i.add(String(e),t,!0,n,r)};function mr(e,t,n,r){if(t=e.i.g[String(t)],!t)return!0;t=t.concat();for(var i=!0,s=0;s<t.length;++s){var o=t[s];if(o&&!o.fa&&o.capture==n){var a=o.listener,l=o.la||o.src;o.ia&&Is(e.i,o),i=a.call(l,r)!==!1&&i}}return i&&!r.defaultPrevented}var co=O.JSON.stringify;class Gp{constructor(t,n){this.i=t,this.j=n,this.h=0,this.g=null}get(){let t;return 0<this.h?(this.h--,t=this.g,this.g=t.next,t.next=null):t=this.i(),t}}function Kp(){var e=uo;let t=null;return e.g&&(t=e.g,e.g=e.g.next,e.g||(e.h=null),t.next=null),t}class Wp{constructor(){this.h=this.g=null}add(t,n){const r=Zc.get();r.set(t,n),this.h?this.h.next=r:this.g=r,this.h=r}}var Zc=new Gp(()=>new Qp,e=>e.reset());class Qp{constructor(){this.next=this.g=this.h=null}set(t,n){this.h=t,this.g=n,this.next=null}reset(){this.next=this.g=this.h=null}}function Yp(e){var t=1;e=e.split(":");const n=[];for(;0<t&&e.length;)n.push(e.shift()),t--;return e.length&&n.push(e.join(":")),n}function Xp(e){O.setTimeout(()=>{throw e},0)}let Mn,Fn=!1,uo=new Wp,tu=()=>{const e=O.Promise.resolve(void 0);Mn=()=>{e.then(Jp)}};var Jp=()=>{for(var e;e=Kp();){try{e.h.call(e.g)}catch(n){Xp(n)}var t=Zc;t.j(e),100>t.h&&(t.h++,e.next=t.g,t.g=e)}Fn=!1};function ni(e,t){_t.call(this),this.h=e||1,this.g=t||O,this.j=Mt(this.qb,this),this.l=Date.now()}wt(ni,_t);A=ni.prototype;A.ga=!1;A.T=null;A.qb=function(){if(this.ga){var e=Date.now()-this.l;0<e&&e<.8*this.h?this.T=this.g.setTimeout(this.j,this.h-e):(this.T&&(this.g.clearTimeout(this.T),this.T=null),Rt(this,"tick"),this.ga&&(ho(this),this.start()))}};A.start=function(){this.ga=!0,this.T||(this.T=this.g.setTimeout(this.j,this.h),this.l=Date.now())};function ho(e){e.ga=!1,e.T&&(e.g.clearTimeout(e.T),e.T=null)}A.N=function(){ni.$.N.call(this),ho(this),delete this.g};function fo(e,t,n){if(typeof e=="function")n&&(e=Mt(e,n));else if(e&&typeof e.handleEvent=="function")e=Mt(e.handleEvent,e);else throw Error("Invalid listener argument");return 2147483647<Number(t)?-1:O.setTimeout(e,t||0)}function eu(e){e.g=fo(()=>{e.g=null,e.i&&(e.i=!1,eu(e))},e.j);const t=e.h;e.h=null,e.m.apply(null,t)}class Zp extends Pe{constructor(t,n){super(),this.m=t,this.j=n,this.h=null,this.i=!1,this.g=null}l(t){this.h=arguments,this.g?this.i=!0:eu(this)}N(){super.N(),this.g&&(O.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function jn(e){Pe.call(this),this.h=e,this.g={}}wt(jn,Pe);var Ta=[];function nu(e,t,n,r){Array.isArray(n)||(n&&(Ta[0]=n.toString()),n=Ta);for(var i=0;i<n.length;i++){var s=Wc(t,n[i],r||e.handleEvent,!1,e.h||e);if(!s)break;e.g[s.key]=s}}function ru(e){io(e.g,function(t,n){this.g.hasOwnProperty(n)&&oo(t)},e),e.g={}}jn.prototype.N=function(){jn.$.N.call(this),ru(this)};jn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};function ri(){this.g=!0}ri.prototype.Ea=function(){this.g=!1};function tg(e,t,n,r,i,s){e.info(function(){if(e.g)if(s)for(var o="",a=s.split("&"),l=0;l<a.length;l++){var c=a[l].split("=");if(1<c.length){var u=c[0];c=c[1];var h=u.split("_");o=2<=h.length&&h[1]=="type"?o+(u+"="+c+"&"):o+(u+"=redacted&")}}else o=null;else o=s;return"XMLHTTP REQ ("+r+") [attempt "+i+"]: "+t+`
`+n+`
`+o})}function eg(e,t,n,r,i,s,o){e.info(function(){return"XMLHTTP RESP ("+r+") [ attempt "+i+"]: "+t+`
`+n+`
`+s+" "+o})}function Je(e,t,n,r){e.info(function(){return"XMLHTTP TEXT ("+t+"): "+rg(e,n)+(r?" "+r:"")})}function ng(e,t){e.info(function(){return"TIMEOUT: "+t})}ri.prototype.info=function(){};function rg(e,t){if(!e.g)return t;if(!t)return null;try{var n=JSON.parse(t);if(n){for(e=0;e<n.length;e++)if(Array.isArray(n[e])){var r=n[e];if(!(2>r.length)){var i=r[1];if(Array.isArray(i)&&!(1>i.length)){var s=i[0];if(s!="noop"&&s!="stop"&&s!="close")for(var o=1;o<i.length;o++)i[o]=""}}}}return co(n)}catch{return t}}var We={},Ia=null;function ii(){return Ia=Ia||new _t}We.Ta="serverreachability";function iu(e){Ft.call(this,We.Ta,e)}wt(iu,Ft);function Ln(e){const t=ii();Rt(t,new iu(t))}We.STAT_EVENT="statevent";function su(e,t){Ft.call(this,We.STAT_EVENT,e),this.stat=t}wt(su,Ft);function Lt(e){const t=ii();Rt(t,new su(t,e))}We.Ua="timingevent";function ou(e,t){Ft.call(this,We.Ua,e),this.size=t}wt(ou,Ft);function tr(e,t){if(typeof e!="function")throw Error("Fn must not be null and must be a function");return O.setTimeout(function(){e()},t)}var si={NO_ERROR:0,rb:1,Eb:2,Db:3,yb:4,Cb:5,Fb:6,Qa:7,TIMEOUT:8,Ib:9},au={wb:"complete",Sb:"success",Ra:"error",Qa:"abort",Kb:"ready",Lb:"readystatechange",TIMEOUT:"timeout",Gb:"incrementaldata",Jb:"progress",zb:"downloadprogress",$b:"uploadprogress"};function mo(){}mo.prototype.h=null;function Aa(e){return e.h||(e.h=e.i())}function lu(){}var er={OPEN:"a",vb:"b",Ra:"c",Hb:"d"};function po(){Ft.call(this,"d")}wt(po,Ft);function go(){Ft.call(this,"c")}wt(go,Ft);var bs;function oi(){}wt(oi,mo);oi.prototype.g=function(){return new XMLHttpRequest};oi.prototype.i=function(){return{}};bs=new oi;function nr(e,t,n,r){this.l=e,this.j=t,this.m=n,this.W=r||1,this.U=new jn(this),this.P=ig,e=ws?125:void 0,this.V=new ni(e),this.I=null,this.i=!1,this.s=this.A=this.v=this.L=this.G=this.Y=this.B=null,this.F=[],this.g=null,this.C=0,this.o=this.u=null,this.ca=-1,this.J=!1,this.O=0,this.M=null,this.ba=this.K=this.aa=this.S=!1,this.h=new cu}function cu(){this.i=null,this.g="",this.h=!1}var ig=45e3,xs={},Dr={};A=nr.prototype;A.setTimeout=function(e){this.P=e};function Ss(e,t,n){e.L=1,e.v=li(fe(t)),e.s=n,e.S=!0,uu(e,null)}function uu(e,t){e.G=Date.now(),rr(e),e.A=fe(e.v);var n=e.A,r=e.W;Array.isArray(r)||(r=[String(r)]),_u(n.i,"t",r),e.C=0,n=e.l.J,e.h=new cu,e.g=Lu(e.l,n?t:null,!e.s),0<e.O&&(e.M=new Zp(Mt(e.Pa,e,e.g),e.O)),nu(e.U,e.g,"readystatechange",e.nb),t=e.I?Gc(e.I):{},e.s?(e.u||(e.u="POST"),t["Content-Type"]="application/x-www-form-urlencoded",e.g.ha(e.A,e.u,e.s,t)):(e.u="GET",e.g.ha(e.A,e.u,null,t)),Ln(),tg(e.j,e.u,e.A,e.m,e.W,e.s)}A.nb=function(e){e=e.target;const t=this.M;t&&re(e)==3?t.l():this.Pa(e)};A.Pa=function(e){try{if(e==this.g)t:{const u=re(this.g);var t=this.g.Ia();const h=this.g.da();if(!(3>u)&&(u!=3||ws||this.g&&(this.h.h||this.g.ja()||Ca(this.g)))){this.J||u!=4||t==7||(t==8||0>=h?Ln(3):Ln(2)),ai(this);var n=this.g.da();this.ca=n;e:if(hu(this)){var r=Ca(this.g);e="";var i=r.length,s=re(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Ve(this),bn(this);var o="";break e}this.h.i=new O.TextDecoder}for(t=0;t<i;t++)this.h.h=!0,e+=this.h.i.decode(r[t],{stream:s&&t==i-1});r.splice(0,i),this.h.g+=e,this.C=0,o=this.h.g}else o=this.g.ja();if(this.i=n==200,eg(this.j,this.u,this.A,this.m,this.W,u,n),this.i){if(this.aa&&!this.K){e:{if(this.g){var a,l=this.g;if((a=l.g?l.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!Nn(a)){var c=a;break e}}c=null}if(n=c)Je(this.j,this.m,n,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Cs(this,n);else{this.i=!1,this.o=3,Lt(12),Ve(this),bn(this);break t}}this.S?(du(this,u,o),ws&&this.i&&u==3&&(nu(this.U,this.V,"tick",this.mb),this.V.start())):(Je(this.j,this.m,o,null),Cs(this,o)),u==4&&Ve(this),this.i&&!this.J&&(u==4?Vu(this.l,this):(this.i=!1,rr(this)))}else bg(this.g),n==400&&0<o.indexOf("Unknown SID")?(this.o=3,Lt(12)):(this.o=0,Lt(13)),Ve(this),bn(this)}}}catch{}finally{}};function hu(e){return e.g?e.u=="GET"&&e.L!=2&&e.l.Ha:!1}function du(e,t,n){let r=!0,i;for(;!e.J&&e.C<n.length;)if(i=sg(e,n),i==Dr){t==4&&(e.o=4,Lt(14),r=!1),Je(e.j,e.m,null,"[Incomplete Response]");break}else if(i==xs){e.o=4,Lt(15),Je(e.j,e.m,n,"[Invalid Chunk]"),r=!1;break}else Je(e.j,e.m,i,null),Cs(e,i);hu(e)&&i!=Dr&&i!=xs&&(e.h.g="",e.C=0),t!=4||n.length!=0||e.h.h||(e.o=1,Lt(16),r=!1),e.i=e.i&&r,r?0<n.length&&!e.ba&&(e.ba=!0,t=e.l,t.g==e&&t.ca&&!t.M&&(t.l.info("Great, no buffering proxy detected. Bytes received: "+n.length),To(t),t.M=!0,Lt(11))):(Je(e.j,e.m,n,"[Invalid Chunked Response]"),Ve(e),bn(e))}A.mb=function(){if(this.g){var e=re(this.g),t=this.g.ja();this.C<t.length&&(ai(this),du(this,e,t),this.i&&e!=4&&rr(this))}};function sg(e,t){var n=e.C,r=t.indexOf(`
`,n);return r==-1?Dr:(n=Number(t.substring(n,r)),isNaN(n)?xs:(r+=1,r+n>t.length?Dr:(t=t.slice(r,r+n),e.C=r+n,t)))}A.cancel=function(){this.J=!0,Ve(this)};function rr(e){e.Y=Date.now()+e.P,fu(e,e.P)}function fu(e,t){if(e.B!=null)throw Error("WatchDog timer not null");e.B=tr(Mt(e.lb,e),t)}function ai(e){e.B&&(O.clearTimeout(e.B),e.B=null)}A.lb=function(){this.B=null;const e=Date.now();0<=e-this.Y?(ng(this.j,this.A),this.L!=2&&(Ln(),Lt(17)),Ve(this),this.o=2,bn(this)):fu(this,this.Y-e)};function bn(e){e.l.H==0||e.J||Vu(e.l,e)}function Ve(e){ai(e);var t=e.M;t&&typeof t.sa=="function"&&t.sa(),e.M=null,ho(e.V),ru(e.U),e.g&&(t=e.g,e.g=null,t.abort(),t.sa())}function Cs(e,t){try{var n=e.l;if(n.H!=0&&(n.g==e||Rs(n.i,e))){if(!e.K&&Rs(n.i,e)&&n.H==3){try{var r=n.Ja.g.parse(t)}catch{r=null}if(Array.isArray(r)&&r.length==3){var i=r;if(i[0]==0){t:if(!n.u){if(n.g)if(n.g.G+3e3<e.G)Vr(n),di(n);else break t;Eo(n),Lt(18)}}else n.Fa=i[1],0<n.Fa-n.V&&37500>i[2]&&n.G&&n.A==0&&!n.v&&(n.v=tr(Mt(n.ib,n),6e3));if(1>=Eu(n.i)&&n.oa){try{n.oa()}catch{}n.oa=void 0}}else Me(n,11)}else if((e.K||n.g==e)&&Vr(n),!Nn(t))for(i=n.Ja.g.parse(t),t=0;t<i.length;t++){let c=i[t];if(n.V=c[0],c=c[1],n.H==2)if(c[0]=="c"){n.K=c[1],n.pa=c[2];const u=c[3];u!=null&&(n.ra=u,n.l.info("VER="+n.ra));const h=c[4];h!=null&&(n.Ga=h,n.l.info("SVER="+n.Ga));const m=c[5];m!=null&&typeof m=="number"&&0<m&&(r=1.5*m,n.L=r,n.l.info("backChannelRequestTimeoutMs_="+r)),r=n;const p=e.g;if(p){const v=p.g?p.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(v){var s=r.i;s.g||v.indexOf("spdy")==-1&&v.indexOf("quic")==-1&&v.indexOf("h2")==-1||(s.j=s.l,s.g=new Set,s.h&&(yo(s,s.h),s.h=null))}if(r.F){const I=p.g?p.g.getResponseHeader("X-HTTP-Session-Id"):null;I&&(r.Da=I,J(r.I,r.F,I))}}n.H=3,n.h&&n.h.Ba(),n.ca&&(n.S=Date.now()-e.G,n.l.info("Handshake RTT: "+n.S+"ms")),r=n;var o=e;if(r.wa=ju(r,r.J?r.pa:null,r.Y),o.K){Tu(r.i,o);var a=o,l=r.L;l&&a.setTimeout(l),a.B&&(ai(a),rr(a)),r.g=o}else Ou(r);0<n.j.length&&fi(n)}else c[0]!="stop"&&c[0]!="close"||Me(n,7);else n.H==3&&(c[0]=="stop"||c[0]=="close"?c[0]=="stop"?Me(n,7):wo(n):c[0]!="noop"&&n.h&&n.h.Aa(c),n.A=0)}}Ln(4)}catch{}}function og(e){if(e.Z&&typeof e.Z=="function")return e.Z();if(typeof Map<"u"&&e instanceof Map||typeof Set<"u"&&e instanceof Set)return Array.from(e.values());if(typeof e=="string")return e.split("");if(Jr(e)){for(var t=[],n=e.length,r=0;r<n;r++)t.push(e[r]);return t}t=[],n=0;for(r in e)t[n++]=e[r];return t}function ag(e){if(e.ta&&typeof e.ta=="function")return e.ta();if(!e.Z||typeof e.Z!="function"){if(typeof Map<"u"&&e instanceof Map)return Array.from(e.keys());if(!(typeof Set<"u"&&e instanceof Set)){if(Jr(e)||typeof e=="string"){var t=[];e=e.length;for(var n=0;n<e;n++)t.push(n);return t}t=[],n=0;for(const r in e)t[n++]=r;return t}}}function mu(e,t){if(e.forEach&&typeof e.forEach=="function")e.forEach(t,void 0);else if(Jr(e)||typeof e=="string")Array.prototype.forEach.call(e,t,void 0);else for(var n=ag(e),r=og(e),i=r.length,s=0;s<i;s++)t.call(void 0,r[s],n&&n[s],e)}var pu=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function lg(e,t){if(e){e=e.split("&");for(var n=0;n<e.length;n++){var r=e[n].indexOf("="),i=null;if(0<=r){var s=e[n].substring(0,r);i=e[n].substring(r+1)}else s=e[n];t(s,i?decodeURIComponent(i.replace(/\+/g," ")):"")}}}function je(e){if(this.g=this.s=this.j="",this.m=null,this.o=this.l="",this.h=!1,e instanceof je){this.h=e.h,Or(this,e.j),this.s=e.s,this.g=e.g,Nr(this,e.m),this.l=e.l;var t=e.i,n=new $n;n.i=t.i,t.g&&(n.g=new Map(t.g),n.h=t.h),ba(this,n),this.o=e.o}else e&&(t=String(e).match(pu))?(this.h=!1,Or(this,t[1]||"",!0),this.s=En(t[2]||""),this.g=En(t[3]||"",!0),Nr(this,t[4]),this.l=En(t[5]||"",!0),ba(this,t[6]||"",!0),this.o=En(t[7]||"")):(this.h=!1,this.i=new $n(null,this.h))}je.prototype.toString=function(){var e=[],t=this.j;t&&e.push(Tn(t,xa,!0),":");var n=this.g;return(n||t=="file")&&(e.push("//"),(t=this.s)&&e.push(Tn(t,xa,!0),"@"),e.push(encodeURIComponent(String(n)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),n=this.m,n!=null&&e.push(":",String(n))),(n=this.l)&&(this.g&&n.charAt(0)!="/"&&e.push("/"),e.push(Tn(n,n.charAt(0)=="/"?hg:ug,!0))),(n=this.i.toString())&&e.push("?",n),(n=this.o)&&e.push("#",Tn(n,fg)),e.join("")};function fe(e){return new je(e)}function Or(e,t,n){e.j=n?En(t,!0):t,e.j&&(e.j=e.j.replace(/:$/,""))}function Nr(e,t){if(t){if(t=Number(t),isNaN(t)||0>t)throw Error("Bad port number "+t);e.m=t}else e.m=null}function ba(e,t,n){t instanceof $n?(e.i=t,mg(e.i,e.h)):(n||(t=Tn(t,dg)),e.i=new $n(t,e.h))}function J(e,t,n){e.i.set(t,n)}function li(e){return J(e,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),e}function En(e,t){return e?t?decodeURI(e.replace(/%25/g,"%2525")):decodeURIComponent(e):""}function Tn(e,t,n){return typeof e=="string"?(e=encodeURI(e).replace(t,cg),n&&(e=e.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),e):null}function cg(e){return e=e.charCodeAt(0),"%"+(e>>4&15).toString(16)+(e&15).toString(16)}var xa=/[#\/\?@]/g,ug=/[#\?:]/g,hg=/[#\?]/g,dg=/[#\?@]/g,fg=/#/g;function $n(e,t){this.h=this.g=null,this.i=e||null,this.j=!!t}function ke(e){e.g||(e.g=new Map,e.h=0,e.i&&lg(e.i,function(t,n){e.add(decodeURIComponent(t.replace(/\+/g," ")),n)}))}A=$n.prototype;A.add=function(e,t){ke(this),this.i=null,e=hn(this,e);var n=this.g.get(e);return n||this.g.set(e,n=[]),n.push(t),this.h+=1,this};function gu(e,t){ke(e),t=hn(e,t),e.g.has(t)&&(e.i=null,e.h-=e.g.get(t).length,e.g.delete(t))}function yu(e,t){return ke(e),t=hn(e,t),e.g.has(t)}A.forEach=function(e,t){ke(this),this.g.forEach(function(n,r){n.forEach(function(i){e.call(t,i,r,this)},this)},this)};A.ta=function(){ke(this);const e=Array.from(this.g.values()),t=Array.from(this.g.keys()),n=[];for(let r=0;r<t.length;r++){const i=e[r];for(let s=0;s<i.length;s++)n.push(t[r])}return n};A.Z=function(e){ke(this);let t=[];if(typeof e=="string")yu(this,e)&&(t=t.concat(this.g.get(hn(this,e))));else{e=Array.from(this.g.values());for(let n=0;n<e.length;n++)t=t.concat(e[n])}return t};A.set=function(e,t){return ke(this),this.i=null,e=hn(this,e),yu(this,e)&&(this.h-=this.g.get(e).length),this.g.set(e,[t]),this.h+=1,this};A.get=function(e,t){return e?(e=this.Z(e),0<e.length?String(e[0]):t):t};function _u(e,t,n){gu(e,t),0<n.length&&(e.i=null,e.g.set(hn(e,t),no(n)),e.h+=n.length)}A.toString=function(){if(this.i)return this.i;if(!this.g)return"";const e=[],t=Array.from(this.g.keys());for(var n=0;n<t.length;n++){var r=t[n];const s=encodeURIComponent(String(r)),o=this.Z(r);for(r=0;r<o.length;r++){var i=s;o[r]!==""&&(i+="="+encodeURIComponent(String(o[r]))),e.push(i)}}return this.i=e.join("&")};function hn(e,t){return t=String(t),e.j&&(t=t.toLowerCase()),t}function mg(e,t){t&&!e.j&&(ke(e),e.i=null,e.g.forEach(function(n,r){var i=r.toLowerCase();r!=i&&(gu(this,r),_u(this,i,n))},e)),e.j=t}var pg=class{constructor(e,t){this.g=e,this.map=t}};function vu(e){this.l=e||gg,O.PerformanceNavigationTiming?(e=O.performance.getEntriesByType("navigation"),e=0<e.length&&(e[0].nextHopProtocol=="hq"||e[0].nextHopProtocol=="h2")):e=!!(O.g&&O.g.Ka&&O.g.Ka()&&O.g.Ka().dc),this.j=e?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}var gg=10;function wu(e){return e.h?!0:e.g?e.g.size>=e.j:!1}function Eu(e){return e.h?1:e.g?e.g.size:0}function Rs(e,t){return e.h?e.h==t:e.g?e.g.has(t):!1}function yo(e,t){e.g?e.g.add(t):e.h=t}function Tu(e,t){e.h&&e.h==t?e.h=null:e.g&&e.g.has(t)&&e.g.delete(t)}vu.prototype.cancel=function(){if(this.i=Iu(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const e of this.g.values())e.cancel();this.g.clear()}};function Iu(e){if(e.h!=null)return e.i.concat(e.h.F);if(e.g!=null&&e.g.size!==0){let t=e.i;for(const n of e.g.values())t=t.concat(n.F);return t}return no(e.i)}var yg=class{stringify(e){return O.JSON.stringify(e,void 0)}parse(e){return O.JSON.parse(e,void 0)}};function _g(){this.g=new yg}function vg(e,t,n){const r=n||"";try{mu(e,function(i,s){let o=i;Jn(i)&&(o=co(i)),t.push(r+s+"="+encodeURIComponent(o))})}catch(i){throw t.push(r+"type="+encodeURIComponent("_badmap")),i}}function wg(e,t){const n=new ri;if(O.Image){const r=new Image;r.onload=fr(pr,n,r,"TestLoadImage: loaded",!0,t),r.onerror=fr(pr,n,r,"TestLoadImage: error",!1,t),r.onabort=fr(pr,n,r,"TestLoadImage: abort",!1,t),r.ontimeout=fr(pr,n,r,"TestLoadImage: timeout",!1,t),O.setTimeout(function(){r.ontimeout&&r.ontimeout()},1e4),r.src=e}else t(!1)}function pr(e,t,n,r,i){try{t.onload=null,t.onerror=null,t.onabort=null,t.ontimeout=null,i(r)}catch{}}function ci(e){this.l=e.ec||null,this.j=e.ob||!1}wt(ci,mo);ci.prototype.g=function(){return new ui(this.l,this.j)};ci.prototype.i=function(e){return function(){return e}}({});function ui(e,t){_t.call(this),this.F=e,this.u=t,this.m=void 0,this.readyState=_o,this.status=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.v=new Headers,this.h=null,this.C="GET",this.B="",this.g=!1,this.A=this.j=this.l=null}wt(ui,_t);var _o=0;A=ui.prototype;A.open=function(e,t){if(this.readyState!=_o)throw this.abort(),Error("Error reopening a connection");this.C=e,this.B=t,this.readyState=1,Bn(this)};A.send=function(e){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const t={headers:this.v,method:this.C,credentials:this.m,cache:void 0};e&&(t.body=e),(this.F||O).fetch(new Request(this.B,t)).then(this.$a.bind(this),this.ka.bind(this))};A.abort=function(){this.response=this.responseText="",this.v=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ir(this)),this.readyState=_o};A.$a=function(e){if(this.g&&(this.l=e,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=e.headers,this.readyState=2,Bn(this)),this.g&&(this.readyState=3,Bn(this),this.g)))if(this.responseType==="arraybuffer")e.arrayBuffer().then(this.Ya.bind(this),this.ka.bind(this));else if(typeof O.ReadableStream<"u"&&"body"in e){if(this.j=e.body.getReader(),this.u){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.A=new TextDecoder;Au(this)}else e.text().then(this.Za.bind(this),this.ka.bind(this))};function Au(e){e.j.read().then(e.Xa.bind(e)).catch(e.ka.bind(e))}A.Xa=function(e){if(this.g){if(this.u&&e.value)this.response.push(e.value);else if(!this.u){var t=e.value?e.value:new Uint8Array(0);(t=this.A.decode(t,{stream:!e.done}))&&(this.response=this.responseText+=t)}e.done?ir(this):Bn(this),this.readyState==3&&Au(this)}};A.Za=function(e){this.g&&(this.response=this.responseText=e,ir(this))};A.Ya=function(e){this.g&&(this.response=e,ir(this))};A.ka=function(){this.g&&ir(this)};function ir(e){e.readyState=4,e.l=null,e.j=null,e.A=null,Bn(e)}A.setRequestHeader=function(e,t){this.v.append(e,t)};A.getResponseHeader=function(e){return this.h&&this.h.get(e.toLowerCase())||""};A.getAllResponseHeaders=function(){if(!this.h)return"";const e=[],t=this.h.entries();for(var n=t.next();!n.done;)n=n.value,e.push(n[0]+": "+n[1]),n=t.next();return e.join(`\r
`)};function Bn(e){e.onreadystatechange&&e.onreadystatechange.call(e)}Object.defineProperty(ui.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(e){this.m=e?"include":"same-origin"}});var Eg=O.JSON.parse;function it(e){_t.call(this),this.headers=new Map,this.u=e||null,this.h=!1,this.C=this.g=null,this.I="",this.m=0,this.j="",this.l=this.G=this.v=this.F=!1,this.B=0,this.A=null,this.K=bu,this.L=this.M=!1}wt(it,_t);var bu="",Tg=/^https?$/i,Ig=["POST","PUT"];A=it.prototype;A.Oa=function(e){this.M=e};A.ha=function(e,t,n,r){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.I+"; newUri="+e);t=t?t.toUpperCase():"GET",this.I=e,this.j="",this.m=0,this.F=!1,this.h=!0,this.g=this.u?this.u.g():bs.g(),this.C=this.u?Aa(this.u):Aa(bs),this.g.onreadystatechange=Mt(this.La,this);try{this.G=!0,this.g.open(t,String(e),!0),this.G=!1}catch(s){Sa(this,s);return}if(e=n||"",n=new Map(this.headers),r)if(Object.getPrototypeOf(r)===Object.prototype)for(var i in r)n.set(i,r[i]);else if(typeof r.keys=="function"&&typeof r.get=="function")for(const s of r.keys())n.set(s,r.get(s));else throw Error("Unknown input type for opt_headers: "+String(r));r=Array.from(n.keys()).find(s=>s.toLowerCase()=="content-type"),i=O.FormData&&e instanceof O.FormData,!(0<=Uc(Ig,t))||r||i||n.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[s,o]of n)this.g.setRequestHeader(s,o);this.K&&(this.g.responseType=this.K),"withCredentials"in this.g&&this.g.withCredentials!==this.M&&(this.g.withCredentials=this.M);try{Cu(this),0<this.B&&((this.L=Ag(this.g))?(this.g.timeout=this.B,this.g.ontimeout=Mt(this.ua,this)):this.A=fo(this.ua,this.B,this)),this.v=!0,this.g.send(e),this.v=!1}catch(s){Sa(this,s)}};function Ag(e){return nn&&typeof e.timeout=="number"&&e.ontimeout!==void 0}A.ua=function(){typeof eo<"u"&&this.g&&(this.j="Timed out after "+this.B+"ms, aborting",this.m=8,Rt(this,"timeout"),this.abort(8))};function Sa(e,t){e.h=!1,e.g&&(e.l=!0,e.g.abort(),e.l=!1),e.j=t,e.m=5,xu(e),hi(e)}function xu(e){e.F||(e.F=!0,Rt(e,"complete"),Rt(e,"error"))}A.abort=function(e){this.g&&this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1,this.m=e||7,Rt(this,"complete"),Rt(this,"abort"),hi(this))};A.N=function(){this.g&&(this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1),hi(this,!0)),it.$.N.call(this)};A.La=function(){this.s||(this.G||this.v||this.l?Su(this):this.kb())};A.kb=function(){Su(this)};function Su(e){if(e.h&&typeof eo<"u"&&(!e.C[1]||re(e)!=4||e.da()!=2)){if(e.v&&re(e)==4)fo(e.La,0,e);else if(Rt(e,"readystatechange"),re(e)==4){e.h=!1;try{const o=e.da();t:switch(o){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var t=!0;break t;default:t=!1}var n;if(!(n=t)){var r;if(r=o===0){var i=String(e.I).match(pu)[1]||null;!i&&O.self&&O.self.location&&(i=O.self.location.protocol.slice(0,-1)),r=!Tg.test(i?i.toLowerCase():"")}n=r}if(n)Rt(e,"complete"),Rt(e,"success");else{e.m=6;try{var s=2<re(e)?e.g.statusText:""}catch{s=""}e.j=s+" ["+e.da()+"]",xu(e)}}finally{hi(e)}}}}function hi(e,t){if(e.g){Cu(e);const n=e.g,r=e.C[0]?()=>{}:null;e.g=null,e.C=null,t||Rt(e,"ready");try{n.onreadystatechange=r}catch{}}}function Cu(e){e.g&&e.L&&(e.g.ontimeout=null),e.A&&(O.clearTimeout(e.A),e.A=null)}A.isActive=function(){return!!this.g};function re(e){return e.g?e.g.readyState:0}A.da=function(){try{return 2<re(this)?this.g.status:-1}catch{return-1}};A.ja=function(){try{return this.g?this.g.responseText:""}catch{return""}};A.Wa=function(e){if(this.g){var t=this.g.responseText;return e&&t.indexOf(e)==0&&(t=t.substring(e.length)),Eg(t)}};function Ca(e){try{if(!e.g)return null;if("response"in e.g)return e.g.response;switch(e.K){case bu:case"text":return e.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in e.g)return e.g.mozResponseArrayBuffer}return null}catch{return null}}function bg(e){const t={};e=(e.g&&2<=re(e)&&e.g.getAllResponseHeaders()||"").split(`\r
`);for(let r=0;r<e.length;r++){if(Nn(e[r]))continue;var n=Yp(e[r]);const i=n[0];if(n=n[1],typeof n!="string")continue;n=n.trim();const s=t[i]||[];t[i]=s,s.push(n)}zp(t,function(r){return r.join(", ")})}A.Ia=function(){return this.m};A.Sa=function(){return typeof this.j=="string"?this.j:String(this.j)};function Ru(e){let t="";return io(e,function(n,r){t+=r,t+=":",t+=n,t+=`\r
`}),t}function vo(e,t,n){t:{for(r in n){var r=!1;break t}r=!0}r||(n=Ru(n),typeof e=="string"?n!=null&&encodeURIComponent(String(n)):J(e,t,n))}function yn(e,t,n){return n&&n.internalChannelParams&&n.internalChannelParams[e]||t}function Pu(e){this.Ga=0,this.j=[],this.l=new ri,this.pa=this.wa=this.I=this.Y=this.g=this.Da=this.F=this.na=this.o=this.U=this.s=null,this.fb=this.W=0,this.cb=yn("failFast",!1,e),this.G=this.v=this.u=this.m=this.h=null,this.aa=!0,this.Fa=this.V=-1,this.ba=this.A=this.C=0,this.ab=yn("baseRetryDelayMs",5e3,e),this.hb=yn("retryDelaySeedMs",1e4,e),this.eb=yn("forwardChannelMaxRetries",2,e),this.xa=yn("forwardChannelRequestTimeoutMs",2e4,e),this.va=e&&e.xmlHttpFactory||void 0,this.Ha=e&&e.useFetchStreams||!1,this.L=void 0,this.J=e&&e.supportsCrossDomainXhr||!1,this.K="",this.i=new vu(e&&e.concurrentRequestLimit),this.Ja=new _g,this.P=e&&e.fastHandshake||!1,this.O=e&&e.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.bb=e&&e.bc||!1,e&&e.Ea&&this.l.Ea(),e&&e.forceLongPolling&&(this.aa=!1),this.ca=!this.P&&this.aa&&e&&e.detectBufferingProxy||!1,this.qa=void 0,e&&e.longPollingTimeout&&0<e.longPollingTimeout&&(this.qa=e.longPollingTimeout),this.oa=void 0,this.S=0,this.M=!1,this.ma=this.B=null}A=Pu.prototype;A.ra=8;A.H=1;function wo(e){if(ku(e),e.H==3){var t=e.W++,n=fe(e.I);if(J(n,"SID",e.K),J(n,"RID",t),J(n,"TYPE","terminate"),sr(e,n),t=new nr(e,e.l,t),t.L=2,t.v=li(fe(n)),n=!1,O.navigator&&O.navigator.sendBeacon)try{n=O.navigator.sendBeacon(t.v.toString(),"")}catch{}!n&&O.Image&&(new Image().src=t.v,n=!0),n||(t.g=Lu(t.l,null),t.g.ha(t.v)),t.G=Date.now(),rr(t)}Fu(e)}function di(e){e.g&&(To(e),e.g.cancel(),e.g=null)}function ku(e){di(e),e.u&&(O.clearTimeout(e.u),e.u=null),Vr(e),e.i.cancel(),e.m&&(typeof e.m=="number"&&O.clearTimeout(e.m),e.m=null)}function fi(e){if(!wu(e.i)&&!e.m){e.m=!0;var t=e.Na;Mn||tu(),Fn||(Mn(),Fn=!0),uo.add(t,e),e.C=0}}function xg(e,t){return Eu(e.i)>=e.i.j-(e.m?1:0)?!1:e.m?(e.j=t.F.concat(e.j),!0):e.H==1||e.H==2||e.C>=(e.cb?0:e.eb)?!1:(e.m=tr(Mt(e.Na,e,t),Mu(e,e.C)),e.C++,!0)}A.Na=function(e){if(this.m)if(this.m=null,this.H==1){if(!e){this.W=Math.floor(1e5*Math.random()),e=this.W++;const i=new nr(this,this.l,e);let s=this.s;if(this.U&&(s?(s=Gc(s),Kc(s,this.U)):s=this.U),this.o!==null||this.O||(i.I=s,s=null),this.P)t:{for(var t=0,n=0;n<this.j.length;n++){e:{var r=this.j[n];if("__data__"in r.map&&(r=r.map.__data__,typeof r=="string")){r=r.length;break e}r=void 0}if(r===void 0)break;if(t+=r,4096<t){t=n;break t}if(t===4096||n===this.j.length-1){t=n+1;break t}}t=1e3}else t=1e3;t=Du(this,i,t),n=fe(this.I),J(n,"RID",e),J(n,"CVER",22),this.F&&J(n,"X-HTTP-Session-Id",this.F),sr(this,n),s&&(this.O?t="headers="+encodeURIComponent(String(Ru(s)))+"&"+t:this.o&&vo(n,this.o,s)),yo(this.i,i),this.bb&&J(n,"TYPE","init"),this.P?(J(n,"$req",t),J(n,"SID","null"),i.aa=!0,Ss(i,n,null)):Ss(i,n,t),this.H=2}}else this.H==3&&(e?Ra(this,e):this.j.length==0||wu(this.i)||Ra(this))};function Ra(e,t){var n;t?n=t.m:n=e.W++;const r=fe(e.I);J(r,"SID",e.K),J(r,"RID",n),J(r,"AID",e.V),sr(e,r),e.o&&e.s&&vo(r,e.o,e.s),n=new nr(e,e.l,n,e.C+1),e.o===null&&(n.I=e.s),t&&(e.j=t.F.concat(e.j)),t=Du(e,n,1e3),n.setTimeout(Math.round(.5*e.xa)+Math.round(.5*e.xa*Math.random())),yo(e.i,n),Ss(n,r,t)}function sr(e,t){e.na&&io(e.na,function(n,r){J(t,r,n)}),e.h&&mu({},function(n,r){J(t,r,n)})}function Du(e,t,n){n=Math.min(e.j.length,n);var r=e.h?Mt(e.h.Va,e.h,e):null;t:{var i=e.j;let s=-1;for(;;){const o=["count="+n];s==-1?0<n?(s=i[0].g,o.push("ofs="+s)):s=0:o.push("ofs="+s);let a=!0;for(let l=0;l<n;l++){let c=i[l].g;const u=i[l].map;if(c-=s,0>c)s=Math.max(0,i[l].g-100),a=!1;else try{vg(u,o,"req"+c+"_")}catch{r&&r(u)}}if(a){r=o.join("&");break t}}}return e=e.j.splice(0,n),t.F=e,r}function Ou(e){if(!e.g&&!e.u){e.ba=1;var t=e.Ma;Mn||tu(),Fn||(Mn(),Fn=!0),uo.add(t,e),e.A=0}}function Eo(e){return e.g||e.u||3<=e.A?!1:(e.ba++,e.u=tr(Mt(e.Ma,e),Mu(e,e.A)),e.A++,!0)}A.Ma=function(){if(this.u=null,Nu(this),this.ca&&!(this.M||this.g==null||0>=this.S)){var e=2*this.S;this.l.info("BP detection timer enabled: "+e),this.B=tr(Mt(this.jb,this),e)}};A.jb=function(){this.B&&(this.B=null,this.l.info("BP detection timeout reached."),this.l.info("Buffering proxy detected and switch to long-polling!"),this.G=!1,this.M=!0,Lt(10),di(this),Nu(this))};function To(e){e.B!=null&&(O.clearTimeout(e.B),e.B=null)}function Nu(e){e.g=new nr(e,e.l,"rpc",e.ba),e.o===null&&(e.g.I=e.s),e.g.O=0;var t=fe(e.wa);J(t,"RID","rpc"),J(t,"SID",e.K),J(t,"AID",e.V),J(t,"CI",e.G?"0":"1"),!e.G&&e.qa&&J(t,"TO",e.qa),J(t,"TYPE","xmlhttp"),sr(e,t),e.o&&e.s&&vo(t,e.o,e.s),e.L&&e.g.setTimeout(e.L);var n=e.g;e=e.pa,n.L=1,n.v=li(fe(t)),n.s=null,n.S=!0,uu(n,e)}A.ib=function(){this.v!=null&&(this.v=null,di(this),Eo(this),Lt(19))};function Vr(e){e.v!=null&&(O.clearTimeout(e.v),e.v=null)}function Vu(e,t){var n=null;if(e.g==t){Vr(e),To(e),e.g=null;var r=2}else if(Rs(e.i,t))n=t.F,Tu(e.i,t),r=1;else return;if(e.H!=0){if(t.i)if(r==1){n=t.s?t.s.length:0,t=Date.now()-t.G;var i=e.C;r=ii(),Rt(r,new ou(r,n)),fi(e)}else Ou(e);else if(i=t.o,i==3||i==0&&0<t.ca||!(r==1&&xg(e,t)||r==2&&Eo(e)))switch(n&&0<n.length&&(t=e.i,t.i=t.i.concat(n)),i){case 1:Me(e,5);break;case 4:Me(e,10);break;case 3:Me(e,6);break;default:Me(e,2)}}}function Mu(e,t){let n=e.ab+Math.floor(Math.random()*e.hb);return e.isActive()||(n*=2),n*t}function Me(e,t){if(e.l.info("Error code "+t),t==2){var n=null;e.h&&(n=null);var r=Mt(e.pb,e);n||(n=new je("//www.google.com/images/cleardot.gif"),O.location&&O.location.protocol=="http"||Or(n,"https"),li(n)),wg(n.toString(),r)}else Lt(2);e.H=0,e.h&&e.h.za(t),Fu(e),ku(e)}A.pb=function(e){e?(this.l.info("Successfully pinged google.com"),Lt(2)):(this.l.info("Failed to ping google.com"),Lt(1))};function Fu(e){if(e.H=0,e.ma=[],e.h){const t=Iu(e.i);(t.length!=0||e.j.length!=0)&&(va(e.ma,t),va(e.ma,e.j),e.i.i.length=0,no(e.j),e.j.length=0),e.h.ya()}}function ju(e,t,n){var r=n instanceof je?fe(n):new je(n);if(r.g!="")t&&(r.g=t+"."+r.g),Nr(r,r.m);else{var i=O.location;r=i.protocol,t=t?t+"."+i.hostname:i.hostname,i=+i.port;var s=new je(null);r&&Or(s,r),t&&(s.g=t),i&&Nr(s,i),n&&(s.l=n),r=s}return n=e.F,t=e.Da,n&&t&&J(r,n,t),J(r,"VER",e.ra),sr(e,r),r}function Lu(e,t,n){if(t&&!e.J)throw Error("Can't create secondary domain capable XhrIo object.");return t=n&&e.Ha&&!e.va?new it(new ci({ob:!0})):new it(e.va),t.Oa(e.J),t}A.isActive=function(){return!!this.h&&this.h.isActive(this)};function $u(){}A=$u.prototype;A.Ba=function(){};A.Aa=function(){};A.za=function(){};A.ya=function(){};A.isActive=function(){return!0};A.Va=function(){};function Mr(){if(nn&&!(10<=Number(Lp)))throw Error("Environmental error: no available transport.")}Mr.prototype.g=function(e,t){return new Gt(e,t)};function Gt(e,t){_t.call(this),this.g=new Pu(t),this.l=e,this.h=t&&t.messageUrlParams||null,e=t&&t.messageHeaders||null,t&&t.clientProtocolHeaderRequired&&(e?e["X-Client-Protocol"]="webchannel":e={"X-Client-Protocol":"webchannel"}),this.g.s=e,e=t&&t.initMessageHeaders||null,t&&t.messageContentType&&(e?e["X-WebChannel-Content-Type"]=t.messageContentType:e={"X-WebChannel-Content-Type":t.messageContentType}),t&&t.Ca&&(e?e["X-WebChannel-Client-Profile"]=t.Ca:e={"X-WebChannel-Client-Profile":t.Ca}),this.g.U=e,(e=t&&t.cc)&&!Nn(e)&&(this.g.o=e),this.A=t&&t.supportsCrossDomainXhr||!1,this.v=t&&t.sendRawJson||!1,(t=t&&t.httpSessionIdParam)&&!Nn(t)&&(this.g.F=t,e=this.h,e!==null&&t in e&&(e=this.h,t in e&&delete e[t])),this.j=new dn(this)}wt(Gt,_t);Gt.prototype.m=function(){this.g.h=this.j,this.A&&(this.g.J=!0);var e=this.g,t=this.l,n=this.h||void 0;Lt(0),e.Y=t,e.na=n||{},e.G=e.aa,e.I=ju(e,null,e.Y),fi(e)};Gt.prototype.close=function(){wo(this.g)};Gt.prototype.u=function(e){var t=this.g;if(typeof e=="string"){var n={};n.__data__=e,e=n}else this.v&&(n={},n.__data__=co(e),e=n);t.j.push(new pg(t.fb++,e)),t.H==3&&fi(t)};Gt.prototype.N=function(){this.g.h=null,delete this.j,wo(this.g),delete this.g,Gt.$.N.call(this)};function Bu(e){po.call(this),e.__headers__&&(this.headers=e.__headers__,this.statusCode=e.__status__,delete e.__headers__,delete e.__status__);var t=e.__sm__;if(t){t:{for(const n in t){e=n;break t}e=void 0}(this.i=e)&&(e=this.i,t=t!==null&&e in t?t[e]:void 0),this.data=t}else this.data=e}wt(Bu,po);function Uu(){go.call(this),this.status=1}wt(Uu,go);function dn(e){this.g=e}wt(dn,$u);dn.prototype.Ba=function(){Rt(this.g,"a")};dn.prototype.Aa=function(e){Rt(this.g,new Bu(e))};dn.prototype.za=function(e){Rt(this.g,new Uu)};dn.prototype.ya=function(){Rt(this.g,"b")};function Sg(){this.blockSize=-1}function oe(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.m=Array(this.blockSize),this.i=this.h=0,this.reset()}wt(oe,Sg);oe.prototype.reset=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.i=this.h=0};function es(e,t,n){n||(n=0);var r=Array(16);if(typeof t=="string")for(var i=0;16>i;++i)r[i]=t.charCodeAt(n++)|t.charCodeAt(n++)<<8|t.charCodeAt(n++)<<16|t.charCodeAt(n++)<<24;else for(i=0;16>i;++i)r[i]=t[n++]|t[n++]<<8|t[n++]<<16|t[n++]<<24;t=e.g[0],n=e.g[1],i=e.g[2];var s=e.g[3],o=t+(s^n&(i^s))+r[0]+3614090360&4294967295;t=n+(o<<7&4294967295|o>>>25),o=s+(i^t&(n^i))+r[1]+3905402710&4294967295,s=t+(o<<12&4294967295|o>>>20),o=i+(n^s&(t^n))+r[2]+606105819&4294967295,i=s+(o<<17&4294967295|o>>>15),o=n+(t^i&(s^t))+r[3]+3250441966&4294967295,n=i+(o<<22&4294967295|o>>>10),o=t+(s^n&(i^s))+r[4]+4118548399&4294967295,t=n+(o<<7&4294967295|o>>>25),o=s+(i^t&(n^i))+r[5]+1200080426&4294967295,s=t+(o<<12&4294967295|o>>>20),o=i+(n^s&(t^n))+r[6]+2821735955&4294967295,i=s+(o<<17&4294967295|o>>>15),o=n+(t^i&(s^t))+r[7]+4249261313&4294967295,n=i+(o<<22&4294967295|o>>>10),o=t+(s^n&(i^s))+r[8]+1770035416&4294967295,t=n+(o<<7&4294967295|o>>>25),o=s+(i^t&(n^i))+r[9]+2336552879&4294967295,s=t+(o<<12&4294967295|o>>>20),o=i+(n^s&(t^n))+r[10]+4294925233&4294967295,i=s+(o<<17&4294967295|o>>>15),o=n+(t^i&(s^t))+r[11]+2304563134&4294967295,n=i+(o<<22&4294967295|o>>>10),o=t+(s^n&(i^s))+r[12]+1804603682&4294967295,t=n+(o<<7&4294967295|o>>>25),o=s+(i^t&(n^i))+r[13]+4254626195&4294967295,s=t+(o<<12&4294967295|o>>>20),o=i+(n^s&(t^n))+r[14]+2792965006&4294967295,i=s+(o<<17&4294967295|o>>>15),o=n+(t^i&(s^t))+r[15]+1236535329&4294967295,n=i+(o<<22&4294967295|o>>>10),o=t+(i^s&(n^i))+r[1]+4129170786&4294967295,t=n+(o<<5&4294967295|o>>>27),o=s+(n^i&(t^n))+r[6]+3225465664&4294967295,s=t+(o<<9&4294967295|o>>>23),o=i+(t^n&(s^t))+r[11]+643717713&4294967295,i=s+(o<<14&4294967295|o>>>18),o=n+(s^t&(i^s))+r[0]+3921069994&4294967295,n=i+(o<<20&4294967295|o>>>12),o=t+(i^s&(n^i))+r[5]+3593408605&4294967295,t=n+(o<<5&4294967295|o>>>27),o=s+(n^i&(t^n))+r[10]+38016083&4294967295,s=t+(o<<9&4294967295|o>>>23),o=i+(t^n&(s^t))+r[15]+3634488961&4294967295,i=s+(o<<14&4294967295|o>>>18),o=n+(s^t&(i^s))+r[4]+3889429448&4294967295,n=i+(o<<20&4294967295|o>>>12),o=t+(i^s&(n^i))+r[9]+568446438&4294967295,t=n+(o<<5&4294967295|o>>>27),o=s+(n^i&(t^n))+r[14]+3275163606&4294967295,s=t+(o<<9&4294967295|o>>>23),o=i+(t^n&(s^t))+r[3]+4107603335&4294967295,i=s+(o<<14&4294967295|o>>>18),o=n+(s^t&(i^s))+r[8]+1163531501&4294967295,n=i+(o<<20&4294967295|o>>>12),o=t+(i^s&(n^i))+r[13]+2850285829&4294967295,t=n+(o<<5&4294967295|o>>>27),o=s+(n^i&(t^n))+r[2]+4243563512&4294967295,s=t+(o<<9&4294967295|o>>>23),o=i+(t^n&(s^t))+r[7]+1735328473&4294967295,i=s+(o<<14&4294967295|o>>>18),o=n+(s^t&(i^s))+r[12]+2368359562&4294967295,n=i+(o<<20&4294967295|o>>>12),o=t+(n^i^s)+r[5]+4294588738&4294967295,t=n+(o<<4&4294967295|o>>>28),o=s+(t^n^i)+r[8]+2272392833&4294967295,s=t+(o<<11&4294967295|o>>>21),o=i+(s^t^n)+r[11]+1839030562&4294967295,i=s+(o<<16&4294967295|o>>>16),o=n+(i^s^t)+r[14]+4259657740&4294967295,n=i+(o<<23&4294967295|o>>>9),o=t+(n^i^s)+r[1]+2763975236&4294967295,t=n+(o<<4&4294967295|o>>>28),o=s+(t^n^i)+r[4]+1272893353&4294967295,s=t+(o<<11&4294967295|o>>>21),o=i+(s^t^n)+r[7]+4139469664&4294967295,i=s+(o<<16&4294967295|o>>>16),o=n+(i^s^t)+r[10]+3200236656&4294967295,n=i+(o<<23&4294967295|o>>>9),o=t+(n^i^s)+r[13]+681279174&4294967295,t=n+(o<<4&4294967295|o>>>28),o=s+(t^n^i)+r[0]+3936430074&4294967295,s=t+(o<<11&4294967295|o>>>21),o=i+(s^t^n)+r[3]+3572445317&4294967295,i=s+(o<<16&4294967295|o>>>16),o=n+(i^s^t)+r[6]+76029189&4294967295,n=i+(o<<23&4294967295|o>>>9),o=t+(n^i^s)+r[9]+3654602809&4294967295,t=n+(o<<4&4294967295|o>>>28),o=s+(t^n^i)+r[12]+3873151461&4294967295,s=t+(o<<11&4294967295|o>>>21),o=i+(s^t^n)+r[15]+530742520&4294967295,i=s+(o<<16&4294967295|o>>>16),o=n+(i^s^t)+r[2]+3299628645&4294967295,n=i+(o<<23&4294967295|o>>>9),o=t+(i^(n|~s))+r[0]+4096336452&4294967295,t=n+(o<<6&4294967295|o>>>26),o=s+(n^(t|~i))+r[7]+1126891415&4294967295,s=t+(o<<10&4294967295|o>>>22),o=i+(t^(s|~n))+r[14]+2878612391&4294967295,i=s+(o<<15&4294967295|o>>>17),o=n+(s^(i|~t))+r[5]+4237533241&4294967295,n=i+(o<<21&4294967295|o>>>11),o=t+(i^(n|~s))+r[12]+1700485571&4294967295,t=n+(o<<6&4294967295|o>>>26),o=s+(n^(t|~i))+r[3]+2399980690&4294967295,s=t+(o<<10&4294967295|o>>>22),o=i+(t^(s|~n))+r[10]+4293915773&4294967295,i=s+(o<<15&4294967295|o>>>17),o=n+(s^(i|~t))+r[1]+2240044497&4294967295,n=i+(o<<21&4294967295|o>>>11),o=t+(i^(n|~s))+r[8]+1873313359&4294967295,t=n+(o<<6&4294967295|o>>>26),o=s+(n^(t|~i))+r[15]+4264355552&4294967295,s=t+(o<<10&4294967295|o>>>22),o=i+(t^(s|~n))+r[6]+2734768916&4294967295,i=s+(o<<15&4294967295|o>>>17),o=n+(s^(i|~t))+r[13]+1309151649&4294967295,n=i+(o<<21&4294967295|o>>>11),o=t+(i^(n|~s))+r[4]+4149444226&4294967295,t=n+(o<<6&4294967295|o>>>26),o=s+(n^(t|~i))+r[11]+3174756917&4294967295,s=t+(o<<10&4294967295|o>>>22),o=i+(t^(s|~n))+r[2]+718787259&4294967295,i=s+(o<<15&4294967295|o>>>17),o=n+(s^(i|~t))+r[9]+3951481745&4294967295,e.g[0]=e.g[0]+t&4294967295,e.g[1]=e.g[1]+(i+(o<<21&4294967295|o>>>11))&4294967295,e.g[2]=e.g[2]+i&4294967295,e.g[3]=e.g[3]+s&4294967295}oe.prototype.j=function(e,t){t===void 0&&(t=e.length);for(var n=t-this.blockSize,r=this.m,i=this.h,s=0;s<t;){if(i==0)for(;s<=n;)es(this,e,s),s+=this.blockSize;if(typeof e=="string"){for(;s<t;)if(r[i++]=e.charCodeAt(s++),i==this.blockSize){es(this,r),i=0;break}}else for(;s<t;)if(r[i++]=e[s++],i==this.blockSize){es(this,r),i=0;break}}this.h=i,this.i+=t};oe.prototype.l=function(){var e=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);e[0]=128;for(var t=1;t<e.length-8;++t)e[t]=0;var n=8*this.i;for(t=e.length-8;t<e.length;++t)e[t]=n&255,n/=256;for(this.j(e),e=Array(16),t=n=0;4>t;++t)for(var r=0;32>r;r+=8)e[n++]=this.g[t]>>>r&255;return e};function W(e,t){this.h=t;for(var n=[],r=!0,i=e.length-1;0<=i;i--){var s=e[i]|0;r&&s==t||(n[i]=s,r=!1)}this.g=n}var Cg={};function Io(e){return-128<=e&&128>e?Mp(e,function(t){return new W([t|0],0>t?-1:0)}):new W([e|0],0>e?-1:0)}function ie(e){if(isNaN(e)||!isFinite(e))return tn;if(0>e)return Ct(ie(-e));for(var t=[],n=1,r=0;e>=n;r++)t[r]=e/n|0,n*=Ps;return new W(t,0)}function zu(e,t){if(e.length==0)throw Error("number format error: empty string");if(t=t||10,2>t||36<t)throw Error("radix out of range: "+t);if(e.charAt(0)=="-")return Ct(zu(e.substring(1),t));if(0<=e.indexOf("-"))throw Error('number format error: interior "-" character');for(var n=ie(Math.pow(t,8)),r=tn,i=0;i<e.length;i+=8){var s=Math.min(8,e.length-i),o=parseInt(e.substring(i,i+s),t);8>s?(s=ie(Math.pow(t,s)),r=r.R(s).add(ie(o))):(r=r.R(n),r=r.add(ie(o)))}return r}var Ps=4294967296,tn=Io(0),ks=Io(1),Pa=Io(16777216);A=W.prototype;A.ea=function(){if(Wt(this))return-Ct(this).ea();for(var e=0,t=1,n=0;n<this.g.length;n++){var r=this.D(n);e+=(0<=r?r:Ps+r)*t,t*=Ps}return e};A.toString=function(e){if(e=e||10,2>e||36<e)throw Error("radix out of range: "+e);if(le(this))return"0";if(Wt(this))return"-"+Ct(this).toString(e);for(var t=ie(Math.pow(e,6)),n=this,r="";;){var i=jr(n,t).g;n=Fr(n,i.R(t));var s=((0<n.g.length?n.g[0]:n.h)>>>0).toString(e);if(n=i,le(n))return s+r;for(;6>s.length;)s="0"+s;r=s+r}};A.D=function(e){return 0>e?0:e<this.g.length?this.g[e]:this.h};function le(e){if(e.h!=0)return!1;for(var t=0;t<e.g.length;t++)if(e.g[t]!=0)return!1;return!0}function Wt(e){return e.h==-1}A.X=function(e){return e=Fr(this,e),Wt(e)?-1:le(e)?0:1};function Ct(e){for(var t=e.g.length,n=[],r=0;r<t;r++)n[r]=~e.g[r];return new W(n,~e.h).add(ks)}A.abs=function(){return Wt(this)?Ct(this):this};A.add=function(e){for(var t=Math.max(this.g.length,e.g.length),n=[],r=0,i=0;i<=t;i++){var s=r+(this.D(i)&65535)+(e.D(i)&65535),o=(s>>>16)+(this.D(i)>>>16)+(e.D(i)>>>16);r=o>>>16,s&=65535,o&=65535,n[i]=o<<16|s}return new W(n,n[n.length-1]&-2147483648?-1:0)};function Fr(e,t){return e.add(Ct(t))}A.R=function(e){if(le(this)||le(e))return tn;if(Wt(this))return Wt(e)?Ct(this).R(Ct(e)):Ct(Ct(this).R(e));if(Wt(e))return Ct(this.R(Ct(e)));if(0>this.X(Pa)&&0>e.X(Pa))return ie(this.ea()*e.ea());for(var t=this.g.length+e.g.length,n=[],r=0;r<2*t;r++)n[r]=0;for(r=0;r<this.g.length;r++)for(var i=0;i<e.g.length;i++){var s=this.D(r)>>>16,o=this.D(r)&65535,a=e.D(i)>>>16,l=e.D(i)&65535;n[2*r+2*i]+=o*l,gr(n,2*r+2*i),n[2*r+2*i+1]+=s*l,gr(n,2*r+2*i+1),n[2*r+2*i+1]+=o*a,gr(n,2*r+2*i+1),n[2*r+2*i+2]+=s*a,gr(n,2*r+2*i+2)}for(r=0;r<t;r++)n[r]=n[2*r+1]<<16|n[2*r];for(r=t;r<2*t;r++)n[r]=0;return new W(n,0)};function gr(e,t){for(;(e[t]&65535)!=e[t];)e[t+1]+=e[t]>>>16,e[t]&=65535,t++}function _n(e,t){this.g=e,this.h=t}function jr(e,t){if(le(t))throw Error("division by zero");if(le(e))return new _n(tn,tn);if(Wt(e))return t=jr(Ct(e),t),new _n(Ct(t.g),Ct(t.h));if(Wt(t))return t=jr(e,Ct(t)),new _n(Ct(t.g),t.h);if(30<e.g.length){if(Wt(e)||Wt(t))throw Error("slowDivide_ only works with positive integers.");for(var n=ks,r=t;0>=r.X(e);)n=ka(n),r=ka(r);var i=Ye(n,1),s=Ye(r,1);for(r=Ye(r,2),n=Ye(n,2);!le(r);){var o=s.add(r);0>=o.X(e)&&(i=i.add(n),s=o),r=Ye(r,1),n=Ye(n,1)}return t=Fr(e,i.R(t)),new _n(i,t)}for(i=tn;0<=e.X(t);){for(n=Math.max(1,Math.floor(e.ea()/t.ea())),r=Math.ceil(Math.log(n)/Math.LN2),r=48>=r?1:Math.pow(2,r-48),s=ie(n),o=s.R(t);Wt(o)||0<o.X(e);)n-=r,s=ie(n),o=s.R(t);le(s)&&(s=ks),i=i.add(s),e=Fr(e,o)}return new _n(i,e)}A.gb=function(e){return jr(this,e).h};A.and=function(e){for(var t=Math.max(this.g.length,e.g.length),n=[],r=0;r<t;r++)n[r]=this.D(r)&e.D(r);return new W(n,this.h&e.h)};A.or=function(e){for(var t=Math.max(this.g.length,e.g.length),n=[],r=0;r<t;r++)n[r]=this.D(r)|e.D(r);return new W(n,this.h|e.h)};A.xor=function(e){for(var t=Math.max(this.g.length,e.g.length),n=[],r=0;r<t;r++)n[r]=this.D(r)^e.D(r);return new W(n,this.h^e.h)};function ka(e){for(var t=e.g.length+1,n=[],r=0;r<t;r++)n[r]=e.D(r)<<1|e.D(r-1)>>>31;return new W(n,e.h)}function Ye(e,t){var n=t>>5;t%=32;for(var r=e.g.length-n,i=[],s=0;s<r;s++)i[s]=0<t?e.D(s+n)>>>t|e.D(s+n+1)<<32-t:e.D(s+n);return new W(i,e.h)}Mr.prototype.createWebChannel=Mr.prototype.g;Gt.prototype.send=Gt.prototype.u;Gt.prototype.open=Gt.prototype.m;Gt.prototype.close=Gt.prototype.close;si.NO_ERROR=0;si.TIMEOUT=8;si.HTTP_ERROR=6;au.COMPLETE="complete";lu.EventType=er;er.OPEN="a";er.CLOSE="b";er.ERROR="c";er.MESSAGE="d";_t.prototype.listen=_t.prototype.O;it.prototype.listenOnce=it.prototype.P;it.prototype.getLastError=it.prototype.Sa;it.prototype.getLastErrorCode=it.prototype.Ia;it.prototype.getStatus=it.prototype.da;it.prototype.getResponseJson=it.prototype.Wa;it.prototype.getResponseText=it.prototype.ja;it.prototype.send=it.prototype.ha;it.prototype.setWithCredentials=it.prototype.Oa;oe.prototype.digest=oe.prototype.l;oe.prototype.reset=oe.prototype.reset;oe.prototype.update=oe.prototype.j;W.prototype.add=W.prototype.add;W.prototype.multiply=W.prototype.R;W.prototype.modulo=W.prototype.gb;W.prototype.compare=W.prototype.X;W.prototype.toNumber=W.prototype.ea;W.prototype.toString=W.prototype.toString;W.prototype.getBits=W.prototype.D;W.fromNumber=ie;W.fromString=zu;var Rg=function(){return new Mr},Pg=function(){return ii()},ns=si,kg=au,Dg=We,Da={xb:0,Ab:1,Bb:2,Ub:3,Zb:4,Wb:5,Xb:6,Vb:7,Tb:8,Yb:9,PROXY:10,NOPROXY:11,Rb:12,Nb:13,Ob:14,Mb:15,Pb:16,Qb:17,tb:18,sb:19,ub:20},yr=lu,Og=it,Ng=W;const Oa="@firebase/firestore";/**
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
 */class Ot{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}}Ot.UNAUTHENTICATED=new Ot(null),Ot.GOOGLE_CREDENTIALS=new Ot("google-credentials-uid"),Ot.FIRST_PARTY=new Ot("first-party-uid"),Ot.MOCK_USER=new Ot("mock-user");/**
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
 */let fn="10.4.0";/**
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
 */const He=new Ks("@firebase/firestore");function vn(){return He.logLevel}function R(e,...t){if(He.logLevel<=B.DEBUG){const n=t.map(Ao);He.debug(`Firestore (${fn}): ${e}`,...n)}}function Ge(e,...t){if(He.logLevel<=B.ERROR){const n=t.map(Ao);He.error(`Firestore (${fn}): ${e}`,...n)}}function Lr(e,...t){if(He.logLevel<=B.WARN){const n=t.map(Ao);He.warn(`Firestore (${fn}): ${e}`,...n)}}function Ao(e){if(typeof e=="string")return e;try{/**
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
 */function L(e="Unexpected state"){const t=`FIRESTORE (${fn}) INTERNAL ASSERTION FAILED: `+e;throw Ge(t),new Error(t)}function vt(e,t){e||L()}function Z(e,t){return e}/**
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
 */const w={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class D extends Re{constructor(t,n){super(t,n),this.code=t,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Le{constructor(){this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}}/**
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
 */class qu{constructor(t,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}}class Vg{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,n){t.enqueueRetryable(()=>n(Ot.UNAUTHENTICATED))}shutdown(){}}class Mg{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,n){this.changeListener=n,t.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class Fg{constructor(t){this.t=t,this.currentUser=Ot.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,n){let r=this.i;const i=l=>this.i!==r?(r=this.i,n(l)):Promise.resolve();let s=new Le;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new Le,t.enqueueRetryable(()=>i(this.currentUser))};const o=()=>{const l=s;t.enqueueRetryable(async()=>{await l.promise,await i(this.currentUser)})},a=l=>{R("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.auth.addAuthTokenListener(this.o),o()};this.t.onInit(l=>a(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?a(l):(R("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new Le)}},0),o()}getToken(){const t=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==t?(R("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(vt(typeof r.accessToken=="string"),new qu(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.auth.removeAuthTokenListener(this.o)}u(){const t=this.auth&&this.auth.getUid();return vt(t===null||typeof t=="string"),new Ot(t)}}class jg{constructor(t,n,r){this.l=t,this.h=n,this.P=r,this.type="FirstParty",this.user=Ot.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const t=this.T();return t&&this.I.set("Authorization",t),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class Lg{constructor(t,n,r){this.l=t,this.h=n,this.P=r}getToken(){return Promise.resolve(new jg(this.l,this.h,this.P))}start(t,n){t.enqueueRetryable(()=>n(Ot.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class $g{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Bg{constructor(t){this.A=t,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(t,n){const r=s=>{s.error!=null&&R("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const o=s.token!==this.R;return this.R=s.token,R("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(s.token):Promise.resolve()};this.o=s=>{t.enqueueRetryable(()=>r(s))};const i=s=>{R("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.appCheck.addTokenListener(this.o)};this.A.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){const s=this.A.getImmediate({optional:!0});s?i(s):R("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then(n=>n?(vt(typeof n.token=="string"),this.R=n.token,new $g(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.appCheck.removeTokenListener(this.o)}}/**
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
 */function Ug(e){const t=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(e);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(n);else for(let r=0;r<e;r++)n[r]=Math.floor(256*Math.random());return n}/**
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
 */class Hu{static V(){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=Math.floor(256/t.length)*t.length;let r="";for(;r.length<20;){const i=Ug(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<n&&(r+=t.charAt(i[s]%t.length))}return r}}function X(e,t){return e<t?-1:e>t?1:0}function rn(e,t,n){return e.length===t.length&&e.every((r,i)=>n(r,t[i]))}/**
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
 */class yt{constructor(t,n){if(this.seconds=t,this.nanoseconds=n,n<0)throw new D(w.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new D(w.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(t<-62135596800)throw new D(w.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new D(w.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}static now(){return yt.fromMillis(Date.now())}static fromDate(t){return yt.fromMillis(t.getTime())}static fromMillis(t){const n=Math.floor(t/1e3),r=Math.floor(1e6*(t-1e3*n));return new yt(n,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(t){return this.seconds===t.seconds?X(this.nanoseconds,t.nanoseconds):X(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const t=this.seconds- -62135596800;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class nt{constructor(t){this.timestamp=t}static fromTimestamp(t){return new nt(t)}static min(){return new nt(new yt(0,0))}static max(){return new nt(new yt(253402300799,999999999))}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class Un{constructor(t,n,r){n===void 0?n=0:n>t.length&&L(),r===void 0?r=t.length-n:r>t.length-n&&L(),this.segments=t,this.offset=n,this.len=r}get length(){return this.len}isEqual(t){return Un.comparator(this,t)===0}child(t){const n=this.segments.slice(this.offset,this.limit());return t instanceof Un?t.forEach(r=>{n.push(r)}):n.push(t),this.construct(n)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==t.get(n))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==t.get(n))return!1;return!0}forEach(t){for(let n=this.offset,r=this.limit();n<r;n++)t(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,n){const r=Math.min(t.length,n.length);for(let i=0;i<r;i++){const s=t.get(i),o=n.get(i);if(s<o)return-1;if(s>o)return 1}return t.length<n.length?-1:t.length>n.length?1:0}}class rt extends Un{construct(t,n,r){return new rt(t,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}static fromString(...t){const n=[];for(const r of t){if(r.indexOf("//")>=0)throw new D(w.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(i=>i.length>0))}return new rt(n)}static emptyPath(){return new rt([])}}const zg=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Vt extends Un{construct(t,n,r){return new Vt(t,n,r)}static isValidIdentifier(t){return zg.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Vt.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new Vt(["__name__"])}static fromServerFormat(t){const n=[];let r="",i=0;const s=()=>{if(r.length===0)throw new D(w.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;i<t.length;){const a=t[i];if(a==="\\"){if(i+1===t.length)throw new D(w.INVALID_ARGUMENT,"Path has trailing escape character: "+t);const l=t[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new D(w.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);r+=l,i+=2}else a==="`"?(o=!o,i++):a!=="."||o?(r+=a,i++):(s(),i++)}if(s(),o)throw new D(w.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new Vt(n)}static emptyPath(){return new Vt([])}}/**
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
 */class F{constructor(t){this.path=t}static fromPath(t){return new F(rt.fromString(t))}static fromName(t){return new F(rt.fromString(t).popFirst(5))}static empty(){return new F(rt.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&rt.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,n){return rt.comparator(t.path,n.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new F(new rt(t.slice()))}}function qg(e,t){const n=e.toTimestamp().seconds,r=e.toTimestamp().nanoseconds+1,i=nt.fromTimestamp(r===1e9?new yt(n+1,0):new yt(n,r));return new xe(i,F.empty(),t)}function Hg(e){return new xe(e.readTime,e.key,-1)}class xe{constructor(t,n,r){this.readTime=t,this.documentKey=n,this.largestBatchId=r}static min(){return new xe(nt.min(),F.empty(),-1)}static max(){return new xe(nt.max(),F.empty(),-1)}}function Gg(e,t){let n=e.readTime.compareTo(t.readTime);return n!==0?n:(n=F.comparator(e.documentKey,t.documentKey),n!==0?n:X(e.largestBatchId,t.largestBatchId))}/**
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
 */const Kg="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Wg{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(t=>t())}}/**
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
 */async function Gu(e){if(e.code!==w.FAILED_PRECONDITION||e.message!==Kg)throw e;R("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class _{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(t){return this.next(void 0,t)}next(t,n){return this.callbackAttached&&L(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(t,this.result):new _((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(t,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(n,s).next(r,i)}})}toPromise(){return new Promise((t,n)=>{this.next(t,n)})}wrapUserFunction(t){try{const n=t();return n instanceof _?n:_.resolve(n)}catch(n){return _.reject(n)}}wrapSuccess(t,n){return t?this.wrapUserFunction(()=>t(n)):_.resolve(n)}wrapFailure(t,n){return t?this.wrapUserFunction(()=>t(n)):_.reject(n)}static resolve(t){return new _((n,r)=>{n(t)})}static reject(t){return new _((n,r)=>{r(t)})}static waitFor(t){return new _((n,r)=>{let i=0,s=0,o=!1;t.forEach(a=>{++i,a.next(()=>{++s,o&&s===i&&n()},l=>r(l))}),o=!0,s===i&&n()})}static or(t){let n=_.resolve(!1);for(const r of t)n=n.next(i=>i?_.resolve(i):r());return n}static forEach(t,n){const r=[];return t.forEach((i,s)=>{r.push(n.call(this,i,s))}),this.waitFor(r)}static mapArray(t,n){return new _((r,i)=>{const s=t.length,o=new Array(s);let a=0;for(let l=0;l<s;l++){const c=l;n(t[c]).next(u=>{o[c]=u,++a,a===s&&r(o)},u=>i(u))}})}static doWhile(t,n){return new _((r,i)=>{const s=()=>{t()===!0?n().next(()=>{s()},i):r()};s()})}}function mi(e){return e.name==="IndexedDbTransactionError"}/**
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
 */class Ku{constructor(t,n){this.previousValue=t,n&&(n.sequenceNumberHandler=r=>this.oe(r),this._e=r=>n.writeSequenceNumber(r))}oe(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){const t=++this.previousValue;return this._e&&this._e(t),t}}Ku.ae=-1;function bo(e){return e==null}function $r(e){return e===0&&1/e==-1/0}function Qg(e){return typeof e=="number"&&Number.isInteger(e)&&!$r(e)&&e<=Number.MAX_SAFE_INTEGER&&e>=Number.MIN_SAFE_INTEGER}/**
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
 */function Na(e){let t=0;for(const n in e)Object.prototype.hasOwnProperty.call(e,n)&&t++;return t}function or(e,t){for(const n in e)Object.prototype.hasOwnProperty.call(e,n)&&t(n,e[n])}function Wu(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}/**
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
 */class qt{constructor(t,n){this.comparator=t,this.root=n||xt.EMPTY}insert(t,n){return new qt(this.comparator,this.root.insert(t,n,this.comparator).copy(null,null,xt.BLACK,null,null))}remove(t){return new qt(this.comparator,this.root.remove(t,this.comparator).copy(null,null,xt.BLACK,null,null))}get(t){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(t,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(t){let n=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(t,r.key);if(i===0)return n+r.left.size;i<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((n,r)=>(t(n,r),!1))}toString(){const t=[];return this.inorderTraversal((n,r)=>(t.push(`${n}:${r}`),!1)),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new _r(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new _r(this.root,t,this.comparator,!1)}getReverseIterator(){return new _r(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new _r(this.root,t,this.comparator,!0)}}class _r{constructor(t,n,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!t.isEmpty();)if(s=n?r(t.key,n):1,n&&i&&(s*=-1),s<0)t=this.isReverse?t.left:t.right;else{if(s===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop();const n={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}}class xt{constructor(t,n,r,i,s){this.key=t,this.value=n,this.color=r??xt.RED,this.left=i??xt.EMPTY,this.right=s??xt.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,n,r,i,s){return new xt(t??this.key,n??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,n,r){let i=this;const s=r(t,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(t,n,r),null):s===0?i.copy(null,n,null,null,null):i.copy(null,null,null,null,i.right.insert(t,n,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return xt.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,n){let r,i=this;if(n(t,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(t,n),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),n(t,i.key)===0){if(i.right.isEmpty())return xt.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(t,n))}return i.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){const t=this.copy(null,null,xt.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){const t=this.copy(null,null,xt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){const t=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,n)}checkMaxDepth(){const t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw L();const t=this.left.check();if(t!==this.right.check())throw L();return t+(this.isRed()?0:1)}}xt.EMPTY=null,xt.RED=!0,xt.BLACK=!1;xt.EMPTY=new class{constructor(){this.size=0}get key(){throw L()}get value(){throw L()}get color(){throw L()}get left(){throw L()}get right(){throw L()}copy(t,n,r,i,s){return this}insert(t,n,r){return new xt(t,n)}remove(t,n){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class $t{constructor(t){this.comparator=t,this.data=new qt(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((n,r)=>(t(n),!1))}forEachInRange(t,n){const r=this.data.getIteratorFrom(t[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,t[1])>=0)return;n(i.key)}}forEachWhile(t,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!t(r.getNext().key))return}firstAfterOrEqual(t){const n=this.data.getIteratorFrom(t);return n.hasNext()?n.getNext().key:null}getIterator(){return new Va(this.data.getIterator())}getIteratorFrom(t){return new Va(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let n=this;return n.size<t.size&&(n=t,t=this),t.forEach(r=>{n=n.add(r)}),n}isEqual(t){if(!(t instanceof $t)||this.size!==t.size)return!1;const n=this.data.getIterator(),r=t.data.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const t=[];return this.forEach(n=>{t.push(n)}),t}toString(){const t=[];return this.forEach(n=>t.push(n)),"SortedSet("+t.toString()+")"}copy(t){const n=new $t(this.comparator);return n.data=t,n}}class Va{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class te{constructor(t){this.fields=t,t.sort(Vt.comparator)}static empty(){return new te([])}unionWith(t){let n=new $t(Vt.comparator);for(const r of this.fields)n=n.add(r);for(const r of t)n=n.add(r);return new te(n.toArray())}covers(t){for(const n of this.fields)if(n.isPrefixOf(t))return!0;return!1}isEqual(t){return rn(this.fields,t.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class Yg extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class me{constructor(t){this.binaryString=t}static fromBase64String(t){const n=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Yg("Invalid base64 string: "+s):s}}(t);return new me(n)}static fromUint8Array(t){const n=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(t);return new me(n)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let i=0;i<n.length;i++)r[i]=n.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return X(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}}me.EMPTY_BYTE_STRING=new me("");const Xg=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ke(e){if(vt(!!e),typeof e=="string"){let t=0;const n=Xg.exec(e);if(vt(!!n),n[1]){let i=n[1];i=(i+"000000000").substr(0,9),t=Number(i)}const r=new Date(e);return{seconds:Math.floor(r.getTime()/1e3),nanos:t}}return{seconds:St(e.seconds),nanos:St(e.nanos)}}function St(e){return typeof e=="number"?e:typeof e=="string"?Number(e):0}function zn(e){return typeof e=="string"?me.fromBase64String(e):me.fromUint8Array(e)}/**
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
 */function xo(e){var t,n;return((n=(((t=e==null?void 0:e.mapValue)===null||t===void 0?void 0:t.fields)||{}).__type__)===null||n===void 0?void 0:n.stringValue)==="server_timestamp"}function Qu(e){const t=e.mapValue.fields.__previous_value__;return xo(t)?Qu(t):t}function Br(e){const t=Ke(e.mapValue.fields.__local_write_time__.timestampValue);return new yt(t.seconds,t.nanos)}/**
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
 */class Jg{constructor(t,n,r,i,s,o,a,l,c){this.databaseId=t,this.appId=n,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=l,this.useFetchStreams=c}}class Ur{constructor(t,n){this.projectId=t,this.database=n||"(default)"}static empty(){return new Ur("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(t){return t instanceof Ur&&t.projectId===this.projectId&&t.database===this.database}}/**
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
 */const vr={mapValue:{fields:{__type__:{stringValue:"__max__"}}}};function sn(e){return"nullValue"in e?0:"booleanValue"in e?1:"integerValue"in e||"doubleValue"in e?2:"timestampValue"in e?3:"stringValue"in e?5:"bytesValue"in e?6:"referenceValue"in e?7:"geoPointValue"in e?8:"arrayValue"in e?9:"mapValue"in e?xo(e)?4:Zg(e)?9007199254740991:10:L()}function ae(e,t){if(e===t)return!0;const n=sn(e);if(n!==sn(t))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return e.booleanValue===t.booleanValue;case 4:return Br(e).isEqual(Br(t));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const o=Ke(i.timestampValue),a=Ke(s.timestampValue);return o.seconds===a.seconds&&o.nanos===a.nanos}(e,t);case 5:return e.stringValue===t.stringValue;case 6:return function(i,s){return zn(i.bytesValue).isEqual(zn(s.bytesValue))}(e,t);case 7:return e.referenceValue===t.referenceValue;case 8:return function(i,s){return St(i.geoPointValue.latitude)===St(s.geoPointValue.latitude)&&St(i.geoPointValue.longitude)===St(s.geoPointValue.longitude)}(e,t);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return St(i.integerValue)===St(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const o=St(i.doubleValue),a=St(s.doubleValue);return o===a?$r(o)===$r(a):isNaN(o)&&isNaN(a)}return!1}(e,t);case 9:return rn(e.arrayValue.values||[],t.arrayValue.values||[],ae);case 10:return function(i,s){const o=i.mapValue.fields||{},a=s.mapValue.fields||{};if(Na(o)!==Na(a))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(a[l]===void 0||!ae(o[l],a[l])))return!1;return!0}(e,t);default:return L()}}function qn(e,t){return(e.values||[]).find(n=>ae(n,t))!==void 0}function on(e,t){if(e===t)return 0;const n=sn(e),r=sn(t);if(n!==r)return X(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return X(e.booleanValue,t.booleanValue);case 2:return function(s,o){const a=St(s.integerValue||s.doubleValue),l=St(o.integerValue||o.doubleValue);return a<l?-1:a>l?1:a===l?0:isNaN(a)?isNaN(l)?0:-1:1}(e,t);case 3:return Ma(e.timestampValue,t.timestampValue);case 4:return Ma(Br(e),Br(t));case 5:return X(e.stringValue,t.stringValue);case 6:return function(s,o){const a=zn(s),l=zn(o);return a.compareTo(l)}(e.bytesValue,t.bytesValue);case 7:return function(s,o){const a=s.split("/"),l=o.split("/");for(let c=0;c<a.length&&c<l.length;c++){const u=X(a[c],l[c]);if(u!==0)return u}return X(a.length,l.length)}(e.referenceValue,t.referenceValue);case 8:return function(s,o){const a=X(St(s.latitude),St(o.latitude));return a!==0?a:X(St(s.longitude),St(o.longitude))}(e.geoPointValue,t.geoPointValue);case 9:return function(s,o){const a=s.values||[],l=o.values||[];for(let c=0;c<a.length&&c<l.length;++c){const u=on(a[c],l[c]);if(u)return u}return X(a.length,l.length)}(e.arrayValue,t.arrayValue);case 10:return function(s,o){if(s===vr.mapValue&&o===vr.mapValue)return 0;if(s===vr.mapValue)return 1;if(o===vr.mapValue)return-1;const a=s.fields||{},l=Object.keys(a),c=o.fields||{},u=Object.keys(c);l.sort(),u.sort();for(let h=0;h<l.length&&h<u.length;++h){const m=X(l[h],u[h]);if(m!==0)return m;const p=on(a[l[h]],c[u[h]]);if(p!==0)return p}return X(l.length,u.length)}(e.mapValue,t.mapValue);default:throw L()}}function Ma(e,t){if(typeof e=="string"&&typeof t=="string"&&e.length===t.length)return X(e,t);const n=Ke(e),r=Ke(t),i=X(n.seconds,r.seconds);return i!==0?i:X(n.nanos,r.nanos)}function an(e){return Ds(e)}function Ds(e){return"nullValue"in e?"null":"booleanValue"in e?""+e.booleanValue:"integerValue"in e?""+e.integerValue:"doubleValue"in e?""+e.doubleValue:"timestampValue"in e?function(n){const r=Ke(n);return`time(${r.seconds},${r.nanos})`}(e.timestampValue):"stringValue"in e?e.stringValue:"bytesValue"in e?function(n){return zn(n).toBase64()}(e.bytesValue):"referenceValue"in e?function(n){return F.fromName(n).toString()}(e.referenceValue):"geoPointValue"in e?function(n){return`geo(${n.latitude},${n.longitude})`}(e.geoPointValue):"arrayValue"in e?function(n){let r="[",i=!0;for(const s of n.values||[])i?i=!1:r+=",",r+=Ds(s);return r+"]"}(e.arrayValue):"mapValue"in e?function(n){const r=Object.keys(n.fields||{}).sort();let i="{",s=!0;for(const o of r)s?s=!1:i+=",",i+=`${o}:${Ds(n.fields[o])}`;return i+"}"}(e.mapValue):L()}function Os(e){return!!e&&"integerValue"in e}function So(e){return!!e&&"arrayValue"in e}function Ar(e){return!!e&&"mapValue"in e}function xn(e){if(e.geoPointValue)return{geoPointValue:Object.assign({},e.geoPointValue)};if(e.timestampValue&&typeof e.timestampValue=="object")return{timestampValue:Object.assign({},e.timestampValue)};if(e.mapValue){const t={mapValue:{fields:{}}};return or(e.mapValue.fields,(n,r)=>t.mapValue.fields[n]=xn(r)),t}if(e.arrayValue){const t={arrayValue:{values:[]}};for(let n=0;n<(e.arrayValue.values||[]).length;++n)t.arrayValue.values[n]=xn(e.arrayValue.values[n]);return t}return Object.assign({},e)}function Zg(e){return(((e.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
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
 */class Zt{constructor(t){this.value=t}static empty(){return new Zt({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let n=this.value;for(let r=0;r<t.length-1;++r)if(n=(n.mapValue.fields||{})[t.get(r)],!Ar(n))return null;return n=(n.mapValue.fields||{})[t.lastSegment()],n||null}}set(t,n){this.getFieldsMap(t.popLast())[t.lastSegment()]=xn(n)}setAll(t){let n=Vt.emptyPath(),r={},i=[];t.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const l=this.getFieldsMap(n);this.applyChanges(l,r,i),r={},i=[],n=a.popLast()}o?r[a.lastSegment()]=xn(o):i.push(a.lastSegment())});const s=this.getFieldsMap(n);this.applyChanges(s,r,i)}delete(t){const n=this.field(t.popLast());Ar(n)&&n.mapValue.fields&&delete n.mapValue.fields[t.lastSegment()]}isEqual(t){return ae(this.value,t.value)}getFieldsMap(t){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<t.length;++r){let i=n.mapValue.fields[t.get(r)];Ar(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},n.mapValue.fields[t.get(r)]=i),n=i}return n.mapValue.fields}applyChanges(t,n,r){or(n,(i,s)=>t[i]=s);for(const i of r)delete t[i]}clone(){return new Zt(xn(this.value))}}function Yu(e){const t=[];return or(e.fields,(n,r)=>{const i=new Vt([n]);if(Ar(r)){const s=Yu(r.mapValue).fields;if(s.length===0)t.push(i);else for(const o of s)t.push(i.child(o))}else t.push(i)}),new te(t)}/**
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
 */class Jt{constructor(t,n,r,i,s,o,a){this.key=t,this.documentType=n,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=a}static newInvalidDocument(t){return new Jt(t,0,nt.min(),nt.min(),nt.min(),Zt.empty(),0)}static newFoundDocument(t,n,r,i){return new Jt(t,1,n,nt.min(),r,i,0)}static newNoDocument(t,n){return new Jt(t,2,n,nt.min(),nt.min(),Zt.empty(),0)}static newUnknownDocument(t,n){return new Jt(t,3,n,nt.min(),nt.min(),Zt.empty(),2)}convertToFoundDocument(t,n){return!this.createTime.isEqual(nt.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=Zt.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=Zt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=nt.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof Jt&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new Jt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class zr{constructor(t,n){this.position=t,this.inclusive=n}}function Fa(e,t,n){let r=0;for(let i=0;i<e.position.length;i++){const s=t[i],o=e.position[i];if(s.field.isKeyField()?r=F.comparator(F.fromName(o.referenceValue),n.key):r=on(o,n.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function ja(e,t){if(e===null)return t===null;if(t===null||e.inclusive!==t.inclusive||e.position.length!==t.position.length)return!1;for(let n=0;n<e.position.length;n++)if(!ae(e.position[n],t.position[n]))return!1;return!0}/**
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
 */class Sn{constructor(t,n="asc"){this.field=t,this.dir=n}}function ty(e,t){return e.dir===t.dir&&e.field.isEqual(t.field)}/**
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
 */class Xu{}class gt extends Xu{constructor(t,n,r){super(),this.field=t,this.op=n,this.value=r}static create(t,n,r){return t.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(t,n,r):new ny(t,n,r):n==="array-contains"?new sy(t,r):n==="in"?new oy(t,r):n==="not-in"?new ay(t,r):n==="array-contains-any"?new ly(t,r):new gt(t,n,r)}static createKeyFieldInFilter(t,n,r){return n==="in"?new ry(t,r):new iy(t,r)}matches(t){const n=t.data.field(this.field);return this.op==="!="?n!==null&&this.matchesComparison(on(n,this.value)):n!==null&&sn(this.value)===sn(n)&&this.matchesComparison(on(n,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return L()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}getFirstInequalityField(){return this.isInequality()?this.field:null}}class Se extends Xu{constructor(t,n){super(),this.filters=t,this.op=n,this.ce=null}static create(t,n){return new Se(t,n)}matches(t){return Ju(this)?this.filters.find(n=>!n.matches(t))===void 0:this.filters.find(n=>n.matches(t))!==void 0}getFlattenedFilters(){return this.ce!==null||(this.ce=this.filters.reduce((t,n)=>t.concat(n.getFlattenedFilters()),[])),this.ce}getFilters(){return Object.assign([],this.filters)}getFirstInequalityField(){const t=this.le(n=>n.isInequality());return t!==null?t.field:null}le(t){for(const n of this.getFlattenedFilters())if(t(n))return n;return null}}function Ju(e){return e.op==="and"}function Zu(e){return ey(e)&&Ju(e)}function ey(e){for(const t of e.filters)if(t instanceof Se)return!1;return!0}function Ns(e){if(e instanceof gt)return e.field.canonicalString()+e.op.toString()+an(e.value);if(Zu(e))return e.filters.map(t=>Ns(t)).join(",");{const t=e.filters.map(n=>Ns(n)).join(",");return`${e.op}(${t})`}}function th(e,t){return e instanceof gt?function(r,i){return i instanceof gt&&r.op===i.op&&r.field.isEqual(i.field)&&ae(r.value,i.value)}(e,t):e instanceof Se?function(r,i){return i instanceof Se&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,o,a)=>s&&th(o,i.filters[a]),!0):!1}(e,t):void L()}function eh(e){return e instanceof gt?function(n){return`${n.field.canonicalString()} ${n.op} ${an(n.value)}`}(e):e instanceof Se?function(n){return n.op.toString()+" {"+n.getFilters().map(eh).join(" ,")+"}"}(e):"Filter"}class ny extends gt{constructor(t,n,r){super(t,n,r),this.key=F.fromName(r.referenceValue)}matches(t){const n=F.comparator(t.key,this.key);return this.matchesComparison(n)}}class ry extends gt{constructor(t,n){super(t,"in",n),this.keys=nh("in",n)}matches(t){return this.keys.some(n=>n.isEqual(t.key))}}class iy extends gt{constructor(t,n){super(t,"not-in",n),this.keys=nh("not-in",n)}matches(t){return!this.keys.some(n=>n.isEqual(t.key))}}function nh(e,t){var n;return(((n=t.arrayValue)===null||n===void 0?void 0:n.values)||[]).map(r=>F.fromName(r.referenceValue))}class sy extends gt{constructor(t,n){super(t,"array-contains",n)}matches(t){const n=t.data.field(this.field);return So(n)&&qn(n.arrayValue,this.value)}}class oy extends gt{constructor(t,n){super(t,"in",n)}matches(t){const n=t.data.field(this.field);return n!==null&&qn(this.value.arrayValue,n)}}class ay extends gt{constructor(t,n){super(t,"not-in",n)}matches(t){if(qn(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=t.data.field(this.field);return n!==null&&!qn(this.value.arrayValue,n)}}class ly extends gt{constructor(t,n){super(t,"array-contains-any",n)}matches(t){const n=t.data.field(this.field);return!(!So(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>qn(this.value.arrayValue,r))}}/**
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
 */class cy{constructor(t,n=null,r=[],i=[],s=null,o=null,a=null){this.path=t,this.collectionGroup=n,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=a,this.he=null}}function La(e,t=null,n=[],r=[],i=null,s=null,o=null){return new cy(e,t,n,r,i,s,o)}function Co(e){const t=Z(e);if(t.he===null){let n=t.path.canonicalString();t.collectionGroup!==null&&(n+="|cg:"+t.collectionGroup),n+="|f:",n+=t.filters.map(r=>Ns(r)).join(","),n+="|ob:",n+=t.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),bo(t.limit)||(n+="|l:",n+=t.limit),t.startAt&&(n+="|lb:",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(r=>an(r)).join(",")),t.endAt&&(n+="|ub:",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(r=>an(r)).join(",")),t.he=n}return t.he}function Ro(e,t){if(e.limit!==t.limit||e.orderBy.length!==t.orderBy.length)return!1;for(let n=0;n<e.orderBy.length;n++)if(!ty(e.orderBy[n],t.orderBy[n]))return!1;if(e.filters.length!==t.filters.length)return!1;for(let n=0;n<e.filters.length;n++)if(!th(e.filters[n],t.filters[n]))return!1;return e.collectionGroup===t.collectionGroup&&!!e.path.isEqual(t.path)&&!!ja(e.startAt,t.startAt)&&ja(e.endAt,t.endAt)}/**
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
 */class pi{constructor(t,n=null,r=[],i=[],s=null,o="F",a=null,l=null){this.path=t,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=a,this.endAt=l,this.Pe=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function uy(e,t,n,r,i,s,o,a){return new pi(e,t,n,r,i,s,o,a)}function hy(e){return new pi(e)}function $a(e){return e.filters.length===0&&e.limit===null&&e.startAt==null&&e.endAt==null&&(e.explicitOrderBy.length===0||e.explicitOrderBy.length===1&&e.explicitOrderBy[0].field.isKeyField())}function dy(e){return e.explicitOrderBy.length>0?e.explicitOrderBy[0].field:null}function fy(e){for(const t of e.filters){const n=t.getFirstInequalityField();if(n!==null)return n}return null}function my(e){return e.collectionGroup!==null}function Cn(e){const t=Z(e);if(t.Pe===null){t.Pe=[];const n=fy(t),r=dy(t);if(n!==null&&r===null)n.isKeyField()||t.Pe.push(new Sn(n)),t.Pe.push(new Sn(Vt.keyField(),"asc"));else{let i=!1;for(const s of t.explicitOrderBy)t.Pe.push(s),s.field.isKeyField()&&(i=!0);if(!i){const s=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";t.Pe.push(new Sn(Vt.keyField(),s))}}}return t.Pe}function $e(e){const t=Z(e);return t.Ie||(t.Ie=py(t,Cn(e))),t.Ie}function py(e,t){if(e.limitType==="F")return La(e.path,e.collectionGroup,t,e.filters,e.limit,e.startAt,e.endAt);{t=t.map(i=>{const s=i.dir==="desc"?"asc":"desc";return new Sn(i.field,s)});const n=e.endAt?new zr(e.endAt.position,e.endAt.inclusive):null,r=e.startAt?new zr(e.startAt.position,e.startAt.inclusive):null;return La(e.path,e.collectionGroup,t,e.filters,e.limit,n,r)}}function Vs(e,t,n){return new pi(e.path,e.collectionGroup,e.explicitOrderBy.slice(),e.filters.slice(),t,n,e.startAt,e.endAt)}function rh(e,t){return Ro($e(e),$e(t))&&e.limitType===t.limitType}function ih(e){return`${Co($e(e))}|lt:${e.limitType}`}function wn(e){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(i=>eh(i)).join(", ")}]`),bo(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(i=>an(i)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(i=>an(i)).join(",")),`Target(${r})`}($e(e))}; limitType=${e.limitType})`}function Po(e,t){return t.isFoundDocument()&&function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):F.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(e,t)&&function(r,i){for(const s of Cn(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(e,t)&&function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0}(e,t)&&function(r,i){return!(r.startAt&&!function(o,a,l){const c=Fa(o,a,l);return o.inclusive?c<=0:c<0}(r.startAt,Cn(r),i)||r.endAt&&!function(o,a,l){const c=Fa(o,a,l);return o.inclusive?c>=0:c>0}(r.endAt,Cn(r),i))}(e,t)}function gy(e){return(t,n)=>{let r=!1;for(const i of Cn(e)){const s=yy(i,t,n);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function yy(e,t,n){const r=e.field.isKeyField()?F.comparator(t.key,n.key):function(s,o,a){const l=o.data.field(s),c=a.data.field(s);return l!==null&&c!==null?on(l,c):L()}(e.field,t,n);switch(e.dir){case"asc":return r;case"desc":return-1*r;default:return L()}}/**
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
 */class mn{constructor(t,n){this.mapKeyFn=t,this.equalsFn=n,this.inner={},this.innerSize=0}get(t){const n=this.mapKeyFn(t),r=this.inner[n];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,t))return s}}has(t){return this.get(t)!==void 0}set(t,n){const r=this.mapKeyFn(t),i=this.inner[r];if(i===void 0)return this.inner[r]=[[t,n]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],t))return void(i[s]=[t,n]);i.push([t,n]),this.innerSize++}delete(t){const n=this.mapKeyFn(t),r=this.inner[n];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],t))return r.length===1?delete this.inner[n]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(t){or(this.inner,(n,r)=>{for(const[i,s]of r)t(i,s)})}isEmpty(){return Wu(this.inner)}size(){return this.innerSize}}/**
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
 */const _y=new qt(F.comparator);function qr(){return _y}const sh=new qt(F.comparator);function wr(...e){let t=sh;for(const n of e)t=t.insert(n.key,n);return t}function oh(e){let t=sh;return e.forEach((n,r)=>t=t.insert(n,r.overlayedDocument)),t}function Fe(){return Rn()}function ah(){return Rn()}function Rn(){return new mn(e=>e.toString(),(e,t)=>e.isEqual(t))}const vy=new qt(F.comparator),wy=new $t(F.comparator);function Nt(...e){let t=wy;for(const n of e)t=t.add(n);return t}const Ey=new $t(X);function Ty(){return Ey}/**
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
 */function lh(e,t){if(e.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:$r(t)?"-0":t}}function ch(e){return{integerValue:""+e}}function Iy(e,t){return Qg(t)?ch(t):lh(e,t)}/**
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
 */class gi{constructor(){this._=void 0}}function Ay(e,t,n){return e instanceof Hn?function(i,s){const o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&xo(s)&&(s=Qu(s)),s&&(o.fields.__previous_value__=s),{mapValue:o}}(n,t):e instanceof Gn?hh(e,t):e instanceof Kn?dh(e,t):function(i,s){const o=uh(i,s),a=Ba(o)+Ba(i.Te);return Os(o)&&Os(i.Te)?ch(a):lh(i.serializer,a)}(e,t)}function by(e,t,n){return e instanceof Gn?hh(e,t):e instanceof Kn?dh(e,t):n}function uh(e,t){return e instanceof Hr?function(r){return Os(r)||function(s){return!!s&&"doubleValue"in s}(r)}(t)?t:{integerValue:0}:null}class Hn extends gi{}class Gn extends gi{constructor(t){super(),this.elements=t}}function hh(e,t){const n=fh(t);for(const r of e.elements)n.some(i=>ae(i,r))||n.push(r);return{arrayValue:{values:n}}}class Kn extends gi{constructor(t){super(),this.elements=t}}function dh(e,t){let n=fh(t);for(const r of e.elements)n=n.filter(i=>!ae(i,r));return{arrayValue:{values:n}}}class Hr extends gi{constructor(t,n){super(),this.serializer=t,this.Te=n}}function Ba(e){return St(e.integerValue||e.doubleValue)}function fh(e){return So(e)&&e.arrayValue.values?e.arrayValue.values.slice():[]}/**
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
 */class xy{constructor(t,n){this.field=t,this.transform=n}}function Sy(e,t){return e.field.isEqual(t.field)&&function(r,i){return r instanceof Gn&&i instanceof Gn||r instanceof Kn&&i instanceof Kn?rn(r.elements,i.elements,ae):r instanceof Hr&&i instanceof Hr?ae(r.Te,i.Te):r instanceof Hn&&i instanceof Hn}(e.transform,t.transform)}class Cy{constructor(t,n){this.version=t,this.transformResults=n}}class ue{constructor(t,n){this.updateTime=t,this.exists=n}static none(){return new ue}static exists(t){return new ue(void 0,t)}static updateTime(t){return new ue(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}}function br(e,t){return e.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(e.updateTime):e.exists===void 0||e.exists===t.isFoundDocument()}class yi{}function mh(e,t){if(!e.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return e.isNoDocument()?new gh(e.key,ue.none()):new ar(e.key,e.data,ue.none());{const n=e.data,r=Zt.empty();let i=new $t(Vt.comparator);for(let s of t.fields)if(!i.has(s)){let o=n.field(s);o===null&&s.length>1&&(s=s.popLast(),o=n.field(s)),o===null?r.delete(s):r.set(s,o),i=i.add(s)}return new Qe(e.key,r,new te(i.toArray()),ue.none())}}function Ry(e,t,n){e instanceof ar?function(i,s,o){const a=i.value.clone(),l=za(i.fieldTransforms,s,o.transformResults);a.setAll(l),s.convertToFoundDocument(o.version,a).setHasCommittedMutations()}(e,t,n):e instanceof Qe?function(i,s,o){if(!br(i.precondition,s))return void s.convertToUnknownDocument(o.version);const a=za(i.fieldTransforms,s,o.transformResults),l=s.data;l.setAll(ph(i)),l.setAll(a),s.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(e,t,n):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,t,n)}function Pn(e,t,n,r){return e instanceof ar?function(s,o,a,l){if(!br(s.precondition,o))return a;const c=s.value.clone(),u=qa(s.fieldTransforms,l,o);return c.setAll(u),o.convertToFoundDocument(o.version,c).setHasLocalMutations(),null}(e,t,n,r):e instanceof Qe?function(s,o,a,l){if(!br(s.precondition,o))return a;const c=qa(s.fieldTransforms,l,o),u=o.data;return u.setAll(ph(s)),u.setAll(c),o.convertToFoundDocument(o.version,u).setHasLocalMutations(),a===null?null:a.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(h=>h.field))}(e,t,n,r):function(s,o,a){return br(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):a}(e,t,n)}function Py(e,t){let n=null;for(const r of e.fieldTransforms){const i=t.data.field(r.field),s=uh(r.transform,i||null);s!=null&&(n===null&&(n=Zt.empty()),n.set(r.field,s))}return n||null}function Ua(e,t){return e.type===t.type&&!!e.key.isEqual(t.key)&&!!e.precondition.isEqual(t.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&rn(r,i,(s,o)=>Sy(s,o))}(e.fieldTransforms,t.fieldTransforms)&&(e.type===0?e.value.isEqual(t.value):e.type!==1||e.data.isEqual(t.data)&&e.fieldMask.isEqual(t.fieldMask))}class ar extends yi{constructor(t,n,r,i=[]){super(),this.key=t,this.value=n,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class Qe extends yi{constructor(t,n,r,i,s=[]){super(),this.key=t,this.data=n,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function ph(e){const t=new Map;return e.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=e.data.field(n);t.set(n,r)}}),t}function za(e,t,n){const r=new Map;vt(e.length===n.length);for(let i=0;i<n.length;i++){const s=e[i],o=s.transform,a=t.data.field(s.field);r.set(s.field,by(o,a,n[i]))}return r}function qa(e,t,n){const r=new Map;for(const i of e){const s=i.transform,o=n.data.field(i.field);r.set(i.field,Ay(s,o,t))}return r}class gh extends yi{constructor(t,n){super(),this.key=t,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class ky extends yi{constructor(t,n){super(),this.key=t,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Dy{constructor(t,n,r,i){this.batchId=t,this.localWriteTime=n,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(t,n){const r=n.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(t.key)&&Ry(s,t,r[i])}}applyToLocalView(t,n){for(const r of this.baseMutations)r.key.isEqual(t.key)&&(n=Pn(r,t,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(t.key)&&(n=Pn(r,t,n,this.localWriteTime));return n}applyToLocalDocumentSet(t,n){const r=ah();return this.mutations.forEach(i=>{const s=t.get(i.key),o=s.overlayedDocument;let a=this.applyToLocalView(o,s.mutatedFields);a=n.has(i.key)?null:a;const l=mh(o,a);l!==null&&r.set(i.key,l),o.isValidDocument()||o.convertToNoDocument(nt.min())}),r}keys(){return this.mutations.reduce((t,n)=>t.add(n.key),Nt())}isEqual(t){return this.batchId===t.batchId&&rn(this.mutations,t.mutations,(n,r)=>Ua(n,r))&&rn(this.baseMutations,t.baseMutations,(n,r)=>Ua(n,r))}}class ko{constructor(t,n,r,i){this.batch=t,this.commitVersion=n,this.mutationResults=r,this.docVersions=i}static from(t,n,r){vt(t.mutations.length===r.length);let i=function(){return vy}();const s=t.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,r[o].version);return new ko(t,n,r,i)}}/**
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
 */class Oy{constructor(t,n){this.largestBatchId=t,this.mutation=n}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return`Overlay{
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
 */var ut,$;function Ny(e){switch(e){default:return L();case w.CANCELLED:case w.UNKNOWN:case w.DEADLINE_EXCEEDED:case w.RESOURCE_EXHAUSTED:case w.INTERNAL:case w.UNAVAILABLE:case w.UNAUTHENTICATED:return!1;case w.INVALID_ARGUMENT:case w.NOT_FOUND:case w.ALREADY_EXISTS:case w.PERMISSION_DENIED:case w.FAILED_PRECONDITION:case w.ABORTED:case w.OUT_OF_RANGE:case w.UNIMPLEMENTED:case w.DATA_LOSS:return!0}}function Vy(e){if(e===void 0)return Ge("GRPC error has no .code"),w.UNKNOWN;switch(e){case ut.OK:return w.OK;case ut.CANCELLED:return w.CANCELLED;case ut.UNKNOWN:return w.UNKNOWN;case ut.DEADLINE_EXCEEDED:return w.DEADLINE_EXCEEDED;case ut.RESOURCE_EXHAUSTED:return w.RESOURCE_EXHAUSTED;case ut.INTERNAL:return w.INTERNAL;case ut.UNAVAILABLE:return w.UNAVAILABLE;case ut.UNAUTHENTICATED:return w.UNAUTHENTICATED;case ut.INVALID_ARGUMENT:return w.INVALID_ARGUMENT;case ut.NOT_FOUND:return w.NOT_FOUND;case ut.ALREADY_EXISTS:return w.ALREADY_EXISTS;case ut.PERMISSION_DENIED:return w.PERMISSION_DENIED;case ut.FAILED_PRECONDITION:return w.FAILED_PRECONDITION;case ut.ABORTED:return w.ABORTED;case ut.OUT_OF_RANGE:return w.OUT_OF_RANGE;case ut.UNIMPLEMENTED:return w.UNIMPLEMENTED;case ut.DATA_LOSS:return w.DATA_LOSS;default:return L()}}($=ut||(ut={}))[$.OK=0]="OK",$[$.CANCELLED=1]="CANCELLED",$[$.UNKNOWN=2]="UNKNOWN",$[$.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",$[$.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",$[$.NOT_FOUND=5]="NOT_FOUND",$[$.ALREADY_EXISTS=6]="ALREADY_EXISTS",$[$.PERMISSION_DENIED=7]="PERMISSION_DENIED",$[$.UNAUTHENTICATED=16]="UNAUTHENTICATED",$[$.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",$[$.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",$[$.ABORTED=10]="ABORTED",$[$.OUT_OF_RANGE=11]="OUT_OF_RANGE",$[$.UNIMPLEMENTED=12]="UNIMPLEMENTED",$[$.INTERNAL=13]="INTERNAL",$[$.UNAVAILABLE=14]="UNAVAILABLE",$[$.DATA_LOSS=15]="DATA_LOSS";/**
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
 */new Ng([4294967295,4294967295],0);class My{constructor(t,n){this.databaseId=t,this.useProto3Json=n}}function Ms(e,t){return e.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function Fy(e,t){return e.useProto3Json?t.toBase64():t.toUint8Array()}function jy(e,t){return Ms(e,t.toTimestamp())}function en(e){return vt(!!e),nt.fromTimestamp(function(n){const r=Ke(n);return new yt(r.seconds,r.nanos)}(e))}function yh(e,t){return function(r){return new rt(["projects",r.projectId,"databases",r.database])}(e).child("documents").child(t).canonicalString()}function Ly(e){const t=rt.fromString(e);return vt(Ky(t)),t}function Fs(e,t){return yh(e.databaseId,t.path)}function $y(e){const t=Ly(e);return t.length===4?rt.emptyPath():Uy(t)}function By(e){return new rt(["projects",e.databaseId.projectId,"databases",e.databaseId.database]).canonicalString()}function Uy(e){return vt(e.length>4&&e.get(4)==="documents"),e.popFirst(5)}function Ha(e,t,n){return{name:Fs(e,t),fields:n.value.mapValue.fields}}function zy(e,t){let n;if(t instanceof ar)n={update:Ha(e,t.key,t.value)};else if(t instanceof gh)n={delete:Fs(e,t.key)};else if(t instanceof Qe)n={update:Ha(e,t.key,t.data),updateMask:Gy(t.fieldMask)};else{if(!(t instanceof ky))return L();n={verify:Fs(e,t.key)}}return t.fieldTransforms.length>0&&(n.updateTransforms=t.fieldTransforms.map(r=>function(s,o){const a=o.transform;if(a instanceof Hn)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof Gn)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof Kn)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof Hr)return{fieldPath:o.field.canonicalString(),increment:a.Te};throw L()}(0,r))),t.precondition.isNone||(n.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:jy(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:L()}(e,t.precondition)),n}function qy(e,t){return e&&e.length>0?(vt(t!==void 0),e.map(n=>function(i,s){let o=i.updateTime?en(i.updateTime):en(s);return o.isEqual(nt.min())&&(o=en(s)),new Cy(o,i.transformResults||[])}(n,t))):[]}function Hy(e){let t=$y(e.parent);const n=e.structuredQuery,r=n.from?n.from.length:0;let i=null;if(r>0){vt(r===1);const u=n.from[0];u.allDescendants?i=u.collectionId:t=t.child(u.collectionId)}let s=[];n.where&&(s=function(h){const m=_h(h);return m instanceof Se&&Zu(m)?m.getFilters():[m]}(n.where));let o=[];n.orderBy&&(o=function(h){return h.map(m=>function(v){return new Sn(Xe(v.field),function(g){switch(g){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(v.direction))}(m))}(n.orderBy));let a=null;n.limit&&(a=function(h){let m;return m=typeof h=="object"?h.value:h,bo(m)?null:m}(n.limit));let l=null;n.startAt&&(l=function(h){const m=!!h.before,p=h.values||[];return new zr(p,m)}(n.startAt));let c=null;return n.endAt&&(c=function(h){const m=!h.before,p=h.values||[];return new zr(p,m)}(n.endAt)),uy(t,i,o,s,a,"F",l,c)}function _h(e){return e.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=Xe(n.unaryFilter.field);return gt.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Xe(n.unaryFilter.field);return gt.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Xe(n.unaryFilter.field);return gt.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Xe(n.unaryFilter.field);return gt.create(o,"!=",{nullValue:"NULL_VALUE"});default:return L()}}(e):e.fieldFilter!==void 0?function(n){return gt.create(Xe(n.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return L()}}(n.fieldFilter.op),n.fieldFilter.value)}(e):e.compositeFilter!==void 0?function(n){return Se.create(n.compositeFilter.filters.map(r=>_h(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return L()}}(n.compositeFilter.op))}(e):L()}function Xe(e){return Vt.fromServerFormat(e.fieldPath)}function Gy(e){const t=[];return e.fields.forEach(n=>t.push(n.canonicalString())),{fieldPaths:t}}function Ky(e){return e.length>=4&&e.get(0)==="projects"&&e.get(2)==="databases"}/**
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
 */class Wy{constructor(t){this.ht=t}}function Qy(e){const t=Hy({parent:e.parent,structuredQuery:e.structuredQuery});return e.limitType==="LAST"?Vs(t,t.limit,"L"):t}/**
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
 */class Yy{constructor(){this.an=new Xy}addToCollectionParentIndex(t,n){return this.an.add(n),_.resolve()}getCollectionParents(t,n){return _.resolve(this.an.getEntries(n))}addFieldIndex(t,n){return _.resolve()}deleteFieldIndex(t,n){return _.resolve()}deleteAllFieldIndexes(t){return _.resolve()}createTargetIndexes(t,n){return _.resolve()}getDocumentsMatchingTarget(t,n){return _.resolve(null)}getIndexType(t,n){return _.resolve(0)}getFieldIndexes(t,n){return _.resolve([])}getNextCollectionGroupToUpdate(t){return _.resolve(null)}getMinOffset(t,n){return _.resolve(xe.min())}getMinOffsetFromCollectionGroup(t,n){return _.resolve(xe.min())}updateCollectionGroup(t,n,r){return _.resolve()}updateIndexEntries(t,n){return _.resolve()}}class Xy{constructor(){this.index={}}add(t){const n=t.lastSegment(),r=t.popLast(),i=this.index[n]||new $t(rt.comparator),s=!i.has(r);return this.index[n]=i.add(r),s}has(t){const n=t.lastSegment(),r=t.popLast(),i=this.index[n];return i&&i.has(r)}getEntries(t){return(this.index[t]||new $t(rt.comparator)).toArray()}}/**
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
 */class ln{constructor(t){this.Nn=t}next(){return this.Nn+=2,this.Nn}static Bn(){return new ln(0)}static Ln(){return new ln(-1)}}/**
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
 */class Jy{constructor(){this.changes=new mn(t=>t.toString(),(t,n)=>t.isEqual(n)),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,n){this.assertNotApplied(),this.changes.set(t,Jt.newInvalidDocument(t).setReadTime(n))}getEntry(t,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?_.resolve(r):this.getFromCache(t,n)}getEntries(t,n){return this.getAllFromCache(t,n)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}}/**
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
 */class Zy{constructor(t,n){this.overlayedDocument=t,this.mutatedFields=n}}/**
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
 */class t_{constructor(t,n,r,i){this.remoteDocumentCache=t,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=i}getDocument(t,n){let r=null;return this.documentOverlayCache.getOverlay(t,n).next(i=>(r=i,this.remoteDocumentCache.getEntry(t,n))).next(i=>(r!==null&&Pn(r.mutation,i,te.empty(),yt.now()),i))}getDocuments(t,n){return this.remoteDocumentCache.getEntries(t,n).next(r=>this.getLocalViewOfDocuments(t,r,Nt()).next(()=>r))}getLocalViewOfDocuments(t,n,r=Nt()){const i=Fe();return this.populateOverlays(t,i,n).next(()=>this.computeViews(t,n,i,r).next(s=>{let o=wr();return s.forEach((a,l)=>{o=o.insert(a,l.overlayedDocument)}),o}))}getOverlayedDocuments(t,n){const r=Fe();return this.populateOverlays(t,r,n).next(()=>this.computeViews(t,n,r,Nt()))}populateOverlays(t,n,r){const i=[];return r.forEach(s=>{n.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(t,i).next(s=>{s.forEach((o,a)=>{n.set(o,a)})})}computeViews(t,n,r,i){let s=qr();const o=Rn(),a=function(){return Rn()}();return n.forEach((l,c)=>{const u=r.get(c.key);i.has(c.key)&&(u===void 0||u.mutation instanceof Qe)?s=s.insert(c.key,c):u!==void 0?(o.set(c.key,u.mutation.getFieldMask()),Pn(u.mutation,c,u.mutation.getFieldMask(),yt.now())):o.set(c.key,te.empty())}),this.recalculateAndSaveOverlays(t,s).next(l=>(l.forEach((c,u)=>o.set(c,u)),n.forEach((c,u)=>{var h;return a.set(c,new Zy(u,(h=o.get(c))!==null&&h!==void 0?h:null))}),a))}recalculateAndSaveOverlays(t,n){const r=Rn();let i=new qt((o,a)=>o-a),s=Nt();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,n).next(o=>{for(const a of o)a.keys().forEach(l=>{const c=n.get(l);if(c===null)return;let u=r.get(l)||te.empty();u=a.applyToLocalView(c,u),r.set(l,u);const h=(i.get(a.batchId)||Nt()).add(l);i=i.insert(a.batchId,h)})}).next(()=>{const o=[],a=i.getReverseIterator();for(;a.hasNext();){const l=a.getNext(),c=l.key,u=l.value,h=ah();u.forEach(m=>{if(!s.has(m)){const p=mh(n.get(m),r.get(m));p!==null&&h.set(m,p),s=s.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(t,c,h))}return _.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(t,n){return this.remoteDocumentCache.getEntries(t,n).next(r=>this.recalculateAndSaveOverlays(t,r))}getDocumentsMatchingQuery(t,n,r,i){return function(o){return F.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(t,n.path):my(n)?this.getDocumentsMatchingCollectionGroupQuery(t,n,r,i):this.getDocumentsMatchingCollectionQuery(t,n,r,i)}getNextDocuments(t,n,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(t,n,r,i).next(s=>{const o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,n,r.largestBatchId,i-s.size):_.resolve(Fe());let a=-1,l=s;return o.next(c=>_.forEach(c,(u,h)=>(a<h.largestBatchId&&(a=h.largestBatchId),s.get(u)?_.resolve():this.remoteDocumentCache.getEntry(t,u).next(m=>{l=l.insert(u,m)}))).next(()=>this.populateOverlays(t,c,s)).next(()=>this.computeViews(t,l,c,Nt())).next(u=>({batchId:a,changes:oh(u)})))})}getDocumentsMatchingDocumentQuery(t,n){return this.getDocument(t,new F(n)).next(r=>{let i=wr();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(t,n,r,i){const s=n.collectionGroup;let o=wr();return this.indexManager.getCollectionParents(t,s).next(a=>_.forEach(a,l=>{const c=function(h,m){return new pi(m,null,h.explicitOrderBy.slice(),h.filters.slice(),h.limit,h.limitType,h.startAt,h.endAt)}(n,l.child(s));return this.getDocumentsMatchingCollectionQuery(t,c,r,i).next(u=>{u.forEach((h,m)=>{o=o.insert(h,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(t,n,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(t,n.path,r.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(t,n,r,s,i))).next(o=>{s.forEach((l,c)=>{const u=c.getKey();o.get(u)===null&&(o=o.insert(u,Jt.newInvalidDocument(u)))});let a=wr();return o.forEach((l,c)=>{const u=s.get(l);u!==void 0&&Pn(u.mutation,c,te.empty(),yt.now()),Po(n,c)&&(a=a.insert(l,c))}),a})}}/**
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
 */class e_{constructor(t){this.serializer=t,this.lr=new Map,this.hr=new Map}getBundleMetadata(t,n){return _.resolve(this.lr.get(n))}saveBundleMetadata(t,n){return this.lr.set(n.id,function(i){return{id:i.id,version:i.version,createTime:en(i.createTime)}}(n)),_.resolve()}getNamedQuery(t,n){return _.resolve(this.hr.get(n))}saveNamedQuery(t,n){return this.hr.set(n.name,function(i){return{name:i.name,query:Qy(i.bundledQuery),readTime:en(i.readTime)}}(n)),_.resolve()}}/**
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
 */class n_{constructor(){this.overlays=new qt(F.comparator),this.Pr=new Map}getOverlay(t,n){return _.resolve(this.overlays.get(n))}getOverlays(t,n){const r=Fe();return _.forEach(n,i=>this.getOverlay(t,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(t,n,r){return r.forEach((i,s)=>{this.It(t,n,s)}),_.resolve()}removeOverlaysForBatchId(t,n,r){const i=this.Pr.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.Pr.delete(r)),_.resolve()}getOverlaysForCollection(t,n,r){const i=Fe(),s=n.length+1,o=new F(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const l=a.getNext().value,c=l.getKey();if(!n.isPrefixOf(c.path))break;c.path.length===s&&l.largestBatchId>r&&i.set(l.getKey(),l)}return _.resolve(i)}getOverlaysForCollectionGroup(t,n,r,i){let s=new qt((c,u)=>c-u);const o=this.overlays.getIterator();for(;o.hasNext();){const c=o.getNext().value;if(c.getKey().getCollectionGroup()===n&&c.largestBatchId>r){let u=s.get(c.largestBatchId);u===null&&(u=Fe(),s=s.insert(c.largestBatchId,u)),u.set(c.getKey(),c)}}const a=Fe(),l=s.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((c,u)=>a.set(c,u)),!(a.size()>=i)););return _.resolve(a)}It(t,n,r){const i=this.overlays.get(r.key);if(i!==null){const o=this.Pr.get(i.largestBatchId).delete(r.key);this.Pr.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Oy(n,r));let s=this.Pr.get(n);s===void 0&&(s=Nt(),this.Pr.set(n,s)),this.Pr.set(n,s.add(r.key))}}/**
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
 */class Do{constructor(){this.Ir=new $t(pt.dr),this.Tr=new $t(pt.Er)}isEmpty(){return this.Ir.isEmpty()}addReference(t,n){const r=new pt(t,n);this.Ir=this.Ir.add(r),this.Tr=this.Tr.add(r)}Ar(t,n){t.forEach(r=>this.addReference(r,n))}removeReference(t,n){this.Rr(new pt(t,n))}Vr(t,n){t.forEach(r=>this.removeReference(r,n))}mr(t){const n=new F(new rt([])),r=new pt(n,t),i=new pt(n,t+1),s=[];return this.Tr.forEachInRange([r,i],o=>{this.Rr(o),s.push(o.key)}),s}gr(){this.Ir.forEach(t=>this.Rr(t))}Rr(t){this.Ir=this.Ir.delete(t),this.Tr=this.Tr.delete(t)}pr(t){const n=new F(new rt([])),r=new pt(n,t),i=new pt(n,t+1);let s=Nt();return this.Tr.forEachInRange([r,i],o=>{s=s.add(o.key)}),s}containsKey(t){const n=new pt(t,0),r=this.Ir.firstAfterOrEqual(n);return r!==null&&t.isEqual(r.key)}}class pt{constructor(t,n){this.key=t,this.yr=n}static dr(t,n){return F.comparator(t.key,n.key)||X(t.yr,n.yr)}static Er(t,n){return X(t.yr,n.yr)||F.comparator(t.key,n.key)}}/**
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
 */class r_{constructor(t,n){this.indexManager=t,this.referenceDelegate=n,this.mutationQueue=[],this.wr=1,this.Sr=new $t(pt.dr)}checkEmpty(t){return _.resolve(this.mutationQueue.length===0)}addMutationBatch(t,n,r,i){const s=this.wr;this.wr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Dy(s,n,r,i);this.mutationQueue.push(o);for(const a of i)this.Sr=this.Sr.add(new pt(a.key,s)),this.indexManager.addToCollectionParentIndex(t,a.key.path.popLast());return _.resolve(o)}lookupMutationBatch(t,n){return _.resolve(this.br(n))}getNextMutationBatchAfterBatchId(t,n){const r=n+1,i=this.Dr(r),s=i<0?0:i;return _.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return _.resolve(this.mutationQueue.length===0?-1:this.wr-1)}getAllMutationBatches(t){return _.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,n){const r=new pt(n,0),i=new pt(n,Number.POSITIVE_INFINITY),s=[];return this.Sr.forEachInRange([r,i],o=>{const a=this.br(o.yr);s.push(a)}),_.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(t,n){let r=new $t(X);return n.forEach(i=>{const s=new pt(i,0),o=new pt(i,Number.POSITIVE_INFINITY);this.Sr.forEachInRange([s,o],a=>{r=r.add(a.yr)})}),_.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(t,n){const r=n.path,i=r.length+1;let s=r;F.isDocumentKey(s)||(s=s.child(""));const o=new pt(new F(s),0);let a=new $t(X);return this.Sr.forEachWhile(l=>{const c=l.key.path;return!!r.isPrefixOf(c)&&(c.length===i&&(a=a.add(l.yr)),!0)},o),_.resolve(this.Cr(a))}Cr(t){const n=[];return t.forEach(r=>{const i=this.br(r);i!==null&&n.push(i)}),n}removeMutationBatch(t,n){vt(this.vr(n.batchId,"removed")===0),this.mutationQueue.shift();let r=this.Sr;return _.forEach(n.mutations,i=>{const s=new pt(i.key,n.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(t,i.key)}).next(()=>{this.Sr=r})}xn(t){}containsKey(t,n){const r=new pt(n,0),i=this.Sr.firstAfterOrEqual(r);return _.resolve(n.isEqual(i&&i.key))}performConsistencyCheck(t){return this.mutationQueue.length,_.resolve()}vr(t,n){return this.Dr(t)}Dr(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}br(t){const n=this.Dr(t);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class i_{constructor(t){this.Fr=t,this.docs=function(){return new qt(F.comparator)}(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,n){const r=n.key,i=this.docs.get(r),s=i?i.size:0,o=this.Fr(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(t,r.path.popLast())}removeEntry(t){const n=this.docs.get(t);n&&(this.docs=this.docs.remove(t),this.size-=n.size)}getEntry(t,n){const r=this.docs.get(n);return _.resolve(r?r.document.mutableCopy():Jt.newInvalidDocument(n))}getEntries(t,n){let r=qr();return n.forEach(i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():Jt.newInvalidDocument(i))}),_.resolve(r)}getDocumentsMatchingQuery(t,n,r,i){let s=qr();const o=n.path,a=new F(o.child("")),l=this.docs.getIteratorFrom(a);for(;l.hasNext();){const{key:c,value:{document:u}}=l.getNext();if(!o.isPrefixOf(c.path))break;c.path.length>o.length+1||Gg(Hg(u),r)<=0||(i.has(u.key)||Po(n,u))&&(s=s.insert(u.key,u.mutableCopy()))}return _.resolve(s)}getAllFromCollectionGroup(t,n,r,i){L()}Mr(t,n){return _.forEach(this.docs,r=>n(r))}newChangeBuffer(t){return new s_(this)}getSize(t){return _.resolve(this.size)}}class s_ extends Jy{constructor(t){super(),this.ur=t}applyChanges(t){const n=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?n.push(this.ur.addEntry(t,i)):this.ur.removeEntry(r)}),_.waitFor(n)}getFromCache(t,n){return this.ur.getEntry(t,n)}getAllFromCache(t,n){return this.ur.getEntries(t,n)}}/**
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
 */class o_{constructor(t){this.persistence=t,this.Or=new mn(n=>Co(n),Ro),this.lastRemoteSnapshotVersion=nt.min(),this.highestTargetId=0,this.Nr=0,this.Br=new Do,this.targetCount=0,this.Lr=ln.Bn()}forEachTarget(t,n){return this.Or.forEach((r,i)=>n(i)),_.resolve()}getLastRemoteSnapshotVersion(t){return _.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return _.resolve(this.Nr)}allocateTargetId(t){return this.highestTargetId=this.Lr.next(),_.resolve(this.highestTargetId)}setTargetsMetadata(t,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.Nr&&(this.Nr=n),_.resolve()}Qn(t){this.Or.set(t.target,t);const n=t.targetId;n>this.highestTargetId&&(this.Lr=new ln(n),this.highestTargetId=n),t.sequenceNumber>this.Nr&&(this.Nr=t.sequenceNumber)}addTargetData(t,n){return this.Qn(n),this.targetCount+=1,_.resolve()}updateTargetData(t,n){return this.Qn(n),_.resolve()}removeTargetData(t,n){return this.Or.delete(n.target),this.Br.mr(n.targetId),this.targetCount-=1,_.resolve()}removeTargets(t,n,r){let i=0;const s=[];return this.Or.forEach((o,a)=>{a.sequenceNumber<=n&&r.get(a.targetId)===null&&(this.Or.delete(o),s.push(this.removeMatchingKeysForTargetId(t,a.targetId)),i++)}),_.waitFor(s).next(()=>i)}getTargetCount(t){return _.resolve(this.targetCount)}getTargetData(t,n){const r=this.Or.get(n)||null;return _.resolve(r)}addMatchingKeys(t,n,r){return this.Br.Ar(n,r),_.resolve()}removeMatchingKeys(t,n,r){this.Br.Vr(n,r);const i=this.persistence.referenceDelegate,s=[];return i&&n.forEach(o=>{s.push(i.markPotentiallyOrphaned(t,o))}),_.waitFor(s)}removeMatchingKeysForTargetId(t,n){return this.Br.mr(n),_.resolve()}getMatchingKeysForTargetId(t,n){const r=this.Br.pr(n);return _.resolve(r)}containsKey(t,n){return _.resolve(this.Br.containsKey(n))}}/**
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
 */class a_{constructor(t,n){this.kr={},this.overlays={},this.qr=new Ku(0),this.Qr=!1,this.Qr=!0,this.referenceDelegate=t(this),this.Kr=new o_(this),this.indexManager=new Yy,this.remoteDocumentCache=function(i){return new i_(i)}(r=>this.referenceDelegate.$r(r)),this.serializer=new Wy(n),this.Ur=new e_(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Qr=!1,Promise.resolve()}get started(){return this.Qr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let n=this.overlays[t.toKey()];return n||(n=new n_,this.overlays[t.toKey()]=n),n}getMutationQueue(t,n){let r=this.kr[t.toKey()];return r||(r=new r_(n,this.referenceDelegate),this.kr[t.toKey()]=r),r}getTargetCache(){return this.Kr}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ur}runTransaction(t,n,r){R("MemoryPersistence","Starting transaction:",t);const i=new l_(this.qr.next());return this.referenceDelegate.Wr(),r(i).next(s=>this.referenceDelegate.Gr(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}zr(t,n){return _.or(Object.values(this.kr).map(r=>()=>r.containsKey(t,n)))}}class l_ extends Wg{constructor(t){super(),this.currentSequenceNumber=t}}class Oo{constructor(t){this.persistence=t,this.jr=new Do,this.Hr=null}static Jr(t){return new Oo(t)}get Yr(){if(this.Hr)return this.Hr;throw L()}addReference(t,n,r){return this.jr.addReference(r,n),this.Yr.delete(r.toString()),_.resolve()}removeReference(t,n,r){return this.jr.removeReference(r,n),this.Yr.add(r.toString()),_.resolve()}markPotentiallyOrphaned(t,n){return this.Yr.add(n.toString()),_.resolve()}removeTarget(t,n){this.jr.mr(n.targetId).forEach(i=>this.Yr.add(i.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(t,n.targetId).next(i=>{i.forEach(s=>this.Yr.add(s.toString()))}).next(()=>r.removeTargetData(t,n))}Wr(){this.Hr=new Set}Gr(t){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return _.forEach(this.Yr,r=>{const i=F.fromPath(r);return this.Zr(t,i).next(s=>{s||n.removeEntry(i,nt.min())})}).next(()=>(this.Hr=null,n.apply(t)))}updateLimboDocument(t,n){return this.Zr(t,n).next(r=>{r?this.Yr.delete(n.toString()):this.Yr.add(n.toString())})}$r(t){return 0}Zr(t,n){return _.or([()=>_.resolve(this.jr.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(t,n),()=>this.persistence.zr(t,n)])}}/**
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
 */class No{constructor(t,n,r,i){this.targetId=t,this.fromCache=n,this.Qi=r,this.Ki=i}static $i(t,n){let r=Nt(),i=Nt();for(const s of n.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new No(t,n.fromCache,r,i)}}/**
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
 */class c_{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}}/**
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
 */class u_{constructor(){this.Ui=!1,this.Wi=!1,this.Gi=100,this.zi=8}initialize(t,n){this.ji=t,this.indexManager=n,this.Ui=!0}getDocumentsMatchingQuery(t,n,r,i){const s={result:null};return this.Hi(t,n).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.Ji(t,n,i,r).next(o=>{s.result=o})}).next(()=>{if(s.result)return;const o=new c_;return this.Yi(t,n,o).next(a=>{if(s.result=a,this.Wi)return this.Zi(t,n,o,a.size)})}).next(()=>s.result)}Zi(t,n,r,i){return r.documentReadCount<this.Gi?(vn()<=B.DEBUG&&R("QueryEngine","SDK will not create cache indexes for query:",wn(n),"since it only creates cache indexes for collection contains","more than or equal to",this.Gi,"documents"),_.resolve()):(vn()<=B.DEBUG&&R("QueryEngine","Query:",wn(n),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.zi*i?(vn()<=B.DEBUG&&R("QueryEngine","The SDK decides to create cache indexes for query:",wn(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,$e(n))):_.resolve())}Hi(t,n){if($a(n))return _.resolve(null);let r=$e(n);return this.indexManager.getIndexType(t,r).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Vs(n,null,"F"),r=$e(n)),this.indexManager.getDocumentsMatchingTarget(t,r).next(s=>{const o=Nt(...s);return this.ji.getDocuments(t,o).next(a=>this.indexManager.getMinOffset(t,r).next(l=>{const c=this.Xi(n,a);return this.es(n,c,o,l.readTime)?this.Hi(t,Vs(n,null,"F")):this.ts(t,c,n,l)}))})))}Ji(t,n,r,i){return $a(n)||i.isEqual(nt.min())?_.resolve(null):this.ji.getDocuments(t,r).next(s=>{const o=this.Xi(n,s);return this.es(n,o,r,i)?_.resolve(null):(vn()<=B.DEBUG&&R("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),wn(n)),this.ts(t,o,n,qg(i,-1)).next(a=>a))})}Xi(t,n){let r=new $t(gy(t));return n.forEach((i,s)=>{Po(t,s)&&(r=r.add(s))}),r}es(t,n,r,i){if(t.limit===null)return!1;if(r.size!==n.size)return!0;const s=t.limitType==="F"?n.last():n.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Yi(t,n,r){return vn()<=B.DEBUG&&R("QueryEngine","Using full collection scan to execute query:",wn(n)),this.ji.getDocumentsMatchingQuery(t,n,xe.min(),r)}ts(t,n,r,i){return this.ji.getDocumentsMatchingQuery(t,r,i).next(s=>(n.forEach(o=>{s=s.insert(o.key,o)}),s))}}/**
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
 */class h_{constructor(t,n,r,i){this.persistence=t,this.ns=n,this.serializer=i,this.rs=new qt(X),this.ss=new mn(s=>Co(s),Ro),this.os=new Map,this._s=t.getRemoteDocumentCache(),this.Kr=t.getTargetCache(),this.Ur=t.getBundleCache(),this.us(r)}us(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new t_(this._s,this.mutationQueue,this.documentOverlayCache,this.indexManager),this._s.setIndexManager(this.indexManager),this.ns.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>t.collect(n,this.rs))}}function d_(e,t,n,r){return new h_(e,t,n,r)}async function vh(e,t){const n=Z(e);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let i;return n.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,n.us(t),n.mutationQueue.getAllMutationBatches(r))).next(s=>{const o=[],a=[];let l=Nt();for(const c of i){o.push(c.batchId);for(const u of c.mutations)l=l.add(u.key)}for(const c of s){a.push(c.batchId);for(const u of c.mutations)l=l.add(u.key)}return n.localDocuments.getDocuments(r,l).next(c=>({cs:c,removedBatchIds:o,addedBatchIds:a}))})})}function f_(e,t){const n=Z(e);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const i=t.batch.keys(),s=n._s.newChangeBuffer({trackRemovals:!0});return function(a,l,c,u){const h=c.batch,m=h.keys();let p=_.resolve();return m.forEach(v=>{p=p.next(()=>u.getEntry(l,v)).next(I=>{const g=c.docVersions.get(v);vt(g!==null),I.version.compareTo(g)<0&&(h.applyToRemoteDocument(I,c),I.isValidDocument()&&(I.setReadTime(c.commitVersion),u.addEntry(I)))})}),p.next(()=>a.mutationQueue.removeMutationBatch(l,h))}(n,r,t,s).next(()=>s.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,i,t.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(a){let l=Nt();for(let c=0;c<a.mutationResults.length;++c)a.mutationResults[c].transformResults.length>0&&(l=l.add(a.batch.mutations[c].key));return l}(t))).next(()=>n.localDocuments.getDocuments(r,i))})}function m_(e){const t=Z(e);return t.persistence.runTransaction("Get last remote snapshot version","readonly",n=>t.Kr.getLastRemoteSnapshotVersion(n))}function p_(e,t){const n=Z(e);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(t===void 0&&(t=-1),n.mutationQueue.getNextMutationBatchAfterBatchId(r,t)))}class Ga{constructor(){this.activeTargetIds=Ty()}Rs(t){this.activeTargetIds=this.activeTargetIds.add(t)}Vs(t){this.activeTargetIds=this.activeTargetIds.delete(t)}As(){const t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}}class g_{constructor(){this.ro=new Ga,this.io={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,n,r){}addLocalQueryTarget(t){return this.ro.Rs(t),this.io[t]||"not-current"}updateQueryState(t,n,r){this.io[t]=n}removeLocalQueryTarget(t){this.ro.Vs(t)}isLocalQueryTarget(t){return this.ro.activeTargetIds.has(t)}clearQueryState(t){delete this.io[t]}getAllActiveQueryTargets(){return this.ro.activeTargetIds}isActiveQueryTarget(t){return this.ro.activeTargetIds.has(t)}start(){return this.ro=new Ga,Promise.resolve()}handleUserChange(t,n,r){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}}/**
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
 */class y_{so(t){}shutdown(){}}/**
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
 */class Ka{constructor(){this.oo=()=>this._o(),this.ao=()=>this.uo(),this.co=[],this.lo()}so(t){this.co.push(t)}shutdown(){window.removeEventListener("online",this.oo),window.removeEventListener("offline",this.ao)}lo(){window.addEventListener("online",this.oo),window.addEventListener("offline",this.ao)}_o(){R("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const t of this.co)t(0)}uo(){R("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const t of this.co)t(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Er=null;function rs(){return Er===null?Er=function(){return 268435456+Math.round(2147483648*Math.random())}():Er++,"0x"+Er.toString(16)}/**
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
 */const __={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class v_{constructor(t){this.ho=t.ho,this.Po=t.Po}Io(t){this.To=t}Eo(t){this.Ao=t}onMessage(t){this.Ro=t}close(){this.Po()}send(t){this.ho(t)}Vo(){this.To()}mo(t){this.Ao(t)}fo(t){this.Ro(t)}}/**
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
 */const Dt="WebChannelConnection";class w_ extends class{constructor(n){this.databaseInfo=n,this.databaseId=n.databaseId;const r=n.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.po=r+"://"+n.host,this.yo=`projects/${i}/databases/${s}`,this.wo=this.databaseId.database==="(default)"?`project_id=${i}`:`project_id=${i}&database_id=${s}`}get So(){return!1}bo(n,r,i,s,o){const a=rs(),l=this.Do(n,r);R("RestConnection",`Sending RPC '${n}' ${a}:`,l,i);const c={"google-cloud-resource-prefix":this.yo,"x-goog-request-params":this.wo};return this.Co(c,s,o),this.vo(n,l,c,i).then(u=>(R("RestConnection",`Received RPC '${n}' ${a}: `,u),u),u=>{throw Lr("RestConnection",`RPC '${n}' ${a} failed with error: `,u,"url: ",l,"request:",i),u})}Fo(n,r,i,s,o,a){return this.bo(n,r,i,s,o)}Co(n,r,i){n["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+fn}(),n["Content-Type"]="text/plain",this.databaseInfo.appId&&(n["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((s,o)=>n[o]=s),i&&i.headers.forEach((s,o)=>n[o]=s)}Do(n,r){const i=__[n];return`${this.po}/v1/${r}:${i}`}}{constructor(t){super(t),this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}vo(t,n,r,i){const s=rs();return new Promise((o,a)=>{const l=new Og;l.setWithCredentials(!0),l.listenOnce(kg.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case ns.NO_ERROR:const u=l.getResponseJson();R(Dt,`XHR for RPC '${t}' ${s} received:`,JSON.stringify(u)),o(u);break;case ns.TIMEOUT:R(Dt,`RPC '${t}' ${s} timed out`),a(new D(w.DEADLINE_EXCEEDED,"Request time out"));break;case ns.HTTP_ERROR:const h=l.getStatus();if(R(Dt,`RPC '${t}' ${s} failed with status:`,h,"response text:",l.getResponseText()),h>0){let m=l.getResponseJson();Array.isArray(m)&&(m=m[0]);const p=m==null?void 0:m.error;if(p&&p.status&&p.message){const v=function(g){const P=g.toLowerCase().replace(/_/g,"-");return Object.values(w).indexOf(P)>=0?P:w.UNKNOWN}(p.status);a(new D(v,p.message))}else a(new D(w.UNKNOWN,"Server responded with status "+l.getStatus()))}else a(new D(w.UNAVAILABLE,"Connection failed."));break;default:L()}}finally{R(Dt,`RPC '${t}' ${s} completed.`)}});const c=JSON.stringify(i);R(Dt,`RPC '${t}' ${s} sending request:`,i),l.send(n,"POST",c,r,15)})}Mo(t,n,r){const i=rs(),s=[this.po,"/","google.firestore.v1.Firestore","/",t,"/channel"],o=Rg(),a=Pg(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(l.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(l.useFetchStreams=!0),this.Co(l.initMessageHeaders,n,r),l.encodeInitMessageHeaders=!0;const u=s.join("");R(Dt,`Creating RPC '${t}' stream ${i}: ${u}`,l);const h=o.createWebChannel(u,l);let m=!1,p=!1;const v=new v_({ho:g=>{p?R(Dt,`Not sending because RPC '${t}' stream ${i} is closed:`,g):(m||(R(Dt,`Opening RPC '${t}' stream ${i} transport.`),h.open(),m=!0),R(Dt,`RPC '${t}' stream ${i} sending:`,g),h.send(g))},Po:()=>h.close()}),I=(g,P,C)=>{g.listen(P,k=>{try{C(k)}catch(M){setTimeout(()=>{throw M},0)}})};return I(h,yr.EventType.OPEN,()=>{p||R(Dt,`RPC '${t}' stream ${i} transport opened.`)}),I(h,yr.EventType.CLOSE,()=>{p||(p=!0,R(Dt,`RPC '${t}' stream ${i} transport closed`),v.mo())}),I(h,yr.EventType.ERROR,g=>{p||(p=!0,Lr(Dt,`RPC '${t}' stream ${i} transport errored:`,g),v.mo(new D(w.UNAVAILABLE,"The operation could not be completed")))}),I(h,yr.EventType.MESSAGE,g=>{var P;if(!p){const C=g.data[0];vt(!!C);const k=C,M=k.error||((P=k[0])===null||P===void 0?void 0:P.error);if(M){R(Dt,`RPC '${t}' stream ${i} received error:`,M);const U=M.status;let et=function(st){const dt=ut[st];if(dt!==void 0)return Vy(dt)}(U),Tt=M.message;et===void 0&&(et=w.INTERNAL,Tt="Unknown error status: "+U+" with message "+M.message),p=!0,v.mo(new D(et,Tt)),h.close()}else R(Dt,`RPC '${t}' stream ${i} received:`,C),v.fo(C)}}),I(a,Dg.STAT_EVENT,g=>{g.stat===Da.PROXY?R(Dt,`RPC '${t}' stream ${i} detected buffering proxy`):g.stat===Da.NOPROXY&&R(Dt,`RPC '${t}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{v.Vo()},0),v}}function is(){return typeof document<"u"?document:null}/**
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
 */function _i(e){return new My(e,!0)}/**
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
 */class wh{constructor(t,n,r=1e3,i=1.5,s=6e4){this._i=t,this.timerId=n,this.xo=r,this.Oo=i,this.No=s,this.Bo=0,this.Lo=null,this.ko=Date.now(),this.reset()}reset(){this.Bo=0}qo(){this.Bo=this.No}Qo(t){this.cancel();const n=Math.floor(this.Bo+this.Ko()),r=Math.max(0,Date.now()-this.ko),i=Math.max(0,n-r);i>0&&R("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Bo} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.Lo=this._i.enqueueAfterDelay(this.timerId,i,()=>(this.ko=Date.now(),t())),this.Bo*=this.Oo,this.Bo<this.xo&&(this.Bo=this.xo),this.Bo>this.No&&(this.Bo=this.No)}$o(){this.Lo!==null&&(this.Lo.skipDelay(),this.Lo=null)}cancel(){this.Lo!==null&&(this.Lo.cancel(),this.Lo=null)}Ko(){return(Math.random()-.5)*this.Bo}}/**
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
 */class E_{constructor(t,n,r,i,s,o,a,l){this._i=t,this.Uo=r,this.Wo=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=l,this.state=0,this.Go=0,this.zo=null,this.jo=null,this.stream=null,this.Ho=new wh(t,n)}Jo(){return this.state===1||this.state===5||this.Yo()}Yo(){return this.state===2||this.state===3}start(){this.state!==4?this.auth():this.Zo()}async stop(){this.Jo()&&await this.close(0)}Xo(){this.state=0,this.Ho.reset()}e_(){this.Yo()&&this.zo===null&&(this.zo=this._i.enqueueAfterDelay(this.Uo,6e4,()=>this.t_()))}n_(t){this.r_(),this.stream.send(t)}async t_(){if(this.Yo())return this.close(0)}r_(){this.zo&&(this.zo.cancel(),this.zo=null)}i_(){this.jo&&(this.jo.cancel(),this.jo=null)}async close(t,n){this.r_(),this.i_(),this.Ho.cancel(),this.Go++,t!==4?this.Ho.reset():n&&n.code===w.RESOURCE_EXHAUSTED?(Ge(n.toString()),Ge("Using maximum backoff delay to prevent overloading the backend."),this.Ho.qo()):n&&n.code===w.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.s_(),this.stream.close(),this.stream=null),this.state=t,await this.listener.Eo(n)}s_(){}auth(){this.state=1;const t=this.o_(this.Go),n=this.Go;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.Go===n&&this.__(r,i)},r=>{t(()=>{const i=new D(w.UNKNOWN,"Fetching auth token failed: "+r.message);return this.a_(i)})})}__(t,n){const r=this.o_(this.Go);this.stream=this.u_(t,n),this.stream.Io(()=>{r(()=>(this.state=2,this.jo=this._i.enqueueAfterDelay(this.Wo,1e4,()=>(this.Yo()&&(this.state=3),Promise.resolve())),this.listener.Io()))}),this.stream.Eo(i=>{r(()=>this.a_(i))}),this.stream.onMessage(i=>{r(()=>this.onMessage(i))})}Zo(){this.state=5,this.Ho.Qo(async()=>{this.state=0,this.start()})}a_(t){return R("PersistentStream",`close with error: ${t}`),this.stream=null,this.close(4,t)}o_(t){return n=>{this._i.enqueueAndForget(()=>this.Go===t?n():(R("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class T_ extends E_{constructor(t,n,r,i,s,o){super(t,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s,this.P_=!1}get I_(){return this.P_}start(){this.P_=!1,this.lastStreamToken=void 0,super.start()}s_(){this.P_&&this.d_([])}u_(t,n){return this.connection.Mo("Write",t,n)}onMessage(t){if(vt(!!t.streamToken),this.lastStreamToken=t.streamToken,this.P_){this.Ho.reset();const n=qy(t.writeResults,t.commitTime),r=en(t.commitTime);return this.listener.T_(r,n)}return vt(!t.writeResults||t.writeResults.length===0),this.P_=!0,this.listener.E_()}A_(){const t={};t.database=By(this.serializer),this.n_(t)}d_(t){const n={streamToken:this.lastStreamToken,writes:t.map(r=>zy(this.serializer,r))};this.n_(n)}}/**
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
 */class I_ extends class{}{constructor(t,n,r,i){super(),this.authCredentials=t,this.appCheckCredentials=n,this.connection=r,this.serializer=i,this.R_=!1}V_(){if(this.R_)throw new D(w.FAILED_PRECONDITION,"The client has already been terminated.")}bo(t,n,r){return this.V_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,s])=>this.connection.bo(t,n,r,i,s)).catch(i=>{throw i.name==="FirebaseError"?(i.code===w.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new D(w.UNKNOWN,i.toString())})}Fo(t,n,r,i){return this.V_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Fo(t,n,r,s,o,i)).catch(s=>{throw s.name==="FirebaseError"?(s.code===w.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new D(w.UNKNOWN,s.toString())})}terminate(){this.R_=!0}}class A_{constructor(t,n){this.asyncQueue=t,this.onlineStateHandler=n,this.state="Unknown",this.f_=0,this.g_=null,this.p_=!0}y_(){this.f_===0&&(this.w_("Unknown"),this.g_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.g_=null,this.S_("Backend didn't respond within 10 seconds."),this.w_("Offline"),Promise.resolve())))}b_(t){this.state==="Online"?this.w_("Unknown"):(this.f_++,this.f_>=1&&(this.D_(),this.S_(`Connection failed 1 times. Most recent error: ${t.toString()}`),this.w_("Offline")))}set(t){this.D_(),this.f_=0,t==="Online"&&(this.p_=!1),this.w_(t)}w_(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}S_(t){const n=`Could not reach Cloud Firestore backend. ${t}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.p_?(Ge(n),this.p_=!1):R("OnlineStateTracker",n)}D_(){this.g_!==null&&(this.g_.cancel(),this.g_=null)}}/**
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
 */class b_{constructor(t,n,r,i,s){this.localStore=t,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.C_=[],this.v_=new Map,this.F_=new Set,this.M_=[],this.x_=s,this.x_.so(o=>{r.enqueueAndForget(async()=>{cr(this)&&(R("RemoteStore","Restarting streams for network reachability change."),await async function(l){const c=Z(l);c.F_.add(4),await lr(c),c.O_.set("Unknown"),c.F_.delete(4),await vi(c)}(this))})}),this.O_=new A_(r,i)}}async function vi(e){if(cr(e))for(const t of e.M_)await t(!0)}async function lr(e){for(const t of e.M_)await t(!1)}function cr(e){return Z(e).F_.size===0}async function Eh(e,t,n){if(!mi(t))throw t;e.F_.add(1),await lr(e),e.O_.set("Offline"),n||(n=()=>m_(e.localStore)),e.asyncQueue.enqueueRetryable(async()=>{R("RemoteStore","Retrying IndexedDB access"),await n(),e.F_.delete(1),await vi(e)})}function Th(e,t){return t().catch(n=>Eh(e,n,t))}async function wi(e){const t=Z(e),n=Ce(t);let r=t.C_.length>0?t.C_[t.C_.length-1].batchId:-1;for(;x_(t);)try{const i=await p_(t.localStore,r);if(i===null){t.C_.length===0&&n.e_();break}r=i.batchId,S_(t,i)}catch(i){await Eh(t,i)}Ih(t)&&Ah(t)}function x_(e){return cr(e)&&e.C_.length<10}function S_(e,t){e.C_.push(t);const n=Ce(e);n.Yo()&&n.I_&&n.d_(t.mutations)}function Ih(e){return cr(e)&&!Ce(e).Jo()&&e.C_.length>0}function Ah(e){Ce(e).start()}async function C_(e){Ce(e).A_()}async function R_(e){const t=Ce(e);for(const n of e.C_)t.d_(n.mutations)}async function P_(e,t,n){const r=e.C_.shift(),i=ko.from(r,t,n);await Th(e,()=>e.remoteSyncer.applySuccessfulWrite(i)),await wi(e)}async function k_(e,t){t&&Ce(e).I_&&await async function(r,i){if(function(o){return Ny(o)&&o!==w.ABORTED}(i.code)){const s=r.C_.shift();Ce(r).Xo(),await Th(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await wi(r)}}(e,t),Ih(e)&&Ah(e)}async function Wa(e,t){const n=Z(e);n.asyncQueue.verifyOperationInProgress(),R("RemoteStore","RemoteStore received new credentials");const r=cr(n);n.F_.add(3),await lr(n),r&&n.O_.set("Unknown"),await n.remoteSyncer.handleCredentialChange(t),n.F_.delete(3),await vi(n)}async function D_(e,t){const n=Z(e);t?(n.F_.delete(2),await vi(n)):t||(n.F_.add(2),await lr(n),n.O_.set("Unknown"))}function Ce(e){return e.L_||(e.L_=function(n,r,i){const s=Z(n);return s.V_(),new T_(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(e.datastore,e.asyncQueue,{Io:C_.bind(null,e),Eo:k_.bind(null,e),E_:R_.bind(null,e),T_:P_.bind(null,e)}),e.M_.push(async t=>{t?(e.L_.Xo(),await wi(e)):(await e.L_.stop(),e.C_.length>0&&(R("RemoteStore",`Stopping write stream with ${e.C_.length} pending writes`),e.C_=[]))})),e.L_}/**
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
 */class Vo{constructor(t,n,r,i,s){this.asyncQueue=t,this.timerId=n,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new Le,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(t,n,r,i,s){const o=Date.now()+r,a=new Vo(t,n,o,i,s);return a.start(r),a}start(t){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new D(w.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(t=>this.deferred.resolve(t))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function bh(e,t){if(Ge("AsyncQueue",`${t}: ${e}`),mi(e))return new D(w.UNAVAILABLE,`${t}: ${e}`);throw e}class O_{constructor(){this.queries=new mn(t=>ih(t),rh),this.onlineState="Unknown",this.K_=new Set}}function N_(e){e.K_.forEach(t=>{t.next()})}class V_{constructor(t,n,r,i,s,o){this.localStore=t,this.remoteStore=n,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.fa={},this.ga=new mn(a=>ih(a),rh),this.pa=new Map,this.ya=new Set,this.wa=new qt(F.comparator),this.Sa=new Map,this.ba=new Do,this.Da={},this.Ca=new Map,this.va=ln.Ln(),this.onlineState="Unknown",this.Fa=void 0}get isPrimaryClient(){return this.Fa===!0}}async function M_(e,t,n){const r=$_(e);try{const i=await function(o,a){const l=Z(o),c=yt.now(),u=a.reduce((p,v)=>p.add(v.key),Nt());let h,m;return l.persistence.runTransaction("Locally write mutations","readwrite",p=>{let v=qr(),I=Nt();return l._s.getEntries(p,u).next(g=>{v=g,v.forEach((P,C)=>{C.isValidDocument()||(I=I.add(P))})}).next(()=>l.localDocuments.getOverlayedDocuments(p,v)).next(g=>{h=g;const P=[];for(const C of a){const k=Py(C,h.get(C.key).overlayedDocument);k!=null&&P.push(new Qe(C.key,k,Yu(k.value.mapValue),ue.exists(!0)))}return l.mutationQueue.addMutationBatch(p,c,P,a)}).next(g=>{m=g;const P=g.applyToLocalDocumentSet(h,I);return l.documentOverlayCache.saveOverlays(p,g.batchId,P)})}).then(()=>({batchId:m.batchId,changes:oh(h)}))}(r.localStore,t);r.sharedClientState.addPendingMutation(i.batchId),function(o,a,l){let c=o.Da[o.currentUser.toKey()];c||(c=new qt(X)),c=c.insert(a,l),o.Da[o.currentUser.toKey()]=c}(r,i.batchId,n),await Ei(r,i.changes),await wi(r.remoteStore)}catch(i){const s=bh(i,"Failed to persist write");n.reject(s)}}function Qa(e,t,n){const r=Z(e);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const i=[];r.ga.forEach((s,o)=>{const a=o.view.U_(t);a.snapshot&&i.push(a.snapshot)}),function(o,a){const l=Z(o);l.onlineState=a;let c=!1;l.queries.forEach((u,h)=>{for(const m of h.listeners)m.U_(a)&&(c=!0)}),c&&N_(l)}(r.eventManager,t),i.length&&r.fa.c_(i),r.onlineState=t,r.isPrimaryClient&&r.sharedClientState.setOnlineState(t)}}async function F_(e,t){const n=Z(e),r=t.batch.batchId;try{const i=await f_(n.localStore,t);Sh(n,r,null),xh(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Ei(n,i)}catch(i){await Gu(i)}}async function j_(e,t,n){const r=Z(e);try{const i=await function(o,a){const l=Z(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",c=>{let u;return l.mutationQueue.lookupMutationBatch(c,a).next(h=>(vt(h!==null),u=h.keys(),l.mutationQueue.removeMutationBatch(c,h))).next(()=>l.mutationQueue.performConsistencyCheck(c)).next(()=>l.documentOverlayCache.removeOverlaysForBatchId(c,u,a)).next(()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,u)).next(()=>l.localDocuments.getDocuments(c,u))})}(r.localStore,t);Sh(r,t,n),xh(r,t),r.sharedClientState.updateMutationState(t,"rejected",n),await Ei(r,i)}catch(i){await Gu(i)}}function xh(e,t){(e.Ca.get(t)||[]).forEach(n=>{n.resolve()}),e.Ca.delete(t)}function Sh(e,t,n){const r=Z(e);let i=r.Da[r.currentUser.toKey()];if(i){const s=i.get(t);s&&(n?s.reject(n):s.resolve(),i=i.remove(t)),r.Da[r.currentUser.toKey()]=i}}async function Ei(e,t,n){const r=Z(e),i=[],s=[],o=[];r.ga.isEmpty()||(r.ga.forEach((a,l)=>{o.push(r.Ma(l,t,n).then(c=>{if((c||n)&&r.isPrimaryClient&&r.sharedClientState.updateQueryState(l.targetId,c!=null&&c.fromCache?"not-current":"current"),c){i.push(c);const u=No.$i(l.targetId,c);s.push(u)}}))}),await Promise.all(o),r.fa.c_(i),await async function(l,c){const u=Z(l);try{await u.persistence.runTransaction("notifyLocalViewChanges","readwrite",h=>_.forEach(c,m=>_.forEach(m.Qi,p=>u.persistence.referenceDelegate.addReference(h,m.targetId,p)).next(()=>_.forEach(m.Ki,p=>u.persistence.referenceDelegate.removeReference(h,m.targetId,p)))))}catch(h){if(!mi(h))throw h;R("LocalStore","Failed to update sequence numbers: "+h)}for(const h of c){const m=h.targetId;if(!h.fromCache){const p=u.rs.get(m),v=p.snapshotVersion,I=p.withLastLimboFreeSnapshotVersion(v);u.rs=u.rs.insert(m,I)}}}(r.localStore,s))}async function L_(e,t){const n=Z(e);if(!n.currentUser.isEqual(t)){R("SyncEngine","User change. New user:",t.toKey());const r=await vh(n.localStore,t);n.currentUser=t,function(s,o){s.Ca.forEach(a=>{a.forEach(l=>{l.reject(new D(w.CANCELLED,o))})}),s.Ca.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(t,r.removedBatchIds,r.addedBatchIds),await Ei(n,r.cs)}}function $_(e){const t=Z(e);return t.remoteStore.remoteSyncer.applySuccessfulWrite=F_.bind(null,t),t.remoteStore.remoteSyncer.rejectFailedWrite=j_.bind(null,t),t}class Ya{constructor(){this.synchronizeTabs=!1}async initialize(t){this.serializer=_i(t.databaseInfo.databaseId),this.sharedClientState=this.createSharedClientState(t),this.persistence=this.createPersistence(t),await this.persistence.start(),this.localStore=this.createLocalStore(t),this.gcScheduler=this.createGarbageCollectionScheduler(t,this.localStore),this.indexBackfillerScheduler=this.createIndexBackfillerScheduler(t,this.localStore)}createGarbageCollectionScheduler(t,n){return null}createIndexBackfillerScheduler(t,n){return null}createLocalStore(t){return d_(this.persistence,new u_,t.initialUser,this.serializer)}createPersistence(t){return new a_(Oo.Jr,this.serializer)}createSharedClientState(t){return new g_}async terminate(){this.gcScheduler&&this.gcScheduler.stop(),await this.sharedClientState.shutdown(),await this.persistence.shutdown()}}class B_{async initialize(t,n){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Qa(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=L_.bind(null,this.syncEngine),await D_(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return function(){return new O_}()}createDatastore(t){const n=_i(t.databaseInfo.databaseId),r=function(s){return new w_(s)}(t.databaseInfo);return function(s,o,a,l){return new I_(s,o,a,l)}(t.authCredentials,t.appCheckCredentials,r,n)}createRemoteStore(t){return function(r,i,s,o,a){return new b_(r,i,s,o,a)}(this.localStore,this.datastore,t.asyncQueue,n=>Qa(this.syncEngine,n,0),function(){return Ka.C()?new Ka:new y_}())}createSyncEngine(t,n){return function(i,s,o,a,l,c,u){const h=new V_(i,s,o,a,l,c);return u&&(h.Fa=!0),h}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,n)}terminate(){return async function(n){const r=Z(n);R("RemoteStore","RemoteStore shutting down."),r.F_.add(5),await lr(r),r.x_.shutdown(),r.O_.set("Unknown")}(this.remoteStore)}}/**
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
 */class U_{constructor(t,n,r,i){this.authCredentials=t,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=i,this.user=Ot.UNAUTHENTICATED,this.clientId=Hu.V(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this.authCredentials.start(r,async s=>{R("FirestoreClient","Received user=",s.uid),await this.authCredentialListener(s),this.user=s}),this.appCheckCredentials.start(r,s=>(R("FirestoreClient","Received new app check token=",s),this.appCheckCredentialListener(s,this.user)))}async getConfiguration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}verifyNotTerminated(){if(this.asyncQueue.isShuttingDown)throw new D(w.FAILED_PRECONDITION,"The client has already been terminated.")}terminate(){this.asyncQueue.enterRestrictedMode();const t=new Le;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(n){const r=bh(n,"Failed to shutdown persistence");t.reject(r)}}),t.promise}}async function ss(e,t){e.asyncQueue.verifyOperationInProgress(),R("FirestoreClient","Initializing OfflineComponentProvider");const n=await e.getConfiguration();await t.initialize(n);let r=n.initialUser;e.setCredentialChangeListener(async i=>{r.isEqual(i)||(await vh(t.localStore,i),r=i)}),t.persistence.setDatabaseDeletedListener(()=>e.terminate()),e._offlineComponents=t}async function Xa(e,t){e.asyncQueue.verifyOperationInProgress();const n=await q_(e);R("FirestoreClient","Initializing OnlineComponentProvider");const r=await e.getConfiguration();await t.initialize(n,r),e.setCredentialChangeListener(i=>Wa(t.remoteStore,i)),e.setAppCheckTokenChangeListener((i,s)=>Wa(t.remoteStore,s)),e._onlineComponents=t}function z_(e){return e.name==="FirebaseError"?e.code===w.FAILED_PRECONDITION||e.code===w.UNIMPLEMENTED:!(typeof DOMException<"u"&&e instanceof DOMException)||e.code===22||e.code===20||e.code===11}async function q_(e){if(!e._offlineComponents)if(e._uninitializedComponentsProvider){R("FirestoreClient","Using user provided OfflineComponentProvider");try{await ss(e,e._uninitializedComponentsProvider._offline)}catch(t){const n=t;if(!z_(n))throw n;Lr("Error using user provided cache. Falling back to memory cache: "+n),await ss(e,new Ya)}}else R("FirestoreClient","Using default OfflineComponentProvider"),await ss(e,new Ya);return e._offlineComponents}async function H_(e){return e._onlineComponents||(e._uninitializedComponentsProvider?(R("FirestoreClient","Using user provided OnlineComponentProvider"),await Xa(e,e._uninitializedComponentsProvider._online)):(R("FirestoreClient","Using default OnlineComponentProvider"),await Xa(e,new B_))),e._onlineComponents}function G_(e){return H_(e).then(t=>t.syncEngine)}/**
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
 */function Ch(e){const t={};return e.timeoutSeconds!==void 0&&(t.timeoutSeconds=e.timeoutSeconds),t}/**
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
 */const Ja=new Map;/**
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
 */function Rh(e,t,n){if(!n)throw new D(w.INVALID_ARGUMENT,`Function ${e}() cannot be called with an empty ${t}.`)}function K_(e,t,n,r){if(t===!0&&r===!0)throw new D(w.INVALID_ARGUMENT,`${e} and ${n} cannot be used together.`)}function Za(e){if(!F.isDocumentKey(e))throw new D(w.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${e} has ${e.length}.`)}function tl(e){if(F.isDocumentKey(e))throw new D(w.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${e} has ${e.length}.`)}function Mo(e){if(e===void 0)return"undefined";if(e===null)return"null";if(typeof e=="string")return e.length>20&&(e=`${e.substring(0,20)}...`),JSON.stringify(e);if(typeof e=="number"||typeof e=="boolean")return""+e;if(typeof e=="object"){if(e instanceof Array)return"an array";{const t=function(r){return r.constructor?r.constructor.name:null}(e);return t?`a custom ${t} object`:"an object"}}return typeof e=="function"?"a function":L()}function Ph(e,t){if("_delegate"in e&&(e=e._delegate),!(e instanceof t)){if(t.name===e.constructor.name)throw new D(w.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Mo(e);throw new D(w.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${n}`)}}return e}/**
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
 */class el{constructor(t){var n,r;if(t.host===void 0){if(t.ssl!==void 0)throw new D(w.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=t.host,this.ssl=(n=t.ssl)===null||n===void 0||n;if(this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<1048576)throw new D(w.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}K_("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Ch((r=t.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new D(w.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new D(w.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new D(w.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}}class Ti{constructor(t,n,r,i){this._authCredentials=t,this._appCheckCredentials=n,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new el({}),this._settingsFrozen=!1}get app(){if(!this._app)throw new D(w.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!==void 0}_setSettings(t){if(this._settingsFrozen)throw new D(w.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new el(t),t.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new Vg;switch(r.type){case"firstParty":return new Lg(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new D(w.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(t.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask||(this._terminateTask=this._terminate()),this._terminateTask}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=Ja.get(n);r&&(R("ComponentProvider","Removing Datastore"),Ja.delete(n),r.terminate())}(this),Promise.resolve()}}function W_(e,t,n,r={}){var i;const s=(e=Ph(e,Ti))._getSettings(),o=`${t}:${n}`;if(s.host!=="firestore.googleapis.com"&&s.host!==o&&Lr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),e._setSettings(Object.assign(Object.assign({},s),{host:o,ssl:!1})),r.mockUserToken){let a,l;if(typeof r.mockUserToken=="string")a=r.mockUserToken,l=Ot.MOCK_USER;else{a=Nd(r.mockUserToken,(i=e._app)===null||i===void 0?void 0:i.options.projectId);const c=r.mockUserToken.sub||r.mockUserToken.user_id;if(!c)throw new D(w.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");l=new Ot(c)}e._authCredentials=new Mg(new qu(a,l))}}/**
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
 */class Fo{constructor(t,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=t}withConverter(t){return new Fo(this.firestore,t,this._query)}}class he{constructor(t,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Ie(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new he(this.firestore,t,this._key)}}class Ie extends Fo{constructor(t,n,r){super(t,n,hy(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const t=this._path.popLast();return t.isEmpty()?null:new he(this.firestore,null,new F(t))}withConverter(t){return new Ie(this.firestore,t,this._path)}}function Q_(e,t,...n){if(e=Be(e),Rh("collection","path",t),e instanceof Ti){const r=rt.fromString(t,...n);return tl(r),new Ie(e,null,r)}{if(!(e instanceof he||e instanceof Ie))throw new D(w.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=e._path.child(rt.fromString(t,...n));return tl(r),new Ie(e.firestore,null,r)}}function Y_(e,t,...n){if(e=Be(e),arguments.length===1&&(t=Hu.V()),Rh("doc","path",t),e instanceof Ti){const r=rt.fromString(t,...n);return Za(r),new he(e,null,new F(r))}{if(!(e instanceof he||e instanceof Ie))throw new D(w.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=e._path.child(rt.fromString(t,...n));return Za(r),new he(e.firestore,e instanceof Ie?e.converter:null,new F(r))}}/**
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
 */class X_{constructor(){this.Za=Promise.resolve(),this.Xa=[],this.eu=!1,this.tu=[],this.nu=null,this.ru=!1,this.iu=!1,this.su=[],this.Ho=new wh(this,"async_queue_retry"),this.ou=()=>{const n=is();n&&R("AsyncQueue","Visibility state changed to "+n.visibilityState),this.Ho.$o()};const t=is();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.ou)}get isShuttingDown(){return this.eu}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this._u(),this.au(t)}enterRestrictedMode(t){if(!this.eu){this.eu=!0,this.iu=t||!1;const n=is();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.ou)}}enqueue(t){if(this._u(),this.eu)return new Promise(()=>{});const n=new Le;return this.au(()=>this.eu&&this.iu?Promise.resolve():(t().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(t){this.enqueueAndForget(()=>(this.Xa.push(t),this.uu()))}async uu(){if(this.Xa.length!==0){try{await this.Xa[0](),this.Xa.shift(),this.Ho.reset()}catch(t){if(!mi(t))throw t;R("AsyncQueue","Operation failed with retryable error: "+t)}this.Xa.length>0&&this.Ho.Qo(()=>this.uu())}}au(t){const n=this.Za.then(()=>(this.ru=!0,t().catch(r=>{this.nu=r,this.ru=!1;const i=function(o){let a=o.message||"";return o.stack&&(a=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),a}(r);throw Ge("INTERNAL UNHANDLED ERROR: ",i),r}).then(r=>(this.ru=!1,r))));return this.Za=n,n}enqueueAfterDelay(t,n,r){this._u(),this.su.indexOf(t)>-1&&(n=0);const i=Vo.createAndSchedule(this,t,n,r,s=>this.cu(s));return this.tu.push(i),i}_u(){this.nu&&L()}verifyOperationInProgress(){}async lu(){let t;do t=this.Za,await t;while(t!==this.Za)}hu(t){for(const n of this.tu)if(n.timerId===t)return!0;return!1}Pu(t){return this.lu().then(()=>{this.tu.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tu)if(n.skipDelay(),t!=="all"&&n.timerId===t)break;return this.lu()})}Iu(t){this.su.push(t)}cu(t){const n=this.tu.indexOf(t);this.tu.splice(n,1)}}class kh extends Ti{constructor(t,n,r,i){super(t,n,r,i),this.type="firestore",this._queue=function(){return new X_}(),this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}_terminate(){return this._firestoreClient||Dh(this),this._firestoreClient.terminate()}}function J_(e,t){const n=typeof e=="object"?e:pc(),r=typeof e=="string"?e:t||"(default)",i=Xn(n,"firestore").getImmediate({identifier:r});if(!i._initialized){const s=Dd("firestore");s&&W_(i,...s)}return i}function Z_(e){return e._firestoreClient||Dh(e),e._firestoreClient.verifyNotTerminated(),e._firestoreClient}function Dh(e){var t,n,r;const i=e._freezeSettings(),s=function(a,l,c,u){return new Jg(a,l,c,u.host,u.ssl,u.experimentalForceLongPolling,u.experimentalAutoDetectLongPolling,Ch(u.experimentalLongPollingOptions),u.useFetchStreams)}(e._databaseId,((t=e._app)===null||t===void 0?void 0:t.options.appId)||"",e._persistenceKey,i);e._firestoreClient=new U_(e._authCredentials,e._appCheckCredentials,e._queue,s),!((n=i.localCache)===null||n===void 0)&&n._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(e._firestoreClient._uninitializedComponentsProvider={_offlineKind:i.localCache.kind,_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider})}/**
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
 */class Wn{constructor(t){this._byteString=t}static fromBase64String(t){try{return new Wn(me.fromBase64String(t))}catch(n){throw new D(w.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(t){return new Wn(me.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}}/**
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
 */class Oh{constructor(...t){for(let n=0;n<t.length;++n)if(t[n].length===0)throw new D(w.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Vt(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}}/**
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
 */class jo{constructor(t){this._methodName=t}}/**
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
 */class Nh{constructor(t,n){if(!isFinite(t)||t<-90||t>90)throw new D(w.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(n)||n<-180||n>180)throw new D(w.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=t,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(t){return X(this._lat,t._lat)||X(this._long,t._long)}}/**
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
 */const t0=/^__.*__$/;class e0{constructor(t,n,r){this.data=t,this.fieldMask=n,this.fieldTransforms=r}toMutation(t,n){return this.fieldMask!==null?new Qe(t,this.data,this.fieldMask,n,this.fieldTransforms):new ar(t,this.data,n,this.fieldTransforms)}}function Vh(e){switch(e){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw L()}}class Lo{constructor(t,n,r,i,s,o){this.settings=t,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.du(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Tu(){return this.settings.Tu}Eu(t){return new Lo(Object.assign(Object.assign({},this.settings),t),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Au(t){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(t),i=this.Eu({path:r,Ru:!1});return i.Vu(t),i}mu(t){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(t),i=this.Eu({path:r,Ru:!1});return i.du(),i}fu(t){return this.Eu({path:void 0,Ru:!0})}gu(t){return Gr(t,this.settings.methodName,this.settings.pu||!1,this.path,this.settings.yu)}contains(t){return this.fieldMask.find(n=>t.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>t.isPrefixOf(n.field))!==void 0}du(){if(this.path)for(let t=0;t<this.path.length;t++)this.Vu(this.path.get(t))}Vu(t){if(t.length===0)throw this.gu("Document fields must not be empty");if(Vh(this.Tu)&&t0.test(t))throw this.gu('Document fields cannot begin and end with "__"')}}class n0{constructor(t,n,r){this.databaseId=t,this.ignoreUndefinedProperties=n,this.serializer=r||_i(t)}wu(t,n,r,i=!1){return new Lo({Tu:t,methodName:n,yu:r,path:Vt.emptyPath(),Ru:!1,pu:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function r0(e){const t=e._freezeSettings(),n=_i(e._databaseId);return new n0(e._databaseId,!!t.ignoreUndefinedProperties,n)}function i0(e,t,n,r,i,s={}){const o=e.wu(s.merge||s.mergeFields?2:0,t,n,i);Lh("Data must be an object, but it was:",o,r);const a=Fh(r,o);let l,c;if(s.merge)l=new te(o.fieldMask),c=o.fieldTransforms;else if(s.mergeFields){const u=[];for(const h of s.mergeFields){const m=s0(t,h,n);if(!o.contains(m))throw new D(w.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);l0(u,m)||u.push(m)}l=new te(u),c=o.fieldTransforms.filter(h=>l.covers(h.field))}else l=null,c=o.fieldTransforms;return new e0(new Zt(a),l,c)}class $o extends jo{_toFieldTransform(t){return new xy(t.path,new Hn)}isEqual(t){return t instanceof $o}}function Mh(e,t){if(jh(e=Be(e)))return Lh("Unsupported field value:",t,e),Fh(e,t);if(e instanceof jo)return function(r,i){if(!Vh(i.Tu))throw i.gu(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.gu(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(e,t),null;if(e===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),e instanceof Array){if(t.settings.Ru&&t.Tu!==4)throw t.gu("Nested arrays are not supported");return function(r,i){const s=[];let o=0;for(const a of r){let l=Mh(a,i.fu(o));l==null&&(l={nullValue:"NULL_VALUE"}),s.push(l),o++}return{arrayValue:{values:s}}}(e,t)}return function(r,i){if((r=Be(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Iy(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=yt.fromDate(r);return{timestampValue:Ms(i.serializer,s)}}if(r instanceof yt){const s=new yt(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Ms(i.serializer,s)}}if(r instanceof Nh)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Wn)return{bytesValue:Fy(i.serializer,r._byteString)};if(r instanceof he){const s=i.databaseId,o=r.firestore._databaseId;if(!o.isEqual(s))throw i.gu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:yh(r.firestore._databaseId||i.databaseId,r._key.path)}}throw i.gu(`Unsupported field value: ${Mo(r)}`)}(e,t)}function Fh(e,t){const n={};return Wu(e)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):or(e,(r,i)=>{const s=Mh(i,t.Au(r));s!=null&&(n[r]=s)}),{mapValue:{fields:n}}}function jh(e){return!(typeof e!="object"||e===null||e instanceof Array||e instanceof Date||e instanceof yt||e instanceof Nh||e instanceof Wn||e instanceof he||e instanceof jo)}function Lh(e,t,n){if(!jh(n)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(n)){const r=Mo(n);throw r==="an object"?t.gu(e+" a custom object"):t.gu(e+" "+r)}}function s0(e,t,n){if((t=Be(t))instanceof Oh)return t._internalPath;if(typeof t=="string")return a0(e,t);throw Gr("Field path arguments must be of type string or ",e,!1,void 0,n)}const o0=new RegExp("[~\\*/\\[\\]]");function a0(e,t,n){if(t.search(o0)>=0)throw Gr(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,e,!1,void 0,n);try{return new Oh(...t.split("."))._internalPath}catch{throw Gr(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,e,!1,void 0,n)}}function Gr(e,t,n,r,i){const s=r&&!r.isEmpty(),o=i!==void 0;let a=`Function ${t}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let l="";return(s||o)&&(l+=" (found",s&&(l+=` in field ${r}`),o&&(l+=` in document ${i}`),l+=")"),new D(w.INVALID_ARGUMENT,a+e+l)}function l0(e,t){return e.some(n=>n.isEqual(t))}/**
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
 */function c0(e,t,n){let r;return r=e?n&&(n.merge||n.mergeFields)?e.toFirestore(t,n):e.toFirestore(t):t,r}function u0(e,t){const n=Ph(e.firestore,kh),r=Y_(e),i=c0(e.converter,t);return h0(n,[i0(r0(e.firestore),"addDoc",r._key,i,e.converter!==null,{}).toMutation(r._key,ue.exists(!1))]).then(()=>r)}function h0(e,t){return function(r,i){const s=new Le;return r.asyncQueue.enqueueAndForget(async()=>M_(await G_(r),i,s)),s.promise}(Z_(e),t)}function d0(){return new $o("serverTimestamp")}(function(t,n=!0){(function(i){fn=i})(Bf),be(new de("firestore",(r,{instanceIdentifier:i,options:s})=>{const o=r.getProvider("app").getImmediate(),a=new kh(new Fg(r.getProvider("auth-internal")),new Bg(r.getProvider("app-check-internal")),function(c,u){if(!Object.prototype.hasOwnProperty.apply(c.options,["projectId"]))throw new D(w.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ur(c.options.projectId,u)}(o,i),o);return s=Object.assign({useFetchStreams:n},s),a._setSettings(s),a},"PUBLIC").setMultipleInstances(!0)),se(Oa,"4.2.0",t),se(Oa,"4.2.0","esm2017")})();const f0={apiKey:"AIzaSyCo0CCZO1dWl_VtzDKIM9YgeSRHuIV_ZI0",authDomain:"iserviceweb-101ba.firebaseapp.com",projectId:"iserviceweb-101ba",storageBucket:"iserviceweb-101ba.appspot.com",messagingSenderId:"430589400135",appId:"1:430589400135:web:ff7487b4fc2fbcb1180d62",measurementId:"G-NBQE7PCG7X"},$h=mc(f0);bp($h);const m0=J_($h),Qn={_origin:"https://api.emailjs.com"},p0=(e,t="https://api.emailjs.com")=>{Qn._userID=e,Qn._origin=t},Bh=(e,t,n)=>{if(!e)throw"The user ID is required. Visit https://dashboard.emailjs.com/admin/integration";if(!t)throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!n)throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates";return!0};class nl{constructor(t){this.status=t.status,this.text=t.responseText}}const Uh=(e,t,n={})=>new Promise((r,i)=>{const s=new XMLHttpRequest;s.addEventListener("load",({target:o})=>{const a=new nl(o);a.status===200||a.text==="OK"?r(a):i(a)}),s.addEventListener("error",({target:o})=>{i(new nl(o))}),s.open("POST",Qn._origin+e,!0),Object.keys(n).forEach(o=>{s.setRequestHeader(o,n[o])}),s.send(t)}),g0=(e,t,n,r)=>{const i=r||Qn._userID;return Bh(i,e,t),Uh("/api/v1.0/email/send",JSON.stringify({lib_version:"3.2.0",user_id:i,service_id:e,template_id:t,template_params:n}),{"Content-type":"application/json"})},y0=e=>{let t;if(typeof e=="string"?t=document.querySelector(e):t=e,!t||t.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of form";return t},_0=(e,t,n,r)=>{const i=r||Qn._userID,s=y0(n);Bh(i,e,t);const o=new FormData(s);return o.append("lib_version","3.2.0"),o.append("service_id",e),o.append("template_id",t),o.append("user_id",i),Uh("/api/v1.0/email/send-form",o)},v0={init:p0,send:g0,sendForm:_0};var w0=function(e){return{display:e?"flex":"none"}},E0="#4fa94d",T0={"aria-busy":!0,role:"status"},rl=globalThis&&globalThis.__assign||function(){return rl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},rl.apply(this,arguments)},il=globalThis&&globalThis.__assign||function(){return il=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},il.apply(this,arguments)},sl=globalThis&&globalThis.__assign||function(){return sl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},sl.apply(this,arguments)},ol=globalThis&&globalThis.__assign||function(){return ol=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},ol.apply(this,arguments)},al=globalThis&&globalThis.__assign||function(){return al=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},al.apply(this,arguments)},ll=globalThis&&globalThis.__assign||function(){return ll=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},ll.apply(this,arguments)},cl=globalThis&&globalThis.__assign||function(){return cl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},cl.apply(this,arguments)},zh={exports:{}},Q={};/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Et=typeof Symbol=="function"&&Symbol.for,Bo=Et?Symbol.for("react.element"):60103,Uo=Et?Symbol.for("react.portal"):60106,Ii=Et?Symbol.for("react.fragment"):60107,Ai=Et?Symbol.for("react.strict_mode"):60108,bi=Et?Symbol.for("react.profiler"):60114,xi=Et?Symbol.for("react.provider"):60109,Si=Et?Symbol.for("react.context"):60110,zo=Et?Symbol.for("react.async_mode"):60111,Ci=Et?Symbol.for("react.concurrent_mode"):60111,Ri=Et?Symbol.for("react.forward_ref"):60112,Pi=Et?Symbol.for("react.suspense"):60113,I0=Et?Symbol.for("react.suspense_list"):60120,ki=Et?Symbol.for("react.memo"):60115,Di=Et?Symbol.for("react.lazy"):60116,A0=Et?Symbol.for("react.block"):60121,b0=Et?Symbol.for("react.fundamental"):60117,x0=Et?Symbol.for("react.responder"):60118,S0=Et?Symbol.for("react.scope"):60119;function Kt(e){if(typeof e=="object"&&e!==null){var t=e.$$typeof;switch(t){case Bo:switch(e=e.type,e){case zo:case Ci:case Ii:case bi:case Ai:case Pi:return e;default:switch(e=e&&e.$$typeof,e){case Si:case Ri:case Di:case ki:case xi:return e;default:return t}}case Uo:return t}}}function qh(e){return Kt(e)===Ci}Q.AsyncMode=zo;Q.ConcurrentMode=Ci;Q.ContextConsumer=Si;Q.ContextProvider=xi;Q.Element=Bo;Q.ForwardRef=Ri;Q.Fragment=Ii;Q.Lazy=Di;Q.Memo=ki;Q.Portal=Uo;Q.Profiler=bi;Q.StrictMode=Ai;Q.Suspense=Pi;Q.isAsyncMode=function(e){return qh(e)||Kt(e)===zo};Q.isConcurrentMode=qh;Q.isContextConsumer=function(e){return Kt(e)===Si};Q.isContextProvider=function(e){return Kt(e)===xi};Q.isElement=function(e){return typeof e=="object"&&e!==null&&e.$$typeof===Bo};Q.isForwardRef=function(e){return Kt(e)===Ri};Q.isFragment=function(e){return Kt(e)===Ii};Q.isLazy=function(e){return Kt(e)===Di};Q.isMemo=function(e){return Kt(e)===ki};Q.isPortal=function(e){return Kt(e)===Uo};Q.isProfiler=function(e){return Kt(e)===bi};Q.isStrictMode=function(e){return Kt(e)===Ai};Q.isSuspense=function(e){return Kt(e)===Pi};Q.isValidElementType=function(e){return typeof e=="string"||typeof e=="function"||e===Ii||e===Ci||e===bi||e===Ai||e===Pi||e===I0||typeof e=="object"&&e!==null&&(e.$$typeof===Di||e.$$typeof===ki||e.$$typeof===xi||e.$$typeof===Si||e.$$typeof===Ri||e.$$typeof===b0||e.$$typeof===x0||e.$$typeof===S0||e.$$typeof===A0)};Q.typeOf=Kt;zh.exports=Q;var qo=zh.exports;function C0(e){function t(S,y,b,x,d){for(var z=0,E=0,tt=0,q=0,G,V,mt=0,Pt=0,H,kt=H=G=0,K=0,At=0,pn=0,bt=0,dr=b.length,gn=dr-1,Yt,N="",at="",Mi="",Fi="",pe;K<dr;){if(V=b.charCodeAt(K),K===gn&&E+q+tt+z!==0&&(E!==0&&(V=E===47?10:47),q=tt=z=0,dr++,gn++),E+q+tt+z===0){if(K===gn&&(0<At&&(N=N.replace(m,"")),0<N.trim().length)){switch(V){case 32:case 9:case 59:case 13:case 10:break;default:N+=b.charAt(K)}V=59}switch(V){case 123:for(N=N.trim(),G=N.charCodeAt(0),H=1,bt=++K;K<dr;){switch(V=b.charCodeAt(K)){case 123:H++;break;case 125:H--;break;case 47:switch(V=b.charCodeAt(K+1)){case 42:case 47:t:{for(kt=K+1;kt<gn;++kt)switch(b.charCodeAt(kt)){case 47:if(V===42&&b.charCodeAt(kt-1)===42&&K+2!==kt){K=kt+1;break t}break;case 10:if(V===47){K=kt+1;break t}}K=kt}}break;case 91:V++;case 40:V++;case 34:case 39:for(;K++<gn&&b.charCodeAt(K)!==V;);}if(H===0)break;K++}switch(H=b.substring(bt,K),G===0&&(G=(N=N.replace(h,"").trim()).charCodeAt(0)),G){case 64:switch(0<At&&(N=N.replace(m,"")),V=N.charCodeAt(1),V){case 100:case 109:case 115:case 45:At=y;break;default:At=Qt}if(H=t(y,At,H,V,d+1),bt=H.length,0<ft&&(At=n(Qt,N,pn),pe=a(3,H,At,y,lt,ot,bt,V,d,x),N=At.join(""),pe!==void 0&&(bt=(H=pe.trim()).length)===0&&(V=0,H="")),0<bt)switch(V){case 115:N=N.replace(et,o);case 100:case 109:case 45:H=N+"{"+H+"}";break;case 107:N=N.replace(C,"$1 $2"),H=N+"{"+H+"}",H=j===1||j===2&&s("@"+H,3)?"@-webkit-"+H+"@"+H:"@"+H;break;default:H=N+H,x===112&&(H=(at+=H,""))}else H="";break;default:H=t(y,n(y,N,pn),H,x,d+1)}Mi+=H,H=pn=At=kt=G=0,N="",V=b.charCodeAt(++K);break;case 125:case 59:if(N=(0<At?N.replace(m,""):N).trim(),1<(bt=N.length))switch(kt===0&&(G=N.charCodeAt(0),G===45||96<G&&123>G)&&(bt=(N=N.replace(" ",":")).length),0<ft&&(pe=a(1,N,y,S,lt,ot,at.length,x,d,x))!==void 0&&(bt=(N=pe.trim()).length)===0&&(N="\0\0"),G=N.charCodeAt(0),V=N.charCodeAt(1),G){case 0:break;case 64:if(V===105||V===99){Fi+=N+b.charAt(K);break}default:N.charCodeAt(bt-1)!==58&&(at+=i(N,G,V,N.charCodeAt(2)))}pn=At=kt=G=0,N="",V=b.charCodeAt(++K)}}switch(V){case 13:case 10:E===47?E=0:1+G===0&&x!==107&&0<N.length&&(At=1,N+="\0"),0<ft*Bt&&a(0,N,y,S,lt,ot,at.length,x,d,x),ot=1,lt++;break;case 59:case 125:if(E+q+tt+z===0){ot++;break}default:switch(ot++,Yt=b.charAt(K),V){case 9:case 32:if(q+z+E===0)switch(mt){case 44:case 58:case 9:case 32:Yt="";break;default:V!==32&&(Yt=" ")}break;case 0:Yt="\\0";break;case 12:Yt="\\f";break;case 11:Yt="\\v";break;case 38:q+E+z===0&&(At=pn=1,Yt="\f"+Yt);break;case 108:if(q+E+z+jt===0&&0<kt)switch(K-kt){case 2:mt===112&&b.charCodeAt(K-3)===58&&(jt=mt);case 8:Pt===111&&(jt=Pt)}break;case 58:q+E+z===0&&(kt=K);break;case 44:E+tt+q+z===0&&(At=1,Yt+="\r");break;case 34:case 39:E===0&&(q=q===V?0:q===0?V:q);break;case 91:q+E+tt===0&&z++;break;case 93:q+E+tt===0&&z--;break;case 41:q+E+z===0&&tt--;break;case 40:if(q+E+z===0){if(G===0)switch(2*mt+3*Pt){case 533:break;default:G=1}tt++}break;case 64:E+tt+q+z+kt+H===0&&(H=1);break;case 42:case 47:if(!(0<q+z+tt))switch(E){case 0:switch(2*V+3*b.charCodeAt(K+1)){case 235:E=47;break;case 220:bt=K,E=42}break;case 42:V===47&&mt===42&&bt+2!==K&&(b.charCodeAt(bt+2)===33&&(at+=b.substring(bt,K+1)),Yt="",E=0)}}E===0&&(N+=Yt)}Pt=mt,mt=V,K++}if(bt=at.length,0<bt){if(At=y,0<ft&&(pe=a(2,at,At,S,lt,ot,bt,x,d,x),pe!==void 0&&(at=pe).length===0))return Fi+at+Mi;if(at=At.join(",")+"{"+at+"}",j*jt!==0){switch(j!==2||s(at,2)||(jt=0),jt){case 111:at=at.replace(M,":-moz-$1")+at;break;case 112:at=at.replace(k,"::-webkit-input-$1")+at.replace(k,"::-moz-$1")+at.replace(k,":-ms-input-$1")+at}jt=0}}return Fi+at+Mi}function n(S,y,b){var x=y.trim().split(g);y=x;var d=x.length,z=S.length;switch(z){case 0:case 1:var E=0;for(S=z===0?"":S[0]+" ";E<d;++E)y[E]=r(S,y[E],b).trim();break;default:var tt=E=0;for(y=[];E<d;++E)for(var q=0;q<z;++q)y[tt++]=r(S[q]+" ",x[E],b).trim()}return y}function r(S,y,b){var x=y.charCodeAt(0);switch(33>x&&(x=(y=y.trim()).charCodeAt(0)),x){case 38:return y.replace(P,"$1"+S.trim());case 58:return S.trim()+y.replace(P,"$1"+S.trim());default:if(0<1*b&&0<y.indexOf("\f"))return y.replace(P,(S.charCodeAt(0)===58?"":"$1")+S.trim())}return S+y}function i(S,y,b,x){var d=S+";",z=2*y+3*b+4*x;if(z===944){S=d.indexOf(":",9)+1;var E=d.substring(S,d.length-1).trim();return E=d.substring(0,S).trim()+E+";",j===1||j===2&&s(E,1)?"-webkit-"+E+E:E}if(j===0||j===2&&!s(d,1))return d;switch(z){case 1015:return d.charCodeAt(10)===97?"-webkit-"+d+d:d;case 951:return d.charCodeAt(3)===116?"-webkit-"+d+d:d;case 963:return d.charCodeAt(5)===110?"-webkit-"+d+d:d;case 1009:if(d.charCodeAt(4)!==100)break;case 969:case 942:return"-webkit-"+d+d;case 978:return"-webkit-"+d+"-moz-"+d+d;case 1019:case 983:return"-webkit-"+d+"-moz-"+d+"-ms-"+d+d;case 883:if(d.charCodeAt(8)===45)return"-webkit-"+d+d;if(0<d.indexOf("image-set(",11))return d.replace(It,"$1-webkit-$2")+d;break;case 932:if(d.charCodeAt(4)===45)switch(d.charCodeAt(5)){case 103:return"-webkit-box-"+d.replace("-grow","")+"-webkit-"+d+"-ms-"+d.replace("grow","positive")+d;case 115:return"-webkit-"+d+"-ms-"+d.replace("shrink","negative")+d;case 98:return"-webkit-"+d+"-ms-"+d.replace("basis","preferred-size")+d}return"-webkit-"+d+"-ms-"+d+d;case 964:return"-webkit-"+d+"-ms-flex-"+d+d;case 1023:if(d.charCodeAt(8)!==99)break;return E=d.substring(d.indexOf(":",15)).replace("flex-","").replace("space-between","justify"),"-webkit-box-pack"+E+"-webkit-"+d+"-ms-flex-pack"+E+d;case 1005:return v.test(d)?d.replace(p,":-webkit-")+d.replace(p,":-moz-")+d:d;case 1e3:switch(E=d.substring(13).trim(),y=E.indexOf("-")+1,E.charCodeAt(0)+E.charCodeAt(y)){case 226:E=d.replace(U,"tb");break;case 232:E=d.replace(U,"tb-rl");break;case 220:E=d.replace(U,"lr");break;default:return d}return"-webkit-"+d+"-ms-"+E+d;case 1017:if(d.indexOf("sticky",9)===-1)break;case 975:switch(y=(d=S).length-10,E=(d.charCodeAt(y)===33?d.substring(0,y):d).substring(S.indexOf(":",7)+1).trim(),z=E.charCodeAt(0)+(E.charCodeAt(7)|0)){case 203:if(111>E.charCodeAt(8))break;case 115:d=d.replace(E,"-webkit-"+E)+";"+d;break;case 207:case 102:d=d.replace(E,"-webkit-"+(102<z?"inline-":"")+"box")+";"+d.replace(E,"-webkit-"+E)+";"+d.replace(E,"-ms-"+E+"box")+";"+d}return d+";";case 938:if(d.charCodeAt(5)===45)switch(d.charCodeAt(6)){case 105:return E=d.replace("-items",""),"-webkit-"+d+"-webkit-box-"+E+"-ms-flex-"+E+d;case 115:return"-webkit-"+d+"-ms-flex-item-"+d.replace(ht,"")+d;default:return"-webkit-"+d+"-ms-flex-line-pack"+d.replace("align-content","").replace(ht,"")+d}break;case 973:case 989:if(d.charCodeAt(3)!==45||d.charCodeAt(4)===122)break;case 931:case 953:if(dt.test(S)===!0)return(E=S.substring(S.indexOf(":")+1)).charCodeAt(0)===115?i(S.replace("stretch","fill-available"),y,b,x).replace(":fill-available",":stretch"):d.replace(E,"-webkit-"+E)+d.replace(E,"-moz-"+E.replace("fill-",""))+d;break;case 962:if(d="-webkit-"+d+(d.charCodeAt(5)===102?"-ms-"+d:"")+d,b+x===211&&d.charCodeAt(13)===105&&0<d.indexOf("transform",10))return d.substring(0,d.indexOf(";",27)+1).replace(I,"$1-webkit-$2")+d}return d}function s(S,y){var b=S.indexOf(y===1?":":"{"),x=S.substring(0,y!==3?b:10);return b=S.substring(b+1,S.length-1),ee(y!==2?x:x.replace(st,"$1"),b,y)}function o(S,y){var b=i(y,y.charCodeAt(0),y.charCodeAt(1),y.charCodeAt(2));return b!==y+";"?b.replace(Tt," or ($1)").substring(4):"("+y+")"}function a(S,y,b,x,d,z,E,tt,q,G){for(var V=0,mt=y,Pt;V<ft;++V)switch(Pt=ct[V].call(u,S,mt,b,x,d,z,E,tt,q,G)){case void 0:case!1:case!0:case null:break;default:mt=Pt}if(mt!==y)return mt}function l(S){switch(S){case void 0:case null:ft=ct.length=0;break;default:if(typeof S=="function")ct[ft++]=S;else if(typeof S=="object")for(var y=0,b=S.length;y<b;++y)l(S[y]);else Bt=!!S|0}return l}function c(S){return S=S.prefix,S!==void 0&&(ee=null,S?typeof S!="function"?j=1:(j=2,ee=S):j=0),c}function u(S,y){var b=S;if(33>b.charCodeAt(0)&&(b=b.trim()),Ut=b,b=[Ut],0<ft){var x=a(-1,y,b,b,lt,ot,0,0,0,0);x!==void 0&&typeof x=="string"&&(y=x)}var d=t(Qt,b,y,0,0);return 0<ft&&(x=a(-2,d,b,b,lt,ot,d.length,0,0,0),x!==void 0&&(d=x)),Ut="",jt=0,ot=lt=1,d}var h=/^\0+/g,m=/[\0\r\f]/g,p=/: */g,v=/zoo|gra/,I=/([,: ])(transform)/g,g=/,\r+?/g,P=/([\t\r\n ])*\f?&/g,C=/@(k\w+)\s*(\S*)\s*/,k=/::(place)/g,M=/:(read-only)/g,U=/[svh]\w+-[tblr]{2}/,et=/\(\s*(.*)\s*\)/g,Tt=/([\s\S]*?);/g,ht=/-self|flex-/g,st=/[^]*?(:[rp][el]a[\w-]+)[^]*/,dt=/stretch|:\s*\w+\-(?:conte|avail)/,It=/([^-])(image-set\()/,ot=1,lt=1,jt=0,j=1,Qt=[],ct=[],ft=0,ee=null,Bt=0,Ut="";return u.use=l,u.set=c,e!==void 0&&c(e),u}var R0={animationIterationCount:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function P0(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}var k0=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,ul=P0(function(e){return k0.test(e)||e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)<91}),Ho=qo,D0={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},O0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},N0={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Hh={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Go={};Go[Ho.ForwardRef]=N0;Go[Ho.Memo]=Hh;function hl(e){return Ho.isMemo(e)?Hh:Go[e.$$typeof]||D0}var V0=Object.defineProperty,M0=Object.getOwnPropertyNames,dl=Object.getOwnPropertySymbols,F0=Object.getOwnPropertyDescriptor,j0=Object.getPrototypeOf,fl=Object.prototype;function Gh(e,t,n){if(typeof t!="string"){if(fl){var r=j0(t);r&&r!==fl&&Gh(e,r,n)}var i=M0(t);dl&&(i=i.concat(dl(t)));for(var s=hl(e),o=hl(t),a=0;a<i.length;++a){var l=i[a];if(!O0[l]&&!(n&&n[l])&&!(o&&o[l])&&!(s&&s[l])){var c=F0(t,l);try{V0(e,l,c)}catch{}}}}return e}var L0=Gh;const $0=cd(L0);function ce(){return(ce=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var ml=function(e,t){for(var n=[e[0]],r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n},js=function(e){return e!==null&&typeof e=="object"&&(e.toString?e.toString():Object.prototype.toString.call(e))==="[object Object]"&&!qo.typeOf(e)},Kr=Object.freeze([]),Ae=Object.freeze({});function Yn(e){return typeof e=="function"}function pl(e){return e.displayName||e.name||"Component"}function Ko(e){return e&&typeof e.styledComponentId=="string"}var cn=typeof process<"u"&&process.env!==void 0&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||"data-styled",Wo=typeof window<"u"&&"HTMLElement"in window,B0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&process.env!==void 0&&({}.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&{}.REACT_APP_SC_DISABLE_SPEEDY!==""?{}.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&{}.REACT_APP_SC_DISABLE_SPEEDY:{}.SC_DISABLE_SPEEDY!==void 0&&{}.SC_DISABLE_SPEEDY!==""&&{}.SC_DISABLE_SPEEDY!=="false"&&{}.SC_DISABLE_SPEEDY));function ur(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];throw new Error("An error occurred. See https://git.io/JUIaE#"+e+" for more information."+(n.length>0?" Args: "+n.join(", "):""))}var U0=function(){function e(n){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=n}var t=e.prototype;return t.indexOfGroup=function(n){for(var r=0,i=0;i<n;i++)r+=this.groupSizes[i];return r},t.insertRules=function(n,r){if(n>=this.groupSizes.length){for(var i=this.groupSizes,s=i.length,o=s;n>=o;)(o<<=1)<0&&ur(16,""+n);this.groupSizes=new Uint32Array(o),this.groupSizes.set(i),this.length=o;for(var a=s;a<o;a++)this.groupSizes[a]=0}for(var l=this.indexOfGroup(n+1),c=0,u=r.length;c<u;c++)this.tag.insertRule(l,r[c])&&(this.groupSizes[n]++,l++)},t.clearGroup=function(n){if(n<this.length){var r=this.groupSizes[n],i=this.indexOfGroup(n),s=i+r;this.groupSizes[n]=0;for(var o=i;o<s;o++)this.tag.deleteRule(i)}},t.getGroup=function(n){var r="";if(n>=this.length||this.groupSizes[n]===0)return r;for(var i=this.groupSizes[n],s=this.indexOfGroup(n),o=s+i,a=s;a<o;a++)r+=this.tag.getRule(a)+`/*!sc*/
`;return r},e}(),xr=new Map,Wr=new Map,kn=1,Tr=function(e){if(xr.has(e))return xr.get(e);for(;Wr.has(kn);)kn++;var t=kn++;return xr.set(e,t),Wr.set(t,e),t},z0=function(e){return Wr.get(e)},q0=function(e,t){t>=kn&&(kn=t+1),xr.set(e,t),Wr.set(t,e)},H0="style["+cn+'][data-styled-version="5.3.11"]',G0=new RegExp("^"+cn+'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'),K0=function(e,t,n){for(var r,i=n.split(","),s=0,o=i.length;s<o;s++)(r=i[s])&&e.registerName(t,r)},W0=function(e,t){for(var n=(t.textContent||"").split(`/*!sc*/
`),r=[],i=0,s=n.length;i<s;i++){var o=n[i].trim();if(o){var a=o.match(G0);if(a){var l=0|parseInt(a[1],10),c=a[2];l!==0&&(q0(c,l),K0(e,c,a[3]),e.getTag().insertRules(l,r)),r.length=0}else r.push(o)}}},Q0=function(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null},Kh=function(e){var t=document.head,n=e||t,r=document.createElement("style"),i=function(a){for(var l=a.childNodes,c=l.length;c>=0;c--){var u=l[c];if(u&&u.nodeType===1&&u.hasAttribute(cn))return u}}(n),s=i!==void 0?i.nextSibling:null;r.setAttribute(cn,"active"),r.setAttribute("data-styled-version","5.3.11");var o=Q0();return o&&r.setAttribute("nonce",o),n.insertBefore(r,s),r},Y0=function(){function e(n){var r=this.element=Kh(n);r.appendChild(document.createTextNode("")),this.sheet=function(i){if(i.sheet)return i.sheet;for(var s=document.styleSheets,o=0,a=s.length;o<a;o++){var l=s[o];if(l.ownerNode===i)return l}ur(17)}(r),this.length=0}var t=e.prototype;return t.insertRule=function(n,r){try{return this.sheet.insertRule(r,n),this.length++,!0}catch{return!1}},t.deleteRule=function(n){this.sheet.deleteRule(n),this.length--},t.getRule=function(n){var r=this.sheet.cssRules[n];return r!==void 0&&typeof r.cssText=="string"?r.cssText:""},e}(),X0=function(){function e(n){var r=this.element=Kh(n);this.nodes=r.childNodes,this.length=0}var t=e.prototype;return t.insertRule=function(n,r){if(n<=this.length&&n>=0){var i=document.createTextNode(r),s=this.nodes[n];return this.element.insertBefore(i,s||null),this.length++,!0}return!1},t.deleteRule=function(n){this.element.removeChild(this.nodes[n]),this.length--},t.getRule=function(n){return n<this.length?this.nodes[n].textContent:""},e}(),J0=function(){function e(n){this.rules=[],this.length=0}var t=e.prototype;return t.insertRule=function(n,r){return n<=this.length&&(this.rules.splice(n,0,r),this.length++,!0)},t.deleteRule=function(n){this.rules.splice(n,1),this.length--},t.getRule=function(n){return n<this.length?this.rules[n]:""},e}(),gl=Wo,Z0={isServer:!Wo,useCSSOMInjection:!B0},Wh=function(){function e(n,r,i){n===void 0&&(n=Ae),r===void 0&&(r={}),this.options=ce({},Z0,{},n),this.gs=r,this.names=new Map(i),this.server=!!n.isServer,!this.server&&Wo&&gl&&(gl=!1,function(s){for(var o=document.querySelectorAll(H0),a=0,l=o.length;a<l;a++){var c=o[a];c&&c.getAttribute(cn)!=="active"&&(W0(s,c),c.parentNode&&c.parentNode.removeChild(c))}}(this))}e.registerId=function(n){return Tr(n)};var t=e.prototype;return t.reconstructWithOptions=function(n,r){return r===void 0&&(r=!0),new e(ce({},this.options,{},n),this.gs,r&&this.names||void 0)},t.allocateGSInstance=function(n){return this.gs[n]=(this.gs[n]||0)+1},t.getTag=function(){return this.tag||(this.tag=(i=(r=this.options).isServer,s=r.useCSSOMInjection,o=r.target,n=i?new J0(o):s?new Y0(o):new X0(o),new U0(n)));var n,r,i,s,o},t.hasNameForId=function(n,r){return this.names.has(n)&&this.names.get(n).has(r)},t.registerName=function(n,r){if(Tr(n),this.names.has(n))this.names.get(n).add(r);else{var i=new Set;i.add(r),this.names.set(n,i)}},t.insertRules=function(n,r,i){this.registerName(n,r),this.getTag().insertRules(Tr(n),i)},t.clearNames=function(n){this.names.has(n)&&this.names.get(n).clear()},t.clearRules=function(n){this.getTag().clearGroup(Tr(n)),this.clearNames(n)},t.clearTag=function(){this.tag=void 0},t.toString=function(){return function(n){for(var r=n.getTag(),i=r.length,s="",o=0;o<i;o++){var a=z0(o);if(a!==void 0){var l=n.names.get(a),c=r.getGroup(o);if(l&&c&&l.size){var u=cn+".g"+o+'[id="'+a+'"]',h="";l!==void 0&&l.forEach(function(m){m.length>0&&(h+=m+",")}),s+=""+c+u+'{content:"'+h+`"}/*!sc*/
`}}}return s}(this)},e}(),tv=/(a)(d)/gi,yl=function(e){return String.fromCharCode(e+(e>25?39:97))};function Ls(e){var t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=yl(t%52)+n;return(yl(t%52)+n).replace(tv,"$1-$2")}var Ze=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},Qh=function(e){return Ze(5381,e)};function ev(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(Yn(n)&&!Ko(n))return!1}return!0}var nv=Qh("5.3.11"),rv=function(){function e(t,n,r){this.rules=t,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&ev(t),this.componentId=n,this.baseHash=Ze(nv,n),this.baseStyle=r,Wh.registerId(n)}return e.prototype.generateAndInjectStyles=function(t,n,r){var i=this.componentId,s=[];if(this.baseStyle&&s.push(this.baseStyle.generateAndInjectStyles(t,n,r)),this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(i,this.staticRulesId))s.push(this.staticRulesId);else{var o=un(this.rules,t,n,r).join(""),a=Ls(Ze(this.baseHash,o)>>>0);if(!n.hasNameForId(i,a)){var l=r(o,"."+a,void 0,i);n.insertRules(i,a,l)}s.push(a),this.staticRulesId=a}else{for(var c=this.rules.length,u=Ze(this.baseHash,r.hash),h="",m=0;m<c;m++){var p=this.rules[m];if(typeof p=="string")h+=p;else if(p){var v=un(p,t,n,r),I=Array.isArray(v)?v.join(""):v;u=Ze(u,I+m),h+=I}}if(h){var g=Ls(u>>>0);if(!n.hasNameForId(i,g)){var P=r(h,"."+g,void 0,i);n.insertRules(i,g,P)}s.push(g)}}return s.join(" ")},e}(),iv=/^\s*\/\/.*$/gm,sv=[":","[",".","#"];function ov(e){var t,n,r,i,s=e===void 0?Ae:e,o=s.options,a=o===void 0?Ae:o,l=s.plugins,c=l===void 0?Kr:l,u=new C0(a),h=[],m=function(I){function g(P){if(P)try{I(P+"}")}catch{}}return function(P,C,k,M,U,et,Tt,ht,st,dt){switch(P){case 1:if(st===0&&C.charCodeAt(0)===64)return I(C+";"),"";break;case 2:if(ht===0)return C+"/*|*/";break;case 3:switch(ht){case 102:case 112:return I(k[0]+C),"";default:return C+(dt===0?"/*|*/":"")}case-2:C.split("/*|*/}").forEach(g)}}}(function(I){h.push(I)}),p=function(I,g,P){return g===0&&sv.indexOf(P[n.length])!==-1||P.match(i)?I:"."+t};function v(I,g,P,C){C===void 0&&(C="&");var k=I.replace(iv,""),M=g&&P?P+" "+g+" { "+k+" }":k;return t=C,n=g,r=new RegExp("\\"+n+"\\b","g"),i=new RegExp("(\\"+n+"\\b){2,}"),u(P||!g?"":g,M)}return u.use([].concat(c,[function(I,g,P){I===2&&P.length&&P[0].lastIndexOf(n)>0&&(P[0]=P[0].replace(r,p))},m,function(I){if(I===-2){var g=h;return h=[],g}}])),v.hash=c.length?c.reduce(function(I,g){return g.name||ur(15),Ze(I,g.name)},5381).toString():"",v}var Yh=Y.createContext();Yh.Consumer;var Xh=Y.createContext(),av=(Xh.Consumer,new Wh),$s=ov();function lv(){return T.useContext(Yh)||av}function cv(){return T.useContext(Xh)||$s}var Jh=function(){function e(t,n){var r=this;this.inject=function(i,s){s===void 0&&(s=$s);var o=r.name+s.hash;i.hasNameForId(r.id,o)||i.insertRules(r.id,o,s(r.rules,o,"@keyframes"))},this.toString=function(){return ur(12,String(r.name))},this.name=t,this.id="sc-keyframes-"+t,this.rules=n}return e.prototype.getName=function(t){return t===void 0&&(t=$s),this.name+t.hash},e}(),uv=/([A-Z])/,hv=/([A-Z])/g,dv=/^ms-/,fv=function(e){return"-"+e.toLowerCase()};function _l(e){return uv.test(e)?e.replace(hv,fv).replace(dv,"-ms-"):e}var vl=function(e){return e==null||e===!1||e===""};function un(e,t,n,r){if(Array.isArray(e)){for(var i,s=[],o=0,a=e.length;o<a;o+=1)(i=un(e[o],t,n,r))!==""&&(Array.isArray(i)?s.push.apply(s,i):s.push(i));return s}if(vl(e))return"";if(Ko(e))return"."+e.styledComponentId;if(Yn(e)){if(typeof(c=e)!="function"||c.prototype&&c.prototype.isReactComponent||!t)return e;var l=e(t);return un(l,t,n,r)}var c;return e instanceof Jh?n?(e.inject(n,r),e.getName(r)):e:js(e)?function u(h,m){var p,v,I=[];for(var g in h)h.hasOwnProperty(g)&&!vl(h[g])&&(Array.isArray(h[g])&&h[g].isCss||Yn(h[g])?I.push(_l(g)+":",h[g],";"):js(h[g])?I.push.apply(I,u(h[g],g)):I.push(_l(g)+": "+(p=g,(v=h[g])==null||typeof v=="boolean"||v===""?"":typeof v!="number"||v===0||p in R0||p.startsWith("--")?String(v).trim():v+"px")+";"));return m?[m+" {"].concat(I,["}"]):I}(e):e.toString()}var wl=function(e){return Array.isArray(e)&&(e.isCss=!0),e};function Zh(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];return Yn(e)||js(e)?wl(un(ml(Kr,[e].concat(n)))):n.length===0&&e.length===1&&typeof e[0]=="string"?e:wl(un(ml(e,n)))}var mv=function(e,t,n){return n===void 0&&(n=Ae),e.theme!==n.theme&&e.theme||t||n.theme},pv=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,gv=/(^-|-$)/g;function os(e){return e.replace(pv,"-").replace(gv,"")}var td=function(e){return Ls(Qh(e)>>>0)};function Ir(e){return typeof e=="string"&&!0}var Bs=function(e){return typeof e=="function"||typeof e=="object"&&e!==null&&!Array.isArray(e)},yv=function(e){return e!=="__proto__"&&e!=="constructor"&&e!=="prototype"};function _v(e,t,n){var r=e[n];Bs(t)&&Bs(r)?ed(r,t):e[n]=t}function ed(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];for(var i=0,s=n;i<s.length;i++){var o=s[i];if(Bs(o))for(var a in o)yv(a)&&_v(e,o[a],a)}return e}var nd=Y.createContext();nd.Consumer;var as={};function rd(e,t,n){var r=Ko(e),i=!Ir(e),s=t.attrs,o=s===void 0?Kr:s,a=t.componentId,l=a===void 0?function(C,k){var M=typeof C!="string"?"sc":os(C);as[M]=(as[M]||0)+1;var U=M+"-"+td("5.3.11"+M+as[M]);return k?k+"-"+U:U}(t.displayName,t.parentComponentId):a,c=t.displayName,u=c===void 0?function(C){return Ir(C)?"styled."+C:"Styled("+pl(C)+")"}(e):c,h=t.displayName&&t.componentId?os(t.displayName)+"-"+t.componentId:t.componentId||l,m=r&&e.attrs?Array.prototype.concat(e.attrs,o).filter(Boolean):o,p=t.shouldForwardProp;r&&e.shouldForwardProp&&(p=t.shouldForwardProp?function(C,k,M){return e.shouldForwardProp(C,k,M)&&t.shouldForwardProp(C,k,M)}:e.shouldForwardProp);var v,I=new rv(n,h,r?e.componentStyle:void 0),g=I.isStatic&&o.length===0,P=function(C,k){return function(M,U,et,Tt){var ht=M.attrs,st=M.componentStyle,dt=M.defaultProps,It=M.foldedComponentIds,ot=M.shouldForwardProp,lt=M.styledComponentId,jt=M.target,j=function(x,d,z){x===void 0&&(x=Ae);var E=ce({},d,{theme:x}),tt={};return z.forEach(function(q){var G,V,mt,Pt=q;for(G in Yn(Pt)&&(Pt=Pt(E)),Pt)E[G]=tt[G]=G==="className"?(V=tt[G],mt=Pt[G],V&&mt?V+" "+mt:V||mt):Pt[G]}),[E,tt]}(mv(U,T.useContext(nd),dt)||Ae,U,ht),Qt=j[0],ct=j[1],ft=function(x,d,z,E){var tt=lv(),q=cv(),G=d?x.generateAndInjectStyles(Ae,tt,q):x.generateAndInjectStyles(z,tt,q);return G}(st,Tt,Qt),ee=et,Bt=ct.$as||U.$as||ct.as||U.as||jt,Ut=Ir(Bt),S=ct!==U?ce({},U,{},ct):U,y={};for(var b in S)b[0]!=="$"&&b!=="as"&&(b==="forwardedAs"?y.as=S[b]:(ot?ot(b,ul,Bt):!Ut||ul(b))&&(y[b]=S[b]));return U.style&&ct.style!==U.style&&(y.style=ce({},U.style,{},ct.style)),y.className=Array.prototype.concat(It,lt,ft!==lt?ft:null,U.className,ct.className).filter(Boolean).join(" "),y.ref=ee,T.createElement(Bt,y)}(v,C,k,g)};return P.displayName=u,(v=Y.forwardRef(P)).attrs=m,v.componentStyle=I,v.displayName=u,v.shouldForwardProp=p,v.foldedComponentIds=r?Array.prototype.concat(e.foldedComponentIds,e.styledComponentId):Kr,v.styledComponentId=h,v.target=r?e.target:e,v.withComponent=function(C){var k=t.componentId,M=function(et,Tt){if(et==null)return{};var ht,st,dt={},It=Object.keys(et);for(st=0;st<It.length;st++)ht=It[st],Tt.indexOf(ht)>=0||(dt[ht]=et[ht]);return dt}(t,["componentId"]),U=k&&k+"-"+(Ir(C)?C:os(pl(C)));return rd(C,ce({},M,{attrs:m,componentId:U}),n)},Object.defineProperty(v,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(C){this._foldedDefaultProps=r?ed({},e.defaultProps,C):C}}),Object.defineProperty(v,"toString",{value:function(){return"."+v.styledComponentId}}),i&&$0(v,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0,withComponent:!0}),v}var Us=function(e){return function t(n,r,i){if(i===void 0&&(i=Ae),!qo.isValidElementType(r))return ur(1,String(r));var s=function(){return n(r,i,Zh.apply(void 0,arguments))};return s.withConfig=function(o){return t(n,r,ce({},i,{},o))},s.attrs=function(o){return t(n,r,ce({},i,{attrs:Array.prototype.concat(i.attrs,o).filter(Boolean)}))},s}(rd,e)};["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","textPath","tspan"].forEach(function(e){Us[e]=Us(e)});function Qo(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];var i=Zh.apply(void 0,[e].concat(n)).join(""),s=td(i);return new Jh(s,i)}const hr=Us;var id=globalThis&&globalThis.__makeTemplateObject||function(e,t){return Object.defineProperty?Object.defineProperty(e,"raw",{value:t}):e.raw=t,e},Xt=242.776657104492,vv=1.6,wv=Qo(El||(El=id([`
  12.5% {
    stroke-dasharray: `,"px, ",`px;
    stroke-dashoffset: -`,`px;
  }
  43.75% {
    stroke-dasharray: `,"px, ",`px;
    stroke-dashoffset: -`,`px;
  }
  100% {
    stroke-dasharray: `,"px, ",`px;
    stroke-dashoffset: -`,`px;
  }
`],[`
  12.5% {
    stroke-dasharray: `,"px, ",`px;
    stroke-dashoffset: -`,`px;
  }
  43.75% {
    stroke-dasharray: `,"px, ",`px;
    stroke-dashoffset: -`,`px;
  }
  100% {
    stroke-dasharray: `,"px, ",`px;
    stroke-dashoffset: -`,`px;
  }
`])),Xt*.14,Xt,Xt*.11,Xt*.35,Xt,Xt*.35,Xt*.01,Xt,Xt*.99);hr.path(Tl||(Tl=id([`
  stroke-dasharray: `,"px, ",`;
  stroke-dashoffset: 0;
  animation: `," ",`s linear infinite;
`],[`
  stroke-dasharray: `,"px, ",`;
  stroke-dashoffset: 0;
  animation: `," ",`s linear infinite;
`])),Xt*.01,Xt,wv,vv);var El,Tl,Il=globalThis&&globalThis.__assign||function(){return Il=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Il.apply(this,arguments)},Al=globalThis&&globalThis.__assign||function(){return Al=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Al.apply(this,arguments)},bl=globalThis&&globalThis.__assign||function(){return bl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},bl.apply(this,arguments)},xl=globalThis&&globalThis.__assign||function(){return xl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},xl.apply(this,arguments)},Sl=globalThis&&globalThis.__assign||function(){return Sl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Sl.apply(this,arguments)},Dn=globalThis&&globalThis.__assign||function(){return Dn=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Dn.apply(this,arguments)},Ev=function(e){var t=e.height,n=t===void 0?80:t,r=e.width,i=r===void 0?80:r,s=e.radius,o=s===void 0?6:s,a=e.color,l=a===void 0?E0:a,c=e.ariaLabel,u=c===void 0?"rings-loading":c,h=e.wrapperStyle,m=e.wrapperClass,p=e.visible,v=p===void 0?!0:p;return Y.createElement("div",Dn({style:Dn(Dn({},w0(v)),h),className:m,"data-testid":"rings-loading","aria-label":u},T0),Y.createElement("svg",{width:i,height:n,viewBox:"0 0 45 45",xmlns:"http://www.w3.org/2000/svg",stroke:l,"data-testid":"rings-svg"},Y.createElement("g",{fill:"none",fillRule:"evenodd",transform:"translate(1 1)",strokeWidth:"2"},Y.createElement("circle",{cx:"22",cy:"22",r:o,strokeOpacity:"0"},Y.createElement("animate",{attributeName:"r",begin:"1.5s",dur:"3s",values:"6;22",calcMode:"linear",repeatCount:"indefinite"}),Y.createElement("animate",{attributeName:"stroke-opacity",begin:"1.5s",dur:"3s",values:"1;0",calcMode:"linear",repeatCount:"indefinite"}),Y.createElement("animate",{attributeName:"stroke-width",begin:"1.5s",dur:"3s",values:"2;0",calcMode:"linear",repeatCount:"indefinite"})),Y.createElement("circle",{cx:"22",cy:"22",r:o,strokeOpacity:"0"},Y.createElement("animate",{attributeName:"r",begin:"3s",dur:"3s",values:"6;22",calcMode:"linear",repeatCount:"indefinite"}),Y.createElement("animate",{attributeName:"strokeOpacity",begin:"3s",dur:"3s",values:"1;0",calcMode:"linear",repeatCount:"indefinite"}),Y.createElement("animate",{attributeName:"strokeWidth",begin:"3s",dur:"3s",values:"2;0",calcMode:"linear",repeatCount:"indefinite"})),Y.createElement("circle",{cx:"22",cy:"22",r:Number(o)+2},Y.createElement("animate",{attributeName:"r",begin:"0s",dur:"1.5s",values:"6;1;2;3;4;5;6",calcMode:"linear",repeatCount:"indefinite"})))))},Cl=globalThis&&globalThis.__assign||function(){return Cl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Cl.apply(this,arguments)},Tv=function(t,n){return function(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};if(typeof r[t]<"u")return r[t];if(t&&t.indexOf(".")>0){for(var i=t.split("."),s=i.length,o=r[i[0]],a=1;o!=null&&a<s;)o=o[i[a]],a+=1;if(typeof o<"u")return o}return n}},Yo=globalThis&&globalThis.__makeTemplateObject||function(e,t){return Object.defineProperty?Object.defineProperty(e,"raw",{value:t}):e.raw=t,e},Rl=globalThis&&globalThis.__assign||function(){return Rl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Rl.apply(this,arguments)},Iv=Qo(Pl||(Pl=Yo([`
 to {
    transform: rotate(360deg);
  }
`],[`
 to {
    transform: rotate(360deg);
  }
`])));hr.svg(kl||(kl=Yo([`
  animation: `,` 0.75s steps(12, end) infinite;
  animation-duration: `,`s;
`],[`
  animation: `,` 0.75s steps(12, end) infinite;
  animation-duration: `,`s;
`])),Iv,Tv("speed","0.75"));hr.polyline(Dl||(Dl=Yo([`
  stroke-width: `,`px;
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
`],[`
  stroke-width: `,`px;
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
`])),function(e){return e.width});var Pl,kl,Dl,Ol=globalThis&&globalThis.__assign||function(){return Ol=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Ol.apply(this,arguments)},Nl=globalThis&&globalThis.__assign||function(){return Nl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Nl.apply(this,arguments)},Vl=globalThis&&globalThis.__assign||function(){return Vl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Vl.apply(this,arguments)},Xo=globalThis&&globalThis.__makeTemplateObject||function(e,t){return Object.defineProperty?Object.defineProperty(e,"raw",{value:t}):e.raw=t,e},Ml=globalThis&&globalThis.__assign||function(){return Ml=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Ml.apply(this,arguments)},Av=Qo(Fl||(Fl=Xo([`
 to {
    stroke-dashoffset: 136;
  }
`],[`
 to {
    stroke-dashoffset: 136;
  }
`])));hr.polygon(jl||(jl=Xo([`
  stroke-dasharray: 17;
  animation: `,` 2.5s cubic-bezier(0.35, 0.04, 0.63, 0.95) infinite;
`],[`
  stroke-dasharray: 17;
  animation: `,` 2.5s cubic-bezier(0.35, 0.04, 0.63, 0.95) infinite;
`])),Av);hr.svg(Ll||(Ll=Xo([`
  transform-origin: 50% 65%;
`],[`
  transform-origin: 50% 65%;
`])));var Fl,jl,Ll,$l=globalThis&&globalThis.__assign||function(){return $l=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},$l.apply(this,arguments)},Bl=globalThis&&globalThis.__assign||function(){return Bl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Bl.apply(this,arguments)},Ul=globalThis&&globalThis.__assign||function(){return Ul=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Ul.apply(this,arguments)},zl=globalThis&&globalThis.__assign||function(){return zl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},zl.apply(this,arguments)},ql=globalThis&&globalThis.__assign||function(){return ql=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},ql.apply(this,arguments)},Hl=globalThis&&globalThis.__assign||function(){return Hl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Hl.apply(this,arguments)},Gl=globalThis&&globalThis.__assign||function(){return Gl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Gl.apply(this,arguments)},Kl=globalThis&&globalThis.__assign||function(){return Kl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Kl.apply(this,arguments)},Wl=globalThis&&globalThis.__assign||function(){return Wl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Wl.apply(this,arguments)},Ql=globalThis&&globalThis.__assign||function(){return Ql=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Ql.apply(this,arguments)},Yl=globalThis&&globalThis.__assign||function(){return Yl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Yl.apply(this,arguments)},Xl=globalThis&&globalThis.__assign||function(){return Xl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Xl.apply(this,arguments)},Jl=globalThis&&globalThis.__assign||function(){return Jl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Jl.apply(this,arguments)},Zl=globalThis&&globalThis.__assign||function(){return Zl=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Zl.apply(this,arguments)};function sd({message:e}){return f.jsxs("div",{className:"flex flex-col justify-center items-center font-normal tracking-wider p-2",children:[e&&f.jsx("p",{children:e}),f.jsx(Ev,{height:"50",width:"50",radius:"9",color:"#7df50d",wrapperStyle:{padding:".2em"},visible:!0,ariaLabel:"rings-loading"})]})}function bv(e=0){let[t,n]=T.useState(e),r=qs(),i=T.useCallback(l=>{r.current&&n(c=>c|l)},[t,r]),s=T.useCallback(l=>!!(t&l),[t]),o=T.useCallback(l=>{r.current&&n(c=>c&~l)},[n,r]),a=T.useCallback(l=>{r.current&&n(c=>c^l)},[n]);return{flags:t,addFlag:i,hasFlag:s,removeFlag:o,toggleFlag:a}}function xv(e){let t={called:!1};return(...n)=>{if(!t.called)return t.called=!0,e(...n)}}function ls(e,...t){e&&t.length>0&&e.classList.add(...t)}function cs(e,...t){e&&t.length>0&&e.classList.remove(...t)}function Sv(e,t){let n=Hs();if(!e)return n.dispose;let{transitionDuration:r,transitionDelay:i}=getComputedStyle(e),[s,o]=[r,i].map(l=>{let[c=0]=l.split(",").filter(Boolean).map(u=>u.includes("ms")?parseFloat(u):parseFloat(u)*1e3).sort((u,h)=>h-u);return c}),a=s+o;if(a!==0){n.group(c=>{c.setTimeout(()=>{t(),c.dispose()},a),c.addEventListener(e,"transitionrun",u=>{u.target===u.currentTarget&&c.dispose()})});let l=n.addEventListener(e,"transitionend",c=>{c.target===c.currentTarget&&(t(),l())})}else t();return n.add(()=>t()),n.dispose}function Cv(e,t,n,r){let i=n?"enter":"leave",s=Hs(),o=r!==void 0?xv(r):()=>{};i==="enter"&&(e.removeAttribute("hidden"),e.style.display="");let a=_e(i,{enter:()=>t.enter,leave:()=>t.leave}),l=_e(i,{enter:()=>t.enterTo,leave:()=>t.leaveTo}),c=_e(i,{enter:()=>t.enterFrom,leave:()=>t.leaveFrom});return cs(e,...t.base,...t.enter,...t.enterTo,...t.enterFrom,...t.leave,...t.leaveFrom,...t.leaveTo,...t.entered),ls(e,...t.base,...a,...c),s.nextFrame(()=>{cs(e,...t.base,...a,...c),ls(e,...t.base,...a,...l),Sv(e,()=>(cs(e,...t.base,...a),ls(e,...t.base,...t.entered),o()))}),s.dispose}function Rv({immediate:e,container:t,direction:n,classes:r,onStart:i,onStop:s}){let o=qs(),a=ec(),l=In(n);hs(()=>{e&&(l.current="enter")},[e]),hs(()=>{let c=Hs();a.add(c.dispose);let u=t.current;if(u&&l.current!=="idle"&&o.current)return c.dispose(),i.current(l.current),c.add(Cv(u,r.current,l.current==="enter",()=>{c.dispose(),s.current(l.current)})),c.dispose},[n])}function ge(e=""){return e.split(" ").filter(t=>t.trim().length>1)}let Oi=T.createContext(null);Oi.displayName="TransitionContext";var Pv=(e=>(e.Visible="visible",e.Hidden="hidden",e))(Pv||{});function kv(){let e=T.useContext(Oi);if(e===null)throw new Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");return e}function Dv(){let e=T.useContext(Ni);if(e===null)throw new Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");return e}let Ni=T.createContext(null);Ni.displayName="NestingContext";function Vi(e){return"children"in e?Vi(e.children):e.current.filter(({el:t})=>t.current!==null).filter(({state:t})=>t==="visible").length>0}function od(e,t){let n=In(e),r=T.useRef([]),i=qs(),s=ec(),o=ve((p,v=Oe.Hidden)=>{let I=r.current.findIndex(({el:g})=>g===p);I!==-1&&(_e(v,{[Oe.Unmount](){r.current.splice(I,1)},[Oe.Hidden](){r.current[I].state="hidden"}}),s.microTask(()=>{var g;!Vi(r)&&i.current&&((g=n.current)==null||g.call(n))}))}),a=ve(p=>{let v=r.current.find(({el:I})=>I===p);return v?v.state!=="visible"&&(v.state="visible"):r.current.push({el:p,state:"visible"}),()=>o(p,Oe.Unmount)}),l=T.useRef([]),c=T.useRef(Promise.resolve()),u=T.useRef({enter:[],leave:[],idle:[]}),h=ve((p,v,I)=>{l.current.splice(0),t&&(t.chains.current[v]=t.chains.current[v].filter(([g])=>g!==p)),t==null||t.chains.current[v].push([p,new Promise(g=>{l.current.push(g)})]),t==null||t.chains.current[v].push([p,new Promise(g=>{Promise.all(u.current[v].map(([P,C])=>C)).then(()=>g())})]),v==="enter"?c.current=c.current.then(()=>t==null?void 0:t.wait.current).then(()=>I(v)):I(v)}),m=ve((p,v,I)=>{Promise.all(u.current[v].splice(0).map(([g,P])=>P)).then(()=>{var g;(g=l.current.shift())==null||g()}).then(()=>I(v))});return T.useMemo(()=>({children:r,register:a,unregister:o,onStart:h,onStop:m,wait:c,chains:u}),[a,o,r,h,m,u,c])}function Ov(){}let Nv=["beforeEnter","afterEnter","beforeLeave","afterLeave"];function tc(e){var t;let n={};for(let r of Nv)n[r]=(t=e[r])!=null?t:Ov;return n}function Vv(e){let t=T.useRef(tc(e));return T.useEffect(()=>{t.current=tc(e)},[e]),t}let Mv="div",ad=dd.RenderStrategy;function Fv(e,t){var n,r;let{beforeEnter:i,afterEnter:s,beforeLeave:o,afterLeave:a,enter:l,enterFrom:c,enterTo:u,entered:h,leave:m,leaveFrom:p,leaveTo:v,...I}=e,g=T.useRef(null),P=nc(g,t),C=(n=I.unmount)==null||n?Oe.Unmount:Oe.Hidden,{show:k,appear:M,initial:U}=kv(),[et,Tt]=T.useState(k?"visible":"hidden"),ht=Dv(),{register:st,unregister:dt}=ht;T.useEffect(()=>st(g),[st,g]),T.useEffect(()=>{if(C===Oe.Hidden&&g.current){if(k&&et!=="visible"){Tt("visible");return}return _e(et,{hidden:()=>dt(g),visible:()=>st(g)})}},[et,g,st,dt,k,C]);let It=In({base:ge(I.className),enter:ge(l),enterFrom:ge(c),enterTo:ge(u),entered:ge(h),leave:ge(m),leaveFrom:ge(p),leaveTo:ge(v)}),ot=Vv({beforeEnter:i,afterEnter:s,beforeLeave:o,afterLeave:a}),lt=rc();T.useEffect(()=>{if(lt&&et==="visible"&&g.current===null)throw new Error("Did you forget to passthrough the `ref` to the actual DOM node?")},[g,et,lt]);let jt=U&&!M,j=M&&k&&U,Qt=(()=>!lt||jt?"idle":k?"enter":"leave")(),ct=bv(0),ft=ve(y=>_e(y,{enter:()=>{ct.addFlag(ye.Opening),ot.current.beforeEnter()},leave:()=>{ct.addFlag(ye.Closing),ot.current.beforeLeave()},idle:()=>{}})),ee=ve(y=>_e(y,{enter:()=>{ct.removeFlag(ye.Opening),ot.current.afterEnter()},leave:()=>{ct.removeFlag(ye.Closing),ot.current.afterLeave()},idle:()=>{}})),Bt=od(()=>{Tt("hidden"),dt(g)},ht);Rv({immediate:j,container:g,classes:It,direction:Qt,onStart:In(y=>{Bt.onStart(g,y,ft)}),onStop:In(y=>{Bt.onStop(g,y,ee),y==="leave"&&!Vi(Bt)&&(Tt("hidden"),dt(g))})});let Ut=I,S={ref:P};return j?Ut={...Ut,className:Jo(I.className,...It.current.enter,...It.current.enterFrom)}:(Ut.className=Jo(I.className,(r=g.current)==null?void 0:r.className),Ut.className===""&&delete Ut.className),Y.createElement(Ni.Provider,{value:Bt},Y.createElement(fd,{value:_e(et,{visible:ye.Open,hidden:ye.Closed})|ct.flags},ic({ourProps:S,theirProps:Ut,defaultTag:Mv,features:ad,visible:et==="visible",name:"Transition.Child"})))}function jv(e,t){let{show:n,appear:r=!1,unmount:i=!0,...s}=e,o=T.useRef(null),a=nc(o,t);rc();let l=sc();if(n===void 0&&l!==null&&(n=(l&ye.Open)===ye.Open),![!0,!1].includes(n))throw new Error("A <Transition /> is used but it is missing a `show={true | false}` prop.");let[c,u]=T.useState(n?"visible":"hidden"),h=od(()=>{u("hidden")}),[m,p]=T.useState(!0),v=T.useRef([n]);hs(()=>{m!==!1&&v.current[v.current.length-1]!==n&&(v.current.push(n),p(!1))},[v,n]);let I=T.useMemo(()=>({show:n,appear:r,initial:m}),[n,r,m]);T.useEffect(()=>{if(n)u("visible");else if(!Vi(h))u("hidden");else{let k=o.current;if(!k)return;let M=k.getBoundingClientRect();M.x===0&&M.y===0&&M.width===0&&M.height===0&&u("hidden")}},[n,h]);let g={unmount:i},P=ve(()=>{var k;m&&p(!1),(k=e.beforeEnter)==null||k.call(e)}),C=ve(()=>{var k;m&&p(!1),(k=e.beforeLeave)==null||k.call(e)});return Y.createElement(Ni.Provider,{value:h},Y.createElement(Oi.Provider,{value:I},ic({ourProps:{...g,as:T.Fragment,children:Y.createElement(ld,{ref:a,...g,...s,beforeEnter:P,beforeLeave:C})},theirProps:{},defaultTag:T.Fragment,features:ad,visible:c==="visible",name:"Transition"})))}function Lv(e,t){let n=T.useContext(Oi)!==null,r=sc()!==null;return Y.createElement(Y.Fragment,null,!n&&r?Y.createElement(zs,{ref:t,...e}):Y.createElement(ld,{ref:t,...e}))}let zs=Gs(jv),ld=Gs(Fv),$v=Gs(Lv),us=Object.assign(zs,{Child:$v,Root:zs});function Bv({title:e,titleId:t,...n},r){return T.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true",ref:r,"aria-labelledby":t},n),e?T.createElement("title",{id:t},e):null,T.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"}))}const Uv=T.forwardRef(Bv),zv=Uv;function qv(){const[e,t]=T.useState(!0),n=T.useRef(null);return f.jsx(us.Root,{show:e,as:T.Fragment,children:f.jsxs(ji,{as:"div",className:"relative z-10",initialFocus:n,onClose:t,children:[f.jsx(us.Child,{as:T.Fragment,enter:"ease-out duration-300",enterFrom:"opacity-0",enterTo:"opacity-100",leave:"ease-in duration-200",leaveFrom:"opacity-100",leaveTo:"opacity-0",children:f.jsx("div",{className:"fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"})}),f.jsx("div",{className:"fixed inset-0 z-10 w-screen overflow-y-auto",children:f.jsx("div",{className:"flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0",children:f.jsx(us.Child,{as:T.Fragment,enter:"ease-out duration-300",enterFrom:"opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",enterTo:"opacity-100 translate-y-0 sm:scale-100",leave:"ease-in duration-200",leaveFrom:"opacity-100 translate-y-0 sm:scale-100",leaveTo:"opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",children:f.jsxs(ji.Panel,{className:"relative transform overflow-hidden rounded-lg bg-[#FBFCFD] text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg ",children:[f.jsx("div",{className:"bg-[#FBFCFD] px-4 pb-4 pt-5 sm:p-6 sm:pb-4",children:f.jsxs("div",{className:"sm:flex sm:items-start",children:[f.jsx("div",{className:"mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-emerald-300 sm:mx-0 sm:h-10 sm:w-10",children:f.jsx(zv,{className:"h-6 w-6 ","aria-hidden":"true"})}),f.jsxs("div",{className:"mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left",children:[f.jsx(ji.Title,{as:"h3",className:"text-base font-semibold leading-6 text-gray-900",children:"Success!"}),f.jsx("div",{className:"mt-2",children:f.jsx("p",{className:"text-sm text-gray-500 montserrat-font",children:"Congradulations your form has been submitted successfully."})})]})]})}),f.jsx("div",{className:"bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 ",children:f.jsx("button",{type:"button",className:"inline-flex w-full justify-center rounded-md bg-emerald-400  px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-600 sm:ml-3 sm:w-auto",onClick:()=>t(!1),children:"close"})})]})})})})]})})}function Hv(){return f.jsxs(f.Fragment,{children:[f.jsx("div",{className:"absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]","aria-hidden":"true",children:f.jsx("div",{className:"relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#36ce82] to-[#3AB6FF] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]",style:{clipPath:"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"}})}),f.jsx("div",{className:"text-center pt-12",children:f.jsxs("div",{className:"mx-auto max-w-4xl py-20 sm:py-28 lg:py-20",children:[f.jsx("h2",{className:"lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900",children:"Service Request and Pricing"}),f.jsx("p",{className:"mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font",children:"Welcome to our versatile inquiry and pricing form page! Whether you're ready to select one of our three plans, request a free consultation, or simply have a general question, you're in the right place. Complete the form below with your basic information and choose the relevant option from the select options drop-down menu. After submitting the form, our team will review your request promptly and get back to you. We're here to assist you in every aspect of your journey. Your success matters to us, and we can't wait to collaborate with you!"})]})})]})}const Gv=()=>{const[e,t]=T.useState(!0);return T.useEffect(()=>{const n=setTimeout(()=>{t(!1)},500);return()=>{clearTimeout(n)}},[]),f.jsxs(f.Fragment,{children:[f.jsx("div",{className:"lg:flex lg:items-center lg:justify-between",children:f.jsxs("div",{className:"min-w-0 flex-1 r",children:[f.jsx("h2",{className:"text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight text-center",children:"Great! Let's connect you with a pro."}),f.jsxs("div",{className:"mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-6 items-center justify-center",children:[f.jsx("div",{className:"mt-2 flex items-center text-sm text-gray-500",children:f.jsxs("a",{href:"/connect",className:"flex items-center text-sm  hover:text-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600  hover:underline",children:[f.jsx(gd,{className:"mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400","aria-hidden":"true"}),"Back to Form"]})}),f.jsxs("div",{className:"mt-2 flex items-center text-sm text-gray-500",children:[f.jsx(Td,{className:"mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400","aria-hidden":"true"}),"Remote Consultation"]}),f.jsxs("div",{className:"mt-2 flex items-center text-sm text-gray-500",children:[f.jsx(vd,{className:"mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400","aria-hidden":"true"}),"$500 – $3000k USD"]})]})]})}),f.jsx("p",{className:"mt-4 text-lg leading-8 max-sm:text-[1rem] text-gray-600 montserrat-font text-center",children:"Book a free consultation call with our network of experienced developers."}),f.jsx("p",{className:"max-sm:mb-4 text-lg leading-8 max-sm:text-[1rem] text-gray-600 montserrat-font text-center",children:"Your pro will discuss how our services fit your needs and provide a quote for customizing your website."}),f.jsxs("div",{className:"overflow-auto md:overflow-hidden ",children:[e&&f.jsx(sd,{message:"Loading... Calendly"}),f.jsx("iframe",{title:"Calendly Booking",width:"100%",height:"800",src:"https://calendly.com/bookings-iserviceweb/30min?month=2023-12"})]})]})};T.lazy(()=>ud(()=>import("./index.esm-8a717348.js"),["assets/index.esm-8a717348.js","assets/index-9e949470.js","assets/index-681b8df0.css"]).then(e=>({default:e.AiFillCheckCircle})));const Kv=["Starter($50/Mo or $500/yr)","Standard ($100/Mo or $1100/yr)","Premium ($200/Mo or $2300/yr)","Free Consultation","General Question?"];function Zv(){const[e,t]=T.useState(!1),n=Q_(m0,"formSubmit"),[r,i]=T.useState(!1),[s,o]=T.useState(""),[a,l]=T.useState(""),[c,u]=T.useState(""),[h,m]=T.useState(""),[p,v]=T.useState(""),[I,g]=T.useState("US"),[P,C]=T.useState(""),[k,M]=T.useState(""),[U,et]=T.useState(""),[Tt,ht]=T.useState(""),[st,dt]=T.useState(""),[It,ot]=T.useState(""),[lt,jt]=T.useState(!1),[j,Qt]=T.useState({name:"",last:"",email:"",message:""}),[ct,ft]=T.useState(!1),ee=`${I}-${P}`;async function Bt(y){y.preventDefault(),ft(!0);const b=d0();let x={name:"",last:"",email:"",message:""};if(s===""&&(x.name="Please enter your first name."),c===""?x.email="Please enter your email.":/\S+@\S+\.\S+/.test(c)||(x.email="Please enter a valid email address."),k===""&&(x.budget="Please add a budget range."),U===""&&(x.timeline="Please add a project timeline."),It===""&&(x.selectedService="Please select a service."),lt===!1&&!lt&&(x.privacyPolicyChecked="Please agree to our privacy policy before submitting.",alert("Please agree to our privacy policy before submitting.")),x.name||x.last||x.email||x.phone||x.company||x.privacyPolicyChecked||x.budget||x.timeline||x.preferredContact||x.examples||x.selectedService||x["service-details"]){Qt(x),ft(!1),setTimeout(()=>{Qt({name:"",last:"",email:"",phone:"",budget:"",company:"",timeline:"",privacyPolicyChecked:!1,preferredContact:"",examples:"",selectedService:"",message:""})},1e4);return}try{await u0(n,{"first-name":s,"last-name":a,email:c,"phone-number":ee,company:p,"budget-range":k,"project-timeline":U,"preferred-contact":st,examples:Tt,"selected-service":It,"service-details":h,time:b}),S(s,a,c,ee,k,p,U,st,Tt,It,h),Ut(),setTimeout(()=>{ft(!1),i(!0),jt(!1),g("US")},2e3)}catch(d){console.error("Error adding document: ",d),alert("An error occurred while submitting the form. Please try again later."),ft(!1)}}function Ut(){o(""),l(""),C(""),u(""),M(""),v(""),et(""),dt(""),ht(""),ot(""),m(""),Qt({name:"",last:"",email:"",message:""})}async function S(y,b,x,d,z,E,tt,q,G,V,mt){try{await v0.send("service_dqb8hgp","template_9gwbth9",{to_email:x,subject:`Service Request Confirmation - ${y} ${b}`,first_name:y,last_name:b,email:x,phone:d,company:E,budget:z,timeline:tt,preferredContact:q,examples:G,selectedService:V,message:mt},"fhKiTQ4MUA5DjN9GO")}catch(Pt){console.error("Error sending confirmation email: ",Pt)}}return T.useEffect(()=>{t(It==="Free Consultation")},[It]),f.jsxs("div",{className:"bg-[#FBFCFD] isolate px-6 pt-12 pb-28  lg:px-8 ",children:[f.jsx(Hv,{}),!e&&f.jsx("form",{onSubmit:Bt,children:f.jsx("div",{className:"overflow-hidden mx-auto mt-16 max-w-5xl max-sm:px-2",children:f.jsxs("div",{className:"py-5 sm:p-6",children:[f.jsx("div",{className:"grid gap-6",children:f.jsxs("div",{className:"col-span-6 sm:col-span-3 ",children:[f.jsxs("div",{className:"col-span-6",children:[f.jsxs("label",{htmlFor:"selected-service",className:"truncate block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3",children:["Service Option"," ",f.jsx("span",{className:"required-field text-red-500",children:"*"})]}),f.jsxs("select",{value:It,onChange:y=>ot(y.target.value),id:"selected-service",autoComplete:"off",className:"truncate mt-2 block w-full rounded-md px-3.5 py-2 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font bg-transparent bg-none max-sm:text-xs text-gray-900  montserrat-font",children:[f.jsx("option",{value:"",children:"Service Option"}),Kv.map((y,b)=>f.jsx("option",{value:y,children:y},b))]}),j.selectedService&&f.jsx("span",{className:"text-sm  error-color tracking-wider font-normal",children:j.selectedService})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-6",children:[f.jsxs("div",{children:[f.jsxs("label",{htmlFor:"first-name",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2",children:["First name"," ",f.jsx("span",{className:"required-field text-red-500",children:"*"})]}),f.jsx("input",{onChange:y=>o(y.target.value),required:!0,value:s,type:"text",name:"first-name",id:"first-name",placeholder:"Enter first name",autoComplete:"given-name",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),j.name&&f.jsx("span",{className:"text-sm  error-color font-normal tracking-wider",children:j.name})]}),f.jsxs("div",{className:"col-span-1",children:[f.jsx("label",{htmlFor:"last-name",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2",children:"Last name"}),f.jsx("input",{value:a,onChange:y=>l(y.target.value),required:!0,type:"text",name:"last-name",id:"last-name",placeholder:"Enter last name",autoComplete:"family-name",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),j.last&&f.jsx("span",{className:"text-sm  error-color font-normal tracking-wider",children:j.last})]})]}),f.jsxs("div",{children:[f.jsxs("label",{htmlFor:"email-address",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3 ",children:["Email address"," ",f.jsx("span",{className:"required-field text-red-500",children:"*"})]}),f.jsx("input",{value:c,onChange:y=>u(y.target.value),required:!0,type:"text",name:"email-address",id:"email-address",placeholder:"Enter email",autoComplete:"email",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),j.email&&f.jsx("span",{className:" text-sm  error-color tracking-wider font-normal",children:j.email})]}),f.jsxs("div",{children:[f.jsx("label",{htmlFor:"phone-number",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3",children:"Phone Number"}),f.jsxs("div",{className:"relative  mt-2.5 ",children:[f.jsx("label",{htmlFor:"country",className:"sr-only ",children:"Country"}),f.jsxs("select",{id:"country",name:"country",value:I,autoComplete:"off",onChange:y=>g(y.target.value),className:"rounded-md border-2 pl-1 pr-1 block text-gray-900 focus:ring-2 focus:ring-inset max-sm:text-xs focus:ring-indigo-600 sm:text-sm montserrat-font ",children:[f.jsx("option",{value:"US",children:"US"}),f.jsx("option",{value:"CA",children:"CA"}),f.jsx("option",{value:"EU",children:"EU"})]})]}),f.jsx("input",{value:P,onChange:y=>C(y.target.value),type:"text",name:"phone-number",id:"phone-number",placeholder:"Enter phone",autoComplete:"tel",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),j.phone&&f.jsx("span",{className:" text-sm  error-color tracking-wider font-normal",children:j.phone})]}),f.jsx("label",{htmlFor:"company",className:"block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3 ",children:"Business Name"}),f.jsx("input",{value:p,onChange:y=>v(y.target.value),required:!0,type:"text",name:"company",id:"company",autoComplete:"off",placeholder:"Enter company",className:"truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),j.company&&f.jsx("span",{className:" text-sm  error-color tracking-wider font-normal",children:j.company}),f.jsxs("div",{className:"col-span-6 sm:col-span-3",children:[f.jsxs("label",{htmlFor:"project-examples",className:"block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3",children:["Project Examples"," "]}),f.jsx("input",{value:Tt,onChange:y=>ht(y.target.value),type:"text",name:"project-examples",id:"project-examples",autoComplete:"url",placeholder:"Project Examples (e.g., www.example.com)",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),j.examples&&f.jsx("span",{className:"text-sm  error-color tracking-wider font-normal ",children:j.examples})]}),f.jsxs("div",{className:"col-span-6 sm:col-span-3 grid grid-cols-2 gap-3",children:[f.jsxs("div",{children:[f.jsxs("label",{htmlFor:"project-timeline",className:"truncate block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3",children:["Project Timeline"," ",f.jsx("span",{className:"required-field text-red-500",children:"*"})]}),f.jsx("input",{value:U,onChange:y=>et(y.target.value),type:"text",name:"project-timeline",id:"project-timeline",autoComplete:"off",placeholder:"Estimated Duration (e.g., 3 to 4 months)",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),j.timeline&&f.jsx("span",{className:"text-sm  error-color tracking-wider font-normal",children:j.timeline})]}),f.jsxs("div",{children:[f.jsx("label",{htmlFor:"preferred-contact",className:"truncate max-sm:text-xs block text-sm font-normal leading-6 text-gray-900 mt-3",children:"Preferred Contact"}),f.jsx("input",{value:st,onChange:y=>dt(y.target.value),type:"text",name:"preferred-contact",id:"preferred-contact",autoComplete:"off",placeholder:"Preferred Contact (e.g., email, phone)",className:"truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"}),j.preferredContact&&f.jsx("span",{className:"text-sm  error-color tracking-wider font-normal",children:j.preferredContact})]})]}),f.jsx("div",{className:"col-span-6 sm:col-span-3 grid grid-cols-2 gap-3"}),f.jsx("label",{htmlFor:"service-details",className:"block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3",children:"Details"}),f.jsx("div",{className:"mt-2.5 shadow-md sm:col-span-2",children:f.jsx("textarea",{value:h,onChange:y=>m(y.target.value),required:!0,type:"text",name:"service-details",id:"service-details",autoComplete:"off",placeholder:"Service Details (provide as much information as possible)",className:"block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font",cols:"0",rows:"5",maxLength:"280"})}),j.message&&f.jsx("span",{className:"text-sm  error-color font-normal tracking-wider",children:j.message})]})}),f.jsx("div",{className:"col-span-6 mt-6",children:f.jsxs("label",{className:"flex items-center ",children:[f.jsx("input",{type:"checkbox",id:"privacyPolicyCheckbox",name:"privacyPolicyCheckbox",autoComplete:"off",checked:lt,onChange:()=>jt(!lt),className:"truncate form-checkbox h-5 w-5 accent-emerald-400"}),f.jsxs("span",{className:"ml-2  max-sm:text-xs text-sm text-gray-900",children:["By selecting this, you agree to our"," ",f.jsx(hd,{className:"text-indigo-600 max-sm:text-xs",to:"/privacy",children:"privacy policy."})]})]})}),f.jsx("div",{className:"mt-10",children:f.jsx("button",{type:"submit",onClick:Bt,className:"block w-4/6 mx-auto rounded-md px-3.5 py-2.5 text-center text-sm font-normal text-white shadow-sm bg-[#0089f9] hover:bg-indigo-500",children:"Submit"})})]})})}),f.jsx("div",{className:"overflow-hidden mx-auto mt-16 max-w-5xl max-sm:px-2 ",children:e&&f.jsx(Gv,{})}),ct&&f.jsx(sd,{message:"Submitting your form..."}),!ct&&r&&f.jsx(f.Fragment,{children:f.jsx(qv,{})})]})}export{Zv as default};
