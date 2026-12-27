// Condufunder | Paperback 0.9 | 2.0.1 | adapted 2026-12-27 | GPL-3.0-only
// Ranobes by Inkdex / Popmango. Extended reader by Condufunder.
/*
Ranobes Reader image renderer from 0.8, adapted for Paperback 0.9
Copyright 2026 Condufunder. GPL-3.0-or-later.
Site structure and parsing informed by the Ranobes extension for 0.9,
Copyright 2026 Inkdex, GPL-3.0-or-later.
https://github.com/PoppingMangoSources/general-extensions-mangago/tree/ffc30b9fc037238cd2df856763dd1aace418cdbb/src/Ranobes
pako 1.0.11, by Vitaly Puzrin and Andrei Tuputcyn (MIT and zlib).
The bundle adapts module loading and retains the original notices.

The page renderer uses rasterized glyphs derived from Noto Sans and Noto Serif.
Copyright 2010, 2012–2020 Google Inc. and 2015–2020 Google LLC.
https://github.com/notofonts
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
PREAMBLE

The goals of the Open Font License (OFL) are to stimulate
worldwide development of collaborative font projects,
to support the font creation efforts
of academic and linguistic communities,
and to provide a free and open framework
in which fonts may be shared and improved
in partnership with others.

The OFL allows the licensed fonts to be used, studied,
modified and redistributed freely
as long as they are not sold by themselves.
The fonts, including any derivative works,
can be bundled, embedded,
redistributed and/or sold with any software
provided that any reserved names are not used
by derivative works.
The fonts and derivatives, however,
cannot be released under any other type of license.
The requirement for fonts to remain under this license
does not apply to any document
created using the fonts or their derivatives.

DEFINITIONS

"Font Software" refers to the set of files
released by the Copyright Holder(s) under this license
and clearly marked as such.
This may include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such
after the copyright statement(s).

"Original Version" refers to the collection
of Font Software components
as distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative
made by adding to, deleting, or substituting --
in part or in whole --
any of the components of the Original Version,
by changing formats
or by porting the Font Software to a new environment.

"Author" refers to any designer, engineer, programmer,
technical writer or other person
who contributed to the Font Software.

PERMISSION & CONDITIONS

Permission is hereby granted, free of charge,
to any person obtaining a copy of the Font Software,
to use, study, copy, merge, embed, modify, redistribute,
and sell modified and unmodified copies of the Font Software,
subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions,
may be sold by itself.

2) Original or Modified Versions of the Font Software
may be bundled, redistributed and/or sold with any software,
provided that each copy contains the above copyright notice
and this license.
These can be included either as stand-alone text files,
human-readable headers or in the appropriate
machine-readable metadata fields within text or binary files
as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use
the Reserved Font Name(s)
unless explicit written permission is granted
by the corresponding Copyright Holder.
This restriction only applies to the primary font name
as presented to the users.

4) The name(s) of the Copyright Holder(s)
or the Author(s) of the Font Software
shall not be used to promote,
endorse or advertise any Modified Version,
except to acknowledge the contribution(s)
of the Copyright Holder(s) and the Author(s)
or with their explicit written permission.

5) The Font Software,
modified or unmodified, in part or in whole,
must be distributed entirely under this license,
and must not be distributed under any other license.
The requirement for fonts to remain under this license
does not apply to any document
created using the Font Software.

TERMINATION

This license becomes null and void
if any of the above conditions are not met.

DISCLAIMER

THE FONT SOFTWARE IS PROVIDED "AS IS",
WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
INCLUDING BUT NOT LIMITED TO
ANY WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT.
IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE
FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT,
INCIDENTAL, OR CONSEQUENTIAL DAMAGES,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
ARISING FROM, OUT OF THE USE OR INABILITY TO USE
THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.

*/

var source=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var t=Object.create,n=Object.defineProperty,r=Object.getOwnPropertyDescriptor,i=Object.getOwnPropertyNames,a=Object.getPrototypeOf,o=Object.prototype.hasOwnProperty,s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),c=(e,t)=>{let r={};for(var i in e)n(r,i,{get:e[i],enumerable:!0});return t||n(r,Symbol.toStringTag,{value:`Module`}),r},l=(e,t,a,s)=>{if(t&&typeof t==`object`||typeof t==`function`)for(var c=i(t),l=0,u=c.length,d;l<u;l++)d=c[l],!o.call(e,d)&&d!==a&&n(e,d,{get:(e=>t[e]).bind(null,d),enumerable:!(s=r(t,d))||s.enumerable});return e},u=(e,r,i)=>(i=e==null?{}:t(a(e)),l(r||!e||!e.__esModule?n(i,`default`,{value:e,enumerable:!0}):i,e));function d(e){"@babel/helpers - typeof";return d=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},d(e)}function f(e,t){if(d(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(d(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function p(e){var t=f(e,`string`);return d(t)==`symbol`?t:t+``}function m(e,t,n){return(t=p(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var ee=class{constructor(){m(this,`requiresExplicitSubmission`,!1)}reloadForm(){let e=this.__underlying_formId;e&&Application.formDidChange(e)}};function te(e,t,n){return e[`__closure_selector-`+t]=n,Application.Selector(e,`__closure_selector-`+t)}function h(e,t){let n;return n=typeof e==`string`?{id:e}:e,{type:`listSection`,...n,items:t.filter(e=>e),allowAddition:!1,allowDeletion:!1,allowReorder:!1}}function ne(e,t){let n;return n=typeof e==`string`?{id:e}:e,{type:`flowSection`,...n,items:t.filter(e=>e)}}function re(e,t){if(t.maxItemCount<1)throw Error(`[${t.id}] maxItemCount must not be less than one`);if(t.minItemCount<0)throw Error(`[${t.id}] minItemCount must not be less than zero`);if(t.minItemCount>=t.maxItemCount&&t.maxItemCount>1)throw Error(`[${t.id}] minItemCount must be less than maxItemCount, or both must be one`);if(t.value.length<t.minItemCount)throw Error(`[${t.id}] value count must not be less than minItemCount`);if(!t.value.every(e=>t.items.some(t=>t.id===e)))throw Error(`[${t.id}] All provided values must be inside items`);let n=Object.keys(t.value).length;return(t.layout==`flow`?ne:h)({id:t.id,header:t.header,footer:t.footer},t.items.map(r=>{let i=t.value.indexOf(r.id),a=i!==-1;return ae(r.id,{title:r.title,value:a?{symbol:`checkmark`,style:`success`}:void 0,onSelect:te(e,`__select_${t.id}#${r.id}`,async()=>{if(a)n>t.minItemCount&&t.value.splice(i,1);else if(t.maxItemCount==1)t.value.splice(0,t.value.length,r.id);else if(n<t.maxItemCount)t.value.push(r.id);else return;t.onValueChange&&await Application.SelectorRegistry.selector(t.onValueChange)(),e.reloadForm()})})}))}function ie(e,t){let n=Object.keys(t.value).length;return(t.layout==`flow`?ne:h)({id:t.id,header:t.header,footer:t.footer},t.items.map(r=>{let i=t.value[r.id],a,o;switch(i){case`included`:t.layout==`flow`?(o=`success`,a=void 0):(o=void 0,a={symbol:`checkmark`,style:`success`});break;case`excluded`:t.layout==`flow`?(o=`error`,a=void 0):(o=void 0,a={symbol:`xmark`,style:`error`});break;default:a=void 0,o=void 0;break}return ae(r.id,{style:o,title:r.title,value:a,onSelect:te(e,`__multiselect_${t.id}#${r.id}`,async()=>{let a,o=!t.maximum||n<t.maximum,s=t.allowEmptySelection&&n==1||n>1;switch(i){case`included`:if(t.allowExclusion){a=`excluded`;break}if(s){a=void 0;break}else return;case`excluded`:if(s){a=void 0;break}else return;case void 0:if(o){a=`included`;break}else return}a==null?delete t.value[r.id]:t.value[r.id]=a,t.onValueChange&&await Application.SelectorRegistry.selector(t.onValueChange)(),e.reloadForm()})})}))}function ae(e,t){return{...t,id:e,type:`labelRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1,isSelectable:t.onSelect!=null}}function oe(e,t){return{...t,id:e,type:`inputRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}function se(e,t){return{...t,id:e,type:`stepperRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}function ce(e,t){return{...t,id:e,type:`toggleRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}function le(e,t){let n=Object.keys(t.value).length;return pe(e,{form:new me(t.title,t),title:t.title,subtitle:t.subtitle,value:n==1?`${(`items`in t?t.items.find(e=>e.id==t.value[0])?.title:t.options.find(e=>e.id==t.value[0])?.title)??`1 item`}`:`${Object.keys(t.value).length} items`,isHidden:t.isHidden,isDisabled:t.isDisabled})}function ue(e,t){return pe(e,{form:new he(t.title,t),title:t.title,subtitle:t.subtitle,value:`${Object.keys(t.value).length} items`,isHidden:t.isHidden,isDisabled:t.isDisabled})}function de(e,t){return{...t,id:e,type:`buttonRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}function fe(e,t){return{...t,id:e,type:`webViewRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}function pe(e,t){return{...t,id:e,type:`navigationRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}var me=class extends ee{constructor(e,t){super(),m(this,`title`,void 0),m(this,`params`,void 0),m(this,`states`,[]),m(this,`requiresExplicitSubmission`,!0),this.title=e,this.params=t,this.states=[...t.value]}getSections(){return[re(this,{id:`select`,value:this.states,layout:`layout`in this.params?this.params.layout:`list`,items:`items`in this.params?this.params.items:this.params.options,minItemCount:this.params.minItemCount,maxItemCount:this.params.maxItemCount,isHidden:this.params.isHidden})]}async formDidSubmit(){await Application.SelectorRegistry.selector(this.params.onValueChange)(this.states)}},he=class extends ee{constructor(e,t){super(),m(this,`title`,void 0),m(this,`params`,void 0),m(this,`states`,{}),m(this,`requiresExplicitSubmission`,!0),this.title=e,this.params=t,this.states={...t.value}}getSections(){return[ie(this,{id:`multiselect`,value:this.states,items:this.params.items,allowExclusion:this.params.allowExclusion,allowEmptySelection:this.params.allowEmptySelection,maximum:this.params.maximum,layout:this.params.layout})]}async formDidSubmit(){await Application.SelectorRegistry.selector(this.params.onValueChange)(this.states)}},ge=class extends ee{constructor(...e){super(...e),m(this,`requiresExplicitSubmission`,!0)}async formDidSubmit(){}formDidCancel(){}},_e=class{constructor(e){m(this,`id`,void 0),this.id=e}registerInterceptor(){Application.registerInterceptor(this.id,Application.Selector(this,`interceptRequest`),Application.Selector(this,`interceptResponse`))}unregisterInterceptor(){Application.unregisterInterceptor(this.id)}};let ve={},ye={},be=async e=>{if(ve[e]){await ve[e],await be(e);return}ve[e]=new Promise(t=>ye[e]=()=>{delete ve[e],t()})},xe=e=>{ye[e]&&ye[e]()};var Se=class extends _e{constructor(e,t){super(e),m(this,`options`,void 0),m(this,`promise`,void 0),m(this,`currentRequestsMade`,0),m(this,`lastReset`,Date.now()),m(this,`imageRegex`,new RegExp(/\.(avif|gif|jpeg|jpg|jxl|png|webp)(\?|$)/i)),this.options=t}async interceptRequest(e){return this.options.ignoreImages&&this.imageRegex.test(e.url)?e:(await be(this.id),await this.incrementRequestCount(),xe(this.id),e)}async interceptResponse(e,t,n){return n}async incrementRequestCount(){if(await this.promise,(Date.now()-this.lastReset)/1e3>this.options.bufferInterval&&(this.currentRequestsMade=0,this.lastReset=Date.now()),this.currentRequestsMade+=1,this.currentRequestsMade>=this.options.numberOfRequests){let e=(Date.now()-this.lastReset)/1e3;if(e<=this.options.bufferInterval){let t=this.options.bufferInterval-e;console.log(`[BasicRateLimiter] rate limit hit, sleeping for ${t}`),this.promise=Application.sleep(t)}}}},Ce=class extends Error{constructor(e,t=`Cloudflare bypass is required`){super(t),m(this,`resolutionRequest`,void 0),m(this,`type`,`cloudflareError`),this.resolutionRequest=e}};function we(e){let t={},n=e.match(/^(?:([a-zA-Z][a-zA-Z\d+\-.]*):)?(?:\/\/([^/?#]*))?([^?#]*)(?:\?([^#]*))?(?:#(.*))?$/);if(!n)throw Error(`Invalid URL string provided.`);if(n[1]!==void 0&&n[1]!==``&&(t.protocol=n[1]),n[2]!==void 0&&n[2]!==``){let e=n[2],r=``,i=``,a=e.indexOf(`@`);if(a!==-1){if(r=e.substring(0,a),i=e.substring(a+1),r!==``){let e=r.indexOf(`:`);e===-1?(t.username=r,t.password=``):(t.username=r.substring(0,e),t.password=r.substring(e+1))}}else i=e;if(i!==``)if(i.startsWith(`[`)){let e=i.indexOf(`]`);if(e===-1)throw Error(`Invalid IPv6 address in URL update.`);t.hostname=i.substring(0,e+1);let n=i.substring(e+1);n.startsWith(`:`)&&(t.port=n.substring(1))}else{let e=i.lastIndexOf(`:`);e!==-1&&i.indexOf(`:`)===e?(t.hostname=i.substring(0,e),t.port=i.substring(e+1)):(t.hostname=i,t.port=``)}}if(n[3]!==void 0&&n[3]!==``&&(t.path=n[3].startsWith(`/`)?n[3]:`/${n[3]}`),n[4]!==void 0){let e={},r=n[4].split(`&`);for(let t of r){if(!t)continue;let[n,...r]=t.split(`=`),i=r.join(`=`);if(n===void 0)continue;let a=decodeURIComponent(n),o=decodeURIComponent(i);if(a in e){let t=e[a];Array.isArray(t)?t.push(o):e[a]=[t,o]}else e[a]=o}t.queryItems=e}return n[5]!==void 0&&(t.fragment=n[5]),t}var Te=class{constructor(e){m(this,`protocol`,void 0),m(this,`hostname`,void 0),m(this,`path`,void 0),m(this,`username`,void 0),m(this,`password`,void 0),m(this,`port`,void 0),m(this,`queryItems`,void 0),m(this,`fragment`,void 0);let t=we(e);if(!t.hostname||!t.protocol)throw Error(`URL Hostname and Protocol are required`);this.hostname=t.hostname,this.protocol=t.protocol,this.path=t.path??``,this.username=t.username,this.password=t.password,this.port=t.port,this.queryItems=t.queryItems,this.fragment=t.fragment}toString(){let e=`${this.protocol}://`;if(this.username!==void 0&&this.username!==``&&(e+=this.username,this.password!==void 0&&this.password!==``&&(e+=`:${this.password}`),e+=`@`),e+=this.hostname,this.port!==void 0&&this.port!==``&&(e+=`:${this.port}`),this.path!==``&&(e+=this.path.startsWith(`/`)?this.path:`/${this.path}`),this.queryItems!==void 0){let t=Object.keys(this.queryItems),n=[];if(t.length>0)for(let e of t){let t=this.queryItems[e];if(Array.isArray(t))for(let r of t)n.push(`${encodeURIComponent(e)}=${encodeURIComponent(r)}`);else t!==void 0&&n.push(`${encodeURIComponent(e)}=${encodeURIComponent(t)}`)}e+=`?${n.join(`&`)}`}return this.fragment!==void 0&&(e+=`#${this.fragment}`),e}setProtocol(e){if(e===``)throw Error(`Protocol is required`);return this.protocol=e,this}setUsername(e){return e===``?this.username=void 0:this.username=e,this}setPassword(e){return e===``?this.password=void 0:this.password=e,this}setHostname(e){if(e===``)throw Error(`Hostname is required`);return this.hostname=e,this}setPort(e){return e===``?this.port=void 0:this.port=e,this}setPath(e){return this.path=e.startsWith(`/`)?e:`/${e}`,this}addPathComponent(e){return this.path=(this.path??``)+(e.startsWith(`/`)?e:`/${e}`),this}setQueryItems(e){return this.queryItems=e,this}setQueryItem(e,t){return this.queryItems===void 0&&(this.queryItems={}),this.queryItems[e]=t,this}removeQueryItem(e){return delete this.queryItems?.[e],this}setFragment(e){return this.fragment=e,this}update(e){let t;return t=typeof e==`string`?we(e):e,t.protocol!==void 0&&this.setProtocol(t.protocol),t.username!==void 0&&this.setUsername(t.username),t.password!==void 0&&this.setPassword(t.password),t.hostname!==void 0&&this.setHostname(t.hostname),t.port!==void 0&&this.setPort(t.port),t.path!==void 0&&this.setPath(t.path),t.queryItems!==void 0&&this.setQueryItems(t.queryItems),t.fragment!==void 0&&this.setFragment(t.fragment),this}};let Ee=`cookie_store_cookies`;var De=class extends _e{get cookies(){return Object.values(this._cookies).map(e=>({...e,expires:e.expires?new Date(e.expires):void 0}))}set cookies(e){let t={};for(let n of e)this.isCookieExpired(n)||(t[this.cookieIdentifier(n)]=n);this._cookies=t,this.saveCookiesToStorage()}constructor(e){super(`cookie_store`),m(this,`options`,void 0),m(this,`_cookies`,{}),this.options=e,this.loadCookiesFromStorage()}async interceptRequest(e){return e.cookies={...this.cookiesForUrl(e.url).reduce((e,t)=>(e[t.name]=t.value,e),{}),...e.cookies??{}},e}async interceptResponse(e,t,n){let r=this._cookies;for(let e of t.cookies){let t=this.cookieIdentifier(e);if(this.isCookieExpired(e)){delete r[t];continue}r[t]=e}return this._cookies=r,this.saveCookiesToStorage(),n}setCookie(e){let t=this.cookieIdentifier(e);this.isCookieExpired(e)?delete this._cookies[t]:this._cookies[t]=e,this.saveCookiesToStorage()}deleteCookie(e){delete this._cookies[this.cookieIdentifier(e)],this.saveCookiesToStorage()}cookiesForUrl(e){let t=new Te(e),n=t.hostname;if(!n)return[];let r={},i=t.path.startsWith(`/`)?t.path:`/${t.path}`,a=n.split(`.`);i.split(`/`).shift();let o=!1,s=this.cookies;for(let e of s){if(this.isCookieExpired(e)){delete this._cookies[this.cookieIdentifier(e)],o=!0;continue}let t=this.cookieSanitizedDomain(e).split(`.`);if(a.length<t.length||t.length==0)continue;let n=!0;for(let e=0;e<t.length;e++){let r=t.length-1-e,i=a.length-1-e;if(t[r]!=a[i]){n=!1;break}}if(!n)continue;let s=this.cookieSanitizedPath(e);if(!(i===s||i.startsWith(s)&&(s.endsWith(`/`)||i[s.length]===`/`)))continue;let c=r[e.name];(!c||s.length>c.pathLength)&&(r[e.name]={cookie:e,pathLength:s.length})}return o&&this.saveCookiesToStorage(),Object.values(r).map(e=>e.cookie)}cookieIdentifier(e){let t=this.cookieSanitizedDomain(e),n=this.cookieSanitizedPath(e);return`${e.name}-${t}-${n}`}cookieSanitizedPath(e){return e.path?.startsWith(`/`)?e.path:`/`+(e.path??``)}cookieSanitizedDomain(e){return e.domain.replace(/^(www)?\.?/gi,``).toLowerCase()}isCookieExpired(e){return!!(e.expires&&e.expires.getTime()<=Date.now())}loadCookiesFromStorage(){if(this.options.storage==`memory`)return;let e=Application.getState(Ee);if(!e){this._cookies={};return}let t={};for(let n of e)!n.expires||this.isCookieExpired(n)||(t[this.cookieIdentifier(n)]=n);this._cookies=t}saveCookiesToStorage(){this.options.storage!=`memory`&&Application.setState(this.cookies.filter(e=>e.expires),Ee)}},Oe;(function(e){e[e.NONE=0]=`NONE`,e[e.MANGA_CHAPTERS=1]=`MANGA_CHAPTERS`,e[e.CHAPTER_PROVIDING=1]=`CHAPTER_PROVIDING`,e[e.MANGA_PROGRESS=2]=`MANGA_PROGRESS`,e[e.MANGA_PROGRESS_PROVIDING=2]=`MANGA_PROGRESS_PROVIDING`,e[e.PROGRESS_PROVIDING=2]=`PROGRESS_PROVIDING`,e[e.DISCOVER_SECIONS=4]=`DISCOVER_SECIONS`,e[e.DISCOVER_SECIONS_PROVIDING=4]=`DISCOVER_SECIONS_PROVIDING`,e[e.DISCOVER_SECTION_PROVIDING=4]=`DISCOVER_SECTION_PROVIDING`,e[e.COLLECTION_MANAGEMENT=8]=`COLLECTION_MANAGEMENT`,e[e.MANAGED_COLLECTION_PROVIDING=8]=`MANAGED_COLLECTION_PROVIDING`,e[e.CLOUDFLARE_BYPASS_REQUIRED=16]=`CLOUDFLARE_BYPASS_REQUIRED`,e[e.CLOUDFLARE_BYPASS_PROVIDING=16]=`CLOUDFLARE_BYPASS_PROVIDING`,e[e.SETTINGS_UI=32]=`SETTINGS_UI`,e[e.SETTINGS_FORM_PROVIDING=32]=`SETTINGS_FORM_PROVIDING`,e[e.MANGA_SEARCH=64]=`MANGA_SEARCH`,e[e.SEARCH_RESULTS_PROVIDING=64]=`SEARCH_RESULTS_PROVIDING`,e[e.SEARCH_RESULT_PROVIDING=64]=`SEARCH_RESULT_PROVIDING`})(Oe||(Oe={}));var ke;(function(e){e.EVERYONE=`SAFE`,e.MATURE=`MATURE`,e.ADULT=`ADULT`})(ke||(ke={}));var Ae;(function(e){e[e.featured=0]=`featured`,e[e.simpleCarousel=1]=`simpleCarousel`,e[e.prominentCarousel=2]=`prominentCarousel`,e[e.chapterUpdates=3]=`chapterUpdates`,e[e.genres=4]=`genres`})(Ae||(Ae={})),Object.freeze({items:[],metadata:void 0});var g;(function(e){e.Root=`root`,e.Text=`text`,e.Directive=`directive`,e.Comment=`comment`,e.Script=`script`,e.Style=`style`,e.Tag=`tag`,e.CDATA=`cdata`,e.Doctype=`doctype`})(g||(g={}));function je(e){return e.type===g.Tag||e.type===g.Script||e.type===g.Style}let Me=g.Root,Ne=g.Text,Pe=g.Directive,Fe=g.Comment,Ie=g.Script,Le=g.Style,Re=g.Tag,ze=g.CDATA,Be=g.Doctype;var Ve=class{constructor(){this.parent=null,this.prev=null,this.next=null,this.startIndex=null,this.endIndex=null}get parentNode(){return this.parent}set parentNode(e){this.parent=e}get previousSibling(){return this.prev}set previousSibling(e){this.prev=e}get nextSibling(){return this.next}set nextSibling(e){this.next=e}cloneNode(e=!1){return et(this,e)}},He=class extends Ve{constructor(e){super(),this.data=e}get nodeValue(){return this.data}set nodeValue(e){this.data=e}},Ue=class extends He{constructor(){super(...arguments),this.type=g.Text}get nodeType(){return 3}},We=class extends He{constructor(){super(...arguments),this.type=g.Comment}get nodeType(){return 8}},Ge=class extends He{constructor(e,t){super(t),this.name=e,this.type=g.Directive}get nodeType(){return 1}},Ke=class extends Ve{constructor(e){super(),this.children=e}get firstChild(){return this.children[0]??null}get lastChild(){return this.children.length>0?this.children[this.children.length-1]:null}get childNodes(){return this.children}set childNodes(e){this.children=e}},qe=class extends Ke{constructor(){super(...arguments),this.type=g.CDATA}get nodeType(){return 4}},Je=class extends Ke{constructor(){super(...arguments),this.type=g.Root}get nodeType(){return 9}},Ye=class extends Ke{constructor(e,t,n=[],r=e===`script`?g.Script:e===`style`?g.Style:g.Tag){super(n),this.name=e,this.attribs=t,this.type=r}get nodeType(){return 1}get tagName(){return this.name}set tagName(e){this.name=e}get attributes(){return Object.keys(this.attribs).map(e=>({name:e,value:this.attribs[e],namespace:this[`x-attribsNamespace`]?.[e],prefix:this[`x-attribsPrefix`]?.[e]}))}};function _(e){return je(e)}function Xe(e){return e.type===g.CDATA}function v(e){return e.type===g.Text}function Ze(e){return e.type===g.Comment}function Qe(e){return e.type===g.Directive}function $e(e){return e.type===g.Root}function y(e){return Object.prototype.hasOwnProperty.call(e,`children`)}function et(e,t=!1){let n;if(v(e))n=new Ue(e.data);else if(Ze(e))n=new We(e.data);else if(_(e)){let r=t?tt(e.children):[],i=new Ye(e.name,{...e.attribs},r);r.forEach(e=>e.parent=i),e.namespace!=null&&(i.namespace=e.namespace),e[`x-attribsNamespace`]&&(i[`x-attribsNamespace`]={...e[`x-attribsNamespace`]}),e[`x-attribsPrefix`]&&(i[`x-attribsPrefix`]={...e[`x-attribsPrefix`]}),n=i}else if(Xe(e)){let r=t?tt(e.children):[],i=new qe(r);r.forEach(e=>e.parent=i),n=i}else if($e(e)){let r=t?tt(e.children):[],i=new Je(r);r.forEach(e=>e.parent=i),e[`x-mode`]&&(i[`x-mode`]=e[`x-mode`]),n=i}else if(Qe(e)){let t=new Ge(e.name,e.data);e[`x-name`]!=null&&(t[`x-name`]=e[`x-name`],t[`x-publicId`]=e[`x-publicId`],t[`x-systemId`]=e[`x-systemId`]),n=t}else throw Error(`Not implemented yet: ${e.type}`);return n.startIndex=e.startIndex,n.endIndex=e.endIndex,e.sourceCodeLocation!=null&&(n.sourceCodeLocation=e.sourceCodeLocation),n}function tt(e){let t=e.map(e=>et(e,!0));for(let e=1;e<t.length;e++)t[e].prev=t[e-1],t[e-1].next=t[e];return t}let nt={withStartIndices:!1,withEndIndices:!1,xmlMode:!1};var rt=class{constructor(e,t,n){this.dom=[],this.root=new Je(this.dom),this.done=!1,this.tagStack=[this.root],this.lastNode=null,this.parser=null,typeof t==`function`&&(n=t,t=nt),typeof e==`object`&&(t=e,e=void 0),this.callback=e??null,this.options=t??nt,this.elementCB=n??null}onparserinit(e){this.parser=e}onreset(){this.dom=[],this.root=new Je(this.dom),this.done=!1,this.tagStack=[this.root],this.lastNode=null,this.parser=null}onend(){this.done||(this.done=!0,this.parser=null,this.handleCallback(null))}onerror(e){this.handleCallback(e)}onclosetag(){this.lastNode=null;let e=this.tagStack.pop();this.options.withEndIndices&&(e.endIndex=this.parser.endIndex),this.elementCB&&this.elementCB(e)}onopentag(e,t){let n=new Ye(e,t,void 0,this.options.xmlMode?g.Tag:void 0);this.addNode(n),this.tagStack.push(n)}ontext(e){let{lastNode:t}=this;if(t&&t.type===g.Text)t.data+=e,this.options.withEndIndices&&(t.endIndex=this.parser.endIndex);else{let t=new Ue(e);this.addNode(t),this.lastNode=t}}oncomment(e){if(this.lastNode&&this.lastNode.type===g.Comment){this.lastNode.data+=e;return}let t=new We(e);this.addNode(t),this.lastNode=t}oncommentend(){this.lastNode=null}oncdatastart(){let e=new Ue(``),t=new qe([e]);this.addNode(t),e.parent=t,this.lastNode=e}oncdataend(){this.lastNode=null}onprocessinginstruction(e,t){let n=new Ge(e,t);this.addNode(n)}handleCallback(e){if(typeof this.callback==`function`)this.callback(e,this.dom);else if(e)throw e}addNode(e){let t=this.tagStack[this.tagStack.length-1],n=t.children[t.children.length-1];this.options.withStartIndices&&(e.startIndex=this.parser.startIndex),this.options.withEndIndices&&(e.endIndex=this.parser.endIndex),t.children.push(e),n&&(e.prev=n,n.next=e),e.parent=t,this.lastNode=null}};let it=/["&'<>$\x80-\uFFFF]/g,at=new Map([[34,`&quot;`],[38,`&amp;`],[39,`&apos;`],[60,`&lt;`],[62,`&gt;`]]),ot=String.prototype.codePointAt==null?(e,t)=>(e.charCodeAt(t)&64512)==55296?(e.charCodeAt(t)-55296)*1024+e.charCodeAt(t+1)-56320+65536:e.charCodeAt(t):(e,t)=>e.codePointAt(t);function st(e){let t=``,n=0,r;for(;(r=it.exec(e))!==null;){let i=r.index,a=e.charCodeAt(i),o=at.get(a);o===void 0?(t+=`${e.substring(n,i)}&#x${ot(e,i).toString(16)};`,n=it.lastIndex+=Number((a&64512)==55296)):(t+=e.substring(n,i)+o,n=i+1)}return t+e.substr(n)}function ct(e,t){return function(n){let r,i=0,a=``;for(;r=e.exec(n);)i!==r.index&&(a+=n.substring(i,r.index)),a+=t.get(r[0].charCodeAt(0)),i=r.index+1;return a+n.substring(i)}}let lt=ct(/["&\u00A0]/g,new Map([[34,`&quot;`],[38,`&amp;`],[160,`&nbsp;`]])),ut=ct(/[&<>\u00A0]/g,new Map([[38,`&amp;`],[60,`&lt;`],[62,`&gt;`],[160,`&nbsp;`]])),dt=new Map(`altGlyph.altGlyphDef.altGlyphItem.animateColor.animateMotion.animateTransform.clipPath.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.foreignObject.glyphRef.linearGradient.radialGradient.textPath`.split(`.`).map(e=>[e.toLowerCase(),e])),ft=new Map(`definitionURL.attributeName.attributeType.baseFrequency.baseProfile.calcMode.clipPathUnits.diffuseConstant.edgeMode.filterUnits.glyphRef.gradientTransform.gradientUnits.kernelMatrix.kernelUnitLength.keyPoints.keySplines.keyTimes.lengthAdjust.limitingConeAngle.markerHeight.markerUnits.markerWidth.maskContentUnits.maskUnits.numOctaves.pathLength.patternContentUnits.patternTransform.patternUnits.pointsAtX.pointsAtY.pointsAtZ.preserveAlpha.preserveAspectRatio.primitiveUnits.refX.refY.repeatCount.repeatDur.requiredExtensions.requiredFeatures.specularConstant.specularExponent.spreadMethod.startOffset.stdDeviation.stitchTiles.surfaceScale.systemLanguage.tableValues.targetX.targetY.textLength.viewBox.viewTarget.xChannelSelector.yChannelSelector.zoomAndPan`.split(`.`).map(e=>[e.toLowerCase(),e])),pt=new Set([`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`]);function mt(e){return e.replace(/"/g,`&quot;`)}function ht(e,t){if(!e)return;let n=(t.encodeEntities??t.decodeEntities)===!1?mt:t.xmlMode||t.encodeEntities!==`utf8`?st:lt;return Object.keys(e).map(r=>{let i=e[r]??``;return t.xmlMode===`foreign`&&(r=ft.get(r)??r),!t.emptyAttrs&&!t.xmlMode&&i===``?r:`${r}="${n(i)}"`}).join(` `)}let gt=new Set([`area`,`base`,`basefont`,`br`,`col`,`command`,`embed`,`frame`,`hr`,`img`,`input`,`isindex`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`]);function _t(e,t={}){let n=`length`in e?e:[e],r=``;for(let e=0;e<n.length;e++)r+=vt(n[e],t);return r}function vt(e,t){switch(e.type){case Me:return _t(e.children,t);case Be:case Pe:return St(e);case Fe:return Tt(e);case ze:return wt(e);case Ie:case Le:case Re:return xt(e,t);case Ne:return Ct(e,t)}}let yt=new Set([`mi`,`mo`,`mn`,`ms`,`mtext`,`annotation-xml`,`foreignObject`,`desc`,`title`]),bt=new Set([`svg`,`math`]);function xt(e,t){t.xmlMode===`foreign`&&(e.name=dt.get(e.name)??e.name,e.parent&&yt.has(e.parent.name)&&(t={...t,xmlMode:!1})),!t.xmlMode&&bt.has(e.name)&&(t={...t,xmlMode:`foreign`});let n=`<${e.name}`,r=ht(e.attribs,t);return r&&(n+=` ${r}`),e.children.length===0&&(t.xmlMode?t.selfClosingTags!==!1:t.selfClosingTags&&gt.has(e.name))?(t.xmlMode||(n+=` `),n+=`/>`):(n+=`>`,e.children.length>0&&(n+=_t(e.children,t)),(t.xmlMode||!gt.has(e.name))&&(n+=`</${e.name}>`)),n}function St(e){return`<${e.data}>`}function Ct(e,t){let n=e.data||``;return(t.encodeEntities??t.decodeEntities)!==!1&&!(!t.xmlMode&&e.parent&&pt.has(e.parent.name))&&(n=t.xmlMode||t.encodeEntities!==`utf8`?st(n):ut(n)),n}function wt(e){return`<![CDATA[${e.children[0].data}]]>`}function Tt(e){return`<!--${e.data}-->`}function Et(e,t){return _t(e,t)}function Dt(e,t){return y(e)?e.children.map(e=>Et(e,t)).join(``):``}function Ot(e){return Array.isArray(e)?e.map(Ot).join(``):_(e)?e.name===`br`?`
`:Ot(e.children):Xe(e)?Ot(e.children):v(e)?e.data:``}function kt(e){return Array.isArray(e)?e.map(kt).join(``):y(e)&&!Ze(e)?kt(e.children):v(e)?e.data:``}function At(e){return Array.isArray(e)?e.map(At).join(``):y(e)&&(e.type===g.Tag||Xe(e))?At(e.children):v(e)?e.data:``}function jt(e){return y(e)?e.children:[]}function Mt(e){return e.parent||null}function Nt(e){let t=Mt(e);if(t!=null)return jt(t);let n=[e],{prev:r,next:i}=e;for(;r!=null;)n.unshift(r),{prev:r}=r;for(;i!=null;)n.push(i),{next:i}=i;return n}function Pt(e,t){return e.attribs?.[t]}function Ft(e,t){return e.attribs!=null&&Object.prototype.hasOwnProperty.call(e.attribs,t)&&e.attribs[t]!=null}function It(e){return e.name}function Lt(e){let{next:t}=e;for(;t!==null&&!_(t);)({next:t}=t);return t}function Rt(e){let{prev:t}=e;for(;t!==null&&!_(t);)({prev:t}=t);return t}function zt(e){if(e.prev&&(e.prev.next=e.next),e.next&&(e.next.prev=e.prev),e.parent){let t=e.parent.children,n=t.lastIndexOf(e);n>=0&&t.splice(n,1)}e.next=null,e.prev=null,e.parent=null}function Bt(e,t){let n=t.prev=e.prev;n&&(n.next=t);let r=t.next=e.next;r&&(r.prev=t);let i=t.parent=e.parent;if(i){let n=i.children;n[n.lastIndexOf(e)]=t,e.parent=null}}function Vt(e,t){if(zt(t),t.next=null,t.parent=e,e.children.push(t)>1){let n=e.children[e.children.length-2];n.next=t,t.prev=n}else t.prev=null}function Ht(e,t){zt(t);let{parent:n}=e,r=e.next;if(t.next=r,t.prev=e,e.next=t,t.parent=n,r){if(r.prev=t,n){let e=n.children;e.splice(e.lastIndexOf(r),0,t)}}else n&&n.children.push(t)}function Ut(e,t){if(zt(t),t.parent=e,t.prev=null,e.children.unshift(t)!==1){let n=e.children[1];n.prev=t,t.next=n}else t.next=null}function Wt(e,t){zt(t);let{parent:n}=e;if(n){let r=n.children;r.splice(r.indexOf(e),0,t)}e.prev&&(e.prev.next=t),t.parent=n,t.prev=e.prev,t.next=e,e.prev=t}function Gt(e,t,n=!0,r=1/0){return Kt(e,Array.isArray(t)?t:[t],n,r)}function Kt(e,t,n,r){let i=[],a=[Array.isArray(t)?t:[t]],o=[0];for(;;){if(o[0]>=a[0].length){if(o.length===1)return i;a.shift(),o.shift();continue}let t=a[0][o[0]++];if(e(t)&&(i.push(t),--r<=0))return i;n&&y(t)&&t.children.length>0&&(o.unshift(0),a.unshift(t.children))}}function qt(e,t){return t.find(e)}function Jt(e,t,n=!0){let r=Array.isArray(t)?t:[t];for(let t=0;t<r.length;t++){let i=r[t];if(_(i)&&e(i))return i;if(n&&y(i)&&i.children.length>0){let t=Jt(e,i.children,!0);if(t)return t}}return null}function Yt(e,t){return(Array.isArray(t)?t:[t]).some(t=>_(t)&&e(t)||y(t)&&Yt(e,t.children))}function Xt(e,t){let n=[],r=[Array.isArray(t)?t:[t]],i=[0];for(;;){if(i[0]>=r[0].length){if(r.length===1)return n;r.shift(),i.shift();continue}let t=r[0][i[0]++];_(t)&&e(t)&&n.push(t),y(t)&&t.children.length>0&&(i.unshift(0),r.unshift(t.children))}}let Zt={tag_name(e){return typeof e==`function`?t=>_(t)&&e(t.name):e===`*`?_:t=>_(t)&&t.name===e},tag_type(e){return typeof e==`function`?t=>e(t.type):t=>t.type===e},tag_contains(e){return typeof e==`function`?t=>v(t)&&e(t.data):t=>v(t)&&t.data===e}};function Qt(e,t){return typeof t==`function`?n=>_(n)&&t(n.attribs[e]):n=>_(n)&&n.attribs[e]===t}function $t(e,t){return n=>e(n)||t(n)}function en(e){let t=Object.keys(e).map(t=>{let n=e[t];return Object.prototype.hasOwnProperty.call(Zt,t)?Zt[t](n):Qt(t,n)});return t.length===0?null:t.reduce($t)}function tn(e,t){let n=en(e);return n?n(t):!0}function nn(e,t,n,r=1/0){let i=en(e);return i?Gt(i,t,n,r):[]}function rn(e,t,n=!0){return Array.isArray(t)||(t=[t]),Jt(Qt(`id`,e),t,n)}function an(e,t,n=!0,r=1/0){return Gt(Zt.tag_name(e),t,n,r)}function on(e,t,n=!0,r=1/0){return Gt(Qt(`class`,e),t,n,r)}function sn(e,t,n=!0,r=1/0){return Gt(Zt.tag_type(e),t,n,r)}function cn(e){let t=e.length;for(;--t>=0;){let n=e[t];if(t>0&&e.lastIndexOf(n,t-1)>=0){e.splice(t,1);continue}for(let r=n.parent;r;r=r.parent)if(e.includes(r)){e.splice(t,1);break}}return e}var b;(function(e){e[e.DISCONNECTED=1]=`DISCONNECTED`,e[e.PRECEDING=2]=`PRECEDING`,e[e.FOLLOWING=4]=`FOLLOWING`,e[e.CONTAINS=8]=`CONTAINS`,e[e.CONTAINED_BY=16]=`CONTAINED_BY`})(b||(b={}));function ln(e,t){let n=[],r=[];if(e===t)return 0;let i=y(e)?e:e.parent;for(;i;)n.unshift(i),i=i.parent;for(i=y(t)?t:t.parent;i;)r.unshift(i),i=i.parent;let a=Math.min(n.length,r.length),o=0;for(;o<a&&n[o]===r[o];)o++;if(o===0)return b.DISCONNECTED;let s=n[o-1],c=s.children,l=n[o],u=r[o];return c.indexOf(l)>c.indexOf(u)?s===t?b.FOLLOWING|b.CONTAINED_BY:b.FOLLOWING:s===e?b.PRECEDING|b.CONTAINS:b.PRECEDING}function un(e){return e=e.filter((e,t,n)=>!n.includes(e,t+1)),e.sort((e,t)=>{let n=ln(e,t);return n&b.PRECEDING?-1:n&b.FOLLOWING?1:0}),e}function dn(e){let t=_n(yn,e);return t?t.name===`feed`?fn(t):pn(t):null}function fn(e){let t=e.children,n={type:`atom`,items:an(`entry`,t).map(e=>{let{children:t}=e,n={media:gn(t)};x(n,`id`,`id`,t),x(n,`title`,`title`,t);let r=_n(`link`,t)?.attribs.href;r&&(n.link=r);let i=vn(`summary`,t)||vn(`content`,t);i&&(n.description=i);let a=vn(`updated`,t);return a&&(n.pubDate=new Date(a)),n})};x(n,`id`,`id`,t),x(n,`title`,`title`,t);let r=_n(`link`,t)?.attribs.href;r&&(n.link=r),x(n,`description`,`subtitle`,t);let i=vn(`updated`,t);return i&&(n.updated=new Date(i)),x(n,`author`,`email`,t,!0),n}function pn(e){let t=_n(`channel`,e.children)?.children??[],n={type:e.name.substr(0,3),id:``,items:an(`item`,e.children).map(e=>{let{children:t}=e,n={media:gn(t)};x(n,`id`,`guid`,t),x(n,`title`,`title`,t),x(n,`link`,`link`,t),x(n,`description`,`description`,t);let r=vn(`pubDate`,t)||vn(`dc:date`,t);return r&&(n.pubDate=new Date(r)),n})};x(n,`title`,`title`,t),x(n,`link`,`link`,t),x(n,`description`,`description`,t);let r=vn(`lastBuildDate`,t);return r&&(n.updated=new Date(r)),x(n,`author`,`managingEditor`,t,!0),n}let mn=[`url`,`type`,`lang`],hn=[`fileSize`,`bitrate`,`framerate`,`samplingrate`,`channels`,`duration`,`height`,`width`];function gn(e){return an(`media:content`,e).map(e=>{let{attribs:t}=e,n={medium:t.medium,isDefault:!!t.isDefault};for(let e of mn)t[e]&&(n[e]=t[e]);for(let e of hn)t[e]&&(n[e]=parseInt(t[e],10));return t.expression&&(n.expression=t.expression),n})}function _n(e,t){return an(e,t,!0,1)[0]}function vn(e,t,n=!1){return kt(an(e,t,n,1)).trim()}function x(e,t,n,r,i=!1){let a=vn(n,r,i);a&&(e[t]=a)}function yn(e){return e===`rss`||e===`feed`||e===`rdf:RDF`}var bn=c({DocumentPosition:()=>b,append:()=>Ht,appendChild:()=>Vt,compareDocumentPosition:()=>ln,existsOne:()=>Yt,filter:()=>Gt,find:()=>Kt,findAll:()=>Xt,findOne:()=>Jt,findOneChild:()=>qt,getAttributeValue:()=>Pt,getChildren:()=>jt,getElementById:()=>rn,getElements:()=>nn,getElementsByClassName:()=>on,getElementsByTagName:()=>an,getElementsByTagType:()=>sn,getFeed:()=>dn,getInnerHTML:()=>Dt,getName:()=>It,getOuterHTML:()=>Et,getParent:()=>Mt,getSiblings:()=>Nt,getText:()=>Ot,hasAttrib:()=>Ft,hasChildren:()=>y,innerText:()=>At,isCDATA:()=>Xe,isComment:()=>Ze,isDocument:()=>$e,isTag:()=>_,isText:()=>v,nextElementSibling:()=>Lt,prepend:()=>Wt,prependChild:()=>Ut,prevElementSibling:()=>Rt,removeElement:()=>zt,removeSubsets:()=>cn,replaceElement:()=>Bt,testElement:()=>tn,textContent:()=>kt,uniqueSort:()=>un});let xn={_useHtmlParser2:!1};function Sn(e,t){if(!e)return t??xn;let n={_useHtmlParser2:!!e.xmlMode,...t,...e};return e.xml?(n._useHtmlParser2=!0,n.xmlMode=!0,e.xml!==!0&&Object.assign(n,e.xml)):e.xmlMode&&(n._useHtmlParser2=!0),n}var Cn=c({contains:()=>jn,extract:()=>Mn,html:()=>En,merge:()=>Nn,parseHTML:()=>kn,root:()=>An,text:()=>On,xml:()=>Dn});function wn(e,t,n){return e?e(t??e._root.children,null,void 0,n).toString():``}function Tn(e,t){return!t&&typeof e==`object`&&!!e&&!(`length`in e)&&!(`type`in e)}function En(e,t){let n=Tn(e)?(t=e,void 0):e,r={...this===null||this===void 0?void 0:this._options,...Sn(t)};return wn(this,n,r)}function Dn(e){let t={...this._options,xmlMode:!0};return wn(this,e,t)}function On(e){let t=e??(this?this.root():[]),n=``;for(let e=0;e<t.length;e++)n+=kt(t[e]);return n}function kn(e,t,n=typeof t==`boolean`?t:!1){if(!e||typeof e!=`string`)return null;typeof t==`boolean`&&(n=t);let r=this.load(e,this._options,!1);return n||r(`script`).remove(),[...r.root()[0].children]}function An(){return this(this._root)}function jn(e,t){if(t===e)return!1;let n=t;for(;n&&n!==n.parent;)if(n=n.parent,n===e)return!0;return!1}function Mn(e){return this.root().extract(e)}function Nn(e,t){if(!Pn(e)||!Pn(t))return;let n=e.length,r=+t.length;for(let i=0;i<r;i++)e[n++]=t[i];return e.length=n,e}function Pn(e){if(Array.isArray(e))return!0;if(typeof e!=`object`||!e||!(`length`in e)||typeof e.length!=`number`||e.length<0)return!1;for(let t=0;t<e.length;t++)if(!(t in e))return!1;return!0}function Fn(e){return e.cheerio!=null}function In(e){return e.replace(/[._-](\w|$)/g,(e,t)=>t.toUpperCase())}function Ln(e){return e.replace(/[A-Z]/g,`-$&`).toLowerCase()}function S(e,t){let n=e.length;for(let r=0;r<n;r++)t(e[r],r);return e}var Rn;(function(e){e[e.LowerA=97]=`LowerA`,e[e.LowerZ=122]=`LowerZ`,e[e.UpperA=65]=`UpperA`,e[e.UpperZ=90]=`UpperZ`,e[e.Exclamation=33]=`Exclamation`})(Rn||(Rn={}));function zn(e){if(typeof e!=`string`)return!1;let t=e.indexOf(`<`);if(t===-1||t>e.length-3)return!1;let n=e.charCodeAt(t+1);return(n>=Rn.LowerA&&n<=Rn.LowerZ||n>=Rn.UpperA&&n<=Rn.UpperZ||n===Rn.Exclamation)&&e.includes(`>`,t+2)}let Bn=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]),Vn=String.fromCodePoint??(e=>{let t=``;return e>65535&&(e-=65536,t+=String.fromCharCode(e>>>10&1023|55296),e=56320|e&1023),t+=String.fromCharCode(e),t});function Hn(e){return e>=55296&&e<=57343||e>1114111?65533:Bn.get(e)??e}function Un(e){let t=typeof atob==`function`?atob(e):typeof Buffer.from==`function`?Buffer.from(e,`base64`).toString(`binary`):new Buffer(e,`base64`).toString(`binary`),n=t.length&-2,r=new Uint16Array(n/2);for(let e=0,i=0;e<n;e+=2){let n=t.charCodeAt(e),a=t.charCodeAt(e+1);r[i++]=n|a<<8}return r}let Wn=Un(`QR08ALkAAgH6AYsDNQR2BO0EPgXZBQEGLAbdBxMISQrvCmQLfQurDKQNLw4fD4YPpA+6D/IPAAAAAAAAAAAAAAAAKhBMEY8TmxUWF2EYLBkxGuAa3RsJHDscWR8YIC8jSCSIJcMl6ie3Ku8rEC0CLjoupS7kLgAIRU1hYmNmZ2xtbm9wcnN0dVQAWgBeAGUAaQBzAHcAfgCBAIQAhwCSAJoAoACsALMAbABpAGcAO4DGAMZAUAA7gCYAJkBjAHUAdABlADuAwQDBQHIiZXZlAAJhAAFpeW0AcgByAGMAO4DCAMJAEGRyAADgNdgE3XIAYQB2AGUAO4DAAMBA8CFoYZFj4SFjcgBhZAAAoFMqAAFncIsAjgBvAG4ABGFmAADgNdg43fAlbHlGdW5jdGlvbgCgYSBpAG4AZwA7gMUAxUAAAWNzpACoAHIAAOA12Jzc6SFnbgCgVCJpAGwAZABlADuAwwDDQG0AbAA7gMQAxEAABGFjZWZvcnN1xQDYANoA7QDxAPYA+QD8AAABY3LJAM8AayNzbGFzaAAAoBYidgHTANUAAKDnKmUAZAAAoAYjeQARZIABY3J0AOAA5QDrAGEidXNlAACgNSLuI291bGxpcwCgLCFhAJJjcgAA4DXYBd1wAGYAAOA12Dnd5SF2ZdhiYwDyAOoAbSJwZXEAAKBOIgAHSE9hY2RlZmhpbG9yc3UXARoBHwE6AVIBVQFiAWQBZgGCAakB6QHtAfIBYwB5ACdkUABZADuAqQCpQIABY3B5ACUBKAE1AfUhdGUGYWmg0iJ0KGFsRGlmZmVyZW50aWFsRAAAoEUhbCJleXMAAKAtIQACYWVpb0EBRAFKAU0B8iFvbgxhZABpAGwAO4DHAMdAcgBjAAhhbiJpbnQAAKAwIm8AdAAKYQABZG5ZAV0BaSJsbGEAuGB0I2VyRG90ALdg8gA5AWkAp2NyImNsZQAAAkRNUFRwAXQBeQF9AW8AdAAAoJkiaSJudXMAAKCWIuwhdXMAoJUiaSJtZXMAAKCXIm8AAAFjc4cBlAFrKndpc2VDb250b3VySW50ZWdyYWwAAKAyImUjQ3VybHkAAAFEUZwBpAFvJXVibGVRdW90ZQAAoB0gdSJvdGUAAKAZIAACbG5wdbABtgHNAdgBbwBuAGWgNyIAoHQqgAFnaXQAvAHBAcUB8iJ1ZW50AKBhIm4AdAAAoC8i7yV1ckludGVncmFsAKAuIgABZnLRAdMBAKACIe8iZHVjdACgECJuLnRlckNsb2Nrd2lzZUNvbnRvdXJJbnRlZ3JhbAAAoDMi7yFzcwCgLypjAHIAAOA12J7ccABDoNMiYQBwAACgTSKABURKU1phY2VmaW9zAAsCEgIVAhgCGwIsAjQCOQI9AnMCfwNvoEUh9CJyYWhkAKARKWMAeQACZGMAeQAFZGMAeQAPZIABZ3JzACECJQIoAuchZXIAoCEgcgAAoKEhaAB2AACg5CoAAWF5MAIzAvIhb24OYRRkbAB0oAciYQCUY3IAAOA12AfdAAFhZkECawIAAWNtRQJnAvIjaXRpY2FsAAJBREdUUAJUAl8CYwJjInV0ZQC0YG8AdAFZAloC2WJiJGxlQWN1dGUA3WJyImF2ZQBgYGkibGRlANxi7yFuZACgxCJmJWVyZW50aWFsRAAAoEYhcAR9AgAAAAAAAIECjgIAABoDZgAA4DXYO91EoagAhQKJAm8AdAAAoNwgcSJ1YWwAAKBQIuIhbGUAA0NETFJVVpkCqAK1Au8C/wIRA28AbgB0AG8AdQByAEkAbgB0AGUAZwByAGEA7ADEAW8AdAKvAgAAAACwAqhgbiNBcnJvdwAAoNMhAAFlb7kC0AJmAHQAgAFBUlQAwQLGAs0CciJyb3cAAKDQIekkZ2h0QXJyb3cAoNQhZQDlACsCbgBnAAABTFLWAugC5SFmdAABQVLcAuECciJyb3cAAKD4J+kkZ2h0QXJyb3cAoPon6SRnaHRBcnJvdwCg+SdpImdodAAAAUFU9gL7AnIicm93AACg0iFlAGUAAKCoInAAQQIGAwAAAAALA3Iicm93AACg0SFvJHduQXJyb3cAAKDVIWUlcnRpY2FsQmFyAACgJSJuAAADQUJMUlRhJAM2AzoDWgNxA3oDciJyb3cAAKGTIUJVLAMwA2EAcgAAoBMpcCNBcnJvdwAAoPUhciJldmUAEWPlIWZ00gJDAwAASwMAAFIDaSVnaHRWZWN0b3IAAKBQKWUkZVZlY3RvcgAAoF4p5SJjdG9yQqC9IWEAcgAAoFYpaSJnaHQA1AFiAwAAaQNlJGVWZWN0b3IAAKBfKeUiY3RvckKgwSFhAHIAAKBXKWUAZQBBoKQiciJyb3cAAKCnIXIAcgBvAPcAtAIAAWN0gwOHA3IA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YwAAoN8i4SFycnCgtiEAoD0pgKIqImJjZG9zACsVMBU6FT4VQRVyImNhcAAAoEgqAAFhdTQVNxVwAACgRipwAACgSipvAHQAAKCNInIAAKBFKgDgKiIA/gACYWxydksVURVuFXMVcgByAG2gtyEAoDwpeQCAAWV2dwBYFWUVaRVxAHACXxUAAAAAYxVyAGUA4wAXFXUA4wAZFWUAZQAAoM4iZSJkZ2UAAKDPImUAbgA7gKQApEBlI2Fycm93AAABbHJ7FX8V5SFmdACgtiFpImdodAAAoLchZQDkAG0VAAFjaYsVkRVvAG4AaQBuAPQAkwFuAHQAAKAxImwiY3R5AACgLSOACUFIYWJjZGVmaGlqbG9yc3R1d3oAuBW7Fb8V1RXgFegV+RUKFhUWHxZUFlcWZRbFFtsW7xb7FgUXChdyAPIAtAJhAHIAAKBlKQACZ2xyc8YVyhXOFdAV5yFlcgCgICDlIXRoAKA4IfIA9QxoAHagECAAoKMiawHZFd4VYSJyb3cAAKAPKWEA4wBfAgABYXnkFecV8iFvbg9hNGQAoUYhYW/tFfQVAAFnciEC8RVyAACgyiF0InNlcQAAoHcqgAFnbG0A/xUCFgUWO4CwALBAdABhALRjcCJ0eXYAAKCxKQABaXIOFhIW8yFodACgfykA4DXYId1hAHIAAAFschsWHRYAoMMhAKDCIYACYWVnc3YAKBauAjYWOhY+Fm0AAKHEIm9zLhY0Fm4AZABzoMQi9SFpdACgZiZhIm1tYQDdY2kAbgAAoPIiAKH3AGlvQxZRFmQAZQAAgfcAO29KFksW90BuI3RpbWVzAACgxyJuAPgAUBZjAHkAUmRjAG8CXhYAAAAAYhZyAG4AAKAeI28AcAAAoA0jgAJscHR1dwBuFnEWdRaSFp4W7CFhciRgZgAA4DXYVd0AotkCZW1wc30WhBaJFo0WcQBkoFAibwB0AACgUSJpIm51cwAAoDgi7CF1cwCgFCLxInVhcmUAoKEiYgBsAGUAYgBhAHIAdwBlAGQAZwDlANcAbgCAAWFkaAClFqoWtBZyAHIAbwD3APUMbwB3AG4AYQByAHIAbwB3APMA8xVhI3Jwb29uAAABbHK8FsAWZQBmAPQAHBZpAGcAaAD0AB4WYgHJFs8WawBhAHIAbwD3AJILbwLUFgAAAADYFnIAbgAAoB8jbwBwAACgDCOAAWNvdADhFukW7BYAAXJ55RboFgDgNdi53FVkbAAAoPYp8iFvaxFhAAFkcvMW9xZvAHQAAKDxImkA5qC/JVsSAAFhaP8WAhdyAPIANQNhAPIA1wvhIm5nbGUAoKYpAAFjaQ4XEBd5AF9k5yJyYXJyAKD/JwAJRGFjZGVmZ2xtbm9wcXJzdHV4MRc4F0YXWxcyBF4XaRd5F40XrBe0F78X2RcVGCEYLRg1GEAYAAFEbzUXgRZvAPQA+BUAAWNzPBdCF3UAdABlADuA6QDpQPQhZXIAoG4qAAJhaW95TRdQF1YXWhfyIW9uG2FyAGOgViI7gOoA6kDsIW9uAKBVIk1kbwB0ABdhAAFEcmIXZhdvAHQAAKBSIgDgNdgi3XKhmipuF3QXYQB2AGUAO4DoAOhAZKCWKm8AdAAAoJgqgKGZKmlscwCAF4UXhxfuInRlcnMAoOcjAKATIWSglSpvAHQAAKCXKoABYXBzAJMXlheiF2MAcgATYXQAeQBzogUinxcAAAAAoRdlAHQAAKAFInAAMaADIDMBqRerFwCgBCAAoAUgAAFnc7AXsRdLYXAAAKACIAABZ3C4F7sXbwBuABlhZgAA4DXYVt2AAWFscwDFF8sXzxdyAHOg1SJsAACg4yl1AHMAAKBxKmkAAKG1A2x21RfYF28AbgC1Y/VjAAJjc3V24BfoF/0XEBgAAWlv5BdWF3IAYwAAoFYiaQLuFwAAAADwF+0ADQThIW50AAFnbPUX+Rd0AHIAAKCWKuUhc3MAoJUqgAFhZWkAAxgGGAoYbABzAD1gcwB0AACgXyJ2AESgYSJEAACgeCrwImFyc2wAoOUpAAFEYRkYHRhvAHQAAKBTInIAcgAAoHEpgAFjZGkAJxgqGO0XcgAAoC8hbwD0AIwCAAFhaDEYMhi3YzuA8ADwQAABbXI5GD0YbAA7gOsA60BvAACgrCCAAWNpcABGGEgYSxhsACFgcwD0ACwEAAFlb08YVxhjAHQAYQB0AGkAbwDuABoEbgBlAG4AdABpAGEAbADlADME4Ql1GAAAgRgAAIMYiBgAAAAAoRilGAAAqhgAALsYvhjRGAAA1xgnGWwAbABpAG4AZwBkAG8AdABzAGUA8QBlF3kARGRtImFsZQAAoEAmgAFpbHIAjRiRGJ0Y7CFpZwCgA/tpApcYAAAAAJoYZwAAoAD7aQBnAACgBPsA4DXYI93sIWlnAKAB++whaWcA4GYAagCAAWFsdACvGLIYthh0AACgbSZpAGcAAKAC+24AcwAAoLElbwBmAJJh8AHCGAAAxhhmAADgNdhX3QABYWvJGMwYbADsAGsEdqDUIgCg2SphI3J0aW50AACgDSoAAWFv2hgiGQABY3PeGB8ZsQPnGP0YBRkSGRUZAAAdGbID7xjyGPQY9xj5GAAA+xg7gL0AvUAAoFMhO4C8ALxAAKBVIQCgWSEAoFshswEBGQAAAxkAoFQhAKBWIbQCCxkOGQAAAAAQGTuAvgC+QACgVyEAoFwhNQAAoFghtgEZGQAAGxkAoFohAKBdITgAAKBeIWwAAKBEIHcAbgAAoCIjYwByAADgNdi73IAIRWFiY2RlZmdpamxub3JzdHYARhlKGVoZXhlmGWkZkhmWGZkZnRmgGa0ZxhnLGc8Z4BkjGmygZyIAoIwqgAFjbXAAUBlTGVgZ9SF0ZfVhbQBhAOSgswM6FgCghipyImV2ZQAfYQABaXliGWUZcgBjAB1hM2RvAHQAIWGAoWUibHFzAMYEcBl6GfGhZSLOBAAAdhlsAGEAbgD0AN8EgKF+KmNkbACBGYQZjBljAACgqSpvAHQAb6CAKmyggioAoIQqZeDbIgD+cwAAoJQqcgAA4DXYJN3noGsirATtIWVsAKA3IWMAeQBTZIChdyJFYWoApxmpGasZAKCSKgCgpSoAoKQqAAJFYWVztBm2Gb0ZwhkAoGkicABwoIoq8iFveACgiipxoIgq8aCIKrUZaQBtAACg5yJwAGYAAOA12FjdYQB2AOUAYwIAAWNp0xnWGXIAAKAKIW0AAKFzImVs3BneGQCgjioAoJAqAIM+ADtjZGxxco0E6xn0GfgZ/BkBGgABY2nvGfEZAKCnKnIAAKB6Km8AdAAAoNci0CFhcgCglSl1ImVzdAAAoHwqgAJhZGVscwAKGvQZFhrVBCAa8AEPGgAAFBpwAHIAbwD4AFkZcgAAoHgpcQAAAWxxxAQbGmwAZQBzAPMASRlpAO0A5AQAAWVuJxouGnIjdG5lcXEAAOBpIgD+xQAsGgAFQWFiY2Vma29zeUAaQxpmGmoabRqDGocalhrCGtMacgDyAMwCAAJpbG1yShpOGlAaVBpyAHMA8ABxD2YAvWBpAGwA9AASBQABZHJYGlsaYwB5AEpkAKGUIWN3YBpkGmkAcgAAoEgpAKCtIWEAcgAAoA8h6SFyYyVhgAFhbHIAcxp7Gn8a8iF0c3WgZSZpAHQAAKBlJuwhaXAAoCYg4yFvbgCguSJyAADgNdgl3XMAAAFld4wakRphInJvdwAAoCUpYSJyb3cAAKAmKYACYW1vcHIAnxqjGqcauhq+GnIAcgAAoP8h9CFodACgOyJrAAABbHKsGrMaZSRmdGFycm93AACgqSHpJGdodGFycm93AKCqIWYAAOA12Fnd4iFhcgCgFSCAAWNsdADIGswa0BpyAADgNdi93GEAcwDoAGka8iFvaydhAAFicNca2xr1IWxsAKBDIOghZW4AoBAg4Qr2GgAA/RoAAAgbExsaGwAAIRs7GwAAAAA+G2IbmRuVG6sbAACyG80b0htjAHUAdABlADuA7QDtQAChYyBpeQEbBhtyAGMAO4DuAO5AOGQAAWN4CxsNG3kANWRjAGwAO4ChAKFAAAFmcssCFhsA4DXYJt1yAGEAdgBlADuA7ADsQIChSCFpbm8AJxsyGzYbAAFpbisbLxtuAHQAAKAMKnQAAKAtIuYhaW4AoNwpdABhAACgKSHsIWlnM2GAAWFvcABDG1sbXhuAAWNndABJG0sbWRtyACthgAFlbHAAcQVRG1UbaQBuAOUAyAVhAHIA9AByBWgAMWFmAACgtyJlAGQAtWEAoggiY2ZvdGkbbRt1G3kb4SFyZQCgBSFpAG4AdKAeImkAZQAAoN0pZABvAPQAWxsAoisiY2VscIEbhRuPG5QbYQBsAACguiIAAWdyiRuNG2UAcgDzACMQ4wCCG2EicmhrAACgFyryIW9kAKA8KgACY2dwdJ8boRukG6gbeQBRZG8AbgAvYWYAAOA12FrdYQC5Y3UAZQBzAHQAO4C/AL9AAAFjabUbuRtyAADgNdi+3G4AAKIIIkVkc3bCG8QbyBvQAwCg+SJvAHQAAKD1Inag9CIAoPMiaaBiIOwhZGUpYesB1hsAANkbYwB5AFZkbAA7gO8A70AAA2NmbW9zdeYb7hvyG/Ub+hsFHAABaXnqG+0bcgBjADVhOWRyAADgNdgn3eEhdGg3YnAAZgAA4DXYW93jAf8bAAADHHIAAOA12L/c8iFjeVhk6yFjeVRkAARhY2ZnaGpvcxUcGhwiHCYcKhwtHDAcNRzwIXBhdqC6A/BjAAFleR4cIRzkIWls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ZmdobG1vcHJzdHV3CiwNLBEsHSwnLDEsQCxLLFIsYix6LIQsjyzLLOgs7Sz/LAotcgDyAAkDYQByAACgYykAAWNyFSwbLHUAdABlADuA+gD6QPIACQ1yAOMBIywAACUseQBeZHYAZQBtYQABaXkrLDAscgBjADuA+wD7QENkgAFhYmgANyw6LD0scgDyANEO7CFhY3FhYQDyAOAOAAFpckQsSCzzIWh0AKB+KQDgNdgy3XIAYQB2AGUAO4D5APlAYQFWLF8scgAAAWxyWixcLACgvyEAoL4hbABrAACggCUAAWN0Zix2LG8CbCwAAAAAcyxyAG4AZaAcI3IAAKAcI28AcAAAoA8jcgBpAACg+CUAAWFsfiyBLGMAcgBrYTuAqACoQAABZ3CILIssbwBuAHNhZgAA4DXYZt0AA2FkaGxzdZksniynLLgsuyzFLHIAcgBvAPcACQ1vAHcAbgBhAHIAcgBvAPcA2A5hI3Jwb29uAAABbHKvLLMsZQBmAPQAWyxpAGcAaAD0AF0sdQDzAKYOaQAAocUDaGzBLMIs0mNvAG4AxWPwI2Fycm93cwCgyCGAAWNpdADRLOEs5CxvAtcsAAAAAN4scgBuAGWgHSNyAACgHSNvAHAAAKAOI24AZwBvYXIAaQAAoPklYwByAADgNdjK3IABZGlyAPMs9yz6LG8AdAAAoPAi7CFkZWlhaQBmoLUlAKC0JQABYW0DLQYtcgDyAMosbAA7gPwA/EDhIm5nbGUAoKcpgAdBQkRhY2RlZmxub3Byc3oAJy0qLTAtNC2bLZ0toS2/LcMtxy3TLdgt3C3gLfwtcgDyABADYQByAHag6CoAoOkqYQBzAOgA/gIAAW5yOC08LechcnQAoJwpgANla25wcnN0AJkpSC1NLVQtXi1iLYItYQBwAHAA4QAaHG8AdABoAGkAbgDnAKEXgAFoaXIAoSmzJFotbwBwAPQAdCVooJUh7wD4JgABaXVmLWotZwBtAOEAuygAAWJwbi14LXMjZXRuZXEAceCKIgD+AODLKgD+cyNldG5lcQBx4IsiAP4A4MwqAP4AAWhyhi2KLWUAdADhABIraSNhbmdsZQAAAWxyki2WLeUhZnQAoLIiaSJnaHQAAKCzInkAMmThIXNoAKCiIoABZWxyAKcttC24LWKiKCKuLQAAAACyLWEAcgAAoLsicQAAoFoi7CFpcACg7iIAAWJ0vC1eD2EA8gBfD3IAAOA12DPddAByAOkAlS1zAHUAAAFicM0t0C0A4IIi0iAA4IMi0iBwAGYAAOA12GfdcgBvAPAAWQt0AHIA6QCaLQABY3XkLegtcgAA4DXYy9wAAWJw7C30LW4AAAFFZXUt8S0A4IoiAP5uAAABRWV/LfktAOCLIgD+6SJnemFnAKCaKYADY2Vmb3BycwANLhAuJS4pLiMuLi40LukhcmN1YQABZGkULiEuAAFiZxguHC5hAHIAAKBfKmUAcaAnIgCgWSLlIXJwAKAYIXIAAOA12DTdcABmAADgNdho3WWgQCJhAHQA6ABqD2MAcgAA4DXYzNzjCuQRUC4AAFQuAABYLmIuAAAAAGMubS5wLnQuAAAAAIguki4AAJouJxIqEnQAcgDpAB0ScgAA4DXYNd0AAUFhWy5eLnIA8gDnAnIA8gCTB75jAAFBYWYuaS5yAPIA4AJyAPIAjAdhAPAAeh5pAHMAAKD7IoABZHB0APgReS6DLgABZmx9LoAuAOA12GnddQDzAP8RaQBtAOUABBIAAUFhiy6OLnIA8gDuAnIA8gCaBwABY3GVLgoScgAA4DXYzdwAAXB0nS6hLmwAdQDzACUScgDpACASAARhY2VmaW9zdbEuvC7ELsguzC7PLtQu2S5jAAABdXm2LrsudABlADuA/QD9QE9kAAFpecAuwy5yAGMAd2FLZG4AO4ClAKVAcgAA4DXYNt1jAHkAV2RwAGYAAOA12GrdYwByAADgNdjO3AABY23dLt8ueQBOZGwAO4D/AP9AAAVhY2RlZmhpb3N38y73Lv8uAi8MLxAvEy8YLx0vIi9jInV0ZQB6YQABYXn7Lv4u8iFvbn5hN2RvAHQAfGEAAWV0Bi8KL3QAcgDmAB8QYQC2Y3IAAOA12DfdYwB5ADZk5yJyYXJyAKDdIXAAZgAA4DXYa91jAHIAAOA12M/cAAFqbiYvKC8AoA0gagAAoAwg`),Gn=Un(`AAJhZ2xxBwARABMAFQBtAg0AAAAAAA8AcAAmYG8AcwAnYHQAPmB0ADxg9SFvdCJg`);var C;(function(e){e[e.VALUE_LENGTH=49152]=`VALUE_LENGTH`,e[e.FLAG13=8192]=`FLAG13`,e[e.BRANCH_LENGTH=8064]=`BRANCH_LENGTH`,e[e.JUMP_TABLE=127]=`JUMP_TABLE`})(C||(C={}));var w;(function(e){e[e.NUM=35]=`NUM`,e[e.SEMI=59]=`SEMI`,e[e.EQUALS=61]=`EQUALS`,e[e.ZERO=48]=`ZERO`,e[e.NINE=57]=`NINE`,e[e.LOWER_A=97]=`LOWER_A`,e[e.LOWER_F=102]=`LOWER_F`,e[e.LOWER_X=120]=`LOWER_X`,e[e.LOWER_Z=122]=`LOWER_Z`,e[e.UPPER_A=65]=`UPPER_A`,e[e.UPPER_F=70]=`UPPER_F`,e[e.UPPER_Z=90]=`UPPER_Z`})(w||(w={}));function Kn(e){return e>=w.ZERO&&e<=w.NINE}function qn(e){return e>=w.UPPER_A&&e<=w.UPPER_F||e>=w.LOWER_A&&e<=w.LOWER_F}function Jn(e){return e>=w.UPPER_A&&e<=w.UPPER_Z||e>=w.LOWER_A&&e<=w.LOWER_Z||Kn(e)}function Yn(e){return e===w.EQUALS||Jn(e)}var T;(function(e){e[e.EntityStart=0]=`EntityStart`,e[e.NumericStart=1]=`NumericStart`,e[e.NumericDecimal=2]=`NumericDecimal`,e[e.NumericHex=3]=`NumericHex`,e[e.NamedEntity=4]=`NamedEntity`})(T||(T={}));var E;(function(e){e[e.Legacy=0]=`Legacy`,e[e.Strict=1]=`Strict`,e[e.Attribute=2]=`Attribute`})(E||(E={}));var Xn=class{constructor(e,t,n){this.decodeTree=e,this.emitCodePoint=t,this.errors=n,this.state=T.EntityStart,this.consumed=1,this.result=0,this.treeIndex=0,this.excess=1,this.decodeMode=E.Strict,this.runConsumed=0}startEntity(e){this.decodeMode=e,this.state=T.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1,this.runConsumed=0}write(e,t){switch(this.state){case T.EntityStart:return e.charCodeAt(t)===w.NUM?(this.state=T.NumericStart,this.consumed+=1,this.stateNumericStart(e,t+1)):(this.state=T.NamedEntity,this.stateNamedEntity(e,t));case T.NumericStart:return this.stateNumericStart(e,t);case T.NumericDecimal:return this.stateNumericDecimal(e,t);case T.NumericHex:return this.stateNumericHex(e,t);case T.NamedEntity:return this.stateNamedEntity(e,t)}}stateNumericStart(e,t){return t>=e.length?-1:(e.charCodeAt(t)|32)===w.LOWER_X?(this.state=T.NumericHex,this.consumed+=1,this.stateNumericHex(e,t+1)):(this.state=T.NumericDecimal,this.stateNumericDecimal(e,t))}stateNumericHex(e,t){for(;t<e.length;){let n=e.charCodeAt(t);if(Kn(n)||qn(n)){let e=n<=w.NINE?n-w.ZERO:(n|32)-w.LOWER_A+10;this.result=this.result*16+e,this.consumed++,t++}else return this.emitNumericEntity(n,3)}return-1}stateNumericDecimal(e,t){for(;t<e.length;){let n=e.charCodeAt(t);if(Kn(n))this.result=this.result*10+(n-w.ZERO),this.consumed++,t++;else return this.emitNumericEntity(n,2)}return-1}emitNumericEntity(e,t){var n;if(this.consumed<=t)return(n=this.errors)==null||n.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(e===w.SEMI)this.consumed+=1;else if(this.decodeMode===E.Strict)return 0;return this.emitCodePoint(Hn(this.result),this.consumed),this.errors&&(e!==w.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(e,t){let{decodeTree:n}=this,r=n[this.treeIndex],i=(r&C.VALUE_LENGTH)>>14;for(;t<e.length;){if(i===0&&(r&C.FLAG13)!==0){let a=(r&C.BRANCH_LENGTH)>>7;if(this.runConsumed===0){let n=r&C.JUMP_TABLE;if(e.charCodeAt(t)!==n)return this.result===0?0:this.emitNotTerminatedNamedEntity();t++,this.excess++,this.runConsumed++}for(;this.runConsumed<a;){if(t>=e.length)return-1;let r=this.runConsumed-1,i=n[this.treeIndex+1+(r>>1)],a=r%2==0?i&255:i>>8&255;if(e.charCodeAt(t)!==a)return this.runConsumed=0,this.result===0?0:this.emitNotTerminatedNamedEntity();t++,this.excess++,this.runConsumed++}this.runConsumed=0,this.treeIndex+=1+(a>>1),r=n[this.treeIndex],i=(r&C.VALUE_LENGTH)>>14}if(t>=e.length)break;let a=e.charCodeAt(t);if(a===w.SEMI&&i!==0&&(r&C.FLAG13)!==0)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);if(this.treeIndex=Zn(n,r,this.treeIndex+Math.max(1,i),a),this.treeIndex<0)return this.result===0||this.decodeMode===E.Attribute&&(i===0||Yn(a))?0:this.emitNotTerminatedNamedEntity();if(r=n[this.treeIndex],i=(r&C.VALUE_LENGTH)>>14,i!==0){if(a===w.SEMI)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);this.decodeMode!==E.Strict&&(r&C.FLAG13)===0&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}t++,this.excess++}return-1}emitNotTerminatedNamedEntity(){var e;let{result:t,decodeTree:n}=this,r=(n[t]&C.VALUE_LENGTH)>>14;return this.emitNamedEntityData(t,r,this.consumed),(e=this.errors)==null||e.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(e,t,n){let{decodeTree:r}=this;return this.emitCodePoint(t===1?r[e]&~(C.VALUE_LENGTH|C.FLAG13):r[e+1],n),t===3&&this.emitCodePoint(r[e+2],n),n}end(){var e;switch(this.state){case T.NamedEntity:return this.result!==0&&(this.decodeMode!==E.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case T.NumericDecimal:return this.emitNumericEntity(0,2);case T.NumericHex:return this.emitNumericEntity(0,3);case T.NumericStart:return(e=this.errors)==null||e.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case T.EntityStart:return 0}}};function Zn(e,t,n,r){let i=(t&C.BRANCH_LENGTH)>>7,a=t&C.JUMP_TABLE;if(i===0)return a!==0&&r===a?n:-1;if(a){let t=r-a;return t<0||t>=i?-1:e[n+t]-1}let o=i+1>>1,s=0,c=i-1;for(;s<=c;){let t=s+c>>>1,i=e[n+(t>>1)]>>(t&1)*8&255;if(i<r)s=t+1;else if(i>r)c=t-1;else return e[n+o+t]}return-1}var D;(function(e){e[e.Tab=9]=`Tab`,e[e.NewLine=10]=`NewLine`,e[e.FormFeed=12]=`FormFeed`,e[e.CarriageReturn=13]=`CarriageReturn`,e[e.Space=32]=`Space`,e[e.ExclamationMark=33]=`ExclamationMark`,e[e.Number=35]=`Number`,e[e.Amp=38]=`Amp`,e[e.SingleQuote=39]=`SingleQuote`,e[e.DoubleQuote=34]=`DoubleQuote`,e[e.Dash=45]=`Dash`,e[e.Slash=47]=`Slash`,e[e.Zero=48]=`Zero`,e[e.Nine=57]=`Nine`,e[e.Semi=59]=`Semi`,e[e.Lt=60]=`Lt`,e[e.Eq=61]=`Eq`,e[e.Gt=62]=`Gt`,e[e.Questionmark=63]=`Questionmark`,e[e.UpperA=65]=`UpperA`,e[e.LowerA=97]=`LowerA`,e[e.UpperF=70]=`UpperF`,e[e.LowerF=102]=`LowerF`,e[e.UpperZ=90]=`UpperZ`,e[e.LowerZ=122]=`LowerZ`,e[e.LowerX=120]=`LowerX`,e[e.OpeningSquareBracket=91]=`OpeningSquareBracket`})(D||(D={}));var O;(function(e){e[e.Text=1]=`Text`,e[e.BeforeTagName=2]=`BeforeTagName`,e[e.InTagName=3]=`InTagName`,e[e.InSelfClosingTag=4]=`InSelfClosingTag`,e[e.BeforeClosingTagName=5]=`BeforeClosingTagName`,e[e.InClosingTagName=6]=`InClosingTagName`,e[e.AfterClosingTagName=7]=`AfterClosingTagName`,e[e.BeforeAttributeName=8]=`BeforeAttributeName`,e[e.InAttributeName=9]=`InAttributeName`,e[e.AfterAttributeName=10]=`AfterAttributeName`,e[e.BeforeAttributeValue=11]=`BeforeAttributeValue`,e[e.InAttributeValueDq=12]=`InAttributeValueDq`,e[e.InAttributeValueSq=13]=`InAttributeValueSq`,e[e.InAttributeValueNq=14]=`InAttributeValueNq`,e[e.BeforeDeclaration=15]=`BeforeDeclaration`,e[e.InDeclaration=16]=`InDeclaration`,e[e.InProcessingInstruction=17]=`InProcessingInstruction`,e[e.BeforeComment=18]=`BeforeComment`,e[e.CDATASequence=19]=`CDATASequence`,e[e.InSpecialComment=20]=`InSpecialComment`,e[e.InCommentLike=21]=`InCommentLike`,e[e.BeforeSpecialS=22]=`BeforeSpecialS`,e[e.BeforeSpecialT=23]=`BeforeSpecialT`,e[e.SpecialStartSequence=24]=`SpecialStartSequence`,e[e.InSpecialTag=25]=`InSpecialTag`,e[e.InEntity=26]=`InEntity`})(O||(O={}));function Qn(e){return e===D.Space||e===D.NewLine||e===D.Tab||e===D.FormFeed||e===D.CarriageReturn}function $n(e){return e===D.Slash||e===D.Gt||Qn(e)}function er(e){return e>=D.LowerA&&e<=D.LowerZ||e>=D.UpperA&&e<=D.UpperZ}var k;(function(e){e[e.NoValue=0]=`NoValue`,e[e.Unquoted=1]=`Unquoted`,e[e.Single=2]=`Single`,e[e.Double=3]=`Double`})(k||(k={}));let A={Cdata:new Uint8Array([67,68,65,84,65,91]),CdataEnd:new Uint8Array([93,93,62]),CommentEnd:new Uint8Array([45,45,62]),ScriptEnd:new Uint8Array([60,47,115,99,114,105,112,116]),StyleEnd:new Uint8Array([60,47,115,116,121,108,101]),TitleEnd:new Uint8Array([60,47,116,105,116,108,101]),TextareaEnd:new Uint8Array([60,47,116,101,120,116,97,114,101,97]),XmpEnd:new Uint8Array([60,47,120,109,112])};var tr=class{constructor({xmlMode:e=!1,decodeEntities:t=!0},n){this.cbs=n,this.state=O.Text,this.buffer=``,this.sectionStart=0,this.index=0,this.entityStart=0,this.baseState=O.Text,this.isSpecial=!1,this.running=!0,this.offset=0,this.currentSequence=void 0,this.sequenceIndex=0,this.xmlMode=e,this.decodeEntities=t,this.entityDecoder=new Xn(e?Gn:Wn,(e,t)=>this.emitCodePoint(e,t))}reset(){this.state=O.Text,this.buffer=``,this.sectionStart=0,this.index=0,this.baseState=O.Text,this.currentSequence=void 0,this.running=!0,this.offset=0}write(e){this.offset+=this.buffer.length,this.buffer=e,this.parse()}end(){this.running&&this.finish()}pause(){this.running=!1}resume(){this.running=!0,this.index<this.buffer.length+this.offset&&this.parse()}stateText(e){e===D.Lt||!this.decodeEntities&&this.fastForwardTo(D.Lt)?(this.index>this.sectionStart&&this.cbs.ontext(this.sectionStart,this.index),this.state=O.BeforeTagName,this.sectionStart=this.index):this.decodeEntities&&e===D.Amp&&this.startEntity()}stateSpecialStartSequence(e){let t=this.sequenceIndex===this.currentSequence.length;if(!(t?$n(e):(e|32)===this.currentSequence[this.sequenceIndex]))this.isSpecial=!1;else if(!t){this.sequenceIndex++;return}this.sequenceIndex=0,this.state=O.InTagName,this.stateInTagName(e)}stateInSpecialTag(e){if(this.sequenceIndex===this.currentSequence.length){if(e===D.Gt||Qn(e)){let t=this.index-this.currentSequence.length;if(this.sectionStart<t){let e=this.index;this.index=t,this.cbs.ontext(this.sectionStart,t),this.index=e}this.isSpecial=!1,this.sectionStart=t+2,this.stateInClosingTagName(e);return}this.sequenceIndex=0}(e|32)===this.currentSequence[this.sequenceIndex]?this.sequenceIndex+=1:this.sequenceIndex===0?this.currentSequence===A.TitleEnd?this.decodeEntities&&e===D.Amp&&this.startEntity():this.fastForwardTo(D.Lt)&&(this.sequenceIndex=1):this.sequenceIndex=Number(e===D.Lt)}stateCDATASequence(e){e===A.Cdata[this.sequenceIndex]?++this.sequenceIndex===A.Cdata.length&&(this.state=O.InCommentLike,this.currentSequence=A.CdataEnd,this.sequenceIndex=0,this.sectionStart=this.index+1):(this.sequenceIndex=0,this.state=O.InDeclaration,this.stateInDeclaration(e))}fastForwardTo(e){for(;++this.index<this.buffer.length+this.offset;)if(this.buffer.charCodeAt(this.index-this.offset)===e)return!0;return this.index=this.buffer.length+this.offset-1,!1}stateInCommentLike(e){e===this.currentSequence[this.sequenceIndex]?++this.sequenceIndex===this.currentSequence.length&&(this.currentSequence===A.CdataEnd?this.cbs.oncdata(this.sectionStart,this.index,2):this.cbs.oncomment(this.sectionStart,this.index,2),this.sequenceIndex=0,this.sectionStart=this.index+1,this.state=O.Text):this.sequenceIndex===0?this.fastForwardTo(this.currentSequence[0])&&(this.sequenceIndex=1):e!==this.currentSequence[this.sequenceIndex-1]&&(this.sequenceIndex=0)}isTagStartChar(e){return this.xmlMode?!$n(e):er(e)}startSpecial(e,t){this.isSpecial=!0,this.currentSequence=e,this.sequenceIndex=t,this.state=O.SpecialStartSequence}stateBeforeTagName(e){if(e===D.ExclamationMark)this.state=O.BeforeDeclaration,this.sectionStart=this.index+1;else if(e===D.Questionmark)this.state=O.InProcessingInstruction,this.sectionStart=this.index+1;else if(this.isTagStartChar(e)){let t=e|32;this.sectionStart=this.index,this.xmlMode?this.state=O.InTagName:t===A.ScriptEnd[2]?this.state=O.BeforeSpecialS:t===A.TitleEnd[2]||t===A.XmpEnd[2]?this.state=O.BeforeSpecialT:this.state=O.InTagName}else e===D.Slash?this.state=O.BeforeClosingTagName:(this.state=O.Text,this.stateText(e))}stateInTagName(e){$n(e)&&(this.cbs.onopentagname(this.sectionStart,this.index),this.sectionStart=-1,this.state=O.BeforeAttributeName,this.stateBeforeAttributeName(e))}stateBeforeClosingTagName(e){Qn(e)||(e===D.Gt?this.state=O.Text:(this.state=this.isTagStartChar(e)?O.InClosingTagName:O.InSpecialComment,this.sectionStart=this.index))}stateInClosingTagName(e){(e===D.Gt||Qn(e))&&(this.cbs.onclosetag(this.sectionStart,this.index),this.sectionStart=-1,this.state=O.AfterClosingTagName,this.stateAfterClosingTagName(e))}stateAfterClosingTagName(e){(e===D.Gt||this.fastForwardTo(D.Gt))&&(this.state=O.Text,this.sectionStart=this.index+1)}stateBeforeAttributeName(e){e===D.Gt?(this.cbs.onopentagend(this.index),this.isSpecial?(this.state=O.InSpecialTag,this.sequenceIndex=0):this.state=O.Text,this.sectionStart=this.index+1):e===D.Slash?this.state=O.InSelfClosingTag:Qn(e)||(this.state=O.InAttributeName,this.sectionStart=this.index)}stateInSelfClosingTag(e){e===D.Gt?(this.cbs.onselfclosingtag(this.index),this.state=O.Text,this.sectionStart=this.index+1,this.isSpecial=!1):Qn(e)||(this.state=O.BeforeAttributeName,this.stateBeforeAttributeName(e))}stateInAttributeName(e){(e===D.Eq||$n(e))&&(this.cbs.onattribname(this.sectionStart,this.index),this.sectionStart=this.index,this.state=O.AfterAttributeName,this.stateAfterAttributeName(e))}stateAfterAttributeName(e){e===D.Eq?this.state=O.BeforeAttributeValue:e===D.Slash||e===D.Gt?(this.cbs.onattribend(k.NoValue,this.sectionStart),this.sectionStart=-1,this.state=O.BeforeAttributeName,this.stateBeforeAttributeName(e)):Qn(e)||(this.cbs.onattribend(k.NoValue,this.sectionStart),this.state=O.InAttributeName,this.sectionStart=this.index)}stateBeforeAttributeValue(e){e===D.DoubleQuote?(this.state=O.InAttributeValueDq,this.sectionStart=this.index+1):e===D.SingleQuote?(this.state=O.InAttributeValueSq,this.sectionStart=this.index+1):Qn(e)||(this.sectionStart=this.index,this.state=O.InAttributeValueNq,this.stateInAttributeValueNoQuotes(e))}handleInAttributeValue(e,t){e===t||!this.decodeEntities&&this.fastForwardTo(t)?(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(t===D.DoubleQuote?k.Double:k.Single,this.index+1),this.state=O.BeforeAttributeName):this.decodeEntities&&e===D.Amp&&this.startEntity()}stateInAttributeValueDoubleQuotes(e){this.handleInAttributeValue(e,D.DoubleQuote)}stateInAttributeValueSingleQuotes(e){this.handleInAttributeValue(e,D.SingleQuote)}stateInAttributeValueNoQuotes(e){Qn(e)||e===D.Gt?(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(k.Unquoted,this.index),this.state=O.BeforeAttributeName,this.stateBeforeAttributeName(e)):this.decodeEntities&&e===D.Amp&&this.startEntity()}stateBeforeDeclaration(e){e===D.OpeningSquareBracket?(this.state=O.CDATASequence,this.sequenceIndex=0):this.state=e===D.Dash?O.BeforeComment:O.InDeclaration}stateInDeclaration(e){(e===D.Gt||this.fastForwardTo(D.Gt))&&(this.cbs.ondeclaration(this.sectionStart,this.index),this.state=O.Text,this.sectionStart=this.index+1)}stateInProcessingInstruction(e){(e===D.Gt||this.fastForwardTo(D.Gt))&&(this.cbs.onprocessinginstruction(this.sectionStart,this.index),this.state=O.Text,this.sectionStart=this.index+1)}stateBeforeComment(e){e===D.Dash?(this.state=O.InCommentLike,this.currentSequence=A.CommentEnd,this.sequenceIndex=2,this.sectionStart=this.index+1):this.state=O.InDeclaration}stateInSpecialComment(e){(e===D.Gt||this.fastForwardTo(D.Gt))&&(this.cbs.oncomment(this.sectionStart,this.index,0),this.state=O.Text,this.sectionStart=this.index+1)}stateBeforeSpecialS(e){let t=e|32;t===A.ScriptEnd[3]?this.startSpecial(A.ScriptEnd,4):t===A.StyleEnd[3]?this.startSpecial(A.StyleEnd,4):(this.state=O.InTagName,this.stateInTagName(e))}stateBeforeSpecialT(e){switch(e|32){case A.TitleEnd[3]:this.startSpecial(A.TitleEnd,4);break;case A.TextareaEnd[3]:this.startSpecial(A.TextareaEnd,4);break;case A.XmpEnd[3]:this.startSpecial(A.XmpEnd,4);break;default:this.state=O.InTagName,this.stateInTagName(e)}}startEntity(){this.baseState=this.state,this.state=O.InEntity,this.entityStart=this.index,this.entityDecoder.startEntity(this.xmlMode?E.Strict:this.baseState===O.Text||this.baseState===O.InSpecialTag?E.Legacy:E.Attribute)}stateInEntity(){let e=this.index-this.offset,t=this.entityDecoder.write(this.buffer,e);if(t>=0)this.state=this.baseState,t===0&&--this.index;else{if(e<this.buffer.length&&this.buffer.charCodeAt(e)===D.Amp){this.state=this.baseState,--this.index;return}this.index=this.offset+this.buffer.length-1}}cleanup(){this.running&&this.sectionStart!==this.index&&(this.state===O.Text||this.state===O.InSpecialTag&&this.sequenceIndex===0?(this.cbs.ontext(this.sectionStart,this.index),this.sectionStart=this.index):(this.state===O.InAttributeValueDq||this.state===O.InAttributeValueSq||this.state===O.InAttributeValueNq)&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=this.index))}shouldContinue(){return this.index<this.buffer.length+this.offset&&this.running}parse(){for(;this.shouldContinue();){let e=this.buffer.charCodeAt(this.index-this.offset);switch(this.state){case O.Text:this.stateText(e);break;case O.SpecialStartSequence:this.stateSpecialStartSequence(e);break;case O.InSpecialTag:this.stateInSpecialTag(e);break;case O.CDATASequence:this.stateCDATASequence(e);break;case O.InAttributeValueDq:this.stateInAttributeValueDoubleQuotes(e);break;case O.InAttributeName:this.stateInAttributeName(e);break;case O.InCommentLike:this.stateInCommentLike(e);break;case O.InSpecialComment:this.stateInSpecialComment(e);break;case O.BeforeAttributeName:this.stateBeforeAttributeName(e);break;case O.InTagName:this.stateInTagName(e);break;case O.InClosingTagName:this.stateInClosingTagName(e);break;case O.BeforeTagName:this.stateBeforeTagName(e);break;case O.AfterAttributeName:this.stateAfterAttributeName(e);break;case O.InAttributeValueSq:this.stateInAttributeValueSingleQuotes(e);break;case O.BeforeAttributeValue:this.stateBeforeAttributeValue(e);break;case O.BeforeClosingTagName:this.stateBeforeClosingTagName(e);break;case O.AfterClosingTagName:this.stateAfterClosingTagName(e);break;case O.BeforeSpecialS:this.stateBeforeSpecialS(e);break;case O.BeforeSpecialT:this.stateBeforeSpecialT(e);break;case O.InAttributeValueNq:this.stateInAttributeValueNoQuotes(e);break;case O.InSelfClosingTag:this.stateInSelfClosingTag(e);break;case O.InDeclaration:this.stateInDeclaration(e);break;case O.BeforeDeclaration:this.stateBeforeDeclaration(e);break;case O.BeforeComment:this.stateBeforeComment(e);break;case O.InProcessingInstruction:this.stateInProcessingInstruction(e);break;case O.InEntity:this.stateInEntity();break}this.index++}this.cleanup()}finish(){this.state===O.InEntity&&(this.entityDecoder.end(),this.state=this.baseState),this.handleTrailingData(),this.cbs.onend()}handleTrailingData(){let e=this.buffer.length+this.offset;this.sectionStart>=e||(this.state===O.InCommentLike?this.currentSequence===A.CdataEnd?this.cbs.oncdata(this.sectionStart,e,0):this.cbs.oncomment(this.sectionStart,e,0):this.state===O.InTagName||this.state===O.BeforeAttributeName||this.state===O.BeforeAttributeValue||this.state===O.AfterAttributeName||this.state===O.InAttributeName||this.state===O.InAttributeValueSq||this.state===O.InAttributeValueDq||this.state===O.InAttributeValueNq||this.state===O.InClosingTagName||this.cbs.ontext(this.sectionStart,e))}emitCodePoint(e,t){this.baseState!==O.Text&&this.baseState!==O.InSpecialTag?(this.sectionStart<this.entityStart&&this.cbs.onattribdata(this.sectionStart,this.entityStart),this.sectionStart=this.entityStart+t,this.index=this.sectionStart-1,this.cbs.onattribentity(e)):(this.sectionStart<this.entityStart&&this.cbs.ontext(this.sectionStart,this.entityStart),this.sectionStart=this.entityStart+t,this.index=this.sectionStart-1,this.cbs.ontextentity(e,this.sectionStart))}};let nr=new Set([`input`,`option`,`optgroup`,`select`,`button`,`datalist`,`textarea`]),j=new Set([`p`]),rr=new Set([`thead`,`tbody`]),ir=new Set([`dd`,`dt`]),ar=new Set([`rt`,`rp`]),or=new Map([[`tr`,new Set([`tr`,`th`,`td`])],[`th`,new Set([`th`])],[`td`,new Set([`thead`,`th`,`td`])],[`body`,new Set([`head`,`link`,`script`])],[`li`,new Set([`li`])],[`p`,j],[`h1`,j],[`h2`,j],[`h3`,j],[`h4`,j],[`h5`,j],[`h6`,j],[`select`,nr],[`input`,nr],[`output`,nr],[`button`,nr],[`datalist`,nr],[`textarea`,nr],[`option`,new Set([`option`])],[`optgroup`,new Set([`optgroup`,`option`])],[`dd`,ir],[`dt`,ir],[`address`,j],[`article`,j],[`aside`,j],[`blockquote`,j],[`details`,j],[`div`,j],[`dl`,j],[`fieldset`,j],[`figcaption`,j],[`figure`,j],[`footer`,j],[`form`,j],[`header`,j],[`hr`,j],[`main`,j],[`nav`,j],[`ol`,j],[`pre`,j],[`section`,j],[`table`,j],[`ul`,j],[`rt`,ar],[`rp`,ar],[`tbody`,rr],[`tfoot`,rr]]),sr=new Set([`area`,`base`,`basefont`,`br`,`col`,`command`,`embed`,`frame`,`hr`,`img`,`input`,`isindex`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`]),cr=new Set([`math`,`svg`]),lr=new Set([`mi`,`mo`,`mn`,`ms`,`mtext`,`annotation-xml`,`foreignobject`,`desc`,`title`]),ur=/\s|\//;var dr=class{constructor(e,t={}){var n,r;this.options=t,this.startIndex=0,this.endIndex=0,this.openTagStart=0,this.tagname=``,this.attribname=``,this.attribvalue=``,this.attribs=null,this.stack=[],this.buffers=[],this.bufferOffset=0,this.writeIndex=0,this.ended=!1,this.cbs=e??{},this.htmlMode=!this.options.xmlMode,this.lowerCaseTagNames=t.lowerCaseTags??this.htmlMode,this.lowerCaseAttributeNames=t.lowerCaseAttributeNames??this.htmlMode,this.recognizeSelfClosing=t.recognizeSelfClosing??!this.htmlMode,this.tokenizer=new(t.Tokenizer??tr)(this.options,this),this.foreignContext=[!this.htmlMode],(r=(n=this.cbs).onparserinit)==null||r.call(n,this)}ontext(e,t){var n,r;let i=this.getSlice(e,t);this.endIndex=t-1,(r=(n=this.cbs).ontext)==null||r.call(n,i),this.startIndex=t}ontextentity(e,t){var n,r;this.endIndex=t-1,(r=(n=this.cbs).ontext)==null||r.call(n,Vn(e)),this.startIndex=t}isVoidElement(e){return this.htmlMode&&sr.has(e)}onopentagname(e,t){this.endIndex=t;let n=this.getSlice(e,t);this.lowerCaseTagNames&&(n=n.toLowerCase()),this.emitOpenTag(n)}emitOpenTag(e){var t,n,r,i;this.openTagStart=this.startIndex,this.tagname=e;let a=this.htmlMode&&or.get(e);if(a)for(;this.stack.length>0&&a.has(this.stack[0]);){let e=this.stack.shift();(n=(t=this.cbs).onclosetag)==null||n.call(t,e,!0)}this.isVoidElement(e)||(this.stack.unshift(e),this.htmlMode&&(cr.has(e)?this.foreignContext.unshift(!0):lr.has(e)&&this.foreignContext.unshift(!1))),(i=(r=this.cbs).onopentagname)==null||i.call(r,e),this.cbs.onopentag&&(this.attribs={})}endOpenTag(e){var t,n;this.startIndex=this.openTagStart,this.attribs&&((n=(t=this.cbs).onopentag)==null||n.call(t,this.tagname,this.attribs,e),this.attribs=null),this.cbs.onclosetag&&this.isVoidElement(this.tagname)&&this.cbs.onclosetag(this.tagname,!0),this.tagname=``}onopentagend(e){this.endIndex=e,this.endOpenTag(!1),this.startIndex=e+1}onclosetag(e,t){var n,r,i,a,o,s,c,l;this.endIndex=t;let u=this.getSlice(e,t);if(this.lowerCaseTagNames&&(u=u.toLowerCase()),this.htmlMode&&(cr.has(u)||lr.has(u))&&this.foreignContext.shift(),this.isVoidElement(u))this.htmlMode&&u===`br`&&((a=(i=this.cbs).onopentagname)==null||a.call(i,`br`),(s=(o=this.cbs).onopentag)==null||s.call(o,`br`,{},!0),(l=(c=this.cbs).onclosetag)==null||l.call(c,`br`,!1));else{let e=this.stack.indexOf(u);if(e!==-1)for(let t=0;t<=e;t++){let i=this.stack.shift();(r=(n=this.cbs).onclosetag)==null||r.call(n,i,t!==e)}else this.htmlMode&&u===`p`&&(this.emitOpenTag(`p`),this.closeCurrentTag(!0))}this.startIndex=t+1}onselfclosingtag(e){this.endIndex=e,this.recognizeSelfClosing||this.foreignContext[0]?(this.closeCurrentTag(!1),this.startIndex=e+1):this.onopentagend(e)}closeCurrentTag(e){var t,n;let r=this.tagname;this.endOpenTag(e),this.stack[0]===r&&((n=(t=this.cbs).onclosetag)==null||n.call(t,r,!e),this.stack.shift())}onattribname(e,t){this.startIndex=e;let n=this.getSlice(e,t);this.attribname=this.lowerCaseAttributeNames?n.toLowerCase():n}onattribdata(e,t){this.attribvalue+=this.getSlice(e,t)}onattribentity(e){this.attribvalue+=Vn(e)}onattribend(e,t){var n,r;this.endIndex=t,(r=(n=this.cbs).onattribute)==null||r.call(n,this.attribname,this.attribvalue,e===k.Double?`"`:e===k.Single?`'`:e===k.NoValue?void 0:null),this.attribs&&!Object.prototype.hasOwnProperty.call(this.attribs,this.attribname)&&(this.attribs[this.attribname]=this.attribvalue),this.attribvalue=``}getInstructionName(e){let t=e.search(ur),n=t<0?e:e.substr(0,t);return this.lowerCaseTagNames&&(n=n.toLowerCase()),n}ondeclaration(e,t){this.endIndex=t;let n=this.getSlice(e,t);if(this.cbs.onprocessinginstruction){let e=this.getInstructionName(n);this.cbs.onprocessinginstruction(`!${e}`,`!${n}`)}this.startIndex=t+1}onprocessinginstruction(e,t){this.endIndex=t;let n=this.getSlice(e,t);if(this.cbs.onprocessinginstruction){let e=this.getInstructionName(n);this.cbs.onprocessinginstruction(`?${e}`,`?${n}`)}this.startIndex=t+1}oncomment(e,t,n){var r,i,a,o;this.endIndex=t,(i=(r=this.cbs).oncomment)==null||i.call(r,this.getSlice(e,t-n)),(o=(a=this.cbs).oncommentend)==null||o.call(a),this.startIndex=t+1}oncdata(e,t,n){var r,i,a,o,s,c,l,u,d,f;this.endIndex=t;let p=this.getSlice(e,t-n);!this.htmlMode||this.options.recognizeCDATA?((i=(r=this.cbs).oncdatastart)==null||i.call(r),(o=(a=this.cbs).ontext)==null||o.call(a,p),(c=(s=this.cbs).oncdataend)==null||c.call(s)):((u=(l=this.cbs).oncomment)==null||u.call(l,`[CDATA[${p}]]`),(f=(d=this.cbs).oncommentend)==null||f.call(d)),this.startIndex=t+1}onend(){var e,t;if(this.cbs.onclosetag){this.endIndex=this.startIndex;for(let e=0;e<this.stack.length;e++)this.cbs.onclosetag(this.stack[e],!0)}(t=(e=this.cbs).onend)==null||t.call(e)}reset(){var e,t,n,r;(t=(e=this.cbs).onreset)==null||t.call(e),this.tokenizer.reset(),this.tagname=``,this.attribname=``,this.attribs=null,this.stack.length=0,this.startIndex=0,this.endIndex=0,(r=(n=this.cbs).onparserinit)==null||r.call(n,this),this.buffers.length=0,this.foreignContext.length=0,this.foreignContext.unshift(!this.htmlMode),this.bufferOffset=0,this.writeIndex=0,this.ended=!1}parseComplete(e){this.reset(),this.end(e)}getSlice(e,t){for(;e-this.bufferOffset>=this.buffers[0].length;)this.shiftBuffer();let n=this.buffers[0].slice(e-this.bufferOffset,t-this.bufferOffset);for(;t-this.bufferOffset>this.buffers[0].length;)this.shiftBuffer(),n+=this.buffers[0].slice(0,t-this.bufferOffset);return n}shiftBuffer(){this.bufferOffset+=this.buffers[0].length,this.writeIndex--,this.buffers.shift()}write(e){var t,n;if(this.ended){(n=(t=this.cbs).onerror)==null||n.call(t,Error(`.write() after done!`));return}this.buffers.push(e),this.tokenizer.running&&(this.tokenizer.write(e),this.writeIndex++)}end(e){var t,n;if(this.ended){(n=(t=this.cbs).onerror)==null||n.call(t,Error(`.end() after done!`));return}e&&this.write(e),this.ended=!0,this.tokenizer.end()}pause(){this.tokenizer.pause()}resume(){for(this.tokenizer.resume();this.tokenizer.running&&this.writeIndex<this.buffers.length;)this.tokenizer.write(this.buffers[this.writeIndex++]);this.ended&&this.tokenizer.end()}parseChunk(e){this.write(e)}done(e){this.end(e)}};function fr(e,t){let n=new rt(void 0,t);return new dr(n,t).end(e),n.root}var pr=c({addClass:()=>Fr,attr:()=>xr,data:()=>kr,hasClass:()=>Pr,prop:()=>wr,removeAttr:()=>Nr,removeClass:()=>Ir,toggleClass:()=>Lr,val:()=>Ar});let mr=Object.hasOwn??((e,t)=>Object.prototype.hasOwnProperty.call(e,t)),hr=/\s+/,gr=`data-`,_r=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,vr=/^{[^]*}$|^\[[^]*]$/;function yr(e,t,n){if(!(!e||!_(e))){if(e.attribs??(e.attribs={}),!t)return e.attribs;if(mr(e.attribs,t))return!n&&_r.test(t)?t:e.attribs[t];if(e.name===`option`&&t===`value`)return On(e.children);if(e.name===`input`&&(e.attribs.type===`radio`||e.attribs.type===`checkbox`)&&t===`value`)return`on`}}function br(e,t,n){n===null?jr(e,t):e.attribs[t]=`${n}`}function xr(e,t){if(typeof e==`object`||t!==void 0){if(typeof t==`function`){if(typeof e!=`string`)throw Error(`Bad combination of arguments.`);return S(this,(n,r)=>{_(n)&&br(n,e,t.call(n,r,n.attribs[e]))})}return S(this,n=>{if(_(n))if(typeof e==`object`)for(let t of Object.keys(e)){let r=e[t];br(n,t,r)}else br(n,e,t)})}return arguments.length>1?this:yr(this[0],e,this.options.xmlMode)}function Sr(e,t,n){return t in e?e[t]:!n&&_r.test(t)?yr(e,t,!1)!==void 0:yr(e,t,n)}function Cr(e,t,n,r){t in e?e[t]=n:br(e,t,!r&&_r.test(t)?n?``:null:`${n}`)}function wr(e,t){if(typeof e==`string`&&t===void 0){let t=this[0];if(!t)return;switch(e){case`style`:{let e=this.css(),t=Object.keys(e);for(let n=0;n<t.length;n++)e[n]=t[n];return e.length=t.length,e}case`tagName`:case`nodeName`:return _(t)?t.name.toUpperCase():void 0;case`href`:case`src`:{if(!_(t))return;let n=t.attribs?.[e];return typeof URL<`u`&&(e===`href`&&(t.tagName===`a`||t.tagName===`link`)||e===`src`&&(t.tagName===`img`||t.tagName===`iframe`||t.tagName===`audio`||t.tagName===`video`||t.tagName===`source`))&&n!==void 0&&this.options.baseURI?new URL(n,this.options.baseURI).href:n}case`innerText`:return At(t);case`textContent`:return kt(t);case`outerHTML`:return t.type===Me?this.html():this.clone().wrap(`<container />`).parent().html();case`innerHTML`:return this.html();default:return _(t)?Sr(t,e,this.options.xmlMode):void 0}}if(typeof e==`object`||t!==void 0){if(typeof t==`function`){if(typeof e==`object`)throw TypeError(`Bad combination of arguments.`);return S(this,(n,r)=>{_(n)&&Cr(n,e,t.call(n,r,Sr(n,e,this.options.xmlMode)),this.options.xmlMode)})}return S(this,n=>{if(_(n))if(typeof e==`object`)for(let t of Object.keys(e)){let r=e[t];Cr(n,t,r,this.options.xmlMode)}else Cr(n,e,t,this.options.xmlMode)})}}function Tr(e,t,n){e.data??(e.data={}),typeof t==`object`?Object.assign(e.data,t):typeof t==`string`&&n!==void 0&&(e.data[t]=n)}function Er(e){for(let t of Object.keys(e.attribs)){if(!t.startsWith(gr))continue;let n=In(t.slice(5));mr(e.data,n)||(e.data[n]=Or(e.attribs[t]))}return e.data}function Dr(e,t){let n=gr+Ln(t),r=e.data;if(mr(r,t))return r[t];if(mr(e.attribs,n))return r[t]=Or(e.attribs[n])}function Or(e){if(e===`null`)return null;if(e===`true`)return!0;if(e===`false`)return!1;let t=Number(e);if(e===String(t))return t;if(vr.test(e))try{return JSON.parse(e)}catch{}return e}function kr(e,t){let n=this[0];if(!n||!_(n))return;let r=n;return r.data??(r.data={}),e==null?Er(r):typeof e==`object`||t!==void 0?(S(this,n=>{_(n)&&(typeof e==`object`?Tr(n,e):Tr(n,e,t))}),this):Dr(r,e)}function Ar(e){let t=arguments.length===0,n=this[0];if(!n||!_(n))return t?void 0:this;switch(n.name){case`textarea`:return this.text(e);case`select`:{let n=this.find(`option:selected`);if(!t){if(this.attr(`multiple`)==null&&typeof e==`object`)return this;this.find(`option`).removeAttr(`selected`);let t=typeof e==`object`?e:[e];for(let e of t)this.find(`option[value="${e}"]`).attr(`selected`,``);return this}return this.attr(`multiple`)?n.toArray().map(e=>On(e.children)):n.attr(`value`)}case`button`:case`input`:case`option`:return t?this.attr(`value`):this.attr(`value`,e)}}function jr(e,t){!e.attribs||!mr(e.attribs,t)||delete e.attribs[t]}function Mr(e){return e?e.trim().split(hr):[]}function Nr(e){let t=Mr(e);for(let e of t)S(this,t=>{_(t)&&jr(t,e)});return this}function Pr(e){return this.toArray().some(t=>{let n=_(t)&&t.attribs.class,r=-1;if(n&&e.length>0)for(;(r=n.indexOf(e,r+1))>-1;){let t=r+e.length;if((r===0||hr.test(n[r-1]))&&(t===n.length||hr.test(n[t])))return!0}return!1})}function Fr(e){if(typeof e==`function`)return S(this,(t,n)=>{if(_(t)){let r=t.attribs.class||``;Fr.call([t],e.call(t,n,r))}});if(!e||typeof e!=`string`)return this;let t=e.split(hr),n=this.length;for(let e=0;e<n;e++){let n=this[e];if(!_(n))continue;let r=yr(n,`class`,!1);if(r){let e=` ${r} `;for(let n of t){let t=`${n} `;e.includes(` ${t}`)||(e+=t)}br(n,`class`,e.trim())}else br(n,`class`,t.join(` `).trim())}return this}function Ir(e){if(typeof e==`function`)return S(this,(t,n)=>{_(t)&&Ir.call([t],e.call(t,n,t.attribs.class||``))});let t=Mr(e),n=t.length,r=arguments.length===0;return S(this,e=>{if(_(e))if(r)e.attribs.class=``;else{let r=Mr(e.attribs.class),i=!1;for(let e=0;e<n;e++){let n=r.indexOf(t[e]);n!==-1&&(r.splice(n,1),i=!0,e--)}i&&(e.attribs.class=r.join(` `))}})}function Lr(e,t){if(typeof e==`function`)return S(this,(n,r)=>{_(n)&&Lr.call([n],e.call(n,r,n.attribs.class||``,t),t)});if(!e||typeof e!=`string`)return this;let n=e.split(hr),r=n.length,i=typeof t==`boolean`?t?1:-1:0,a=this.length;for(let e=0;e<a;e++){let t=this[e];if(!_(t))continue;let a=Mr(t.attribs.class);for(let e=0;e<r;e++){let t=a.indexOf(n[e]);i>=0&&t===-1?a.push(n[e]):i<=0&&t!==-1&&a.splice(t,1)}t.attribs.class=a.join(` `)}return this}var M;(function(e){e.Attribute=`attribute`,e.Pseudo=`pseudo`,e.PseudoElement=`pseudo-element`,e.Tag=`tag`,e.Universal=`universal`,e.Adjacent=`adjacent`,e.Child=`child`,e.Descendant=`descendant`,e.Parent=`parent`,e.Sibling=`sibling`,e.ColumnCombinator=`column-combinator`})(M||(M={}));var N;(function(e){e.Any=`any`,e.Element=`element`,e.End=`end`,e.Equals=`equals`,e.Exists=`exists`,e.Hyphen=`hyphen`,e.Not=`not`,e.Start=`start`})(N||(N={}));let Rr=/^[^\\#]?(?:\\(?:[\da-f]{1,6}\s?|.)|[\w\-\u00b0-\uFFFF])+/,zr=/\\([\da-f]{1,6}\s?|(\s)|.)/gi,Br=new Map([[126,N.Element],[94,N.Start],[36,N.End],[42,N.Any],[33,N.Not],[124,N.Hyphen]]),Vr=new Set([`has`,`not`,`matches`,`is`,`where`,`host`,`host-context`]);function Hr(e){switch(e.type){case M.Adjacent:case M.Child:case M.Descendant:case M.Parent:case M.Sibling:case M.ColumnCombinator:return!0;default:return!1}}let Ur=new Set([`contains`,`icontains`]);function Wr(e,t,n){let r=parseInt(t,16)-65536;return r!==r||n?t:r<0?String.fromCharCode(r+65536):String.fromCharCode(r>>10|55296,r&1023|56320)}function Gr(e){return e.replace(zr,Wr)}function Kr(e){return e===39||e===34}function qr(e){return e===32||e===9||e===10||e===12||e===13}function Jr(e){let t=[],n=Yr(t,`${e}`,0);if(n<e.length)throw Error(`Unmatched selector: ${e.slice(n)}`);return t}function Yr(e,t,n){let r=[];function i(e){let r=t.slice(n+e).match(Rr);if(!r)throw Error(`Expected name, found ${t.slice(n)}`);let[i]=r;return n+=e+i.length,Gr(i)}function a(e){for(n+=e;n<t.length&&qr(t.charCodeAt(n));)n++}function o(){n+=1;let e=n,r=1;for(;r>0&&n<t.length;n++)t.charCodeAt(n)===40&&!s(n)?r++:t.charCodeAt(n)===41&&!s(n)&&r--;if(r)throw Error(`Parenthesis not matched`);return Gr(t.slice(e,n-1))}function s(e){let n=0;for(;t.charCodeAt(--e)===92;)n++;return(n&1)==1}function c(){if(r.length>0&&Hr(r[r.length-1]))throw Error(`Did not expect successive traversals.`)}function l(e){if(r.length>0&&r[r.length-1].type===M.Descendant){r[r.length-1].type=e;return}c(),r.push({type:e})}function u(e,t){r.push({type:M.Attribute,name:e,action:t,value:i(1),namespace:null,ignoreCase:`quirks`})}function d(){if(r.length&&r[r.length-1].type===M.Descendant&&r.pop(),r.length===0)throw Error(`Empty sub-selector`);e.push(r)}if(a(0),t.length===n)return n;loop:for(;n<t.length;){let e=t.charCodeAt(n);switch(e){case 32:case 9:case 10:case 12:case 13:(r.length===0||r[0].type!==M.Descendant)&&(c(),r.push({type:M.Descendant})),a(1);break;case 62:l(M.Child),a(1);break;case 60:l(M.Parent),a(1);break;case 126:l(M.Sibling),a(1);break;case 43:l(M.Adjacent),a(1);break;case 46:u(`class`,N.Element);break;case 35:u(`id`,N.Equals);break;case 91:{a(1);let e,o=null;t.charCodeAt(n)===124?e=i(1):t.startsWith(`*|`,n)?(o=`*`,e=i(2)):(e=i(0),t.charCodeAt(n)===124&&t.charCodeAt(n+1)!==61&&(o=e,e=i(1))),a(0);let c=N.Exists,l=Br.get(t.charCodeAt(n));if(l){if(c=l,t.charCodeAt(n+1)!==61)throw Error("Expected `=`");a(2)}else t.charCodeAt(n)===61&&(c=N.Equals,a(1));let u=``,d=null;if(c!==`exists`){if(Kr(t.charCodeAt(n))){let e=t.charCodeAt(n),r=n+1;for(;r<t.length&&(t.charCodeAt(r)!==e||s(r));)r+=1;if(t.charCodeAt(r)!==e)throw Error(`Attribute value didn't end`);u=Gr(t.slice(n+1,r)),n=r+1}else{let e=n;for(;n<t.length&&(!qr(t.charCodeAt(n))&&t.charCodeAt(n)!==93||s(n));)n+=1;u=Gr(t.slice(e,n))}a(0);let e=t.charCodeAt(n)|32;e===115?(d=!1,a(1)):e===105&&(d=!0,a(1))}if(t.charCodeAt(n)!==93)throw Error(`Attribute selector didn't terminate`);n+=1;let f={type:M.Attribute,name:e,action:c,value:u,namespace:o,ignoreCase:d};r.push(f);break}case 58:{if(t.charCodeAt(n+1)===58){r.push({type:M.PseudoElement,name:i(2).toLowerCase(),data:t.charCodeAt(n)===40?o():null});continue}let e=i(1).toLowerCase(),a=null;if(t.charCodeAt(n)===40)if(Vr.has(e)){if(Kr(t.charCodeAt(n+1)))throw Error(`Pseudo-selector ${e} cannot be quoted`);if(a=[],n=Yr(a,t,n+1),t.charCodeAt(n)!==41)throw Error(`Missing closing parenthesis in :${e} (${t})`);n+=1}else{if(a=o(),Ur.has(e)){let e=a.charCodeAt(0);e===a.charCodeAt(a.length-1)&&Kr(e)&&(a=a.slice(1,-1))}a=Gr(a)}r.push({type:M.Pseudo,name:e,data:a});break}case 44:d(),r=[],a(1);break;default:{if(t.startsWith(`/*`,n)){let e=t.indexOf(`*/`,n+2);if(e<0)throw Error(`Comment was not terminated`);n=e+2,r.length===0&&a(0);break}let o=null,s;if(e===42)n+=1,s=`*`;else if(e===124){if(s=``,t.charCodeAt(n+1)===124){l(M.ColumnCombinator),a(2);break}}else if(Rr.test(t.slice(n)))s=i(0);else break loop;t.charCodeAt(n)===124&&t.charCodeAt(n+1)!==124&&(o=s,t.charCodeAt(n+1)===42?(s=`*`,n+=2):s=i(1)),r.push(s===`*`?{type:M.Universal,namespace:o}:{type:M.Tag,name:s,namespace:o})}}}return d(),n}var P=u(s(((e,t)=>{t.exports={trueFunc:function(){return!0},falseFunc:function(){return!1}}}))(),1);let Xr=new Map([[M.Universal,50],[M.Tag,30],[M.Attribute,1],[M.Pseudo,0]]);function Zr(e){return!Xr.has(e.type)}let Qr=new Map([[N.Exists,10],[N.Equals,8],[N.Not,7],[N.Start,6],[N.End,6],[N.Any,5]]);function $r(e){let t=e.map(ei);for(let n=1;n<e.length;n++){let r=t[n];if(!(r<0))for(let i=n-1;i>=0&&r<t[i];i--){let n=e[i+1];e[i+1]=e[i],e[i]=n,t[i+1]=t[i],t[i]=r}}}function ei(e){let t=Xr.get(e.type)??-1;return e.type===M.Attribute?(t=Qr.get(e.action)??4,e.action===N.Equals&&e.name===`id`&&(t=9),e.ignoreCase&&(t>>=1)):e.type===M.Pseudo&&(e.data?e.name===`has`||e.name===`contains`?t=0:Array.isArray(e.data)?(t=Math.min(...e.data.map(e=>Math.min(...e.map(ei)))),t<0&&(t=0)):t=2:t=3),t}let ti=/[-[\]{}()*+?.,\\^$|#\s]/g;function ni(e){return e.replace(ti,`\\$&`)}let ri=new Set(`accept.accept-charset.align.alink.axis.bgcolor.charset.checked.clear.codetype.color.compact.declare.defer.dir.direction.disabled.enctype.face.frame.hreflang.http-equiv.lang.language.link.media.method.multiple.nohref.noresize.noshade.nowrap.readonly.rel.rev.rules.scope.scrolling.selected.shape.target.text.type.valign.valuetype.vlink`.split(`.`));function ii(e,t){return typeof e.ignoreCase==`boolean`?e.ignoreCase:e.ignoreCase===`quirks`?!!t.quirksMode:!t.xmlMode&&ri.has(e.name)}let ai={equals(e,t,n){let{adapter:r}=n,{name:i}=t,{value:a}=t;return ii(t,n)?(a=a.toLowerCase(),t=>{let n=r.getAttributeValue(t,i);return n!=null&&n.length===a.length&&n.toLowerCase()===a&&e(t)}):t=>r.getAttributeValue(t,i)===a&&e(t)},hyphen(e,t,n){let{adapter:r}=n,{name:i}=t,{value:a}=t,o=a.length;return ii(t,n)?(a=a.toLowerCase(),function(t){let n=r.getAttributeValue(t,i);return n!=null&&(n.length===o||n.charAt(o)===`-`)&&n.substr(0,o).toLowerCase()===a&&e(t)}):function(t){let n=r.getAttributeValue(t,i);return n!=null&&(n.length===o||n.charAt(o)===`-`)&&n.substr(0,o)===a&&e(t)}},element(e,t,n){let{adapter:r}=n,{name:i,value:a}=t;if(/\s/.test(a))return P.default.falseFunc;let o=RegExp(`(?:^|\\s)${ni(a)}(?:$|\\s)`,ii(t,n)?`i`:``);return function(t){let n=r.getAttributeValue(t,i);return n!=null&&n.length>=a.length&&o.test(n)&&e(t)}},exists(e,{name:t},{adapter:n}){return r=>n.hasAttrib(r,t)&&e(r)},start(e,t,n){let{adapter:r}=n,{name:i}=t,{value:a}=t,o=a.length;return o===0?P.default.falseFunc:ii(t,n)?(a=a.toLowerCase(),t=>{let n=r.getAttributeValue(t,i);return n!=null&&n.length>=o&&n.substr(0,o).toLowerCase()===a&&e(t)}):t=>!!r.getAttributeValue(t,i)?.startsWith(a)&&e(t)},end(e,t,n){let{adapter:r}=n,{name:i}=t,{value:a}=t,o=-a.length;return o===0?P.default.falseFunc:ii(t,n)?(a=a.toLowerCase(),t=>r.getAttributeValue(t,i)?.substr(o).toLowerCase()===a&&e(t)):t=>!!r.getAttributeValue(t,i)?.endsWith(a)&&e(t)},any(e,t,n){let{adapter:r}=n,{name:i,value:a}=t;if(a===``)return P.default.falseFunc;if(ii(t,n)){let t=new RegExp(ni(a),`i`);return function(n){let o=r.getAttributeValue(n,i);return o!=null&&o.length>=a.length&&t.test(o)&&e(n)}}return t=>!!r.getAttributeValue(t,i)?.includes(a)&&e(t)},not(e,t,n){let{adapter:r}=n,{name:i}=t,{value:a}=t;return a===``?t=>!!r.getAttributeValue(t,i)&&e(t):ii(t,n)?(a=a.toLowerCase(),t=>{let n=r.getAttributeValue(t,i);return(n==null||n.length!==a.length||n.toLowerCase()!==a)&&e(t)}):t=>r.getAttributeValue(t,i)!==a&&e(t)}},oi=new Set([9,10,12,13,32]);function si(e){if(e=e.trim().toLowerCase(),e===`even`)return[2,0];if(e===`odd`)return[2,1];let t=0,n=0,r=a(),i=o();if(t<e.length&&e.charAt(t)===`n`&&(t++,n=r*(i??1),s(),t<e.length?(r=a(),s(),i=o()):r=i=0),i===null||t<e.length)throw Error(`n-th rule couldn't be parsed ('${e}')`);return[n,r*i];function a(){return e.charAt(t)===`-`?(t++,-1):(e.charAt(t)===`+`&&t++,1)}function o(){let n=t,r=0;for(;t<e.length&&e.charCodeAt(t)>=48&&e.charCodeAt(t)<=57;)r=r*10+(e.charCodeAt(t)-48),t++;return t===n?null:r}function s(){for(;t<e.length&&oi.has(e.charCodeAt(t));)t++}}function ci(e){let t=e[0],n=e[1]-1;if(n<0&&t<=0)return P.default.falseFunc;if(t===-1)return e=>e<=n;if(t===0)return e=>e===n;if(t===1)return n<0?P.default.trueFunc:e=>e>=n;let r=Math.abs(t),i=(n%r+r)%r;return t>1?e=>e>=n&&e%r===i:e=>e<=n&&e%r===i}function li(e){return ci(si(e))}function ui(e,t){return n=>{let r=t.getParent(n);return r!=null&&t.isTag(r)&&e(n)}}let di={contains(e,t,{adapter:n}){return function(r){return e(r)&&n.getText(r).includes(t)}},icontains(e,t,{adapter:n}){let r=t.toLowerCase();return function(t){return e(t)&&n.getText(t).toLowerCase().includes(r)}},"nth-child"(e,t,{adapter:n,equals:r}){let i=li(t);return i===P.default.falseFunc?P.default.falseFunc:i===P.default.trueFunc?ui(e,n):function(t){let a=n.getSiblings(t),o=0;for(let e=0;e<a.length&&!r(t,a[e]);e++)n.isTag(a[e])&&o++;return i(o)&&e(t)}},"nth-last-child"(e,t,{adapter:n,equals:r}){let i=li(t);return i===P.default.falseFunc?P.default.falseFunc:i===P.default.trueFunc?ui(e,n):function(t){let a=n.getSiblings(t),o=0;for(let e=a.length-1;e>=0&&!r(t,a[e]);e--)n.isTag(a[e])&&o++;return i(o)&&e(t)}},"nth-of-type"(e,t,{adapter:n,equals:r}){let i=li(t);return i===P.default.falseFunc?P.default.falseFunc:i===P.default.trueFunc?ui(e,n):function(t){let a=n.getSiblings(t),o=0;for(let e=0;e<a.length;e++){let i=a[e];if(r(t,i))break;n.isTag(i)&&n.getName(i)===n.getName(t)&&o++}return i(o)&&e(t)}},"nth-last-of-type"(e,t,{adapter:n,equals:r}){let i=li(t);return i===P.default.falseFunc?P.default.falseFunc:i===P.default.trueFunc?ui(e,n):function(t){let a=n.getSiblings(t),o=0;for(let e=a.length-1;e>=0;e--){let i=a[e];if(r(t,i))break;n.isTag(i)&&n.getName(i)===n.getName(t)&&o++}return i(o)&&e(t)}},root(e,t,{adapter:n}){return t=>{let r=n.getParent(t);return(r==null||!n.isTag(r))&&e(t)}},scope(e,t,n,r){let{equals:i}=n;return!r||r.length===0?di.root(e,t,n):r.length===1?t=>i(r[0],t)&&e(t):t=>r.includes(t)&&e(t)},hover:fi(`isHovered`),visited:fi(`isVisited`),active:fi(`isActive`)};function fi(e){return function(t,n,{adapter:r}){let i=r[e];return typeof i==`function`?function(e){return i(e)&&t(e)}:P.default.falseFunc}}let pi={empty(e,{adapter:t}){return!t.getChildren(e).some(e=>t.isTag(e)||t.getText(e)!==``)},"first-child"(e,{adapter:t,equals:n}){if(t.prevElementSibling)return t.prevElementSibling(e)==null;let r=t.getSiblings(e).find(e=>t.isTag(e));return r!=null&&n(e,r)},"last-child"(e,{adapter:t,equals:n}){let r=t.getSiblings(e);for(let i=r.length-1;i>=0;i--){if(n(e,r[i]))return!0;if(t.isTag(r[i]))break}return!1},"first-of-type"(e,{adapter:t,equals:n}){let r=t.getSiblings(e),i=t.getName(e);for(let a=0;a<r.length;a++){let o=r[a];if(n(e,o))return!0;if(t.isTag(o)&&t.getName(o)===i)break}return!1},"last-of-type"(e,{adapter:t,equals:n}){let r=t.getSiblings(e),i=t.getName(e);for(let a=r.length-1;a>=0;a--){let o=r[a];if(n(e,o))return!0;if(t.isTag(o)&&t.getName(o)===i)break}return!1},"only-of-type"(e,{adapter:t,equals:n}){let r=t.getName(e);return t.getSiblings(e).every(i=>n(e,i)||!t.isTag(i)||t.getName(i)!==r)},"only-child"(e,{adapter:t,equals:n}){return t.getSiblings(e).every(r=>n(e,r)||!t.isTag(r))}};function mi(e,t,n,r){if(n===null){if(e.length>r)throw Error(`Pseudo-class :${t} requires an argument`)}else if(e.length===r)throw Error(`Pseudo-class :${t} doesn't have any arguments`)}let hi={"any-link":`:is(a, area, link)[href]`,link:`:any-link:not(:visited)`,disabled:`:is(
        :is(button, input, select, textarea, optgroup, option)[disabled],
        optgroup[disabled] > option,
        fieldset[disabled]:not(fieldset[disabled] legend:first-of-type *)
    )`,enabled:`:not(:disabled)`,checked:`:is(:is(input[type=radio], input[type=checkbox])[checked], option:selected)`,required:`:is(input, select, textarea)[required]`,optional:`:is(input, select, textarea):not([required])`,selected:`option:is([selected], select:not([multiple]):not(:has(> option[selected])) > :first-of-type)`,checkbox:`[type=checkbox]`,file:`[type=file]`,password:`[type=password]`,radio:`[type=radio]`,reset:`[type=reset]`,image:`[type=image]`,submit:`[type=submit]`,parent:`:not(:empty)`,header:`:is(h1, h2, h3, h4, h5, h6)`,button:`:is(button, input[type=button])`,input:`:is(input, textarea, select, button)`,text:`input:is(:not([type!='']), [type=text])`},gi={};function _i(e,t){return e===P.default.falseFunc?P.default.falseFunc:n=>t.isTag(n)&&e(n)}function vi(e,t){let n=t.getSiblings(e);if(n.length<=1)return[];let r=n.indexOf(e);return r<0||r===n.length-1?[]:n.slice(r+1).filter(t.isTag)}function yi(e){return{xmlMode:!!e.xmlMode,lowerCaseAttributeNames:!!e.lowerCaseAttributeNames,lowerCaseTags:!!e.lowerCaseTags,quirksMode:!!e.quirksMode,cacheResults:!!e.cacheResults,pseudos:e.pseudos,adapter:e.adapter,equals:e.equals}}let bi=(e,t,n,r,i)=>{let a=i(t,yi(n),r);return a===P.default.trueFunc?e:a===P.default.falseFunc?P.default.falseFunc:t=>a(t)&&e(t)},xi={is:bi,matches:bi,where:bi,not(e,t,n,r,i){let a=i(t,yi(n),r);return a===P.default.falseFunc?e:a===P.default.trueFunc?P.default.falseFunc:t=>!a(t)&&e(t)},has(e,t,n,r,i){let{adapter:a}=n,o=yi(n);o.relativeSelector=!0;let s=t.some(e=>e.some(Zr))?[gi]:void 0,c=i(t,o,s);if(c===P.default.falseFunc)return P.default.falseFunc;let l=_i(c,a);if(s&&c!==P.default.trueFunc){let{shouldTestNextSiblings:t=!1}=c;return n=>{if(!e(n))return!1;s[0]=n;let r=a.getChildren(n),i=t?[...r,...vi(n,a)]:r;return a.existsOne(l,i)}}return t=>e(t)&&a.existsOne(l,a.getChildren(t))}};function Si(e,t,n,r,i){let{name:a,data:o}=t;if(Array.isArray(o)){if(!(a in xi))throw Error(`Unknown pseudo-class :${a}(${o})`);return xi[a](e,o,n,r,i)}let s=n.pseudos?.[a],c=typeof s==`string`?s:hi[a];if(typeof c==`string`){if(o!=null)throw Error(`Pseudo ${a} doesn't have any arguments`);let t=Jr(c);return xi.is(e,t,n,r,i)}if(typeof s==`function`)return mi(s,a,o,1),t=>s(t,o)&&e(t);if(a in di)return di[a](e,o,n,r);if(a in pi){let t=pi[a];return mi(t,a,o,2),r=>t(r,n,o)&&e(r)}throw Error(`Unknown pseudo-class :${a}`)}function Ci(e,t){let n=t.getParent(e);return n&&t.isTag(n)?n:null}function wi(e,t,n,r,i){let{adapter:a,equals:o}=n;switch(t.type){case M.PseudoElement:throw Error(`Pseudo-elements are not supported by css-select`);case M.ColumnCombinator:throw Error(`Column combinators are not yet supported by css-select`);case M.Attribute:if(t.namespace!=null)throw Error(`Namespaced attributes are not yet supported by css-select`);return(!n.xmlMode||n.lowerCaseAttributeNames)&&(t.name=t.name.toLowerCase()),ai[t.action](e,t,n);case M.Pseudo:return Si(e,t,n,r,i);case M.Tag:{if(t.namespace!=null)throw Error(`Namespaced tag names are not yet supported by css-select`);let{name:r}=t;return(!n.xmlMode||n.lowerCaseTags)&&(r=r.toLowerCase()),function(t){return a.getName(t)===r&&e(t)}}case M.Descendant:{if(n.cacheResults===!1||typeof WeakSet>`u`)return function(t){let n=t;for(;n=Ci(n,a);)if(e(n))return!0;return!1};let t=new WeakSet;return function(n){let r=n;for(;r=Ci(r,a);)if(!t.has(r)){if(a.isTag(r)&&e(r))return!0;t.add(r)}return!1}}case`_flexibleDescendant`:return function(t){let n=t;do if(e(n))return!0;while(n=Ci(n,a));return!1};case M.Parent:return function(t){return a.getChildren(t).some(t=>a.isTag(t)&&e(t))};case M.Child:return function(t){let n=a.getParent(t);return n!=null&&a.isTag(n)&&e(n)};case M.Sibling:return function(t){let n=a.getSiblings(t);for(let r=0;r<n.length;r++){let i=n[r];if(o(t,i))break;if(a.isTag(i)&&e(i))return!0}return!1};case M.Adjacent:return a.prevElementSibling?function(t){let n=a.prevElementSibling(t);return n!=null&&e(n)}:function(t){let n=a.getSiblings(t),r;for(let e=0;e<n.length;e++){let i=n[e];if(o(t,i))break;a.isTag(i)&&(r=i)}return!!r&&e(r)};case M.Universal:if(t.namespace!=null&&t.namespace!==`*`)throw Error(`Namespaced universal selectors are not yet supported by css-select`);return e}}function Ti(e){return e.type===M.Pseudo&&(e.name===`scope`||Array.isArray(e.data)&&e.data.some(e=>e.some(Ti)))}let Ei={type:M.Descendant},Di={type:`_flexibleDescendant`},Oi={type:M.Pseudo,name:`scope`,data:null};function ki(e,{adapter:t},n){let r=!!n?.every(e=>{let n=t.isTag(e)&&t.getParent(e);return e===gi||n&&t.isTag(n)});for(let t of e){if(!(t.length>0&&Zr(t[0])&&t[0].type!==M.Descendant))if(r&&!t.some(Ti))t.unshift(Ei);else continue;t.unshift(Oi)}}function Ai(e,t,n){e.forEach($r),n=t.context??n;let r=Array.isArray(n),i=n&&(Array.isArray(n)?n:[n]);if(t.relativeSelector!==!1)ki(e,t,i);else if(e.some(e=>e.length>0&&Zr(e[0])))throw Error("Relative selectors are not allowed when the `relativeSelector` option is disabled");let a=!1,o=e.map(e=>{if(e.length>=2){let[t,n]=e;t.type!==M.Pseudo||t.name!==`scope`||(r&&n.type===M.Descendant?e[1]=Di:(n.type===M.Adjacent||n.type===M.Sibling)&&(a=!0))}return ji(e,t,i)}).reduce(Mi,P.default.falseFunc);return o.shouldTestNextSiblings=a,o}function ji(e,t,n){return e.reduce((e,r)=>e===P.default.falseFunc?P.default.falseFunc:wi(e,r,t,n,Ai),t.rootFunc??P.default.trueFunc)}function Mi(e,t){return t===P.default.falseFunc||e===P.default.trueFunc?e:e===P.default.falseFunc||t===P.default.trueFunc?t:function(n){return e(n)||t(n)}}let Ni=(e,t)=>e===t,Pi={adapter:bn,equals:Ni};function Fi(e){let t=e??Pi;return t.adapter??(t.adapter=bn),t.equals??(t.equals=t.adapter?.equals??Ni),t}function Ii(e){return function(t,n,r){return e(t,Fi(n),r)}}let Li=Ii(Ai);function Ri(e,t,n=!1){return n&&(e=zi(e,t)),Array.isArray(e)?t.removeSubsets(e):t.getChildren(e)}function zi(e,t){let n=Array.isArray(e)?e.slice(0):[e],r=n.length;for(let e=0;e<r;e++){let r=vi(n[e],t);n.push(...r)}return n}let Bi=new Set([`first`,`last`,`eq`,`gt`,`nth`,`lt`,`even`,`odd`]);function Vi(e){return e.type===`pseudo`?Bi.has(e.name)?!0:e.name===`not`&&Array.isArray(e.data)?e.data.some(e=>e.some(Vi)):!1:!1}function Hi(e,t,n){let r=t==null?NaN:parseInt(t,10);switch(e){case`first`:return 1;case`nth`:case`eq`:return isFinite(r)?r>=0?r+1:1/0:0;case`lt`:return isFinite(r)?r>=0?Math.min(r,n):1/0:0;case`gt`:return isFinite(r)?1/0:0;case`odd`:return 2*n;case`even`:return 2*n-1;case`last`:case`not`:return 1/0}}function Ui(e){for(;e.parent;)e=e.parent;return e}function Wi(e){let t=[],n=[];for(let r of e)r.some(Vi)?t.push(r):n.push(r);return[n,t]}let Gi={type:M.Universal,namespace:null},Ki={type:M.Pseudo,name:`scope`,data:null};function qi(e,t,n={}){return Ji([e],t,n)}function Ji(e,t,n={}){if(typeof t==`function`)return e.some(t);let[r,i]=Wi(Jr(t));return r.length>0&&e.some(Li(r,n))||i.some(t=>Qi(t,e,n).length>0)}function Yi(e,t,n,r){let i=typeof n==`string`?parseInt(n,10):NaN;switch(e){case`first`:case`lt`:return t;case`last`:return t.length>0?[t[t.length-1]]:t;case`nth`:case`eq`:return isFinite(i)&&Math.abs(i)<t.length?[i<0?t[t.length+i]:t[i]]:[];case`gt`:return isFinite(i)?t.slice(i+1):[];case`even`:return t.filter((e,t)=>t%2==0);case`odd`:return t.filter((e,t)=>t%2==1);case`not`:{let e=new Set(Zi(n,t,r));return t.filter(t=>!e.has(t))}}}function Xi(e,t,n={}){return Zi(Jr(e),t,n)}function Zi(e,t,n){if(t.length===0)return[];let[r,i]=Wi(e),a;if(r.length){let e=ra(t,r,n);if(i.length===0)return e;e.length&&(a=new Set(e))}for(let e=0;e<i.length&&a?.size!==t.length;e++){let r=i[e];if((a?t.filter(e=>_(e)&&!a.has(e)):t).length===0)break;let o=Qi(r,t,n);if(o.length)if(a)o.forEach(e=>a.add(e));else{if(e===i.length-1)return o;a=new Set(o)}}return a===void 0?[]:a.size===t.length?t:t.filter(e=>a.has(e))}function Qi(e,t,n){if(e.some(Hr)){let r=n.root??Ui(t[0]),i={...n,context:t,relativeSelector:!1};return e.push(Ki),ea(r,e,i,!0,t.length)}return ea(t,e,n,!1,t.length)}function $i(e,t,n={},r=1/0){if(typeof e==`function`)return na(t,e);let[i,a]=Wi(Jr(e)),o=a.map(e=>ea(t,e,n,!0,r));return i.length&&o.push(ta(t,i,n,r)),o.length===0?[]:o.length===1?o[0]:un(o.reduce((e,t)=>[...e,...t]))}function ea(e,t,n,r,i){let a=t.findIndex(Vi),o=t.slice(0,a),s=t[a],c=t.length-1===a?i:1/0,l=Hi(s.name,s.data,c);if(l===0)return[];let u=(o.length===0&&!Array.isArray(e)?jt(e).filter(_):o.length===0?(Array.isArray(e)?e:[e]).filter(_):r||o.some(Hr)?ta(e,[o],n,l):ra(e,[o],n)).slice(0,l),d=Yi(s.name,u,s.data,n);if(d.length===0||t.length===a+1)return d;let f=t.slice(a+1),p=f.some(Hr);if(p){if(Hr(f[0])){let{type:e}=f[0];(e===M.Sibling||e===M.Adjacent)&&(d=Ri(d,bn,!0)),f.unshift(Gi)}n={...n,relativeSelector:!1,rootFunc:e=>d.includes(e)}}else n.rootFunc&&n.rootFunc!==P.trueFunc&&(n={...n,rootFunc:P.trueFunc});return f.some(Vi)?ea(d,f,n,!1,i):p?ta(d,[f],n,i):ra(d,[f],n)}function ta(e,t,n,r){return na(e,Li(t,n,e),r)}function na(e,t,n=1/0){return Kt(e=>_(e)&&t(e),Ri(e,bn,t.shouldTestNextSiblings),!0,n)}function ra(e,t,n){let r=(Array.isArray(e)?e:[e]).filter(_);if(r.length===0)return r;let i=Li(t,n);return i===P.trueFunc?r:r.filter(i)}var ia=c({_findBySelector:()=>sa,add:()=>Ha,addBack:()=>Ua,children:()=>wa,closest:()=>ga,contents:()=>Ta,each:()=>Ea,end:()=>Va,eq:()=>Ia,filter:()=>ka,filterArray:()=>Aa,find:()=>oa,first:()=>Pa,get:()=>La,has:()=>Na,index:()=>za,is:()=>ja,last:()=>Fa,map:()=>Da,next:()=>_a,nextAll:()=>va,nextUntil:()=>ya,not:()=>Ma,parent:()=>pa,parents:()=>ma,parentsUntil:()=>ha,prev:()=>ba,prevAll:()=>xa,prevUntil:()=>Sa,siblings:()=>Ca,slice:()=>Ba,toArray:()=>Ra});let aa=/^\s*(?:[+~]|:scope\b)/;function oa(e){if(!e)return this._make([]);if(typeof e!=`string`){let t=Fn(e)?e.toArray():[e],n=this.toArray();return this._make(t.filter(e=>n.some(t=>jn(t,e))))}return this._findBySelector(e,1/0)}function sa(e,t){let n=this.toArray(),r=aa.test(e)?n:this.children().toArray(),i={context:n,root:this._root?.[0],xmlMode:this.options.xmlMode,lowerCaseTags:this.options.lowerCaseTags,lowerCaseAttributeNames:this.options.lowerCaseAttributeNames,pseudos:this.options.pseudos,quirksMode:this.options.quirksMode};return this._make($i(e,r,i,t))}function ca(e){return function(t,...n){return function(r){let i=e(t,this);return r&&(i=Aa(i,r,this.options.xmlMode,this._root?.[0])),this._make(this.length>1&&i.length>1?n.reduce((e,t)=>t(e),i):i)}}}let la=ca((e,t)=>{let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i.length>0&&(n=n.concat(i))}return n}),ua=ca((e,t)=>{let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i!==null&&n.push(i)}return n});function da(e,...t){let n=null,r=ca((e,t)=>{let r=[];return S(t,t=>{for(let i;(i=e(t))&&!n?.(i,r.length);t=i)r.push(i)}),r})(e,...t);return function(e,t){n=typeof e==`string`?t=>qi(t,e,this.options):e?Oa(e):null;let i=r.call(this,t);return n=null,i}}function fa(e){return e.length>1?Array.from(new Set(e)):e}let pa=ua(({parent:e})=>e&&!$e(e)?e:null,fa),ma=la(e=>{let t=[];for(;e.parent&&!$e(e.parent);)t.push(e.parent),e=e.parent;return t},un,e=>e.reverse()),ha=da(({parent:e})=>e&&!$e(e)?e:null,un,e=>e.reverse());function ga(e){let t=[];if(!e)return this._make(t);let n={xmlMode:this.options.xmlMode,root:this._root?.[0]},r=typeof e==`string`?t=>qi(t,e,n):Oa(e);return S(this,e=>{for(e&&!$e(e)&&!_(e)&&(e=e.parent);e&&_(e);){if(r(e,0)){t.includes(e)||t.push(e);break}e=e.parent}}),this._make(t)}let _a=ua(e=>Lt(e)),va=la(e=>{let t=[];for(;e.next;)e=e.next,_(e)&&t.push(e);return t},fa),ya=da(e=>Lt(e),fa),ba=ua(e=>Rt(e)),xa=la(e=>{let t=[];for(;e.prev;)e=e.prev,_(e)&&t.push(e);return t},fa),Sa=da(e=>Rt(e),fa),Ca=la(e=>Nt(e).filter(t=>_(t)&&t!==e),un),wa=la(e=>jt(e).filter(_),fa);function Ta(){let e=this.toArray().reduce((e,t)=>y(t)?e.concat(t.children):e,[]);return this._make(e)}function Ea(e){let t=0,n=this.length;for(;t<n&&e.call(this[t],t,this[t])!==!1;)++t;return this}function Da(e){let t=[];for(let n=0;n<this.length;n++){let r=this[n],i=e.call(r,n,r);i!=null&&(t=t.concat(i))}return this._make(t)}function Oa(e){return typeof e==`function`?(t,n)=>e.call(t,n,t):Fn(e)?t=>Array.prototype.includes.call(e,t):function(t){return e===t}}function ka(e){return this._make(Aa(this.toArray(),e,this.options.xmlMode,this._root?.[0]))}function Aa(e,t,n,r){return typeof t==`string`?Xi(t,e,{xmlMode:n,root:r}):e.filter(Oa(t))}function ja(e){let t=this.toArray();return typeof e==`string`?Ji(t.filter(_),e,this.options):e?t.some(Oa(e)):!1}function Ma(e){let t=this.toArray();if(typeof e==`string`){let n=new Set(Xi(e,t,this.options));t=t.filter(e=>!n.has(e))}else{let n=Oa(e);t=t.filter((e,t)=>!n(e,t))}return this._make(t)}function Na(e){return this.filter(typeof e==`string`?`:has(${e})`:(t,n)=>this._make(n).find(e).length>0)}function Pa(){return this.length>1?this._make(this[0]):this}function Fa(){return this.length>0?this._make(this[this.length-1]):this}function Ia(e){return e=+e,e===0&&this.length<=1?this:(e<0&&(e=this.length+e),this._make(this[e]??[]))}function La(e){return e==null?this.toArray():this[e<0?this.length+e:e]}function Ra(){return Array.prototype.slice.call(this)}function za(e){let t,n;return e==null?(t=this.parent().children(),n=this[0]):typeof e==`string`?(t=this._make(e),n=this[0]):(t=this,n=Fn(e)?e[0]:e),Array.prototype.indexOf.call(t,n)}function Ba(e,t){return this._make(Array.prototype.slice.call(this,e,t))}function Va(){return this.prevObject??this._make([])}function Ha(e,t){let n=this._make(e,t),r=un([...this.get(),...n.get()]);return this._make(r)}function Ua(e){return this.prevObject?this.add(e?this.prevObject.filter(e):this.prevObject):this}function Wa(e){return function(t,n,r,i){if(typeof Buffer<`u`&&Buffer.isBuffer(t)&&(t=t.toString()),typeof t==`string`)return e(t,n,r,i);let a=t;if(!Array.isArray(a)&&$e(a))return a;let o=new Je([]);return Ga(a,o),o}}function Ga(e,t){let n=Array.isArray(e)?e:[e];t?t.children=n:t=null;for(let e=0;e<n.length;e++){let r=n[e];r.parent&&r.parent.children!==n&&zt(r),t?(r.prev=n[e-1]||null,r.next=n[e+1]||null):r.prev=r.next=null,r.parent=t}return t}var Ka=c({_makeDomArray:()=>qa,after:()=>ao,append:()=>Qa,appendTo:()=>Xa,before:()=>so,clone:()=>go,empty:()=>fo,html:()=>po,insertAfter:()=>oo,insertBefore:()=>co,prepend:()=>$a,prependTo:()=>Za,remove:()=>lo,replaceWith:()=>uo,text:()=>ho,toString:()=>mo,unwrap:()=>ro,wrap:()=>to,wrapAll:()=>io,wrapInner:()=>no});function qa(e,t){if(e==null)return[];if(typeof e==`string`)return this._parse(e,this.options,!1,null).children.slice(0);if(`length`in e){if(e.length===1)return this._makeDomArray(e[0],t);let n=[];for(let r=0;r<e.length;r++){let i=e[r];if(typeof i==`object`){if(i==null)continue;if(!(`length`in i)){n.push(t?et(i,!0):i);continue}}n.push(...this._makeDomArray(i,t))}return n}return[t?et(e,!0):e]}function Ja(e){return function(...t){let n=this.length-1;return S(this,(r,i)=>{if(!y(r))return;let a=typeof t[0]==`function`?t[0].call(r,i,this._render(r.children)):t;e(this._makeDomArray(a,i<n),r.children,r)})}}function Ya(e,t,n,r,i){let a=[t,n,...r],o=t===0?null:e[t-1],s=t+n>=e.length?null:e[t+n];for(let e=0;e<r.length;++e){let n=r[e],c=n.parent;if(c){let e=c.children.indexOf(n);e!==-1&&(c.children.splice(e,1),i===c&&t>e&&a[0]--)}n.parent=i,n.prev&&(n.prev.next=n.next??null),n.next&&(n.next.prev=n.prev??null),n.prev=e===0?o:r[e-1],n.next=e===r.length-1?s:r[e+1]}return o&&(o.next=r[0]),s&&(s.prev=r[r.length-1]),e.splice(...a)}function Xa(e){return(Fn(e)?e:this._make(e)).append(this),this}function Za(e){return(Fn(e)?e:this._make(e)).prepend(this),this}let Qa=Ja((e,t,n)=>{Ya(t,t.length,0,e,n)}),$a=Ja((e,t,n)=>{Ya(t,0,0,e,n)});function eo(e){return function(t){let n=this.length-1,r=this.parents().last();for(let i=0;i<this.length;i++){let a=this[i],o=typeof t==`function`?t.call(a,i,a):typeof t==`string`&&!zn(t)?r.find(t).clone():t,[s]=this._makeDomArray(o,i<n);if(!s||!y(s))continue;let c=s,l=0;for(;l<c.children.length;){let e=c.children[l];_(e)?(c=e,l=0):l++}e(a,c,[s])}return this}}let to=eo((e,t,n)=>{let{parent:r}=e;if(!r)return;let i=r.children,a=i.indexOf(e);Ga([e],t),Ya(i,a,0,n,r)}),no=eo((e,t,n)=>{y(e)&&(Ga(e.children,t),Ga(n,e))});function ro(e){return this.parent(e).not(`body`).each((e,t)=>{this._make(t).replaceWith(t.children)}),this}function io(e){let t=this[0];if(t){let n=this._make(typeof e==`function`?e.call(t,0,t):e).insertBefore(t),r;for(let e=0;e<n.length;e++)n[e].type===Re&&(r=n[e]);let i=0;for(;r&&i<r.children.length;){let e=r.children[i];e.type===Re?(r=e,i=0):i++}r&&this._make(r).append(this)}return this}function ao(...e){let t=this.length-1;return S(this,(n,r)=>{if(!y(n)||!n.parent)return;let i=n.parent.children,a=i.indexOf(n);if(a===-1)return;let o=typeof e[0]==`function`?e[0].call(n,r,this._render(n.children)):e,s=this._makeDomArray(o,r<t);Ya(i,a+1,0,s,n.parent)})}function oo(e){typeof e==`string`&&(e=this._make(e)),this.remove();let t=[];for(let n of this._makeDomArray(e)){let e=this.clone().toArray(),{parent:r}=n;if(!r)continue;let i=r.children,a=i.indexOf(n);a!==-1&&(Ya(i,a+1,0,e,r),t.push(...e))}return this._make(t)}function so(...e){let t=this.length-1;return S(this,(n,r)=>{if(!y(n)||!n.parent)return;let i=n.parent.children,a=i.indexOf(n);if(a===-1)return;let o=typeof e[0]==`function`?e[0].call(n,r,this._render(n.children)):e;Ya(i,a,0,this._makeDomArray(o,r<t),n.parent)})}function co(e){let t=this._make(e);this.remove();let n=[];return S(t,e=>{let t=this.clone().toArray(),{parent:r}=e;if(!r)return;let i=r.children,a=i.indexOf(e);a!==-1&&(Ya(i,a,0,t,r),n.push(...t))}),this._make(n)}function lo(e){return S(e?this.filter(e):this,e=>{zt(e),e.prev=e.next=e.parent=null}),this}function uo(e){return S(this,(t,n)=>{let{parent:r}=t;if(!r)return;let i=r.children,a=typeof e==`function`?e.call(t,n,t):e,o=this._makeDomArray(a);Ga(o,null),Ya(i,i.indexOf(t),1,o,r),o.includes(t)||(t.parent=t.prev=t.next=null)})}function fo(){return S(this,e=>{if(y(e)){for(let t of e.children)t.next=t.prev=t.parent=null;e.children.length=0}})}function po(e){if(e===void 0){let e=this[0];return!e||!y(e)?null:this._render(e.children)}return S(this,t=>{if(y(t)){for(let e of t.children)e.next=e.prev=e.parent=null;Ga(Fn(e)?e.toArray():this._parse(`${e}`,this.options,!1,t).children,t)}})}function mo(){return this._render(this)}function ho(e){return e===void 0?On(this):typeof e==`function`?S(this,(t,n)=>this._make(t).text(e.call(t,n,On([t])))):S(this,t=>{if(y(t)){for(let e of t.children)e.next=e.prev=e.parent=null;Ga(new Ue(`${e}`),t)}})}function go(){let e=Array.prototype.map.call(this.get(),e=>et(e,!0)),t=new Je(e);for(let n of e)n.parent=t;return this._make(e)}var _o=c({css:()=>vo});function vo(e,t){if(e!=null&&t!=null||typeof e==`object`&&!Array.isArray(e))return S(this,(n,r)=>{_(n)&&yo(n,e,t,r)});if(this.length!==0)return bo(this[0],e)}function yo(e,t,n,r){if(typeof t==`string`){let i=bo(e),a=typeof n==`function`?n.call(e,r,i[t]):n;a===``?delete i[t]:a!=null&&(i[t]=a),e.attribs.style=xo(i)}else if(typeof t==`object`){let n=Object.keys(t);for(let r=0;r<n.length;r++){let i=n[r];yo(e,i,t[i],r)}}}function bo(e,t){if(!e||!_(e))return;let n=So(e.attribs.style);if(typeof t==`string`)return n[t];if(Array.isArray(t)){let e={};for(let r of t)n[r]!=null&&(e[r]=n[r]);return e}return n}function xo(e){return Object.keys(e).reduce((t,n)=>`${t}${t?` `:``}${n}: ${e[n]};`,``)}function So(e){if(e=(e||``).trim(),!e)return{};let t={},n;for(let r of e.split(`;`)){let e=r.indexOf(`:`);if(e<1||e===r.length-1){let e=r.trimEnd();e.length>0&&n!==void 0&&(t[n]+=`;${e}`)}else n=r.slice(0,e).trim(),t[n]=r.slice(e+1).trim()}return t}var Co=c({serialize:()=>Do,serializeArray:()=>Oo});let wo=`input,select,textarea,keygen`,To=/%20/g,Eo=/\r?\n/g;function Do(){return this.serializeArray().map(e=>`${encodeURIComponent(e.name)}=${encodeURIComponent(e.value)}`).join(`&`).replace(To,`+`)}function Oo(){return this.map((e,t)=>{let n=this._make(t);return _(t)&&t.name===`form`?n.find(wo).toArray():n.filter(wo).toArray()}).filter(`[name!=""]:enabled:not(:submit, :button, :image, :reset, :file):matches([checked], :not(:checkbox, :radio))`).map((e,t)=>{let n=this._make(t),r=n.attr(`name`),i=n.val()??``;return Array.isArray(i)?i.map(e=>({name:r,value:e.replace(Eo,`\r
`)})):{name:r,value:i.replace(Eo,`\r
`)}}).toArray()}var ko=c({extract:()=>jo});function Ao(e){return typeof e==`string`?{selector:e,value:`textContent`}:{selector:e.selector,value:e.value??`textContent`}}function jo(e){let t={};for(let n in e){let r=e[n],i=Array.isArray(r),{selector:a,value:o}=Ao(i?r[0]:r),s=typeof o==`function`?o:typeof o==`string`?e=>this._make(e).prop(o):e=>this._make(e).extract(o);if(i)t[n]=this._findBySelector(a,1/0).map((e,r)=>s(r,n,t)).get();else{let e=this._findBySelector(a,1);t[n]=e.length>0?s(e[0],n,t):void 0}}return t}var Mo=class{constructor(e,t,n){if(this.length=0,this.options=n,this._root=t,e){for(let t=0;t<e.length;t++)this[t]=e[t];this.length=e.length}}};Mo.prototype.cheerio=`[cheerio object]`,Mo.prototype.splice=Array.prototype.splice,Mo.prototype[Symbol.iterator]=Array.prototype[Symbol.iterator],Object.assign(Mo.prototype,pr,ia,Ka,_o,Co,ko);function No(e,t){return function n(r,i,a=!0){if(r==null)throw Error(`cheerio.load() expects a string`);let o=Sn(i),s=e(r,o,a,null);class c extends Mo{_make(e,t){let n=l(e,t);return n.prevObject=this,n}_parse(t,n,r,i){return e(t,n,r,i)}_render(e){return t(e,this.options)}}function l(t,n,r=s,i){if(t&&Fn(t))return t;let a=Sn(i,o),l=typeof r==`string`?[e(r,a,!1,null)]:`length`in r?r:[r],u=Fn(l)?l:new c(l,null,a);if(u._root=u,!t)return new c(void 0,u,a);let d=typeof t==`string`&&zn(t)?e(t,a,!1,null).children:Po(t)?[t]:Array.isArray(t)?t:void 0,f=new c(d,u,a);if(d)return f;if(typeof t!=`string`)throw TypeError(`Unexpected type of selector`);let p=t,m=n?typeof n==`string`?zn(n)?new c([e(n,a,!1,null)],u,a):(p=`${n} ${p}`,u):Fn(n)?n:new c(Array.isArray(n)?n:[n],u,a):u;return m?m.find(p):f}return Object.assign(l,Cn,{load:n,_root:s,_options:o,fn:c.prototype,prototype:c.prototype}),l}}function Po(e){return!!e.name||e.type===Me||e.type===Ne||e.type===Fe}let Fo=new Set([65534,65535,131070,131071,196606,196607,262142,262143,327678,327679,393214,393215,458750,458751,524286,524287,589822,589823,655358,655359,720894,720895,786430,786431,851966,851967,917502,917503,983038,983039,1048574,1048575,1114110,1114111]);var F;(function(e){e[e.EOF=-1]=`EOF`,e[e.NULL=0]=`NULL`,e[e.TABULATION=9]=`TABULATION`,e[e.CARRIAGE_RETURN=13]=`CARRIAGE_RETURN`,e[e.LINE_FEED=10]=`LINE_FEED`,e[e.FORM_FEED=12]=`FORM_FEED`,e[e.SPACE=32]=`SPACE`,e[e.EXCLAMATION_MARK=33]=`EXCLAMATION_MARK`,e[e.QUOTATION_MARK=34]=`QUOTATION_MARK`,e[e.AMPERSAND=38]=`AMPERSAND`,e[e.APOSTROPHE=39]=`APOSTROPHE`,e[e.HYPHEN_MINUS=45]=`HYPHEN_MINUS`,e[e.SOLIDUS=47]=`SOLIDUS`,e[e.DIGIT_0=48]=`DIGIT_0`,e[e.DIGIT_9=57]=`DIGIT_9`,e[e.SEMICOLON=59]=`SEMICOLON`,e[e.LESS_THAN_SIGN=60]=`LESS_THAN_SIGN`,e[e.EQUALS_SIGN=61]=`EQUALS_SIGN`,e[e.GREATER_THAN_SIGN=62]=`GREATER_THAN_SIGN`,e[e.QUESTION_MARK=63]=`QUESTION_MARK`,e[e.LATIN_CAPITAL_A=65]=`LATIN_CAPITAL_A`,e[e.LATIN_CAPITAL_Z=90]=`LATIN_CAPITAL_Z`,e[e.RIGHT_SQUARE_BRACKET=93]=`RIGHT_SQUARE_BRACKET`,e[e.GRAVE_ACCENT=96]=`GRAVE_ACCENT`,e[e.LATIN_SMALL_A=97]=`LATIN_SMALL_A`,e[e.LATIN_SMALL_Z=122]=`LATIN_SMALL_Z`})(F||(F={}));let I={DASH_DASH:`--`,CDATA_START:`[CDATA[`,DOCTYPE:`doctype`,SCRIPT:`script`,PUBLIC:`public`,SYSTEM:`system`};function Io(e){return e>=55296&&e<=57343}function Lo(e){return e>=56320&&e<=57343}function Ro(e,t){return(e-55296)*1024+9216+t}function zo(e){return e!==32&&e!==10&&e!==13&&e!==9&&e!==12&&e>=1&&e<=31||e>=127&&e<=159}function Bo(e){return e>=64976&&e<=65007||Fo.has(e)}var L;(function(e){e.controlCharacterInInputStream=`control-character-in-input-stream`,e.noncharacterInInputStream=`noncharacter-in-input-stream`,e.surrogateInInputStream=`surrogate-in-input-stream`,e.nonVoidHtmlElementStartTagWithTrailingSolidus=`non-void-html-element-start-tag-with-trailing-solidus`,e.endTagWithAttributes=`end-tag-with-attributes`,e.endTagWithTrailingSolidus=`end-tag-with-trailing-solidus`,e.unexpectedSolidusInTag=`unexpected-solidus-in-tag`,e.unexpectedNullCharacter=`unexpected-null-character`,e.unexpectedQuestionMarkInsteadOfTagName=`unexpected-question-mark-instead-of-tag-name`,e.invalidFirstCharacterOfTagName=`invalid-first-character-of-tag-name`,e.unexpectedEqualsSignBeforeAttributeName=`unexpected-equals-sign-before-attribute-name`,e.missingEndTagName=`missing-end-tag-name`,e.unexpectedCharacterInAttributeName=`unexpected-character-in-attribute-name`,e.unknownNamedCharacterReference=`unknown-named-character-reference`,e.missingSemicolonAfterCharacterReference=`missing-semicolon-after-character-reference`,e.unexpectedCharacterAfterDoctypeSystemIdentifier=`unexpected-character-after-doctype-system-identifier`,e.unexpectedCharacterInUnquotedAttributeValue=`unexpected-character-in-unquoted-attribute-value`,e.eofBeforeTagName=`eof-before-tag-name`,e.eofInTag=`eof-in-tag`,e.missingAttributeValue=`missing-attribute-value`,e.missingWhitespaceBetweenAttributes=`missing-whitespace-between-attributes`,e.missingWhitespaceAfterDoctypePublicKeyword=`missing-whitespace-after-doctype-public-keyword`,e.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers=`missing-whitespace-between-doctype-public-and-system-identifiers`,e.missingWhitespaceAfterDoctypeSystemKeyword=`missing-whitespace-after-doctype-system-keyword`,e.missingQuoteBeforeDoctypePublicIdentifier=`missing-quote-before-doctype-public-identifier`,e.missingQuoteBeforeDoctypeSystemIdentifier=`missing-quote-before-doctype-system-identifier`,e.missingDoctypePublicIdentifier=`missing-doctype-public-identifier`,e.missingDoctypeSystemIdentifier=`missing-doctype-system-identifier`,e.abruptDoctypePublicIdentifier=`abrupt-doctype-public-identifier`,e.abruptDoctypeSystemIdentifier=`abrupt-doctype-system-identifier`,e.cdataInHtmlContent=`cdata-in-html-content`,e.incorrectlyOpenedComment=`incorrectly-opened-comment`,e.eofInScriptHtmlCommentLikeText=`eof-in-script-html-comment-like-text`,e.eofInDoctype=`eof-in-doctype`,e.nestedComment=`nested-comment`,e.abruptClosingOfEmptyComment=`abrupt-closing-of-empty-comment`,e.eofInComment=`eof-in-comment`,e.incorrectlyClosedComment=`incorrectly-closed-comment`,e.eofInCdata=`eof-in-cdata`,e.absenceOfDigitsInNumericCharacterReference=`absence-of-digits-in-numeric-character-reference`,e.nullCharacterReference=`null-character-reference`,e.surrogateCharacterReference=`surrogate-character-reference`,e.characterReferenceOutsideUnicodeRange=`character-reference-outside-unicode-range`,e.controlCharacterReference=`control-character-reference`,e.noncharacterCharacterReference=`noncharacter-character-reference`,e.missingWhitespaceBeforeDoctypeName=`missing-whitespace-before-doctype-name`,e.missingDoctypeName=`missing-doctype-name`,e.invalidCharacterSequenceAfterDoctypeName=`invalid-character-sequence-after-doctype-name`,e.duplicateAttribute=`duplicate-attribute`,e.nonConformingDoctype=`non-conforming-doctype`,e.missingDoctype=`missing-doctype`,e.misplacedDoctype=`misplaced-doctype`,e.endTagWithoutMatchingOpenElement=`end-tag-without-matching-open-element`,e.closingOfElementWithOpenChildElements=`closing-of-element-with-open-child-elements`,e.disallowedContentInNoscriptInHead=`disallowed-content-in-noscript-in-head`,e.openElementsLeftAfterEof=`open-elements-left-after-eof`,e.abandonedHeadElementChild=`abandoned-head-element-child`,e.misplacedStartTagForHeadElement=`misplaced-start-tag-for-head-element`,e.nestedNoscriptInHead=`nested-noscript-in-head`,e.eofInElementThatCanContainOnlyText=`eof-in-element-that-can-contain-only-text`})(L||(L={}));var Vo=class{constructor(e){this.handler=e,this.html=``,this.pos=-1,this.lastGapPos=-2,this.gapStack=[],this.skipNextNewLine=!1,this.lastChunkWritten=!1,this.endOfChunkHit=!1,this.bufferWaterline=65536,this.isEol=!1,this.lineStartPos=0,this.droppedBufferSize=0,this.line=1,this.lastErrOffset=-1}get col(){return this.pos-this.lineStartPos+Number(this.lastGapPos!==this.pos)}get offset(){return this.droppedBufferSize+this.pos}getError(e,t){let{line:n,col:r,offset:i}=this,a=r+t,o=i+t;return{code:e,startLine:n,endLine:n,startCol:a,endCol:a,startOffset:o,endOffset:o}}_err(e){this.handler.onParseError&&this.lastErrOffset!==this.offset&&(this.lastErrOffset=this.offset,this.handler.onParseError(this.getError(e,0)))}_addGap(){this.gapStack.push(this.lastGapPos),this.lastGapPos=this.pos}_processSurrogate(e){if(this.pos!==this.html.length-1){let t=this.html.charCodeAt(this.pos+1);if(Lo(t))return this.pos++,this._addGap(),Ro(e,t)}else if(!this.lastChunkWritten)return this.endOfChunkHit=!0,F.EOF;return this._err(L.surrogateInInputStream),e}willDropParsedChunk(){return this.pos>this.bufferWaterline}dropParsedChunk(){this.willDropParsedChunk()&&(this.html=this.html.substring(this.pos),this.lineStartPos-=this.pos,this.droppedBufferSize+=this.pos,this.pos=0,this.lastGapPos=-2,this.gapStack.length=0)}write(e,t){this.html.length>0?this.html+=e:this.html=e,this.endOfChunkHit=!1,this.lastChunkWritten=t}insertHtmlAtCurrentPos(e){this.html=this.html.substring(0,this.pos+1)+e+this.html.substring(this.pos+1),this.endOfChunkHit=!1}startsWith(e,t){if(this.pos+e.length>this.html.length)return this.endOfChunkHit=!this.lastChunkWritten,!1;if(t)return this.html.startsWith(e,this.pos);for(let t=0;t<e.length;t++)if((this.html.charCodeAt(this.pos+t)|32)!==e.charCodeAt(t))return!1;return!0}peek(e){let t=this.pos+e;if(t>=this.html.length)return this.endOfChunkHit=!this.lastChunkWritten,F.EOF;let n=this.html.charCodeAt(t);return n===F.CARRIAGE_RETURN?F.LINE_FEED:n}advance(){if(this.pos++,this.isEol&&(this.isEol=!1,this.line++,this.lineStartPos=this.pos),this.pos>=this.html.length)return this.endOfChunkHit=!this.lastChunkWritten,F.EOF;let e=this.html.charCodeAt(this.pos);return e===F.CARRIAGE_RETURN?(this.isEol=!0,this.skipNextNewLine=!0,F.LINE_FEED):e===F.LINE_FEED&&(this.isEol=!0,this.skipNextNewLine)?(this.line--,this.skipNextNewLine=!1,this._addGap(),this.advance()):(this.skipNextNewLine=!1,Io(e)&&(e=this._processSurrogate(e)),this.handler.onParseError===null||e>31&&e<127||e===F.LINE_FEED||e===F.CARRIAGE_RETURN||e>159&&e<64976||this._checkForProblematicCharacters(e),e)}_checkForProblematicCharacters(e){zo(e)?this._err(L.controlCharacterInInputStream):Bo(e)&&this._err(L.noncharacterInInputStream)}retreat(e){for(this.pos-=e;this.pos<this.lastGapPos;)this.lastGapPos=this.gapStack.pop(),this.pos--;this.isEol=!1}},R;(function(e){e[e.CHARACTER=0]=`CHARACTER`,e[e.NULL_CHARACTER=1]=`NULL_CHARACTER`,e[e.WHITESPACE_CHARACTER=2]=`WHITESPACE_CHARACTER`,e[e.START_TAG=3]=`START_TAG`,e[e.END_TAG=4]=`END_TAG`,e[e.COMMENT=5]=`COMMENT`,e[e.DOCTYPE=6]=`DOCTYPE`,e[e.EOF=7]=`EOF`,e[e.HIBERNATION=8]=`HIBERNATION`})(R||(R={}));function Ho(e,t){for(let n=e.attrs.length-1;n>=0;n--)if(e.attrs[n].name===t)return e.attrs[n].value;return null}let Uo=new Uint16Array(`ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻\xA0ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌`.split(``).map(e=>e.charCodeAt(0))),Wo=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]);String.fromCodePoint;function Go(e){return e>=55296&&e<=57343||e>1114111?65533:Wo.get(e)??e}var z;(function(e){e[e.NUM=35]=`NUM`,e[e.SEMI=59]=`SEMI`,e[e.EQUALS=61]=`EQUALS`,e[e.ZERO=48]=`ZERO`,e[e.NINE=57]=`NINE`,e[e.LOWER_A=97]=`LOWER_A`,e[e.LOWER_F=102]=`LOWER_F`,e[e.LOWER_X=120]=`LOWER_X`,e[e.LOWER_Z=122]=`LOWER_Z`,e[e.UPPER_A=65]=`UPPER_A`,e[e.UPPER_F=70]=`UPPER_F`,e[e.UPPER_Z=90]=`UPPER_Z`})(z||(z={}));var Ko;(function(e){e[e.VALUE_LENGTH=49152]=`VALUE_LENGTH`,e[e.BRANCH_LENGTH=16256]=`BRANCH_LENGTH`,e[e.JUMP_TABLE=127]=`JUMP_TABLE`})(Ko||(Ko={}));function qo(e){return e>=z.ZERO&&e<=z.NINE}function Jo(e){return e>=z.UPPER_A&&e<=z.UPPER_F||e>=z.LOWER_A&&e<=z.LOWER_F}function Yo(e){return e>=z.UPPER_A&&e<=z.UPPER_Z||e>=z.LOWER_A&&e<=z.LOWER_Z||qo(e)}function Xo(e){return e===z.EQUALS||Yo(e)}var B;(function(e){e[e.EntityStart=0]=`EntityStart`,e[e.NumericStart=1]=`NumericStart`,e[e.NumericDecimal=2]=`NumericDecimal`,e[e.NumericHex=3]=`NumericHex`,e[e.NamedEntity=4]=`NamedEntity`})(B||(B={}));var Zo;(function(e){e[e.Legacy=0]=`Legacy`,e[e.Strict=1]=`Strict`,e[e.Attribute=2]=`Attribute`})(Zo||(Zo={}));var Qo=class{constructor(e,t,n){this.decodeTree=e,this.emitCodePoint=t,this.errors=n,this.state=B.EntityStart,this.consumed=1,this.result=0,this.treeIndex=0,this.excess=1,this.decodeMode=Zo.Strict}startEntity(e){this.decodeMode=e,this.state=B.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1}write(e,t){switch(this.state){case B.EntityStart:return e.charCodeAt(t)===z.NUM?(this.state=B.NumericStart,this.consumed+=1,this.stateNumericStart(e,t+1)):(this.state=B.NamedEntity,this.stateNamedEntity(e,t));case B.NumericStart:return this.stateNumericStart(e,t);case B.NumericDecimal:return this.stateNumericDecimal(e,t);case B.NumericHex:return this.stateNumericHex(e,t);case B.NamedEntity:return this.stateNamedEntity(e,t)}}stateNumericStart(e,t){return t>=e.length?-1:(e.charCodeAt(t)|32)===z.LOWER_X?(this.state=B.NumericHex,this.consumed+=1,this.stateNumericHex(e,t+1)):(this.state=B.NumericDecimal,this.stateNumericDecimal(e,t))}addToNumericResult(e,t,n,r){if(t!==n){let i=n-t;this.result=this.result*r**+i+Number.parseInt(e.substr(t,i),r),this.consumed+=i}}stateNumericHex(e,t){let n=t;for(;t<e.length;){let r=e.charCodeAt(t);if(qo(r)||Jo(r))t+=1;else return this.addToNumericResult(e,n,t,16),this.emitNumericEntity(r,3)}return this.addToNumericResult(e,n,t,16),-1}stateNumericDecimal(e,t){let n=t;for(;t<e.length;){let r=e.charCodeAt(t);if(qo(r))t+=1;else return this.addToNumericResult(e,n,t,10),this.emitNumericEntity(r,2)}return this.addToNumericResult(e,n,t,10),-1}emitNumericEntity(e,t){var n;if(this.consumed<=t)return(n=this.errors)==null||n.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(e===z.SEMI)this.consumed+=1;else if(this.decodeMode===Zo.Strict)return 0;return this.emitCodePoint(Go(this.result),this.consumed),this.errors&&(e!==z.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(e,t){let{decodeTree:n}=this,r=n[this.treeIndex],i=(r&Ko.VALUE_LENGTH)>>14;for(;t<e.length;t++,this.excess++){let a=e.charCodeAt(t);if(this.treeIndex=$o(n,r,this.treeIndex+Math.max(1,i),a),this.treeIndex<0)return this.result===0||this.decodeMode===Zo.Attribute&&(i===0||Xo(a))?0:this.emitNotTerminatedNamedEntity();if(r=n[this.treeIndex],i=(r&Ko.VALUE_LENGTH)>>14,i!==0){if(a===z.SEMI)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);this.decodeMode!==Zo.Strict&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}}return-1}emitNotTerminatedNamedEntity(){var e;let{result:t,decodeTree:n}=this,r=(n[t]&Ko.VALUE_LENGTH)>>14;return this.emitNamedEntityData(t,r,this.consumed),(e=this.errors)==null||e.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(e,t,n){let{decodeTree:r}=this;return this.emitCodePoint(t===1?r[e]&~Ko.VALUE_LENGTH:r[e+1],n),t===3&&this.emitCodePoint(r[e+2],n),n}end(){var e;switch(this.state){case B.NamedEntity:return this.result!==0&&(this.decodeMode!==Zo.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case B.NumericDecimal:return this.emitNumericEntity(0,2);case B.NumericHex:return this.emitNumericEntity(0,3);case B.NumericStart:return(e=this.errors)==null||e.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case B.EntityStart:return 0}}};function $o(e,t,n,r){let i=(t&Ko.BRANCH_LENGTH)>>7,a=t&Ko.JUMP_TABLE;if(i===0)return a!==0&&r===a?n:-1;if(a){let t=r-a;return t<0||t>=i?-1:e[n+t]-1}let o=n,s=o+i-1;for(;o<=s;){let t=o+s>>>1,n=e[t];if(n<r)o=t+1;else if(n>r)s=t-1;else return e[t+i]}return-1}var V;(function(e){e.HTML=`http://www.w3.org/1999/xhtml`,e.MATHML=`http://www.w3.org/1998/Math/MathML`,e.SVG=`http://www.w3.org/2000/svg`,e.XLINK=`http://www.w3.org/1999/xlink`,e.XML=`http://www.w3.org/XML/1998/namespace`,e.XMLNS=`http://www.w3.org/2000/xmlns/`})(V||(V={}));var es;(function(e){e.TYPE=`type`,e.ACTION=`action`,e.ENCODING=`encoding`,e.PROMPT=`prompt`,e.NAME=`name`,e.COLOR=`color`,e.FACE=`face`,e.SIZE=`size`})(es||(es={}));var H;(function(e){e.NO_QUIRKS=`no-quirks`,e.QUIRKS=`quirks`,e.LIMITED_QUIRKS=`limited-quirks`})(H||(H={}));var U;(function(e){e.A=`a`,e.ADDRESS=`address`,e.ANNOTATION_XML=`annotation-xml`,e.APPLET=`applet`,e.AREA=`area`,e.ARTICLE=`article`,e.ASIDE=`aside`,e.B=`b`,e.BASE=`base`,e.BASEFONT=`basefont`,e.BGSOUND=`bgsound`,e.BIG=`big`,e.BLOCKQUOTE=`blockquote`,e.BODY=`body`,e.BR=`br`,e.BUTTON=`button`,e.CAPTION=`caption`,e.CENTER=`center`,e.CODE=`code`,e.COL=`col`,e.COLGROUP=`colgroup`,e.DD=`dd`,e.DESC=`desc`,e.DETAILS=`details`,e.DIALOG=`dialog`,e.DIR=`dir`,e.DIV=`div`,e.DL=`dl`,e.DT=`dt`,e.EM=`em`,e.EMBED=`embed`,e.FIELDSET=`fieldset`,e.FIGCAPTION=`figcaption`,e.FIGURE=`figure`,e.FONT=`font`,e.FOOTER=`footer`,e.FOREIGN_OBJECT=`foreignObject`,e.FORM=`form`,e.FRAME=`frame`,e.FRAMESET=`frameset`,e.H1=`h1`,e.H2=`h2`,e.H3=`h3`,e.H4=`h4`,e.H5=`h5`,e.H6=`h6`,e.HEAD=`head`,e.HEADER=`header`,e.HGROUP=`hgroup`,e.HR=`hr`,e.HTML=`html`,e.I=`i`,e.IMG=`img`,e.IMAGE=`image`,e.INPUT=`input`,e.IFRAME=`iframe`,e.KEYGEN=`keygen`,e.LABEL=`label`,e.LI=`li`,e.LINK=`link`,e.LISTING=`listing`,e.MAIN=`main`,e.MALIGNMARK=`malignmark`,e.MARQUEE=`marquee`,e.MATH=`math`,e.MENU=`menu`,e.META=`meta`,e.MGLYPH=`mglyph`,e.MI=`mi`,e.MO=`mo`,e.MN=`mn`,e.MS=`ms`,e.MTEXT=`mtext`,e.NAV=`nav`,e.NOBR=`nobr`,e.NOFRAMES=`noframes`,e.NOEMBED=`noembed`,e.NOSCRIPT=`noscript`,e.OBJECT=`object`,e.OL=`ol`,e.OPTGROUP=`optgroup`,e.OPTION=`option`,e.P=`p`,e.PARAM=`param`,e.PLAINTEXT=`plaintext`,e.PRE=`pre`,e.RB=`rb`,e.RP=`rp`,e.RT=`rt`,e.RTC=`rtc`,e.RUBY=`ruby`,e.S=`s`,e.SCRIPT=`script`,e.SEARCH=`search`,e.SECTION=`section`,e.SELECT=`select`,e.SOURCE=`source`,e.SMALL=`small`,e.SPAN=`span`,e.STRIKE=`strike`,e.STRONG=`strong`,e.STYLE=`style`,e.SUB=`sub`,e.SUMMARY=`summary`,e.SUP=`sup`,e.TABLE=`table`,e.TBODY=`tbody`,e.TEMPLATE=`template`,e.TEXTAREA=`textarea`,e.TFOOT=`tfoot`,e.TD=`td`,e.TH=`th`,e.THEAD=`thead`,e.TITLE=`title`,e.TR=`tr`,e.TRACK=`track`,e.TT=`tt`,e.U=`u`,e.UL=`ul`,e.SVG=`svg`,e.VAR=`var`,e.WBR=`wbr`,e.XMP=`xmp`})(U||(U={}));var W;(function(e){e[e.UNKNOWN=0]=`UNKNOWN`,e[e.A=1]=`A`,e[e.ADDRESS=2]=`ADDRESS`,e[e.ANNOTATION_XML=3]=`ANNOTATION_XML`,e[e.APPLET=4]=`APPLET`,e[e.AREA=5]=`AREA`,e[e.ARTICLE=6]=`ARTICLE`,e[e.ASIDE=7]=`ASIDE`,e[e.B=8]=`B`,e[e.BASE=9]=`BASE`,e[e.BASEFONT=10]=`BASEFONT`,e[e.BGSOUND=11]=`BGSOUND`,e[e.BIG=12]=`BIG`,e[e.BLOCKQUOTE=13]=`BLOCKQUOTE`,e[e.BODY=14]=`BODY`,e[e.BR=15]=`BR`,e[e.BUTTON=16]=`BUTTON`,e[e.CAPTION=17]=`CAPTION`,e[e.CENTER=18]=`CENTER`,e[e.CODE=19]=`CODE`,e[e.COL=20]=`COL`,e[e.COLGROUP=21]=`COLGROUP`,e[e.DD=22]=`DD`,e[e.DESC=23]=`DESC`,e[e.DETAILS=24]=`DETAILS`,e[e.DIALOG=25]=`DIALOG`,e[e.DIR=26]=`DIR`,e[e.DIV=27]=`DIV`,e[e.DL=28]=`DL`,e[e.DT=29]=`DT`,e[e.EM=30]=`EM`,e[e.EMBED=31]=`EMBED`,e[e.FIELDSET=32]=`FIELDSET`,e[e.FIGCAPTION=33]=`FIGCAPTION`,e[e.FIGURE=34]=`FIGURE`,e[e.FONT=35]=`FONT`,e[e.FOOTER=36]=`FOOTER`,e[e.FOREIGN_OBJECT=37]=`FOREIGN_OBJECT`,e[e.FORM=38]=`FORM`,e[e.FRAME=39]=`FRAME`,e[e.FRAMESET=40]=`FRAMESET`,e[e.H1=41]=`H1`,e[e.H2=42]=`H2`,e[e.H3=43]=`H3`,e[e.H4=44]=`H4`,e[e.H5=45]=`H5`,e[e.H6=46]=`H6`,e[e.HEAD=47]=`HEAD`,e[e.HEADER=48]=`HEADER`,e[e.HGROUP=49]=`HGROUP`,e[e.HR=50]=`HR`,e[e.HTML=51]=`HTML`,e[e.I=52]=`I`,e[e.IMG=53]=`IMG`,e[e.IMAGE=54]=`IMAGE`,e[e.INPUT=55]=`INPUT`,e[e.IFRAME=56]=`IFRAME`,e[e.KEYGEN=57]=`KEYGEN`,e[e.LABEL=58]=`LABEL`,e[e.LI=59]=`LI`,e[e.LINK=60]=`LINK`,e[e.LISTING=61]=`LISTING`,e[e.MAIN=62]=`MAIN`,e[e.MALIGNMARK=63]=`MALIGNMARK`,e[e.MARQUEE=64]=`MARQUEE`,e[e.MATH=65]=`MATH`,e[e.MENU=66]=`MENU`,e[e.META=67]=`META`,e[e.MGLYPH=68]=`MGLYPH`,e[e.MI=69]=`MI`,e[e.MO=70]=`MO`,e[e.MN=71]=`MN`,e[e.MS=72]=`MS`,e[e.MTEXT=73]=`MTEXT`,e[e.NAV=74]=`NAV`,e[e.NOBR=75]=`NOBR`,e[e.NOFRAMES=76]=`NOFRAMES`,e[e.NOEMBED=77]=`NOEMBED`,e[e.NOSCRIPT=78]=`NOSCRIPT`,e[e.OBJECT=79]=`OBJECT`,e[e.OL=80]=`OL`,e[e.OPTGROUP=81]=`OPTGROUP`,e[e.OPTION=82]=`OPTION`,e[e.P=83]=`P`,e[e.PARAM=84]=`PARAM`,e[e.PLAINTEXT=85]=`PLAINTEXT`,e[e.PRE=86]=`PRE`,e[e.RB=87]=`RB`,e[e.RP=88]=`RP`,e[e.RT=89]=`RT`,e[e.RTC=90]=`RTC`,e[e.RUBY=91]=`RUBY`,e[e.S=92]=`S`,e[e.SCRIPT=93]=`SCRIPT`,e[e.SEARCH=94]=`SEARCH`,e[e.SECTION=95]=`SECTION`,e[e.SELECT=96]=`SELECT`,e[e.SOURCE=97]=`SOURCE`,e[e.SMALL=98]=`SMALL`,e[e.SPAN=99]=`SPAN`,e[e.STRIKE=100]=`STRIKE`,e[e.STRONG=101]=`STRONG`,e[e.STYLE=102]=`STYLE`,e[e.SUB=103]=`SUB`,e[e.SUMMARY=104]=`SUMMARY`,e[e.SUP=105]=`SUP`,e[e.TABLE=106]=`TABLE`,e[e.TBODY=107]=`TBODY`,e[e.TEMPLATE=108]=`TEMPLATE`,e[e.TEXTAREA=109]=`TEXTAREA`,e[e.TFOOT=110]=`TFOOT`,e[e.TD=111]=`TD`,e[e.TH=112]=`TH`,e[e.THEAD=113]=`THEAD`,e[e.TITLE=114]=`TITLE`,e[e.TR=115]=`TR`,e[e.TRACK=116]=`TRACK`,e[e.TT=117]=`TT`,e[e.U=118]=`U`,e[e.UL=119]=`UL`,e[e.SVG=120]=`SVG`,e[e.VAR=121]=`VAR`,e[e.WBR=122]=`WBR`,e[e.XMP=123]=`XMP`})(W||(W={}));let ts=new Map([[U.A,W.A],[U.ADDRESS,W.ADDRESS],[U.ANNOTATION_XML,W.ANNOTATION_XML],[U.APPLET,W.APPLET],[U.AREA,W.AREA],[U.ARTICLE,W.ARTICLE],[U.ASIDE,W.ASIDE],[U.B,W.B],[U.BASE,W.BASE],[U.BASEFONT,W.BASEFONT],[U.BGSOUND,W.BGSOUND],[U.BIG,W.BIG],[U.BLOCKQUOTE,W.BLOCKQUOTE],[U.BODY,W.BODY],[U.BR,W.BR],[U.BUTTON,W.BUTTON],[U.CAPTION,W.CAPTION],[U.CENTER,W.CENTER],[U.CODE,W.CODE],[U.COL,W.COL],[U.COLGROUP,W.COLGROUP],[U.DD,W.DD],[U.DESC,W.DESC],[U.DETAILS,W.DETAILS],[U.DIALOG,W.DIALOG],[U.DIR,W.DIR],[U.DIV,W.DIV],[U.DL,W.DL],[U.DT,W.DT],[U.EM,W.EM],[U.EMBED,W.EMBED],[U.FIELDSET,W.FIELDSET],[U.FIGCAPTION,W.FIGCAPTION],[U.FIGURE,W.FIGURE],[U.FONT,W.FONT],[U.FOOTER,W.FOOTER],[U.FOREIGN_OBJECT,W.FOREIGN_OBJECT],[U.FORM,W.FORM],[U.FRAME,W.FRAME],[U.FRAMESET,W.FRAMESET],[U.H1,W.H1],[U.H2,W.H2],[U.H3,W.H3],[U.H4,W.H4],[U.H5,W.H5],[U.H6,W.H6],[U.HEAD,W.HEAD],[U.HEADER,W.HEADER],[U.HGROUP,W.HGROUP],[U.HR,W.HR],[U.HTML,W.HTML],[U.I,W.I],[U.IMG,W.IMG],[U.IMAGE,W.IMAGE],[U.INPUT,W.INPUT],[U.IFRAME,W.IFRAME],[U.KEYGEN,W.KEYGEN],[U.LABEL,W.LABEL],[U.LI,W.LI],[U.LINK,W.LINK],[U.LISTING,W.LISTING],[U.MAIN,W.MAIN],[U.MALIGNMARK,W.MALIGNMARK],[U.MARQUEE,W.MARQUEE],[U.MATH,W.MATH],[U.MENU,W.MENU],[U.META,W.META],[U.MGLYPH,W.MGLYPH],[U.MI,W.MI],[U.MO,W.MO],[U.MN,W.MN],[U.MS,W.MS],[U.MTEXT,W.MTEXT],[U.NAV,W.NAV],[U.NOBR,W.NOBR],[U.NOFRAMES,W.NOFRAMES],[U.NOEMBED,W.NOEMBED],[U.NOSCRIPT,W.NOSCRIPT],[U.OBJECT,W.OBJECT],[U.OL,W.OL],[U.OPTGROUP,W.OPTGROUP],[U.OPTION,W.OPTION],[U.P,W.P],[U.PARAM,W.PARAM],[U.PLAINTEXT,W.PLAINTEXT],[U.PRE,W.PRE],[U.RB,W.RB],[U.RP,W.RP],[U.RT,W.RT],[U.RTC,W.RTC],[U.RUBY,W.RUBY],[U.S,W.S],[U.SCRIPT,W.SCRIPT],[U.SEARCH,W.SEARCH],[U.SECTION,W.SECTION],[U.SELECT,W.SELECT],[U.SOURCE,W.SOURCE],[U.SMALL,W.SMALL],[U.SPAN,W.SPAN],[U.STRIKE,W.STRIKE],[U.STRONG,W.STRONG],[U.STYLE,W.STYLE],[U.SUB,W.SUB],[U.SUMMARY,W.SUMMARY],[U.SUP,W.SUP],[U.TABLE,W.TABLE],[U.TBODY,W.TBODY],[U.TEMPLATE,W.TEMPLATE],[U.TEXTAREA,W.TEXTAREA],[U.TFOOT,W.TFOOT],[U.TD,W.TD],[U.TH,W.TH],[U.THEAD,W.THEAD],[U.TITLE,W.TITLE],[U.TR,W.TR],[U.TRACK,W.TRACK],[U.TT,W.TT],[U.U,W.U],[U.UL,W.UL],[U.SVG,W.SVG],[U.VAR,W.VAR],[U.WBR,W.WBR],[U.XMP,W.XMP]]);function ns(e){return ts.get(e)??W.UNKNOWN}let G=W,rs={[V.HTML]:new Set([G.ADDRESS,G.APPLET,G.AREA,G.ARTICLE,G.ASIDE,G.BASE,G.BASEFONT,G.BGSOUND,G.BLOCKQUOTE,G.BODY,G.BR,G.BUTTON,G.CAPTION,G.CENTER,G.COL,G.COLGROUP,G.DD,G.DETAILS,G.DIR,G.DIV,G.DL,G.DT,G.EMBED,G.FIELDSET,G.FIGCAPTION,G.FIGURE,G.FOOTER,G.FORM,G.FRAME,G.FRAMESET,G.H1,G.H2,G.H3,G.H4,G.H5,G.H6,G.HEAD,G.HEADER,G.HGROUP,G.HR,G.HTML,G.IFRAME,G.IMG,G.INPUT,G.LI,G.LINK,G.LISTING,G.MAIN,G.MARQUEE,G.MENU,G.META,G.NAV,G.NOEMBED,G.NOFRAMES,G.NOSCRIPT,G.OBJECT,G.OL,G.P,G.PARAM,G.PLAINTEXT,G.PRE,G.SCRIPT,G.SECTION,G.SELECT,G.SOURCE,G.STYLE,G.SUMMARY,G.TABLE,G.TBODY,G.TD,G.TEMPLATE,G.TEXTAREA,G.TFOOT,G.TH,G.THEAD,G.TITLE,G.TR,G.TRACK,G.UL,G.WBR,G.XMP]),[V.MATHML]:new Set([G.MI,G.MO,G.MN,G.MS,G.MTEXT,G.ANNOTATION_XML]),[V.SVG]:new Set([G.TITLE,G.FOREIGN_OBJECT,G.DESC]),[V.XLINK]:new Set,[V.XML]:new Set,[V.XMLNS]:new Set},is=new Set([G.H1,G.H2,G.H3,G.H4,G.H5,G.H6]),as=new Set([U.STYLE,U.SCRIPT,U.XMP,U.IFRAME,U.NOEMBED,U.NOFRAMES,U.PLAINTEXT]);function os(e,t){return as.has(e)||t&&e===U.NOSCRIPT}var K;(function(e){e[e.DATA=0]=`DATA`,e[e.RCDATA=1]=`RCDATA`,e[e.RAWTEXT=2]=`RAWTEXT`,e[e.SCRIPT_DATA=3]=`SCRIPT_DATA`,e[e.PLAINTEXT=4]=`PLAINTEXT`,e[e.TAG_OPEN=5]=`TAG_OPEN`,e[e.END_TAG_OPEN=6]=`END_TAG_OPEN`,e[e.TAG_NAME=7]=`TAG_NAME`,e[e.RCDATA_LESS_THAN_SIGN=8]=`RCDATA_LESS_THAN_SIGN`,e[e.RCDATA_END_TAG_OPEN=9]=`RCDATA_END_TAG_OPEN`,e[e.RCDATA_END_TAG_NAME=10]=`RCDATA_END_TAG_NAME`,e[e.RAWTEXT_LESS_THAN_SIGN=11]=`RAWTEXT_LESS_THAN_SIGN`,e[e.RAWTEXT_END_TAG_OPEN=12]=`RAWTEXT_END_TAG_OPEN`,e[e.RAWTEXT_END_TAG_NAME=13]=`RAWTEXT_END_TAG_NAME`,e[e.SCRIPT_DATA_LESS_THAN_SIGN=14]=`SCRIPT_DATA_LESS_THAN_SIGN`,e[e.SCRIPT_DATA_END_TAG_OPEN=15]=`SCRIPT_DATA_END_TAG_OPEN`,e[e.SCRIPT_DATA_END_TAG_NAME=16]=`SCRIPT_DATA_END_TAG_NAME`,e[e.SCRIPT_DATA_ESCAPE_START=17]=`SCRIPT_DATA_ESCAPE_START`,e[e.SCRIPT_DATA_ESCAPE_START_DASH=18]=`SCRIPT_DATA_ESCAPE_START_DASH`,e[e.SCRIPT_DATA_ESCAPED=19]=`SCRIPT_DATA_ESCAPED`,e[e.SCRIPT_DATA_ESCAPED_DASH=20]=`SCRIPT_DATA_ESCAPED_DASH`,e[e.SCRIPT_DATA_ESCAPED_DASH_DASH=21]=`SCRIPT_DATA_ESCAPED_DASH_DASH`,e[e.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN=22]=`SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN`,e[e.SCRIPT_DATA_ESCAPED_END_TAG_OPEN=23]=`SCRIPT_DATA_ESCAPED_END_TAG_OPEN`,e[e.SCRIPT_DATA_ESCAPED_END_TAG_NAME=24]=`SCRIPT_DATA_ESCAPED_END_TAG_NAME`,e[e.SCRIPT_DATA_DOUBLE_ESCAPE_START=25]=`SCRIPT_DATA_DOUBLE_ESCAPE_START`,e[e.SCRIPT_DATA_DOUBLE_ESCAPED=26]=`SCRIPT_DATA_DOUBLE_ESCAPED`,e[e.SCRIPT_DATA_DOUBLE_ESCAPED_DASH=27]=`SCRIPT_DATA_DOUBLE_ESCAPED_DASH`,e[e.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH=28]=`SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH`,e[e.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN=29]=`SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN`,e[e.SCRIPT_DATA_DOUBLE_ESCAPE_END=30]=`SCRIPT_DATA_DOUBLE_ESCAPE_END`,e[e.BEFORE_ATTRIBUTE_NAME=31]=`BEFORE_ATTRIBUTE_NAME`,e[e.ATTRIBUTE_NAME=32]=`ATTRIBUTE_NAME`,e[e.AFTER_ATTRIBUTE_NAME=33]=`AFTER_ATTRIBUTE_NAME`,e[e.BEFORE_ATTRIBUTE_VALUE=34]=`BEFORE_ATTRIBUTE_VALUE`,e[e.ATTRIBUTE_VALUE_DOUBLE_QUOTED=35]=`ATTRIBUTE_VALUE_DOUBLE_QUOTED`,e[e.ATTRIBUTE_VALUE_SINGLE_QUOTED=36]=`ATTRIBUTE_VALUE_SINGLE_QUOTED`,e[e.ATTRIBUTE_VALUE_UNQUOTED=37]=`ATTRIBUTE_VALUE_UNQUOTED`,e[e.AFTER_ATTRIBUTE_VALUE_QUOTED=38]=`AFTER_ATTRIBUTE_VALUE_QUOTED`,e[e.SELF_CLOSING_START_TAG=39]=`SELF_CLOSING_START_TAG`,e[e.BOGUS_COMMENT=40]=`BOGUS_COMMENT`,e[e.MARKUP_DECLARATION_OPEN=41]=`MARKUP_DECLARATION_OPEN`,e[e.COMMENT_START=42]=`COMMENT_START`,e[e.COMMENT_START_DASH=43]=`COMMENT_START_DASH`,e[e.COMMENT=44]=`COMMENT`,e[e.COMMENT_LESS_THAN_SIGN=45]=`COMMENT_LESS_THAN_SIGN`,e[e.COMMENT_LESS_THAN_SIGN_BANG=46]=`COMMENT_LESS_THAN_SIGN_BANG`,e[e.COMMENT_LESS_THAN_SIGN_BANG_DASH=47]=`COMMENT_LESS_THAN_SIGN_BANG_DASH`,e[e.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH=48]=`COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH`,e[e.COMMENT_END_DASH=49]=`COMMENT_END_DASH`,e[e.COMMENT_END=50]=`COMMENT_END`,e[e.COMMENT_END_BANG=51]=`COMMENT_END_BANG`,e[e.DOCTYPE=52]=`DOCTYPE`,e[e.BEFORE_DOCTYPE_NAME=53]=`BEFORE_DOCTYPE_NAME`,e[e.DOCTYPE_NAME=54]=`DOCTYPE_NAME`,e[e.AFTER_DOCTYPE_NAME=55]=`AFTER_DOCTYPE_NAME`,e[e.AFTER_DOCTYPE_PUBLIC_KEYWORD=56]=`AFTER_DOCTYPE_PUBLIC_KEYWORD`,e[e.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER=57]=`BEFORE_DOCTYPE_PUBLIC_IDENTIFIER`,e[e.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED=58]=`DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED`,e[e.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED=59]=`DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED`,e[e.AFTER_DOCTYPE_PUBLIC_IDENTIFIER=60]=`AFTER_DOCTYPE_PUBLIC_IDENTIFIER`,e[e.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS=61]=`BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS`,e[e.AFTER_DOCTYPE_SYSTEM_KEYWORD=62]=`AFTER_DOCTYPE_SYSTEM_KEYWORD`,e[e.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER=63]=`BEFORE_DOCTYPE_SYSTEM_IDENTIFIER`,e[e.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED=64]=`DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED`,e[e.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED=65]=`DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED`,e[e.AFTER_DOCTYPE_SYSTEM_IDENTIFIER=66]=`AFTER_DOCTYPE_SYSTEM_IDENTIFIER`,e[e.BOGUS_DOCTYPE=67]=`BOGUS_DOCTYPE`,e[e.CDATA_SECTION=68]=`CDATA_SECTION`,e[e.CDATA_SECTION_BRACKET=69]=`CDATA_SECTION_BRACKET`,e[e.CDATA_SECTION_END=70]=`CDATA_SECTION_END`,e[e.CHARACTER_REFERENCE=71]=`CHARACTER_REFERENCE`,e[e.AMBIGUOUS_AMPERSAND=72]=`AMBIGUOUS_AMPERSAND`})(K||(K={}));let q={DATA:K.DATA,RCDATA:K.RCDATA,RAWTEXT:K.RAWTEXT,SCRIPT_DATA:K.SCRIPT_DATA,PLAINTEXT:K.PLAINTEXT,CDATA_SECTION:K.CDATA_SECTION};function ss(e){return e>=F.DIGIT_0&&e<=F.DIGIT_9}function cs(e){return e>=F.LATIN_CAPITAL_A&&e<=F.LATIN_CAPITAL_Z}function ls(e){return e>=F.LATIN_SMALL_A&&e<=F.LATIN_SMALL_Z}function us(e){return ls(e)||cs(e)}function ds(e){return us(e)||ss(e)}function fs(e){return e+32}function ps(e){return e===F.SPACE||e===F.LINE_FEED||e===F.TABULATION||e===F.FORM_FEED}function ms(e){return ps(e)||e===F.SOLIDUS||e===F.GREATER_THAN_SIGN}function hs(e){return e===F.NULL?L.nullCharacterReference:e>1114111?L.characterReferenceOutsideUnicodeRange:Io(e)?L.surrogateCharacterReference:Bo(e)?L.noncharacterCharacterReference:zo(e)||e===F.CARRIAGE_RETURN?L.controlCharacterReference:null}var gs=class{constructor(e,t){this.options=e,this.handler=t,this.paused=!1,this.inLoop=!1,this.inForeignNode=!1,this.lastStartTagName=``,this.active=!1,this.state=K.DATA,this.returnState=K.DATA,this.entityStartPos=0,this.consumedAfterSnapshot=-1,this.currentCharacterToken=null,this.currentToken=null,this.currentAttr={name:``,value:``},this.preprocessor=new Vo(t),this.currentLocation=this.getCurrentLocation(-1),this.entityDecoder=new Qo(Uo,(e,t)=>{this.preprocessor.pos=this.entityStartPos+t-1,this._flushCodePointConsumedAsCharacterReference(e)},t.onParseError?{missingSemicolonAfterCharacterReference:()=>{this._err(L.missingSemicolonAfterCharacterReference,1)},absenceOfDigitsInNumericCharacterReference:e=>{this._err(L.absenceOfDigitsInNumericCharacterReference,this.entityStartPos-this.preprocessor.pos+e)},validateNumericCharacterReference:e=>{let t=hs(e);t&&this._err(t,1)}}:void 0)}_err(e,t=0){var n,r;(r=(n=this.handler).onParseError)==null||r.call(n,this.preprocessor.getError(e,t))}getCurrentLocation(e){return this.options.sourceCodeLocationInfo?{startLine:this.preprocessor.line,startCol:this.preprocessor.col-e,startOffset:this.preprocessor.offset-e,endLine:-1,endCol:-1,endOffset:-1}:null}_runParsingLoop(){if(!this.inLoop){for(this.inLoop=!0;this.active&&!this.paused;){this.consumedAfterSnapshot=0;let e=this._consume();this._ensureHibernation()||this._callState(e)}this.inLoop=!1}}pause(){this.paused=!0}resume(e){if(!this.paused)throw Error(`Parser was already resumed`);this.paused=!1,!this.inLoop&&(this._runParsingLoop(),this.paused||e?.())}write(e,t,n){this.active=!0,this.preprocessor.write(e,t),this._runParsingLoop(),this.paused||n?.()}insertHtmlAtCurrentPos(e){this.active=!0,this.preprocessor.insertHtmlAtCurrentPos(e),this._runParsingLoop()}_ensureHibernation(){return this.preprocessor.endOfChunkHit?(this.preprocessor.retreat(this.consumedAfterSnapshot),this.consumedAfterSnapshot=0,this.active=!1,!0):!1}_consume(){return this.consumedAfterSnapshot++,this.preprocessor.advance()}_advanceBy(e){this.consumedAfterSnapshot+=e;for(let t=0;t<e;t++)this.preprocessor.advance()}_consumeSequenceIfMatch(e,t){return this.preprocessor.startsWith(e,t)?(this._advanceBy(e.length-1),!0):!1}_createStartTagToken(){this.currentToken={type:R.START_TAG,tagName:``,tagID:W.UNKNOWN,selfClosing:!1,ackSelfClosing:!1,attrs:[],location:this.getCurrentLocation(1)}}_createEndTagToken(){this.currentToken={type:R.END_TAG,tagName:``,tagID:W.UNKNOWN,selfClosing:!1,ackSelfClosing:!1,attrs:[],location:this.getCurrentLocation(2)}}_createCommentToken(e){this.currentToken={type:R.COMMENT,data:``,location:this.getCurrentLocation(e)}}_createDoctypeToken(e){this.currentToken={type:R.DOCTYPE,name:e,forceQuirks:!1,publicId:null,systemId:null,location:this.currentLocation}}_createCharacterToken(e,t){this.currentCharacterToken={type:e,chars:t,location:this.currentLocation}}_createAttr(e){this.currentAttr={name:e,value:``},this.currentLocation=this.getCurrentLocation(0)}_leaveAttrName(){var e;let t=this.currentToken;if(Ho(t,this.currentAttr.name)===null){if(t.attrs.push(this.currentAttr),t.location&&this.currentLocation){let n=(e=t.location).attrs??(e.attrs=Object.create(null));n[this.currentAttr.name]=this.currentLocation,this._leaveAttrValue()}}else this._err(L.duplicateAttribute)}_leaveAttrValue(){this.currentLocation&&(this.currentLocation.endLine=this.preprocessor.line,this.currentLocation.endCol=this.preprocessor.col,this.currentLocation.endOffset=this.preprocessor.offset)}prepareToken(e){this._emitCurrentCharacterToken(e.location),this.currentToken=null,e.location&&(e.location.endLine=this.preprocessor.line,e.location.endCol=this.preprocessor.col+1,e.location.endOffset=this.preprocessor.offset+1),this.currentLocation=this.getCurrentLocation(-1)}emitCurrentTagToken(){let e=this.currentToken;this.prepareToken(e),e.tagID=ns(e.tagName),e.type===R.START_TAG?(this.lastStartTagName=e.tagName,this.handler.onStartTag(e)):(e.attrs.length>0&&this._err(L.endTagWithAttributes),e.selfClosing&&this._err(L.endTagWithTrailingSolidus),this.handler.onEndTag(e)),this.preprocessor.dropParsedChunk()}emitCurrentComment(e){this.prepareToken(e),this.handler.onComment(e),this.preprocessor.dropParsedChunk()}emitCurrentDoctype(e){this.prepareToken(e),this.handler.onDoctype(e),this.preprocessor.dropParsedChunk()}_emitCurrentCharacterToken(e){if(this.currentCharacterToken){switch(e&&this.currentCharacterToken.location&&(this.currentCharacterToken.location.endLine=e.startLine,this.currentCharacterToken.location.endCol=e.startCol,this.currentCharacterToken.location.endOffset=e.startOffset),this.currentCharacterToken.type){case R.CHARACTER:this.handler.onCharacter(this.currentCharacterToken);break;case R.NULL_CHARACTER:this.handler.onNullCharacter(this.currentCharacterToken);break;case R.WHITESPACE_CHARACTER:this.handler.onWhitespaceCharacter(this.currentCharacterToken);break}this.currentCharacterToken=null}}_emitEOFToken(){let e=this.getCurrentLocation(0);e&&(e.endLine=e.startLine,e.endCol=e.startCol,e.endOffset=e.startOffset),this._emitCurrentCharacterToken(e),this.handler.onEof({type:R.EOF,location:e}),this.active=!1}_appendCharToCurrentCharacterToken(e,t){if(this.currentCharacterToken)if(this.currentCharacterToken.type===e){this.currentCharacterToken.chars+=t;return}else this.currentLocation=this.getCurrentLocation(0),this._emitCurrentCharacterToken(this.currentLocation),this.preprocessor.dropParsedChunk();this._createCharacterToken(e,t)}_emitCodePoint(e){let t=ps(e)?R.WHITESPACE_CHARACTER:e===F.NULL?R.NULL_CHARACTER:R.CHARACTER;this._appendCharToCurrentCharacterToken(t,String.fromCodePoint(e))}_emitChars(e){this._appendCharToCurrentCharacterToken(R.CHARACTER,e)}_startCharacterReference(){this.returnState=this.state,this.state=K.CHARACTER_REFERENCE,this.entityStartPos=this.preprocessor.pos,this.entityDecoder.startEntity(this._isCharacterReferenceInAttribute()?Zo.Attribute:Zo.Legacy)}_isCharacterReferenceInAttribute(){return this.returnState===K.ATTRIBUTE_VALUE_DOUBLE_QUOTED||this.returnState===K.ATTRIBUTE_VALUE_SINGLE_QUOTED||this.returnState===K.ATTRIBUTE_VALUE_UNQUOTED}_flushCodePointConsumedAsCharacterReference(e){this._isCharacterReferenceInAttribute()?this.currentAttr.value+=String.fromCodePoint(e):this._emitCodePoint(e)}_callState(e){switch(this.state){case K.DATA:this._stateData(e);break;case K.RCDATA:this._stateRcdata(e);break;case K.RAWTEXT:this._stateRawtext(e);break;case K.SCRIPT_DATA:this._stateScriptData(e);break;case K.PLAINTEXT:this._statePlaintext(e);break;case K.TAG_OPEN:this._stateTagOpen(e);break;case K.END_TAG_OPEN:this._stateEndTagOpen(e);break;case K.TAG_NAME:this._stateTagName(e);break;case K.RCDATA_LESS_THAN_SIGN:this._stateRcdataLessThanSign(e);break;case K.RCDATA_END_TAG_OPEN:this._stateRcdataEndTagOpen(e);break;case K.RCDATA_END_TAG_NAME:this._stateRcdataEndTagName(e);break;case K.RAWTEXT_LESS_THAN_SIGN:this._stateRawtextLessThanSign(e);break;case K.RAWTEXT_END_TAG_OPEN:this._stateRawtextEndTagOpen(e);break;case K.RAWTEXT_END_TAG_NAME:this._stateRawtextEndTagName(e);break;case K.SCRIPT_DATA_LESS_THAN_SIGN:this._stateScriptDataLessThanSign(e);break;case K.SCRIPT_DATA_END_TAG_OPEN:this._stateScriptDataEndTagOpen(e);break;case K.SCRIPT_DATA_END_TAG_NAME:this._stateScriptDataEndTagName(e);break;case K.SCRIPT_DATA_ESCAPE_START:this._stateScriptDataEscapeStart(e);break;case K.SCRIPT_DATA_ESCAPE_START_DASH:this._stateScriptDataEscapeStartDash(e);break;case K.SCRIPT_DATA_ESCAPED:this._stateScriptDataEscaped(e);break;case K.SCRIPT_DATA_ESCAPED_DASH:this._stateScriptDataEscapedDash(e);break;case K.SCRIPT_DATA_ESCAPED_DASH_DASH:this._stateScriptDataEscapedDashDash(e);break;case K.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:this._stateScriptDataEscapedLessThanSign(e);break;case K.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:this._stateScriptDataEscapedEndTagOpen(e);break;case K.SCRIPT_DATA_ESCAPED_END_TAG_NAME:this._stateScriptDataEscapedEndTagName(e);break;case K.SCRIPT_DATA_DOUBLE_ESCAPE_START:this._stateScriptDataDoubleEscapeStart(e);break;case K.SCRIPT_DATA_DOUBLE_ESCAPED:this._stateScriptDataDoubleEscaped(e);break;case K.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:this._stateScriptDataDoubleEscapedDash(e);break;case K.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:this._stateScriptDataDoubleEscapedDashDash(e);break;case K.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:this._stateScriptDataDoubleEscapedLessThanSign(e);break;case K.SCRIPT_DATA_DOUBLE_ESCAPE_END:this._stateScriptDataDoubleEscapeEnd(e);break;case K.BEFORE_ATTRIBUTE_NAME:this._stateBeforeAttributeName(e);break;case K.ATTRIBUTE_NAME:this._stateAttributeName(e);break;case K.AFTER_ATTRIBUTE_NAME:this._stateAfterAttributeName(e);break;case K.BEFORE_ATTRIBUTE_VALUE:this._stateBeforeAttributeValue(e);break;case K.ATTRIBUTE_VALUE_DOUBLE_QUOTED:this._stateAttributeValueDoubleQuoted(e);break;case K.ATTRIBUTE_VALUE_SINGLE_QUOTED:this._stateAttributeValueSingleQuoted(e);break;case K.ATTRIBUTE_VALUE_UNQUOTED:this._stateAttributeValueUnquoted(e);break;case K.AFTER_ATTRIBUTE_VALUE_QUOTED:this._stateAfterAttributeValueQuoted(e);break;case K.SELF_CLOSING_START_TAG:this._stateSelfClosingStartTag(e);break;case K.BOGUS_COMMENT:this._stateBogusComment(e);break;case K.MARKUP_DECLARATION_OPEN:this._stateMarkupDeclarationOpen(e);break;case K.COMMENT_START:this._stateCommentStart(e);break;case K.COMMENT_START_DASH:this._stateCommentStartDash(e);break;case K.COMMENT:this._stateComment(e);break;case K.COMMENT_LESS_THAN_SIGN:this._stateCommentLessThanSign(e);break;case K.COMMENT_LESS_THAN_SIGN_BANG:this._stateCommentLessThanSignBang(e);break;case K.COMMENT_LESS_THAN_SIGN_BANG_DASH:this._stateCommentLessThanSignBangDash(e);break;case K.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:this._stateCommentLessThanSignBangDashDash(e);break;case K.COMMENT_END_DASH:this._stateCommentEndDash(e);break;case K.COMMENT_END:this._stateCommentEnd(e);break;case K.COMMENT_END_BANG:this._stateCommentEndBang(e);break;case K.DOCTYPE:this._stateDoctype(e);break;case K.BEFORE_DOCTYPE_NAME:this._stateBeforeDoctypeName(e);break;case K.DOCTYPE_NAME:this._stateDoctypeName(e);break;case K.AFTER_DOCTYPE_NAME:this._stateAfterDoctypeName(e);break;case K.AFTER_DOCTYPE_PUBLIC_KEYWORD:this._stateAfterDoctypePublicKeyword(e);break;case K.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:this._stateBeforeDoctypePublicIdentifier(e);break;case K.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:this._stateDoctypePublicIdentifierDoubleQuoted(e);break;case K.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:this._stateDoctypePublicIdentifierSingleQuoted(e);break;case K.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:this._stateAfterDoctypePublicIdentifier(e);break;case K.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:this._stateBetweenDoctypePublicAndSystemIdentifiers(e);break;case K.AFTER_DOCTYPE_SYSTEM_KEYWORD:this._stateAfterDoctypeSystemKeyword(e);break;case K.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:this._stateBeforeDoctypeSystemIdentifier(e);break;case K.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:this._stateDoctypeSystemIdentifierDoubleQuoted(e);break;case K.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:this._stateDoctypeSystemIdentifierSingleQuoted(e);break;case K.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:this._stateAfterDoctypeSystemIdentifier(e);break;case K.BOGUS_DOCTYPE:this._stateBogusDoctype(e);break;case K.CDATA_SECTION:this._stateCdataSection(e);break;case K.CDATA_SECTION_BRACKET:this._stateCdataSectionBracket(e);break;case K.CDATA_SECTION_END:this._stateCdataSectionEnd(e);break;case K.CHARACTER_REFERENCE:this._stateCharacterReference();break;case K.AMBIGUOUS_AMPERSAND:this._stateAmbiguousAmpersand(e);break;default:throw Error(`Unknown state`)}}_stateData(e){switch(e){case F.LESS_THAN_SIGN:this.state=K.TAG_OPEN;break;case F.AMPERSAND:this._startCharacterReference();break;case F.NULL:this._err(L.unexpectedNullCharacter),this._emitCodePoint(e);break;case F.EOF:this._emitEOFToken();break;default:this._emitCodePoint(e)}}_stateRcdata(e){switch(e){case F.AMPERSAND:this._startCharacterReference();break;case F.LESS_THAN_SIGN:this.state=K.RCDATA_LESS_THAN_SIGN;break;case F.NULL:this._err(L.unexpectedNullCharacter),this._emitChars(`�`);break;case F.EOF:this._emitEOFToken();break;default:this._emitCodePoint(e)}}_stateRawtext(e){switch(e){case F.LESS_THAN_SIGN:this.state=K.RAWTEXT_LESS_THAN_SIGN;break;case F.NULL:this._err(L.unexpectedNullCharacter),this._emitChars(`�`);break;case F.EOF:this._emitEOFToken();break;default:this._emitCodePoint(e)}}_stateScriptData(e){switch(e){case F.LESS_THAN_SIGN:this.state=K.SCRIPT_DATA_LESS_THAN_SIGN;break;case F.NULL:this._err(L.unexpectedNullCharacter),this._emitChars(`�`);break;case F.EOF:this._emitEOFToken();break;default:this._emitCodePoint(e)}}_statePlaintext(e){switch(e){case F.NULL:this._err(L.unexpectedNullCharacter),this._emitChars(`�`);break;case F.EOF:this._emitEOFToken();break;default:this._emitCodePoint(e)}}_stateTagOpen(e){if(us(e))this._createStartTagToken(),this.state=K.TAG_NAME,this._stateTagName(e);else switch(e){case F.EXCLAMATION_MARK:this.state=K.MARKUP_DECLARATION_OPEN;break;case F.SOLIDUS:this.state=K.END_TAG_OPEN;break;case F.QUESTION_MARK:this._err(L.unexpectedQuestionMarkInsteadOfTagName),this._createCommentToken(1),this.state=K.BOGUS_COMMENT,this._stateBogusComment(e);break;case F.EOF:this._err(L.eofBeforeTagName),this._emitChars(`<`),this._emitEOFToken();break;default:this._err(L.invalidFirstCharacterOfTagName),this._emitChars(`<`),this.state=K.DATA,this._stateData(e)}}_stateEndTagOpen(e){if(us(e))this._createEndTagToken(),this.state=K.TAG_NAME,this._stateTagName(e);else switch(e){case F.GREATER_THAN_SIGN:this._err(L.missingEndTagName),this.state=K.DATA;break;case F.EOF:this._err(L.eofBeforeTagName),this._emitChars(`</`),this._emitEOFToken();break;default:this._err(L.invalidFirstCharacterOfTagName),this._createCommentToken(2),this.state=K.BOGUS_COMMENT,this._stateBogusComment(e)}}_stateTagName(e){let t=this.currentToken;switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:this.state=K.BEFORE_ATTRIBUTE_NAME;break;case F.SOLIDUS:this.state=K.SELF_CLOSING_START_TAG;break;case F.GREATER_THAN_SIGN:this.state=K.DATA,this.emitCurrentTagToken();break;case F.NULL:this._err(L.unexpectedNullCharacter),t.tagName+=`�`;break;case F.EOF:this._err(L.eofInTag),this._emitEOFToken();break;default:t.tagName+=String.fromCodePoint(cs(e)?fs(e):e)}}_stateRcdataLessThanSign(e){e===F.SOLIDUS?this.state=K.RCDATA_END_TAG_OPEN:(this._emitChars(`<`),this.state=K.RCDATA,this._stateRcdata(e))}_stateRcdataEndTagOpen(e){us(e)?(this.state=K.RCDATA_END_TAG_NAME,this._stateRcdataEndTagName(e)):(this._emitChars(`</`),this.state=K.RCDATA,this._stateRcdata(e))}handleSpecialEndTag(e){if(!this.preprocessor.startsWith(this.lastStartTagName,!1))return!this._ensureHibernation();this._createEndTagToken();let t=this.currentToken;switch(t.tagName=this.lastStartTagName,this.preprocessor.peek(this.lastStartTagName.length)){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:return this._advanceBy(this.lastStartTagName.length),this.state=K.BEFORE_ATTRIBUTE_NAME,!1;case F.SOLIDUS:return this._advanceBy(this.lastStartTagName.length),this.state=K.SELF_CLOSING_START_TAG,!1;case F.GREATER_THAN_SIGN:return this._advanceBy(this.lastStartTagName.length),this.emitCurrentTagToken(),this.state=K.DATA,!1;default:return!this._ensureHibernation()}}_stateRcdataEndTagName(e){this.handleSpecialEndTag(e)&&(this._emitChars(`</`),this.state=K.RCDATA,this._stateRcdata(e))}_stateRawtextLessThanSign(e){e===F.SOLIDUS?this.state=K.RAWTEXT_END_TAG_OPEN:(this._emitChars(`<`),this.state=K.RAWTEXT,this._stateRawtext(e))}_stateRawtextEndTagOpen(e){us(e)?(this.state=K.RAWTEXT_END_TAG_NAME,this._stateRawtextEndTagName(e)):(this._emitChars(`</`),this.state=K.RAWTEXT,this._stateRawtext(e))}_stateRawtextEndTagName(e){this.handleSpecialEndTag(e)&&(this._emitChars(`</`),this.state=K.RAWTEXT,this._stateRawtext(e))}_stateScriptDataLessThanSign(e){switch(e){case F.SOLIDUS:this.state=K.SCRIPT_DATA_END_TAG_OPEN;break;case F.EXCLAMATION_MARK:this.state=K.SCRIPT_DATA_ESCAPE_START,this._emitChars(`<!`);break;default:this._emitChars(`<`),this.state=K.SCRIPT_DATA,this._stateScriptData(e)}}_stateScriptDataEndTagOpen(e){us(e)?(this.state=K.SCRIPT_DATA_END_TAG_NAME,this._stateScriptDataEndTagName(e)):(this._emitChars(`</`),this.state=K.SCRIPT_DATA,this._stateScriptData(e))}_stateScriptDataEndTagName(e){this.handleSpecialEndTag(e)&&(this._emitChars(`</`),this.state=K.SCRIPT_DATA,this._stateScriptData(e))}_stateScriptDataEscapeStart(e){e===F.HYPHEN_MINUS?(this.state=K.SCRIPT_DATA_ESCAPE_START_DASH,this._emitChars(`-`)):(this.state=K.SCRIPT_DATA,this._stateScriptData(e))}_stateScriptDataEscapeStartDash(e){e===F.HYPHEN_MINUS?(this.state=K.SCRIPT_DATA_ESCAPED_DASH_DASH,this._emitChars(`-`)):(this.state=K.SCRIPT_DATA,this._stateScriptData(e))}_stateScriptDataEscaped(e){switch(e){case F.HYPHEN_MINUS:this.state=K.SCRIPT_DATA_ESCAPED_DASH,this._emitChars(`-`);break;case F.LESS_THAN_SIGN:this.state=K.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;break;case F.NULL:this._err(L.unexpectedNullCharacter),this._emitChars(`�`);break;case F.EOF:this._err(L.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break;default:this._emitCodePoint(e)}}_stateScriptDataEscapedDash(e){switch(e){case F.HYPHEN_MINUS:this.state=K.SCRIPT_DATA_ESCAPED_DASH_DASH,this._emitChars(`-`);break;case F.LESS_THAN_SIGN:this.state=K.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;break;case F.NULL:this._err(L.unexpectedNullCharacter),this.state=K.SCRIPT_DATA_ESCAPED,this._emitChars(`�`);break;case F.EOF:this._err(L.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break;default:this.state=K.SCRIPT_DATA_ESCAPED,this._emitCodePoint(e)}}_stateScriptDataEscapedDashDash(e){switch(e){case F.HYPHEN_MINUS:this._emitChars(`-`);break;case F.LESS_THAN_SIGN:this.state=K.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;break;case F.GREATER_THAN_SIGN:this.state=K.SCRIPT_DATA,this._emitChars(`>`);break;case F.NULL:this._err(L.unexpectedNullCharacter),this.state=K.SCRIPT_DATA_ESCAPED,this._emitChars(`�`);break;case F.EOF:this._err(L.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break;default:this.state=K.SCRIPT_DATA_ESCAPED,this._emitCodePoint(e)}}_stateScriptDataEscapedLessThanSign(e){e===F.SOLIDUS?this.state=K.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:us(e)?(this._emitChars(`<`),this.state=K.SCRIPT_DATA_DOUBLE_ESCAPE_START,this._stateScriptDataDoubleEscapeStart(e)):(this._emitChars(`<`),this.state=K.SCRIPT_DATA_ESCAPED,this._stateScriptDataEscaped(e))}_stateScriptDataEscapedEndTagOpen(e){us(e)?(this.state=K.SCRIPT_DATA_ESCAPED_END_TAG_NAME,this._stateScriptDataEscapedEndTagName(e)):(this._emitChars(`</`),this.state=K.SCRIPT_DATA_ESCAPED,this._stateScriptDataEscaped(e))}_stateScriptDataEscapedEndTagName(e){this.handleSpecialEndTag(e)&&(this._emitChars(`</`),this.state=K.SCRIPT_DATA_ESCAPED,this._stateScriptDataEscaped(e))}_stateScriptDataDoubleEscapeStart(e){if(this.preprocessor.startsWith(I.SCRIPT,!1)&&ms(this.preprocessor.peek(I.SCRIPT.length))){this._emitCodePoint(e);for(let e=0;e<I.SCRIPT.length;e++)this._emitCodePoint(this._consume());this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED}else this._ensureHibernation()||(this.state=K.SCRIPT_DATA_ESCAPED,this._stateScriptDataEscaped(e))}_stateScriptDataDoubleEscaped(e){switch(e){case F.HYPHEN_MINUS:this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED_DASH,this._emitChars(`-`);break;case F.LESS_THAN_SIGN:this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN,this._emitChars(`<`);break;case F.NULL:this._err(L.unexpectedNullCharacter),this._emitChars(`�`);break;case F.EOF:this._err(L.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break;default:this._emitCodePoint(e)}}_stateScriptDataDoubleEscapedDash(e){switch(e){case F.HYPHEN_MINUS:this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH,this._emitChars(`-`);break;case F.LESS_THAN_SIGN:this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN,this._emitChars(`<`);break;case F.NULL:this._err(L.unexpectedNullCharacter),this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED,this._emitChars(`�`);break;case F.EOF:this._err(L.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break;default:this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED,this._emitCodePoint(e)}}_stateScriptDataDoubleEscapedDashDash(e){switch(e){case F.HYPHEN_MINUS:this._emitChars(`-`);break;case F.LESS_THAN_SIGN:this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN,this._emitChars(`<`);break;case F.GREATER_THAN_SIGN:this.state=K.SCRIPT_DATA,this._emitChars(`>`);break;case F.NULL:this._err(L.unexpectedNullCharacter),this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED,this._emitChars(`�`);break;case F.EOF:this._err(L.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break;default:this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED,this._emitCodePoint(e)}}_stateScriptDataDoubleEscapedLessThanSign(e){e===F.SOLIDUS?(this.state=K.SCRIPT_DATA_DOUBLE_ESCAPE_END,this._emitChars(`/`)):(this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED,this._stateScriptDataDoubleEscaped(e))}_stateScriptDataDoubleEscapeEnd(e){if(this.preprocessor.startsWith(I.SCRIPT,!1)&&ms(this.preprocessor.peek(I.SCRIPT.length))){this._emitCodePoint(e);for(let e=0;e<I.SCRIPT.length;e++)this._emitCodePoint(this._consume());this.state=K.SCRIPT_DATA_ESCAPED}else this._ensureHibernation()||(this.state=K.SCRIPT_DATA_DOUBLE_ESCAPED,this._stateScriptDataDoubleEscaped(e))}_stateBeforeAttributeName(e){switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:break;case F.SOLIDUS:case F.GREATER_THAN_SIGN:case F.EOF:this.state=K.AFTER_ATTRIBUTE_NAME,this._stateAfterAttributeName(e);break;case F.EQUALS_SIGN:this._err(L.unexpectedEqualsSignBeforeAttributeName),this._createAttr(`=`),this.state=K.ATTRIBUTE_NAME;break;default:this._createAttr(``),this.state=K.ATTRIBUTE_NAME,this._stateAttributeName(e)}}_stateAttributeName(e){switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:case F.SOLIDUS:case F.GREATER_THAN_SIGN:case F.EOF:this._leaveAttrName(),this.state=K.AFTER_ATTRIBUTE_NAME,this._stateAfterAttributeName(e);break;case F.EQUALS_SIGN:this._leaveAttrName(),this.state=K.BEFORE_ATTRIBUTE_VALUE;break;case F.QUOTATION_MARK:case F.APOSTROPHE:case F.LESS_THAN_SIGN:this._err(L.unexpectedCharacterInAttributeName),this.currentAttr.name+=String.fromCodePoint(e);break;case F.NULL:this._err(L.unexpectedNullCharacter),this.currentAttr.name+=`�`;break;default:this.currentAttr.name+=String.fromCodePoint(cs(e)?fs(e):e)}}_stateAfterAttributeName(e){switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:break;case F.SOLIDUS:this.state=K.SELF_CLOSING_START_TAG;break;case F.EQUALS_SIGN:this.state=K.BEFORE_ATTRIBUTE_VALUE;break;case F.GREATER_THAN_SIGN:this.state=K.DATA,this.emitCurrentTagToken();break;case F.EOF:this._err(L.eofInTag),this._emitEOFToken();break;default:this._createAttr(``),this.state=K.ATTRIBUTE_NAME,this._stateAttributeName(e)}}_stateBeforeAttributeValue(e){switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:break;case F.QUOTATION_MARK:this.state=K.ATTRIBUTE_VALUE_DOUBLE_QUOTED;break;case F.APOSTROPHE:this.state=K.ATTRIBUTE_VALUE_SINGLE_QUOTED;break;case F.GREATER_THAN_SIGN:this._err(L.missingAttributeValue),this.state=K.DATA,this.emitCurrentTagToken();break;default:this.state=K.ATTRIBUTE_VALUE_UNQUOTED,this._stateAttributeValueUnquoted(e)}}_stateAttributeValueDoubleQuoted(e){switch(e){case F.QUOTATION_MARK:this.state=K.AFTER_ATTRIBUTE_VALUE_QUOTED;break;case F.AMPERSAND:this._startCharacterReference();break;case F.NULL:this._err(L.unexpectedNullCharacter),this.currentAttr.value+=`�`;break;case F.EOF:this._err(L.eofInTag),this._emitEOFToken();break;default:this.currentAttr.value+=String.fromCodePoint(e)}}_stateAttributeValueSingleQuoted(e){switch(e){case F.APOSTROPHE:this.state=K.AFTER_ATTRIBUTE_VALUE_QUOTED;break;case F.AMPERSAND:this._startCharacterReference();break;case F.NULL:this._err(L.unexpectedNullCharacter),this.currentAttr.value+=`�`;break;case F.EOF:this._err(L.eofInTag),this._emitEOFToken();break;default:this.currentAttr.value+=String.fromCodePoint(e)}}_stateAttributeValueUnquoted(e){switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:this._leaveAttrValue(),this.state=K.BEFORE_ATTRIBUTE_NAME;break;case F.AMPERSAND:this._startCharacterReference();break;case F.GREATER_THAN_SIGN:this._leaveAttrValue(),this.state=K.DATA,this.emitCurrentTagToken();break;case F.NULL:this._err(L.unexpectedNullCharacter),this.currentAttr.value+=`�`;break;case F.QUOTATION_MARK:case F.APOSTROPHE:case F.LESS_THAN_SIGN:case F.EQUALS_SIGN:case F.GRAVE_ACCENT:this._err(L.unexpectedCharacterInUnquotedAttributeValue),this.currentAttr.value+=String.fromCodePoint(e);break;case F.EOF:this._err(L.eofInTag),this._emitEOFToken();break;default:this.currentAttr.value+=String.fromCodePoint(e)}}_stateAfterAttributeValueQuoted(e){switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:this._leaveAttrValue(),this.state=K.BEFORE_ATTRIBUTE_NAME;break;case F.SOLIDUS:this._leaveAttrValue(),this.state=K.SELF_CLOSING_START_TAG;break;case F.GREATER_THAN_SIGN:this._leaveAttrValue(),this.state=K.DATA,this.emitCurrentTagToken();break;case F.EOF:this._err(L.eofInTag),this._emitEOFToken();break;default:this._err(L.missingWhitespaceBetweenAttributes),this.state=K.BEFORE_ATTRIBUTE_NAME,this._stateBeforeAttributeName(e)}}_stateSelfClosingStartTag(e){switch(e){case F.GREATER_THAN_SIGN:{let e=this.currentToken;e.selfClosing=!0,this.state=K.DATA,this.emitCurrentTagToken();break}case F.EOF:this._err(L.eofInTag),this._emitEOFToken();break;default:this._err(L.unexpectedSolidusInTag),this.state=K.BEFORE_ATTRIBUTE_NAME,this._stateBeforeAttributeName(e)}}_stateBogusComment(e){let t=this.currentToken;switch(e){case F.GREATER_THAN_SIGN:this.state=K.DATA,this.emitCurrentComment(t);break;case F.EOF:this.emitCurrentComment(t),this._emitEOFToken();break;case F.NULL:this._err(L.unexpectedNullCharacter),t.data+=`�`;break;default:t.data+=String.fromCodePoint(e)}}_stateMarkupDeclarationOpen(e){this._consumeSequenceIfMatch(I.DASH_DASH,!0)?(this._createCommentToken(I.DASH_DASH.length+1),this.state=K.COMMENT_START):this._consumeSequenceIfMatch(I.DOCTYPE,!1)?(this.currentLocation=this.getCurrentLocation(I.DOCTYPE.length+1),this.state=K.DOCTYPE):this._consumeSequenceIfMatch(I.CDATA_START,!0)?this.inForeignNode?this.state=K.CDATA_SECTION:(this._err(L.cdataInHtmlContent),this._createCommentToken(I.CDATA_START.length+1),this.currentToken.data=`[CDATA[`,this.state=K.BOGUS_COMMENT):this._ensureHibernation()||(this._err(L.incorrectlyOpenedComment),this._createCommentToken(2),this.state=K.BOGUS_COMMENT,this._stateBogusComment(e))}_stateCommentStart(e){switch(e){case F.HYPHEN_MINUS:this.state=K.COMMENT_START_DASH;break;case F.GREATER_THAN_SIGN:{this._err(L.abruptClosingOfEmptyComment),this.state=K.DATA;let e=this.currentToken;this.emitCurrentComment(e);break}default:this.state=K.COMMENT,this._stateComment(e)}}_stateCommentStartDash(e){let t=this.currentToken;switch(e){case F.HYPHEN_MINUS:this.state=K.COMMENT_END;break;case F.GREATER_THAN_SIGN:this._err(L.abruptClosingOfEmptyComment),this.state=K.DATA,this.emitCurrentComment(t);break;case F.EOF:this._err(L.eofInComment),this.emitCurrentComment(t),this._emitEOFToken();break;default:t.data+=`-`,this.state=K.COMMENT,this._stateComment(e)}}_stateComment(e){let t=this.currentToken;switch(e){case F.HYPHEN_MINUS:this.state=K.COMMENT_END_DASH;break;case F.LESS_THAN_SIGN:t.data+=`<`,this.state=K.COMMENT_LESS_THAN_SIGN;break;case F.NULL:this._err(L.unexpectedNullCharacter),t.data+=`�`;break;case F.EOF:this._err(L.eofInComment),this.emitCurrentComment(t),this._emitEOFToken();break;default:t.data+=String.fromCodePoint(e)}}_stateCommentLessThanSign(e){let t=this.currentToken;switch(e){case F.EXCLAMATION_MARK:t.data+=`!`,this.state=K.COMMENT_LESS_THAN_SIGN_BANG;break;case F.LESS_THAN_SIGN:t.data+=`<`;break;default:this.state=K.COMMENT,this._stateComment(e)}}_stateCommentLessThanSignBang(e){e===F.HYPHEN_MINUS?this.state=K.COMMENT_LESS_THAN_SIGN_BANG_DASH:(this.state=K.COMMENT,this._stateComment(e))}_stateCommentLessThanSignBangDash(e){e===F.HYPHEN_MINUS?this.state=K.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:(this.state=K.COMMENT_END_DASH,this._stateCommentEndDash(e))}_stateCommentLessThanSignBangDashDash(e){e!==F.GREATER_THAN_SIGN&&e!==F.EOF&&this._err(L.nestedComment),this.state=K.COMMENT_END,this._stateCommentEnd(e)}_stateCommentEndDash(e){let t=this.currentToken;switch(e){case F.HYPHEN_MINUS:this.state=K.COMMENT_END;break;case F.EOF:this._err(L.eofInComment),this.emitCurrentComment(t),this._emitEOFToken();break;default:t.data+=`-`,this.state=K.COMMENT,this._stateComment(e)}}_stateCommentEnd(e){let t=this.currentToken;switch(e){case F.GREATER_THAN_SIGN:this.state=K.DATA,this.emitCurrentComment(t);break;case F.EXCLAMATION_MARK:this.state=K.COMMENT_END_BANG;break;case F.HYPHEN_MINUS:t.data+=`-`;break;case F.EOF:this._err(L.eofInComment),this.emitCurrentComment(t),this._emitEOFToken();break;default:t.data+=`--`,this.state=K.COMMENT,this._stateComment(e)}}_stateCommentEndBang(e){let t=this.currentToken;switch(e){case F.HYPHEN_MINUS:t.data+=`--!`,this.state=K.COMMENT_END_DASH;break;case F.GREATER_THAN_SIGN:this._err(L.incorrectlyClosedComment),this.state=K.DATA,this.emitCurrentComment(t);break;case F.EOF:this._err(L.eofInComment),this.emitCurrentComment(t),this._emitEOFToken();break;default:t.data+=`--!`,this.state=K.COMMENT,this._stateComment(e)}}_stateDoctype(e){switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:this.state=K.BEFORE_DOCTYPE_NAME;break;case F.GREATER_THAN_SIGN:this.state=K.BEFORE_DOCTYPE_NAME,this._stateBeforeDoctypeName(e);break;case F.EOF:{this._err(L.eofInDoctype),this._createDoctypeToken(null);let e=this.currentToken;e.forceQuirks=!0,this.emitCurrentDoctype(e),this._emitEOFToken();break}default:this._err(L.missingWhitespaceBeforeDoctypeName),this.state=K.BEFORE_DOCTYPE_NAME,this._stateBeforeDoctypeName(e)}}_stateBeforeDoctypeName(e){if(cs(e))this._createDoctypeToken(String.fromCharCode(fs(e))),this.state=K.DOCTYPE_NAME;else switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:break;case F.NULL:this._err(L.unexpectedNullCharacter),this._createDoctypeToken(`�`),this.state=K.DOCTYPE_NAME;break;case F.GREATER_THAN_SIGN:{this._err(L.missingDoctypeName),this._createDoctypeToken(null);let e=this.currentToken;e.forceQuirks=!0,this.emitCurrentDoctype(e),this.state=K.DATA;break}case F.EOF:{this._err(L.eofInDoctype),this._createDoctypeToken(null);let e=this.currentToken;e.forceQuirks=!0,this.emitCurrentDoctype(e),this._emitEOFToken();break}default:this._createDoctypeToken(String.fromCodePoint(e)),this.state=K.DOCTYPE_NAME}}_stateDoctypeName(e){let t=this.currentToken;switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:this.state=K.AFTER_DOCTYPE_NAME;break;case F.GREATER_THAN_SIGN:this.state=K.DATA,this.emitCurrentDoctype(t);break;case F.NULL:this._err(L.unexpectedNullCharacter),t.name+=`�`;break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:t.name+=String.fromCodePoint(cs(e)?fs(e):e)}}_stateAfterDoctypeName(e){let t=this.currentToken;switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:break;case F.GREATER_THAN_SIGN:this.state=K.DATA,this.emitCurrentDoctype(t);break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:this._consumeSequenceIfMatch(I.PUBLIC,!1)?this.state=K.AFTER_DOCTYPE_PUBLIC_KEYWORD:this._consumeSequenceIfMatch(I.SYSTEM,!1)?this.state=K.AFTER_DOCTYPE_SYSTEM_KEYWORD:this._ensureHibernation()||(this._err(L.invalidCharacterSequenceAfterDoctypeName),t.forceQuirks=!0,this.state=K.BOGUS_DOCTYPE,this._stateBogusDoctype(e))}}_stateAfterDoctypePublicKeyword(e){let t=this.currentToken;switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:this.state=K.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;break;case F.QUOTATION_MARK:this._err(L.missingWhitespaceAfterDoctypePublicKeyword),t.publicId=``,this.state=K.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;break;case F.APOSTROPHE:this._err(L.missingWhitespaceAfterDoctypePublicKeyword),t.publicId=``,this.state=K.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;break;case F.GREATER_THAN_SIGN:this._err(L.missingDoctypePublicIdentifier),t.forceQuirks=!0,this.state=K.DATA,this.emitCurrentDoctype(t);break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:this._err(L.missingQuoteBeforeDoctypePublicIdentifier),t.forceQuirks=!0,this.state=K.BOGUS_DOCTYPE,this._stateBogusDoctype(e)}}_stateBeforeDoctypePublicIdentifier(e){let t=this.currentToken;switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:break;case F.QUOTATION_MARK:t.publicId=``,this.state=K.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;break;case F.APOSTROPHE:t.publicId=``,this.state=K.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;break;case F.GREATER_THAN_SIGN:this._err(L.missingDoctypePublicIdentifier),t.forceQuirks=!0,this.state=K.DATA,this.emitCurrentDoctype(t);break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:this._err(L.missingQuoteBeforeDoctypePublicIdentifier),t.forceQuirks=!0,this.state=K.BOGUS_DOCTYPE,this._stateBogusDoctype(e)}}_stateDoctypePublicIdentifierDoubleQuoted(e){let t=this.currentToken;switch(e){case F.QUOTATION_MARK:this.state=K.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;break;case F.NULL:this._err(L.unexpectedNullCharacter),t.publicId+=`�`;break;case F.GREATER_THAN_SIGN:this._err(L.abruptDoctypePublicIdentifier),t.forceQuirks=!0,this.emitCurrentDoctype(t),this.state=K.DATA;break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:t.publicId+=String.fromCodePoint(e)}}_stateDoctypePublicIdentifierSingleQuoted(e){let t=this.currentToken;switch(e){case F.APOSTROPHE:this.state=K.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;break;case F.NULL:this._err(L.unexpectedNullCharacter),t.publicId+=`�`;break;case F.GREATER_THAN_SIGN:this._err(L.abruptDoctypePublicIdentifier),t.forceQuirks=!0,this.emitCurrentDoctype(t),this.state=K.DATA;break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:t.publicId+=String.fromCodePoint(e)}}_stateAfterDoctypePublicIdentifier(e){let t=this.currentToken;switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:this.state=K.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;break;case F.GREATER_THAN_SIGN:this.state=K.DATA,this.emitCurrentDoctype(t);break;case F.QUOTATION_MARK:this._err(L.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers),t.systemId=``,this.state=K.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;break;case F.APOSTROPHE:this._err(L.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers),t.systemId=``,this.state=K.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:this._err(L.missingQuoteBeforeDoctypeSystemIdentifier),t.forceQuirks=!0,this.state=K.BOGUS_DOCTYPE,this._stateBogusDoctype(e)}}_stateBetweenDoctypePublicAndSystemIdentifiers(e){let t=this.currentToken;switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:break;case F.GREATER_THAN_SIGN:this.emitCurrentDoctype(t),this.state=K.DATA;break;case F.QUOTATION_MARK:t.systemId=``,this.state=K.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;break;case F.APOSTROPHE:t.systemId=``,this.state=K.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:this._err(L.missingQuoteBeforeDoctypeSystemIdentifier),t.forceQuirks=!0,this.state=K.BOGUS_DOCTYPE,this._stateBogusDoctype(e)}}_stateAfterDoctypeSystemKeyword(e){let t=this.currentToken;switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:this.state=K.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;break;case F.QUOTATION_MARK:this._err(L.missingWhitespaceAfterDoctypeSystemKeyword),t.systemId=``,this.state=K.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;break;case F.APOSTROPHE:this._err(L.missingWhitespaceAfterDoctypeSystemKeyword),t.systemId=``,this.state=K.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;break;case F.GREATER_THAN_SIGN:this._err(L.missingDoctypeSystemIdentifier),t.forceQuirks=!0,this.state=K.DATA,this.emitCurrentDoctype(t);break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:this._err(L.missingQuoteBeforeDoctypeSystemIdentifier),t.forceQuirks=!0,this.state=K.BOGUS_DOCTYPE,this._stateBogusDoctype(e)}}_stateBeforeDoctypeSystemIdentifier(e){let t=this.currentToken;switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:break;case F.QUOTATION_MARK:t.systemId=``,this.state=K.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;break;case F.APOSTROPHE:t.systemId=``,this.state=K.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;break;case F.GREATER_THAN_SIGN:this._err(L.missingDoctypeSystemIdentifier),t.forceQuirks=!0,this.state=K.DATA,this.emitCurrentDoctype(t);break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:this._err(L.missingQuoteBeforeDoctypeSystemIdentifier),t.forceQuirks=!0,this.state=K.BOGUS_DOCTYPE,this._stateBogusDoctype(e)}}_stateDoctypeSystemIdentifierDoubleQuoted(e){let t=this.currentToken;switch(e){case F.QUOTATION_MARK:this.state=K.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;break;case F.NULL:this._err(L.unexpectedNullCharacter),t.systemId+=`�`;break;case F.GREATER_THAN_SIGN:this._err(L.abruptDoctypeSystemIdentifier),t.forceQuirks=!0,this.emitCurrentDoctype(t),this.state=K.DATA;break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:t.systemId+=String.fromCodePoint(e)}}_stateDoctypeSystemIdentifierSingleQuoted(e){let t=this.currentToken;switch(e){case F.APOSTROPHE:this.state=K.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;break;case F.NULL:this._err(L.unexpectedNullCharacter),t.systemId+=`�`;break;case F.GREATER_THAN_SIGN:this._err(L.abruptDoctypeSystemIdentifier),t.forceQuirks=!0,this.emitCurrentDoctype(t),this.state=K.DATA;break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:t.systemId+=String.fromCodePoint(e)}}_stateAfterDoctypeSystemIdentifier(e){let t=this.currentToken;switch(e){case F.SPACE:case F.LINE_FEED:case F.TABULATION:case F.FORM_FEED:break;case F.GREATER_THAN_SIGN:this.emitCurrentDoctype(t),this.state=K.DATA;break;case F.EOF:this._err(L.eofInDoctype),t.forceQuirks=!0,this.emitCurrentDoctype(t),this._emitEOFToken();break;default:this._err(L.unexpectedCharacterAfterDoctypeSystemIdentifier),this.state=K.BOGUS_DOCTYPE,this._stateBogusDoctype(e)}}_stateBogusDoctype(e){let t=this.currentToken;switch(e){case F.GREATER_THAN_SIGN:this.emitCurrentDoctype(t),this.state=K.DATA;break;case F.NULL:this._err(L.unexpectedNullCharacter);break;case F.EOF:this.emitCurrentDoctype(t),this._emitEOFToken();break;default:}}_stateCdataSection(e){switch(e){case F.RIGHT_SQUARE_BRACKET:this.state=K.CDATA_SECTION_BRACKET;break;case F.EOF:this._err(L.eofInCdata),this._emitEOFToken();break;default:this._emitCodePoint(e)}}_stateCdataSectionBracket(e){e===F.RIGHT_SQUARE_BRACKET?this.state=K.CDATA_SECTION_END:(this._emitChars(`]`),this.state=K.CDATA_SECTION,this._stateCdataSection(e))}_stateCdataSectionEnd(e){switch(e){case F.GREATER_THAN_SIGN:this.state=K.DATA;break;case F.RIGHT_SQUARE_BRACKET:this._emitChars(`]`);break;default:this._emitChars(`]]`),this.state=K.CDATA_SECTION,this._stateCdataSection(e)}}_stateCharacterReference(){let e=this.entityDecoder.write(this.preprocessor.html,this.preprocessor.pos);if(e<0)if(this.preprocessor.lastChunkWritten)e=this.entityDecoder.end();else{this.active=!1,this.preprocessor.pos=this.preprocessor.html.length-1,this.consumedAfterSnapshot=0,this.preprocessor.endOfChunkHit=!0;return}e===0?(this.preprocessor.pos=this.entityStartPos,this._flushCodePointConsumedAsCharacterReference(F.AMPERSAND),this.state=!this._isCharacterReferenceInAttribute()&&ds(this.preprocessor.peek(1))?K.AMBIGUOUS_AMPERSAND:this.returnState):this.state=this.returnState}_stateAmbiguousAmpersand(e){ds(e)?this._flushCodePointConsumedAsCharacterReference(e):(e===F.SEMICOLON&&this._err(L.unknownNamedCharacterReference),this.state=this.returnState,this._callState(e))}};let _s=new Set([W.DD,W.DT,W.LI,W.OPTGROUP,W.OPTION,W.P,W.RB,W.RP,W.RT,W.RTC]),vs=new Set([..._s,W.CAPTION,W.COLGROUP,W.TBODY,W.TD,W.TFOOT,W.TH,W.THEAD,W.TR]),ys=new Set([W.APPLET,W.CAPTION,W.HTML,W.MARQUEE,W.OBJECT,W.TABLE,W.TD,W.TEMPLATE,W.TH]),bs=new Set([...ys,W.OL,W.UL]),xs=new Set([...ys,W.BUTTON]),Ss=new Set([W.ANNOTATION_XML,W.MI,W.MN,W.MO,W.MS,W.MTEXT]),Cs=new Set([W.DESC,W.FOREIGN_OBJECT,W.TITLE]),ws=new Set([W.TR,W.TEMPLATE,W.HTML]),Ts=new Set([W.TBODY,W.TFOOT,W.THEAD,W.TEMPLATE,W.HTML]),Es=new Set([W.TABLE,W.TEMPLATE,W.HTML]),Ds=new Set([W.TD,W.TH]);var Os=class{get currentTmplContentOrNode(){return this._isInTemplate()?this.treeAdapter.getTemplateContent(this.current):this.current}constructor(e,t,n){this.treeAdapter=t,this.handler=n,this.items=[],this.tagIDs=[],this.stackTop=-1,this.tmplCount=0,this.currentTagId=W.UNKNOWN,this.current=e}_indexOf(e){return this.items.lastIndexOf(e,this.stackTop)}_isInTemplate(){return this.currentTagId===W.TEMPLATE&&this.treeAdapter.getNamespaceURI(this.current)===V.HTML}_updateCurrentElement(){this.current=this.items[this.stackTop],this.currentTagId=this.tagIDs[this.stackTop]}push(e,t){this.stackTop++,this.items[this.stackTop]=e,this.current=e,this.tagIDs[this.stackTop]=t,this.currentTagId=t,this._isInTemplate()&&this.tmplCount++,this.handler.onItemPush(e,t,!0)}pop(){let e=this.current;this.tmplCount>0&&this._isInTemplate()&&this.tmplCount--,this.stackTop--,this._updateCurrentElement(),this.handler.onItemPop(e,!0)}replace(e,t){let n=this._indexOf(e);this.items[n]=t,n===this.stackTop&&(this.current=t)}insertAfter(e,t,n){let r=this._indexOf(e)+1;this.items.splice(r,0,t),this.tagIDs.splice(r,0,n),this.stackTop++,r===this.stackTop&&this._updateCurrentElement(),this.current&&this.currentTagId!==void 0&&this.handler.onItemPush(this.current,this.currentTagId,r===this.stackTop)}popUntilTagNamePopped(e){let t=this.stackTop+1;do t=this.tagIDs.lastIndexOf(e,t-1);while(t>0&&this.treeAdapter.getNamespaceURI(this.items[t])!==V.HTML);this.shortenToLength(Math.max(t,0))}shortenToLength(e){for(;this.stackTop>=e;){let t=this.current;this.tmplCount>0&&this._isInTemplate()&&--this.tmplCount,this.stackTop--,this._updateCurrentElement(),this.handler.onItemPop(t,this.stackTop<e)}}popUntilElementPopped(e){let t=this._indexOf(e);this.shortenToLength(Math.max(t,0))}popUntilPopped(e,t){let n=this._indexOfTagNames(e,t);this.shortenToLength(Math.max(n,0))}popUntilNumberedHeaderPopped(){this.popUntilPopped(is,V.HTML)}popUntilTableCellPopped(){this.popUntilPopped(Ds,V.HTML)}popAllUpToHtmlElement(){this.tmplCount=0,this.shortenToLength(1)}_indexOfTagNames(e,t){for(let n=this.stackTop;n>=0;n--)if(e.has(this.tagIDs[n])&&this.treeAdapter.getNamespaceURI(this.items[n])===t)return n;return-1}clearBackTo(e,t){let n=this._indexOfTagNames(e,t);this.shortenToLength(n+1)}clearBackToTableContext(){this.clearBackTo(Es,V.HTML)}clearBackToTableBodyContext(){this.clearBackTo(Ts,V.HTML)}clearBackToTableRowContext(){this.clearBackTo(ws,V.HTML)}remove(e){let t=this._indexOf(e);t>=0&&(t===this.stackTop?this.pop():(this.items.splice(t,1),this.tagIDs.splice(t,1),this.stackTop--,this._updateCurrentElement(),this.handler.onItemPop(e,!1)))}tryPeekProperlyNestedBodyElement(){return this.stackTop>=1&&this.tagIDs[1]===W.BODY?this.items[1]:null}contains(e){return this._indexOf(e)>-1}getCommonAncestor(e){let t=this._indexOf(e)-1;return t>=0?this.items[t]:null}isRootHtmlElementCurrent(){return this.stackTop===0&&this.tagIDs[0]===W.HTML}hasInDynamicScope(e,t){for(let n=this.stackTop;n>=0;n--){let r=this.tagIDs[n];switch(this.treeAdapter.getNamespaceURI(this.items[n])){case V.HTML:if(r===e)return!0;if(t.has(r))return!1;break;case V.SVG:if(Cs.has(r))return!1;break;case V.MATHML:if(Ss.has(r))return!1;break}}return!0}hasInScope(e){return this.hasInDynamicScope(e,ys)}hasInListItemScope(e){return this.hasInDynamicScope(e,bs)}hasInButtonScope(e){return this.hasInDynamicScope(e,xs)}hasNumberedHeaderInScope(){for(let e=this.stackTop;e>=0;e--){let t=this.tagIDs[e];switch(this.treeAdapter.getNamespaceURI(this.items[e])){case V.HTML:if(is.has(t))return!0;if(ys.has(t))return!1;break;case V.SVG:if(Cs.has(t))return!1;break;case V.MATHML:if(Ss.has(t))return!1;break}}return!0}hasInTableScope(e){for(let t=this.stackTop;t>=0;t--)if(this.treeAdapter.getNamespaceURI(this.items[t])===V.HTML)switch(this.tagIDs[t]){case e:return!0;case W.TABLE:case W.HTML:return!1}return!0}hasTableBodyContextInTableScope(){for(let e=this.stackTop;e>=0;e--)if(this.treeAdapter.getNamespaceURI(this.items[e])===V.HTML)switch(this.tagIDs[e]){case W.TBODY:case W.THEAD:case W.TFOOT:return!0;case W.TABLE:case W.HTML:return!1}return!0}hasInSelectScope(e){for(let t=this.stackTop;t>=0;t--)if(this.treeAdapter.getNamespaceURI(this.items[t])===V.HTML)switch(this.tagIDs[t]){case e:return!0;case W.OPTION:case W.OPTGROUP:break;default:return!1}return!0}generateImpliedEndTags(){for(;this.currentTagId!==void 0&&_s.has(this.currentTagId);)this.pop()}generateImpliedEndTagsThoroughly(){for(;this.currentTagId!==void 0&&vs.has(this.currentTagId);)this.pop()}generateImpliedEndTagsWithExclusion(e){for(;this.currentTagId!==void 0&&this.currentTagId!==e&&vs.has(this.currentTagId);)this.pop()}},J;(function(e){e[e.Marker=0]=`Marker`,e[e.Element=1]=`Element`})(J||(J={}));let ks={type:J.Marker};var As=class{constructor(e){this.treeAdapter=e,this.entries=[],this.bookmark=null}_getNoahArkConditionCandidates(e,t){let n=[],r=t.length,i=this.treeAdapter.getTagName(e),a=this.treeAdapter.getNamespaceURI(e);for(let e=0;e<this.entries.length;e++){let t=this.entries[e];if(t.type===J.Marker)break;let{element:o}=t;if(this.treeAdapter.getTagName(o)===i&&this.treeAdapter.getNamespaceURI(o)===a){let t=this.treeAdapter.getAttrList(o);t.length===r&&n.push({idx:e,attrs:t})}}return n}_ensureNoahArkCondition(e){if(this.entries.length<3)return;let t=this.treeAdapter.getAttrList(e),n=this._getNoahArkConditionCandidates(e,t);if(n.length<3)return;let r=new Map(t.map(e=>[e.name,e.value])),i=0;for(let e=0;e<n.length;e++){let t=n[e];t.attrs.every(e=>r.get(e.name)===e.value)&&(i+=1,i>=3&&this.entries.splice(t.idx,1))}}insertMarker(){this.entries.unshift(ks)}pushElement(e,t){this._ensureNoahArkCondition(e),this.entries.unshift({type:J.Element,element:e,token:t})}insertElementAfterBookmark(e,t){let n=this.entries.indexOf(this.bookmark);this.entries.splice(n,0,{type:J.Element,element:e,token:t})}removeEntry(e){let t=this.entries.indexOf(e);t!==-1&&this.entries.splice(t,1)}clearToLastMarker(){let e=this.entries.indexOf(ks);e===-1?this.entries.length=0:this.entries.splice(0,e+1)}getElementEntryInScopeWithTagName(e){let t=this.entries.find(t=>t.type===J.Marker||this.treeAdapter.getTagName(t.element)===e);return t&&t.type===J.Element?t:null}getElementEntry(e){return this.entries.find(t=>t.type===J.Element&&t.element===e)}};let js={createDocument(){return{nodeName:`#document`,mode:H.NO_QUIRKS,childNodes:[]}},createDocumentFragment(){return{nodeName:`#document-fragment`,childNodes:[]}},createElement(e,t,n){return{nodeName:e,tagName:e,attrs:n,namespaceURI:t,childNodes:[],parentNode:null}},createCommentNode(e){return{nodeName:`#comment`,data:e,parentNode:null}},createTextNode(e){return{nodeName:`#text`,value:e,parentNode:null}},appendChild(e,t){e.childNodes.push(t),t.parentNode=e},insertBefore(e,t,n){let r=e.childNodes.indexOf(n);e.childNodes.splice(r,0,t),t.parentNode=e},setTemplateContent(e,t){e.content=t},getTemplateContent(e){return e.content},setDocumentType(e,t,n,r){let i=e.childNodes.find(e=>e.nodeName===`#documentType`);if(i)i.name=t,i.publicId=n,i.systemId=r;else{let i={nodeName:`#documentType`,name:t,publicId:n,systemId:r,parentNode:null};js.appendChild(e,i)}},setDocumentMode(e,t){e.mode=t},getDocumentMode(e){return e.mode},detachNode(e){if(e.parentNode){let t=e.parentNode.childNodes.indexOf(e);e.parentNode.childNodes.splice(t,1),e.parentNode=null}},insertText(e,t){if(e.childNodes.length>0){let n=e.childNodes[e.childNodes.length-1];if(js.isTextNode(n)){n.value+=t;return}}js.appendChild(e,js.createTextNode(t))},insertTextBefore(e,t,n){let r=e.childNodes[e.childNodes.indexOf(n)-1];r&&js.isTextNode(r)?r.value+=t:js.insertBefore(e,js.createTextNode(t),n)},adoptAttributes(e,t){let n=new Set(e.attrs.map(e=>e.name));for(let r=0;r<t.length;r++)n.has(t[r].name)||e.attrs.push(t[r])},getFirstChild(e){return e.childNodes[0]},getChildNodes(e){return e.childNodes},getParentNode(e){return e.parentNode},getAttrList(e){return e.attrs},getTagName(e){return e.tagName},getNamespaceURI(e){return e.namespaceURI},getTextNodeContent(e){return e.value},getCommentNodeContent(e){return e.data},getDocumentTypeNodeName(e){return e.name},getDocumentTypeNodePublicId(e){return e.publicId},getDocumentTypeNodeSystemId(e){return e.systemId},isTextNode(e){return e.nodeName===`#text`},isCommentNode(e){return e.nodeName===`#comment`},isDocumentTypeNode(e){return e.nodeName===`#documentType`},isElementNode(e){return Object.prototype.hasOwnProperty.call(e,`tagName`)},setNodeSourceCodeLocation(e,t){e.sourceCodeLocation=t},getNodeSourceCodeLocation(e){return e.sourceCodeLocation},updateNodeSourceCodeLocation(e,t){e.sourceCodeLocation={...e.sourceCodeLocation,...t}}},Ms=`html`,Ns=`+//silmaril//dtd html pro v0r11 19970101//,-//as//dtd html 3.0 aswedit + extensions//,-//advasoft ltd//dtd html 3.0 aswedit + extensions//,-//ietf//dtd html 2.0 level 1//,-//ietf//dtd html 2.0 level 2//,-//ietf//dtd html 2.0 strict level 1//,-//ietf//dtd html 2.0 strict level 2//,-//ietf//dtd html 2.0 strict//,-//ietf//dtd html 2.0//,-//ietf//dtd html 2.1e//,-//ietf//dtd html 3.0//,-//ietf//dtd html 3.2 final//,-//ietf//dtd html 3.2//,-//ietf//dtd html 3//,-//ietf//dtd html level 0//,-//ietf//dtd html level 1//,-//ietf//dtd html level 2//,-//ietf//dtd html level 3//,-//ietf//dtd html strict level 0//,-//ietf//dtd html strict level 1//,-//ietf//dtd html strict level 2//,-//ietf//dtd html strict level 3//,-//ietf//dtd html strict//,-//ietf//dtd html//,-//metrius//dtd metrius presentational//,-//microsoft//dtd internet explorer 2.0 html strict//,-//microsoft//dtd internet explorer 2.0 html//,-//microsoft//dtd internet explorer 2.0 tables//,-//microsoft//dtd internet explorer 3.0 html strict//,-//microsoft//dtd internet explorer 3.0 html//,-//microsoft//dtd internet explorer 3.0 tables//,-//netscape comm. corp.//dtd html//,-//netscape comm. corp.//dtd strict html//,-//o'reilly and associates//dtd html 2.0//,-//o'reilly and associates//dtd html extended 1.0//,-//o'reilly and associates//dtd html extended relaxed 1.0//,-//sq//dtd html 2.0 hotmetal + extensions//,-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//,-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//,-//spyglass//dtd html 2.0 extended//,-//sun microsystems corp.//dtd hotjava html//,-//sun microsystems corp.//dtd hotjava strict html//,-//w3c//dtd html 3 1995-03-24//,-//w3c//dtd html 3.2 draft//,-//w3c//dtd html 3.2 final//,-//w3c//dtd html 3.2//,-//w3c//dtd html 3.2s draft//,-//w3c//dtd html 4.0 frameset//,-//w3c//dtd html 4.0 transitional//,-//w3c//dtd html experimental 19960712//,-//w3c//dtd html experimental 970421//,-//w3c//dtd w3 html//,-//w3o//dtd w3 html 3.0//,-//webtechs//dtd mozilla html 2.0//,-//webtechs//dtd mozilla html//`.split(`,`),Ps=[...Ns,`-//w3c//dtd html 4.01 frameset//`,`-//w3c//dtd html 4.01 transitional//`],Fs=new Set([`-//w3o//dtd w3 html strict 3.0//en//`,`-/w3c/dtd html 4.0 transitional/en`,`html`]),Is=[`-//w3c//dtd xhtml 1.0 frameset//`,`-//w3c//dtd xhtml 1.0 transitional//`],Ls=[...Is,`-//w3c//dtd html 4.01 frameset//`,`-//w3c//dtd html 4.01 transitional//`];function Rs(e,t){return t.some(t=>e.startsWith(t))}function zs(e){return e.name===Ms&&e.publicId===null&&(e.systemId===null||e.systemId===`about:legacy-compat`)}function Bs(e){if(e.name!==Ms)return H.QUIRKS;let{systemId:t}=e;if(t&&t.toLowerCase()===`http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd`)return H.QUIRKS;let{publicId:n}=e;if(n!==null){if(n=n.toLowerCase(),Fs.has(n))return H.QUIRKS;let e=t===null?Ps:Ns;if(Rs(n,e))return H.QUIRKS;if(e=t===null?Is:Ls,Rs(n,e))return H.LIMITED_QUIRKS}return H.NO_QUIRKS}let Vs={TEXT_HTML:`text/html`,APPLICATION_XML:`application/xhtml+xml`},Hs=new Map(`attributeName.attributeType.baseFrequency.baseProfile.calcMode.clipPathUnits.diffuseConstant.edgeMode.filterUnits.glyphRef.gradientTransform.gradientUnits.kernelMatrix.kernelUnitLength.keyPoints.keySplines.keyTimes.lengthAdjust.limitingConeAngle.markerHeight.markerUnits.markerWidth.maskContentUnits.maskUnits.numOctaves.pathLength.patternContentUnits.patternTransform.patternUnits.pointsAtX.pointsAtY.pointsAtZ.preserveAlpha.preserveAspectRatio.primitiveUnits.refX.refY.repeatCount.repeatDur.requiredExtensions.requiredFeatures.specularConstant.specularExponent.spreadMethod.startOffset.stdDeviation.stitchTiles.surfaceScale.systemLanguage.tableValues.targetX.targetY.textLength.viewBox.viewTarget.xChannelSelector.yChannelSelector.zoomAndPan`.split(`.`).map(e=>[e.toLowerCase(),e])),Us=new Map([[`xlink:actuate`,{prefix:`xlink`,name:`actuate`,namespace:V.XLINK}],[`xlink:arcrole`,{prefix:`xlink`,name:`arcrole`,namespace:V.XLINK}],[`xlink:href`,{prefix:`xlink`,name:`href`,namespace:V.XLINK}],[`xlink:role`,{prefix:`xlink`,name:`role`,namespace:V.XLINK}],[`xlink:show`,{prefix:`xlink`,name:`show`,namespace:V.XLINK}],[`xlink:title`,{prefix:`xlink`,name:`title`,namespace:V.XLINK}],[`xlink:type`,{prefix:`xlink`,name:`type`,namespace:V.XLINK}],[`xml:lang`,{prefix:`xml`,name:`lang`,namespace:V.XML}],[`xml:space`,{prefix:`xml`,name:`space`,namespace:V.XML}],[`xmlns`,{prefix:``,name:`xmlns`,namespace:V.XMLNS}],[`xmlns:xlink`,{prefix:`xmlns`,name:`xlink`,namespace:V.XMLNS}]]),Ws=new Map(`altGlyph.altGlyphDef.altGlyphItem.animateColor.animateMotion.animateTransform.clipPath.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.foreignObject.glyphRef.linearGradient.radialGradient.textPath`.split(`.`).map(e=>[e.toLowerCase(),e])),Gs=new Set([W.B,W.BIG,W.BLOCKQUOTE,W.BODY,W.BR,W.CENTER,W.CODE,W.DD,W.DIV,W.DL,W.DT,W.EM,W.EMBED,W.H1,W.H2,W.H3,W.H4,W.H5,W.H6,W.HEAD,W.HR,W.I,W.IMG,W.LI,W.LISTING,W.MENU,W.META,W.NOBR,W.OL,W.P,W.PRE,W.RUBY,W.S,W.SMALL,W.SPAN,W.STRONG,W.STRIKE,W.SUB,W.SUP,W.TABLE,W.TT,W.U,W.UL,W.VAR]);function Ks(e){let t=e.tagID;return t===W.FONT&&e.attrs.some(({name:e})=>e===es.COLOR||e===es.SIZE||e===es.FACE)||Gs.has(t)}function qs(e){for(let t=0;t<e.attrs.length;t++)if(e.attrs[t].name===`definitionurl`){e.attrs[t].name=`definitionURL`;break}}function Js(e){for(let t=0;t<e.attrs.length;t++){let n=Hs.get(e.attrs[t].name);n!=null&&(e.attrs[t].name=n)}}function Ys(e){for(let t=0;t<e.attrs.length;t++){let n=Us.get(e.attrs[t].name);n&&(e.attrs[t].prefix=n.prefix,e.attrs[t].name=n.name,e.attrs[t].namespace=n.namespace)}}function Xs(e){let t=Ws.get(e.tagName);t!=null&&(e.tagName=t,e.tagID=ns(e.tagName))}function Zs(e,t){return t===V.MATHML&&(e===W.MI||e===W.MO||e===W.MN||e===W.MS||e===W.MTEXT)}function Qs(e,t,n){if(t===V.MATHML&&e===W.ANNOTATION_XML){for(let e=0;e<n.length;e++)if(n[e].name===es.ENCODING){let t=n[e].value.toLowerCase();return t===Vs.TEXT_HTML||t===Vs.APPLICATION_XML}}return t===V.SVG&&(e===W.FOREIGN_OBJECT||e===W.DESC||e===W.TITLE)}function $s(e,t,n,r){return(!r||r===V.HTML)&&Qs(e,t,n)||(!r||r===V.MATHML)&&Zs(e,t)}var Y;(function(e){e[e.INITIAL=0]=`INITIAL`,e[e.BEFORE_HTML=1]=`BEFORE_HTML`,e[e.BEFORE_HEAD=2]=`BEFORE_HEAD`,e[e.IN_HEAD=3]=`IN_HEAD`,e[e.IN_HEAD_NO_SCRIPT=4]=`IN_HEAD_NO_SCRIPT`,e[e.AFTER_HEAD=5]=`AFTER_HEAD`,e[e.IN_BODY=6]=`IN_BODY`,e[e.TEXT=7]=`TEXT`,e[e.IN_TABLE=8]=`IN_TABLE`,e[e.IN_TABLE_TEXT=9]=`IN_TABLE_TEXT`,e[e.IN_CAPTION=10]=`IN_CAPTION`,e[e.IN_COLUMN_GROUP=11]=`IN_COLUMN_GROUP`,e[e.IN_TABLE_BODY=12]=`IN_TABLE_BODY`,e[e.IN_ROW=13]=`IN_ROW`,e[e.IN_CELL=14]=`IN_CELL`,e[e.IN_SELECT=15]=`IN_SELECT`,e[e.IN_SELECT_IN_TABLE=16]=`IN_SELECT_IN_TABLE`,e[e.IN_TEMPLATE=17]=`IN_TEMPLATE`,e[e.AFTER_BODY=18]=`AFTER_BODY`,e[e.IN_FRAMESET=19]=`IN_FRAMESET`,e[e.AFTER_FRAMESET=20]=`AFTER_FRAMESET`,e[e.AFTER_AFTER_BODY=21]=`AFTER_AFTER_BODY`,e[e.AFTER_AFTER_FRAMESET=22]=`AFTER_AFTER_FRAMESET`})(Y||(Y={}));let ec={startLine:-1,startCol:-1,startOffset:-1,endLine:-1,endCol:-1,endOffset:-1},tc=new Set([W.TABLE,W.TBODY,W.TFOOT,W.THEAD,W.TR]),nc={scriptingEnabled:!0,sourceCodeLocationInfo:!1,treeAdapter:js,onParseError:null};var rc=class{constructor(e,t,n=null,r=null){this.fragmentContext=n,this.scriptHandler=r,this.currentToken=null,this.stopped=!1,this.insertionMode=Y.INITIAL,this.originalInsertionMode=Y.INITIAL,this.headElement=null,this.formElement=null,this.currentNotInHTML=!1,this.tmplInsertionModeStack=[],this.pendingCharacterTokens=[],this.hasNonWhitespacePendingCharacterToken=!1,this.framesetOk=!0,this.skipNextNewLine=!1,this.fosterParentingEnabled=!1,this.options={...nc,...e},this.treeAdapter=this.options.treeAdapter,this.onParseError=this.options.onParseError,this.onParseError&&(this.options.sourceCodeLocationInfo=!0),this.document=t??this.treeAdapter.createDocument(),this.tokenizer=new gs(this.options,this),this.activeFormattingElements=new As(this.treeAdapter),this.fragmentContextID=n?ns(this.treeAdapter.getTagName(n)):W.UNKNOWN,this._setContextModes(n??this.document,this.fragmentContextID),this.openElements=new Os(this.document,this.treeAdapter,this)}static parse(e,t){let n=new this(t);return n.tokenizer.write(e,!0),n.document}static getFragmentParser(e,t){let n={...nc,...t};e??(e=n.treeAdapter.createElement(U.TEMPLATE,V.HTML,[]));let r=n.treeAdapter.createElement(`documentmock`,V.HTML,[]),i=new this(n,r,e);return i.fragmentContextID===W.TEMPLATE&&i.tmplInsertionModeStack.unshift(Y.IN_TEMPLATE),i._initTokenizerForFragmentParsing(),i._insertFakeRootElement(),i._resetInsertionMode(),i._findFormInFragmentContext(),i}getFragment(){let e=this.treeAdapter.getFirstChild(this.document),t=this.treeAdapter.createDocumentFragment();return this._adoptNodes(e,t),t}_err(e,t,n){if(!this.onParseError)return;let r=e.location??ec,i={code:t,startLine:r.startLine,startCol:r.startCol,startOffset:r.startOffset,endLine:n?r.startLine:r.endLine,endCol:n?r.startCol:r.endCol,endOffset:n?r.startOffset:r.endOffset};this.onParseError(i)}onItemPush(e,t,n){var r,i;(i=(r=this.treeAdapter).onItemPush)==null||i.call(r,e),n&&this.openElements.stackTop>0&&this._setContextModes(e,t)}onItemPop(e,t){var n,r;if(this.options.sourceCodeLocationInfo&&this._setEndLocation(e,this.currentToken),(r=(n=this.treeAdapter).onItemPop)==null||r.call(n,e,this.openElements.current),t){let e,t;this.openElements.stackTop===0&&this.fragmentContext?(e=this.fragmentContext,t=this.fragmentContextID):{current:e,currentTagId:t}=this.openElements,this._setContextModes(e,t)}}_setContextModes(e,t){let n=e===this.document||e&&this.treeAdapter.getNamespaceURI(e)===V.HTML;this.currentNotInHTML=!n,this.tokenizer.inForeignNode=!n&&e!==void 0&&t!==void 0&&!this._isIntegrationPoint(t,e)}_switchToTextParsing(e,t){this._insertElement(e,V.HTML),this.tokenizer.state=t,this.originalInsertionMode=this.insertionMode,this.insertionMode=Y.TEXT}switchToPlaintextParsing(){this.insertionMode=Y.TEXT,this.originalInsertionMode=Y.IN_BODY,this.tokenizer.state=q.PLAINTEXT}_getAdjustedCurrentElement(){return this.openElements.stackTop===0&&this.fragmentContext?this.fragmentContext:this.openElements.current}_findFormInFragmentContext(){let e=this.fragmentContext;for(;e;){if(this.treeAdapter.getTagName(e)===U.FORM){this.formElement=e;break}e=this.treeAdapter.getParentNode(e)}}_initTokenizerForFragmentParsing(){if(!(!this.fragmentContext||this.treeAdapter.getNamespaceURI(this.fragmentContext)!==V.HTML))switch(this.fragmentContextID){case W.TITLE:case W.TEXTAREA:this.tokenizer.state=q.RCDATA;break;case W.STYLE:case W.XMP:case W.IFRAME:case W.NOEMBED:case W.NOFRAMES:case W.NOSCRIPT:this.tokenizer.state=q.RAWTEXT;break;case W.SCRIPT:this.tokenizer.state=q.SCRIPT_DATA;break;case W.PLAINTEXT:this.tokenizer.state=q.PLAINTEXT;break;default:}}_setDocumentType(e){let t=e.name||``,n=e.publicId||``,r=e.systemId||``;if(this.treeAdapter.setDocumentType(this.document,t,n,r),e.location){let t=this.treeAdapter.getChildNodes(this.document).find(e=>this.treeAdapter.isDocumentTypeNode(e));t&&this.treeAdapter.setNodeSourceCodeLocation(t,e.location)}}_attachElementToTree(e,t){if(this.options.sourceCodeLocationInfo){let n=t&&{...t,startTag:t};this.treeAdapter.setNodeSourceCodeLocation(e,n)}if(this._shouldFosterParentOnInsertion())this._fosterParentElement(e);else{let t=this.openElements.currentTmplContentOrNode;this.treeAdapter.appendChild(t??this.document,e)}}_appendElement(e,t){let n=this.treeAdapter.createElement(e.tagName,t,e.attrs);this._attachElementToTree(n,e.location)}_insertElement(e,t){let n=this.treeAdapter.createElement(e.tagName,t,e.attrs);this._attachElementToTree(n,e.location),this.openElements.push(n,e.tagID)}_insertFakeElement(e,t){let n=this.treeAdapter.createElement(e,V.HTML,[]);this._attachElementToTree(n,null),this.openElements.push(n,t)}_insertTemplate(e){let t=this.treeAdapter.createElement(e.tagName,V.HTML,e.attrs),n=this.treeAdapter.createDocumentFragment();this.treeAdapter.setTemplateContent(t,n),this._attachElementToTree(t,e.location),this.openElements.push(t,e.tagID),this.options.sourceCodeLocationInfo&&this.treeAdapter.setNodeSourceCodeLocation(n,null)}_insertFakeRootElement(){let e=this.treeAdapter.createElement(U.HTML,V.HTML,[]);this.options.sourceCodeLocationInfo&&this.treeAdapter.setNodeSourceCodeLocation(e,null),this.treeAdapter.appendChild(this.openElements.current,e),this.openElements.push(e,W.HTML)}_appendCommentNode(e,t){let n=this.treeAdapter.createCommentNode(e.data);this.treeAdapter.appendChild(t,n),this.options.sourceCodeLocationInfo&&this.treeAdapter.setNodeSourceCodeLocation(n,e.location)}_insertCharacters(e){let t,n;if(this._shouldFosterParentOnInsertion()?({parent:t,beforeElement:n}=this._findFosterParentingLocation(),n?this.treeAdapter.insertTextBefore(t,e.chars,n):this.treeAdapter.insertText(t,e.chars)):(t=this.openElements.currentTmplContentOrNode,this.treeAdapter.insertText(t,e.chars)),!e.location)return;let r=this.treeAdapter.getChildNodes(t),i=r[(n?r.lastIndexOf(n):r.length)-1];if(this.treeAdapter.getNodeSourceCodeLocation(i)){let{endLine:t,endCol:n,endOffset:r}=e.location;this.treeAdapter.updateNodeSourceCodeLocation(i,{endLine:t,endCol:n,endOffset:r})}else this.options.sourceCodeLocationInfo&&this.treeAdapter.setNodeSourceCodeLocation(i,e.location)}_adoptNodes(e,t){for(let n=this.treeAdapter.getFirstChild(e);n;n=this.treeAdapter.getFirstChild(e))this.treeAdapter.detachNode(n),this.treeAdapter.appendChild(t,n)}_setEndLocation(e,t){if(this.treeAdapter.getNodeSourceCodeLocation(e)&&t.location){let n=t.location,r=this.treeAdapter.getTagName(e),i=t.type===R.END_TAG&&r===t.tagName?{endTag:{...n},endLine:n.endLine,endCol:n.endCol,endOffset:n.endOffset}:{endLine:n.startLine,endCol:n.startCol,endOffset:n.startOffset};this.treeAdapter.updateNodeSourceCodeLocation(e,i)}}shouldProcessStartTagTokenInForeignContent(e){if(!this.currentNotInHTML)return!1;let t,n;return this.openElements.stackTop===0&&this.fragmentContext?(t=this.fragmentContext,n=this.fragmentContextID):{current:t,currentTagId:n}=this.openElements,e.tagID===W.SVG&&this.treeAdapter.getTagName(t)===U.ANNOTATION_XML&&this.treeAdapter.getNamespaceURI(t)===V.MATHML?!1:this.tokenizer.inForeignNode||(e.tagID===W.MGLYPH||e.tagID===W.MALIGNMARK)&&n!==void 0&&!this._isIntegrationPoint(n,t,V.HTML)}_processToken(e){switch(e.type){case R.CHARACTER:this.onCharacter(e);break;case R.NULL_CHARACTER:this.onNullCharacter(e);break;case R.COMMENT:this.onComment(e);break;case R.DOCTYPE:this.onDoctype(e);break;case R.START_TAG:this._processStartTag(e);break;case R.END_TAG:this.onEndTag(e);break;case R.EOF:this.onEof(e);break;case R.WHITESPACE_CHARACTER:this.onWhitespaceCharacter(e);break}}_isIntegrationPoint(e,t,n){return $s(e,this.treeAdapter.getNamespaceURI(t),this.treeAdapter.getAttrList(t),n)}_reconstructActiveFormattingElements(){let e=this.activeFormattingElements.entries.length;if(e){let t=this.activeFormattingElements.entries.findIndex(e=>e.type===J.Marker||this.openElements.contains(e.element)),n=t===-1?e-1:t-1;for(let e=n;e>=0;e--){let t=this.activeFormattingElements.entries[e];this._insertElement(t.token,this.treeAdapter.getNamespaceURI(t.element)),t.element=this.openElements.current}}}_closeTableCell(){this.openElements.generateImpliedEndTags(),this.openElements.popUntilTableCellPopped(),this.activeFormattingElements.clearToLastMarker(),this.insertionMode=Y.IN_ROW}_closePElement(){this.openElements.generateImpliedEndTagsWithExclusion(W.P),this.openElements.popUntilTagNamePopped(W.P)}_resetInsertionMode(){for(let e=this.openElements.stackTop;e>=0;e--)switch(e===0&&this.fragmentContext?this.fragmentContextID:this.openElements.tagIDs[e]){case W.TR:this.insertionMode=Y.IN_ROW;return;case W.TBODY:case W.THEAD:case W.TFOOT:this.insertionMode=Y.IN_TABLE_BODY;return;case W.CAPTION:this.insertionMode=Y.IN_CAPTION;return;case W.COLGROUP:this.insertionMode=Y.IN_COLUMN_GROUP;return;case W.TABLE:this.insertionMode=Y.IN_TABLE;return;case W.BODY:this.insertionMode=Y.IN_BODY;return;case W.FRAMESET:this.insertionMode=Y.IN_FRAMESET;return;case W.SELECT:this._resetInsertionModeForSelect(e);return;case W.TEMPLATE:this.insertionMode=this.tmplInsertionModeStack[0];return;case W.HTML:this.insertionMode=this.headElement?Y.AFTER_HEAD:Y.BEFORE_HEAD;return;case W.TD:case W.TH:if(e>0){this.insertionMode=Y.IN_CELL;return}break;case W.HEAD:if(e>0){this.insertionMode=Y.IN_HEAD;return}break}this.insertionMode=Y.IN_BODY}_resetInsertionModeForSelect(e){if(e>0)for(let t=e-1;t>0;t--){let e=this.openElements.tagIDs[t];if(e===W.TEMPLATE)break;if(e===W.TABLE){this.insertionMode=Y.IN_SELECT_IN_TABLE;return}}this.insertionMode=Y.IN_SELECT}_isElementCausesFosterParenting(e){return tc.has(e)}_shouldFosterParentOnInsertion(){return this.fosterParentingEnabled&&this.openElements.currentTagId!==void 0&&this._isElementCausesFosterParenting(this.openElements.currentTagId)}_findFosterParentingLocation(){for(let e=this.openElements.stackTop;e>=0;e--){let t=this.openElements.items[e];switch(this.openElements.tagIDs[e]){case W.TEMPLATE:if(this.treeAdapter.getNamespaceURI(t)===V.HTML)return{parent:this.treeAdapter.getTemplateContent(t),beforeElement:null};break;case W.TABLE:{let n=this.treeAdapter.getParentNode(t);return n?{parent:n,beforeElement:t}:{parent:this.openElements.items[e-1],beforeElement:null}}default:}}return{parent:this.openElements.items[0],beforeElement:null}}_fosterParentElement(e){let t=this._findFosterParentingLocation();t.beforeElement?this.treeAdapter.insertBefore(t.parent,e,t.beforeElement):this.treeAdapter.appendChild(t.parent,e)}_isSpecialElement(e,t){return rs[this.treeAdapter.getNamespaceURI(e)].has(t)}onCharacter(e){if(this.skipNextNewLine=!1,this.tokenizer.inForeignNode){yu(this,e);return}switch(this.insertionMode){case Y.INITIAL:gc(this,e);break;case Y.BEFORE_HTML:yc(this,e);break;case Y.BEFORE_HEAD:Sc(this,e);break;case Y.IN_HEAD:Tc(this,e);break;case Y.IN_HEAD_NO_SCRIPT:Oc(this,e);break;case Y.AFTER_HEAD:jc(this,e);break;case Y.IN_BODY:case Y.IN_CAPTION:case Y.IN_CELL:case Y.IN_TEMPLATE:Pc(this,e);break;case Y.TEXT:case Y.IN_SELECT:case Y.IN_SELECT_IN_TABLE:this._insertCharacters(e);break;case Y.IN_TABLE:case Y.IN_TABLE_BODY:case Y.IN_ROW:Ol(this,e);break;case Y.IN_TABLE_TEXT:Vl(this,e);break;case Y.IN_COLUMN_GROUP:Jl(this,e);break;case Y.AFTER_BODY:uu(this,e);break;case Y.AFTER_AFTER_BODY:gu(this,e);break;default:}}onNullCharacter(e){if(this.skipNextNewLine=!1,this.tokenizer.inForeignNode){vu(this,e);return}switch(this.insertionMode){case Y.INITIAL:gc(this,e);break;case Y.BEFORE_HTML:yc(this,e);break;case Y.BEFORE_HEAD:Sc(this,e);break;case Y.IN_HEAD:Tc(this,e);break;case Y.IN_HEAD_NO_SCRIPT:Oc(this,e);break;case Y.AFTER_HEAD:jc(this,e);break;case Y.TEXT:this._insertCharacters(e);break;case Y.IN_TABLE:case Y.IN_TABLE_BODY:case Y.IN_ROW:Ol(this,e);break;case Y.IN_COLUMN_GROUP:Jl(this,e);break;case Y.AFTER_BODY:uu(this,e);break;case Y.AFTER_AFTER_BODY:gu(this,e);break;default:}}onComment(e){if(this.skipNextNewLine=!1,this.currentNotInHTML){dc(this,e);return}switch(this.insertionMode){case Y.INITIAL:case Y.BEFORE_HTML:case Y.BEFORE_HEAD:case Y.IN_HEAD:case Y.IN_HEAD_NO_SCRIPT:case Y.AFTER_HEAD:case Y.IN_BODY:case Y.IN_TABLE:case Y.IN_CAPTION:case Y.IN_COLUMN_GROUP:case Y.IN_TABLE_BODY:case Y.IN_ROW:case Y.IN_CELL:case Y.IN_SELECT:case Y.IN_SELECT_IN_TABLE:case Y.IN_TEMPLATE:case Y.IN_FRAMESET:case Y.AFTER_FRAMESET:dc(this,e);break;case Y.IN_TABLE_TEXT:Hl(this,e);break;case Y.AFTER_BODY:fc(this,e);break;case Y.AFTER_AFTER_BODY:case Y.AFTER_AFTER_FRAMESET:pc(this,e);break;default:}}onDoctype(e){switch(this.skipNextNewLine=!1,this.insertionMode){case Y.INITIAL:hc(this,e);break;case Y.BEFORE_HEAD:case Y.IN_HEAD:case Y.IN_HEAD_NO_SCRIPT:case Y.AFTER_HEAD:this._err(e,L.misplacedDoctype);break;case Y.IN_TABLE_TEXT:Hl(this,e);break;default:}}onStartTag(e){this.skipNextNewLine=!1,this.currentToken=e,this._processStartTag(e),e.selfClosing&&!e.ackSelfClosing&&this._err(e,L.nonVoidHtmlElementStartTagWithTrailingSolidus)}_processStartTag(e){this.shouldProcessStartTagTokenInForeignContent(e)?xu(this,e):this._startTagOutsideForeignContent(e)}_startTagOutsideForeignContent(e){switch(this.insertionMode){case Y.INITIAL:gc(this,e);break;case Y.BEFORE_HTML:_c(this,e);break;case Y.BEFORE_HEAD:bc(this,e);break;case Y.IN_HEAD:X(this,e);break;case Y.IN_HEAD_NO_SCRIPT:Ec(this,e);break;case Y.AFTER_HEAD:kc(this,e);break;case Y.IN_BODY:Z(this,e);break;case Y.IN_TABLE:Ll(this,e);break;case Y.IN_TABLE_TEXT:Hl(this,e);break;case Y.IN_CAPTION:Wl(this,e);break;case Y.IN_COLUMN_GROUP:Kl(this,e);break;case Y.IN_TABLE_BODY:Yl(this,e);break;case Y.IN_ROW:Zl(this,e);break;case Y.IN_CELL:$l(this,e);break;case Y.IN_SELECT:tu(this,e);break;case Y.IN_SELECT_IN_TABLE:ru(this,e);break;case Y.IN_TEMPLATE:au(this,e);break;case Y.AFTER_BODY:cu(this,e);break;case Y.IN_FRAMESET:du(this,e);break;case Y.AFTER_FRAMESET:pu(this,e);break;case Y.AFTER_AFTER_BODY:hu(this,e);break;case Y.AFTER_AFTER_FRAMESET:_u(this,e);break;default:}}onEndTag(e){this.skipNextNewLine=!1,this.currentToken=e,this.currentNotInHTML?Su(this,e):this._endTagOutsideForeignContent(e)}_endTagOutsideForeignContent(e){switch(this.insertionMode){case Y.INITIAL:gc(this,e);break;case Y.BEFORE_HTML:vc(this,e);break;case Y.BEFORE_HEAD:xc(this,e);break;case Y.IN_HEAD:Cc(this,e);break;case Y.IN_HEAD_NO_SCRIPT:Dc(this,e);break;case Y.AFTER_HEAD:Ac(this,e);break;case Y.IN_BODY:wl(this,e);break;case Y.TEXT:El(this,e);break;case Y.IN_TABLE:Rl(this,e);break;case Y.IN_TABLE_TEXT:Hl(this,e);break;case Y.IN_CAPTION:Gl(this,e);break;case Y.IN_COLUMN_GROUP:ql(this,e);break;case Y.IN_TABLE_BODY:Xl(this,e);break;case Y.IN_ROW:Ql(this,e);break;case Y.IN_CELL:eu(this,e);break;case Y.IN_SELECT:nu(this,e);break;case Y.IN_SELECT_IN_TABLE:iu(this,e);break;case Y.IN_TEMPLATE:ou(this,e);break;case Y.AFTER_BODY:lu(this,e);break;case Y.IN_FRAMESET:fu(this,e);break;case Y.AFTER_FRAMESET:mu(this,e);break;case Y.AFTER_AFTER_BODY:gu(this,e);break;default:}}onEof(e){switch(this.insertionMode){case Y.INITIAL:gc(this,e);break;case Y.BEFORE_HTML:yc(this,e);break;case Y.BEFORE_HEAD:Sc(this,e);break;case Y.IN_HEAD:Tc(this,e);break;case Y.IN_HEAD_NO_SCRIPT:Oc(this,e);break;case Y.AFTER_HEAD:jc(this,e);break;case Y.IN_BODY:case Y.IN_TABLE:case Y.IN_CAPTION:case Y.IN_COLUMN_GROUP:case Y.IN_TABLE_BODY:case Y.IN_ROW:case Y.IN_CELL:case Y.IN_SELECT:case Y.IN_SELECT_IN_TABLE:Tl(this,e);break;case Y.TEXT:Dl(this,e);break;case Y.IN_TABLE_TEXT:Hl(this,e);break;case Y.IN_TEMPLATE:su(this,e);break;case Y.AFTER_BODY:case Y.IN_FRAMESET:case Y.AFTER_FRAMESET:case Y.AFTER_AFTER_BODY:case Y.AFTER_AFTER_FRAMESET:mc(this,e);break;default:}}onWhitespaceCharacter(e){if(this.skipNextNewLine&&(this.skipNextNewLine=!1,e.chars.charCodeAt(0)===F.LINE_FEED)){if(e.chars.length===1)return;e.chars=e.chars.substr(1)}if(this.tokenizer.inForeignNode){this._insertCharacters(e);return}switch(this.insertionMode){case Y.IN_HEAD:case Y.IN_HEAD_NO_SCRIPT:case Y.AFTER_HEAD:case Y.TEXT:case Y.IN_COLUMN_GROUP:case Y.IN_SELECT:case Y.IN_SELECT_IN_TABLE:case Y.IN_FRAMESET:case Y.AFTER_FRAMESET:this._insertCharacters(e);break;case Y.IN_BODY:case Y.IN_CAPTION:case Y.IN_CELL:case Y.IN_TEMPLATE:case Y.AFTER_BODY:case Y.AFTER_AFTER_BODY:case Y.AFTER_AFTER_FRAMESET:Nc(this,e);break;case Y.IN_TABLE:case Y.IN_TABLE_BODY:case Y.IN_ROW:Ol(this,e);break;case Y.IN_TABLE_TEXT:Bl(this,e);break;default:}}};function ic(e,t){let n=e.activeFormattingElements.getElementEntryInScopeWithTagName(t.tagName);return n?e.openElements.contains(n.element)?e.openElements.hasInScope(t.tagID)||(n=null):(e.activeFormattingElements.removeEntry(n),n=null):Cl(e,t),n}function ac(e,t){let n=null,r=e.openElements.stackTop;for(;r>=0;r--){let i=e.openElements.items[r];if(i===t.element)break;e._isSpecialElement(i,e.openElements.tagIDs[r])&&(n=i)}return n||(e.openElements.shortenToLength(Math.max(r,0)),e.activeFormattingElements.removeEntry(t)),n}function oc(e,t,n){let r=t,i=e.openElements.getCommonAncestor(t);for(let a=0,o=i;o!==n;a++,o=i){i=e.openElements.getCommonAncestor(o);let n=e.activeFormattingElements.getElementEntry(o),s=n&&a>=3;!n||s?(s&&e.activeFormattingElements.removeEntry(n),e.openElements.remove(o)):(o=sc(e,n),r===t&&(e.activeFormattingElements.bookmark=n),e.treeAdapter.detachNode(r),e.treeAdapter.appendChild(o,r),r=o)}return r}function sc(e,t){let n=e.treeAdapter.getNamespaceURI(t.element),r=e.treeAdapter.createElement(t.token.tagName,n,t.token.attrs);return e.openElements.replace(t.element,r),t.element=r,r}function cc(e,t,n){let r=ns(e.treeAdapter.getTagName(t));if(e._isElementCausesFosterParenting(r))e._fosterParentElement(n);else{let i=e.treeAdapter.getNamespaceURI(t);r===W.TEMPLATE&&i===V.HTML&&(t=e.treeAdapter.getTemplateContent(t)),e.treeAdapter.appendChild(t,n)}}function lc(e,t,n){let r=e.treeAdapter.getNamespaceURI(n.element),{token:i}=n,a=e.treeAdapter.createElement(i.tagName,r,i.attrs);e._adoptNodes(t,a),e.treeAdapter.appendChild(t,a),e.activeFormattingElements.insertElementAfterBookmark(a,i),e.activeFormattingElements.removeEntry(n),e.openElements.remove(n.element),e.openElements.insertAfter(t,a,i.tagID)}function uc(e,t){for(let n=0;n<8;n++){let n=ic(e,t);if(!n)break;let r=ac(e,n);if(!r)break;e.activeFormattingElements.bookmark=n;let i=oc(e,r,n.element),a=e.openElements.getCommonAncestor(n.element);e.treeAdapter.detachNode(i),a&&cc(e,a,i),lc(e,r,n)}}function dc(e,t){e._appendCommentNode(t,e.openElements.currentTmplContentOrNode)}function fc(e,t){e._appendCommentNode(t,e.openElements.items[0])}function pc(e,t){e._appendCommentNode(t,e.document)}function mc(e,t){if(e.stopped=!0,t.location){let n=e.fragmentContext?0:2;for(let r=e.openElements.stackTop;r>=n;r--)e._setEndLocation(e.openElements.items[r],t);if(!e.fragmentContext&&e.openElements.stackTop>=0){let n=e.openElements.items[0],r=e.treeAdapter.getNodeSourceCodeLocation(n);if(r&&!r.endTag&&(e._setEndLocation(n,t),e.openElements.stackTop>=1)){let n=e.openElements.items[1],r=e.treeAdapter.getNodeSourceCodeLocation(n);r&&!r.endTag&&e._setEndLocation(n,t)}}}}function hc(e,t){e._setDocumentType(t);let n=t.forceQuirks?H.QUIRKS:Bs(t);zs(t)||e._err(t,L.nonConformingDoctype),e.treeAdapter.setDocumentMode(e.document,n),e.insertionMode=Y.BEFORE_HTML}function gc(e,t){e._err(t,L.missingDoctype,!0),e.treeAdapter.setDocumentMode(e.document,H.QUIRKS),e.insertionMode=Y.BEFORE_HTML,e._processToken(t)}function _c(e,t){t.tagID===W.HTML?(e._insertElement(t,V.HTML),e.insertionMode=Y.BEFORE_HEAD):yc(e,t)}function vc(e,t){let n=t.tagID;(n===W.HTML||n===W.HEAD||n===W.BODY||n===W.BR)&&yc(e,t)}function yc(e,t){e._insertFakeRootElement(),e.insertionMode=Y.BEFORE_HEAD,e._processToken(t)}function bc(e,t){switch(t.tagID){case W.HTML:Z(e,t);break;case W.HEAD:e._insertElement(t,V.HTML),e.headElement=e.openElements.current,e.insertionMode=Y.IN_HEAD;break;default:Sc(e,t)}}function xc(e,t){let n=t.tagID;n===W.HEAD||n===W.BODY||n===W.HTML||n===W.BR?Sc(e,t):e._err(t,L.endTagWithoutMatchingOpenElement)}function Sc(e,t){e._insertFakeElement(U.HEAD,W.HEAD),e.headElement=e.openElements.current,e.insertionMode=Y.IN_HEAD,e._processToken(t)}function X(e,t){switch(t.tagID){case W.HTML:Z(e,t);break;case W.BASE:case W.BASEFONT:case W.BGSOUND:case W.LINK:case W.META:e._appendElement(t,V.HTML),t.ackSelfClosing=!0;break;case W.TITLE:e._switchToTextParsing(t,q.RCDATA);break;case W.NOSCRIPT:e.options.scriptingEnabled?e._switchToTextParsing(t,q.RAWTEXT):(e._insertElement(t,V.HTML),e.insertionMode=Y.IN_HEAD_NO_SCRIPT);break;case W.NOFRAMES:case W.STYLE:e._switchToTextParsing(t,q.RAWTEXT);break;case W.SCRIPT:e._switchToTextParsing(t,q.SCRIPT_DATA);break;case W.TEMPLATE:e._insertTemplate(t),e.activeFormattingElements.insertMarker(),e.framesetOk=!1,e.insertionMode=Y.IN_TEMPLATE,e.tmplInsertionModeStack.unshift(Y.IN_TEMPLATE);break;case W.HEAD:e._err(t,L.misplacedStartTagForHeadElement);break;default:Tc(e,t)}}function Cc(e,t){switch(t.tagID){case W.HEAD:e.openElements.pop(),e.insertionMode=Y.AFTER_HEAD;break;case W.BODY:case W.BR:case W.HTML:Tc(e,t);break;case W.TEMPLATE:wc(e,t);break;default:e._err(t,L.endTagWithoutMatchingOpenElement)}}function wc(e,t){e.openElements.tmplCount>0?(e.openElements.generateImpliedEndTagsThoroughly(),e.openElements.currentTagId!==W.TEMPLATE&&e._err(t,L.closingOfElementWithOpenChildElements),e.openElements.popUntilTagNamePopped(W.TEMPLATE),e.activeFormattingElements.clearToLastMarker(),e.tmplInsertionModeStack.shift(),e._resetInsertionMode()):e._err(t,L.endTagWithoutMatchingOpenElement)}function Tc(e,t){e.openElements.pop(),e.insertionMode=Y.AFTER_HEAD,e._processToken(t)}function Ec(e,t){switch(t.tagID){case W.HTML:Z(e,t);break;case W.BASEFONT:case W.BGSOUND:case W.HEAD:case W.LINK:case W.META:case W.NOFRAMES:case W.STYLE:X(e,t);break;case W.NOSCRIPT:e._err(t,L.nestedNoscriptInHead);break;default:Oc(e,t)}}function Dc(e,t){switch(t.tagID){case W.NOSCRIPT:e.openElements.pop(),e.insertionMode=Y.IN_HEAD;break;case W.BR:Oc(e,t);break;default:e._err(t,L.endTagWithoutMatchingOpenElement)}}function Oc(e,t){let n=t.type===R.EOF?L.openElementsLeftAfterEof:L.disallowedContentInNoscriptInHead;e._err(t,n),e.openElements.pop(),e.insertionMode=Y.IN_HEAD,e._processToken(t)}function kc(e,t){switch(t.tagID){case W.HTML:Z(e,t);break;case W.BODY:e._insertElement(t,V.HTML),e.framesetOk=!1,e.insertionMode=Y.IN_BODY;break;case W.FRAMESET:e._insertElement(t,V.HTML),e.insertionMode=Y.IN_FRAMESET;break;case W.BASE:case W.BASEFONT:case W.BGSOUND:case W.LINK:case W.META:case W.NOFRAMES:case W.SCRIPT:case W.STYLE:case W.TEMPLATE:case W.TITLE:e._err(t,L.abandonedHeadElementChild),e.openElements.push(e.headElement,W.HEAD),X(e,t),e.openElements.remove(e.headElement);break;case W.HEAD:e._err(t,L.misplacedStartTagForHeadElement);break;default:jc(e,t)}}function Ac(e,t){switch(t.tagID){case W.BODY:case W.HTML:case W.BR:jc(e,t);break;case W.TEMPLATE:wc(e,t);break;default:e._err(t,L.endTagWithoutMatchingOpenElement)}}function jc(e,t){e._insertFakeElement(U.BODY,W.BODY),e.insertionMode=Y.IN_BODY,Mc(e,t)}function Mc(e,t){switch(t.type){case R.CHARACTER:Pc(e,t);break;case R.WHITESPACE_CHARACTER:Nc(e,t);break;case R.COMMENT:dc(e,t);break;case R.START_TAG:Z(e,t);break;case R.END_TAG:wl(e,t);break;case R.EOF:Tl(e,t);break;default:}}function Nc(e,t){e._reconstructActiveFormattingElements(),e._insertCharacters(t)}function Pc(e,t){e._reconstructActiveFormattingElements(),e._insertCharacters(t),e.framesetOk=!1}function Fc(e,t){e.openElements.tmplCount===0&&e.treeAdapter.adoptAttributes(e.openElements.items[0],t.attrs)}function Ic(e,t){let n=e.openElements.tryPeekProperlyNestedBodyElement();n&&e.openElements.tmplCount===0&&(e.framesetOk=!1,e.treeAdapter.adoptAttributes(n,t.attrs))}function Lc(e,t){let n=e.openElements.tryPeekProperlyNestedBodyElement();e.framesetOk&&n&&(e.treeAdapter.detachNode(n),e.openElements.popAllUpToHtmlElement(),e._insertElement(t,V.HTML),e.insertionMode=Y.IN_FRAMESET)}function Rc(e,t){e.openElements.hasInButtonScope(W.P)&&e._closePElement(),e._insertElement(t,V.HTML)}function zc(e,t){e.openElements.hasInButtonScope(W.P)&&e._closePElement(),e.openElements.currentTagId!==void 0&&is.has(e.openElements.currentTagId)&&e.openElements.pop(),e._insertElement(t,V.HTML)}function Bc(e,t){e.openElements.hasInButtonScope(W.P)&&e._closePElement(),e._insertElement(t,V.HTML),e.skipNextNewLine=!0,e.framesetOk=!1}function Vc(e,t){let n=e.openElements.tmplCount>0;(!e.formElement||n)&&(e.openElements.hasInButtonScope(W.P)&&e._closePElement(),e._insertElement(t,V.HTML),n||(e.formElement=e.openElements.current))}function Hc(e,t){e.framesetOk=!1;let n=t.tagID;for(let t=e.openElements.stackTop;t>=0;t--){let r=e.openElements.tagIDs[t];if(n===W.LI&&r===W.LI||(n===W.DD||n===W.DT)&&(r===W.DD||r===W.DT)){e.openElements.generateImpliedEndTagsWithExclusion(r),e.openElements.popUntilTagNamePopped(r);break}if(r!==W.ADDRESS&&r!==W.DIV&&r!==W.P&&e._isSpecialElement(e.openElements.items[t],r))break}e.openElements.hasInButtonScope(W.P)&&e._closePElement(),e._insertElement(t,V.HTML)}function Uc(e,t){e.openElements.hasInButtonScope(W.P)&&e._closePElement(),e._insertElement(t,V.HTML),e.tokenizer.state=q.PLAINTEXT}function Wc(e,t){e.openElements.hasInScope(W.BUTTON)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(W.BUTTON)),e._reconstructActiveFormattingElements(),e._insertElement(t,V.HTML),e.framesetOk=!1}function Gc(e,t){let n=e.activeFormattingElements.getElementEntryInScopeWithTagName(U.A);n&&(uc(e,t),e.openElements.remove(n.element),e.activeFormattingElements.removeEntry(n)),e._reconstructActiveFormattingElements(),e._insertElement(t,V.HTML),e.activeFormattingElements.pushElement(e.openElements.current,t)}function Kc(e,t){e._reconstructActiveFormattingElements(),e._insertElement(t,V.HTML),e.activeFormattingElements.pushElement(e.openElements.current,t)}function qc(e,t){e._reconstructActiveFormattingElements(),e.openElements.hasInScope(W.NOBR)&&(uc(e,t),e._reconstructActiveFormattingElements()),e._insertElement(t,V.HTML),e.activeFormattingElements.pushElement(e.openElements.current,t)}function Jc(e,t){e._reconstructActiveFormattingElements(),e._insertElement(t,V.HTML),e.activeFormattingElements.insertMarker(),e.framesetOk=!1}function Yc(e,t){e.treeAdapter.getDocumentMode(e.document)!==H.QUIRKS&&e.openElements.hasInButtonScope(W.P)&&e._closePElement(),e._insertElement(t,V.HTML),e.framesetOk=!1,e.insertionMode=Y.IN_TABLE}function Xc(e,t){e._reconstructActiveFormattingElements(),e._appendElement(t,V.HTML),e.framesetOk=!1,t.ackSelfClosing=!0}function Zc(e){let t=Ho(e,es.TYPE);return t!=null&&t.toLowerCase()===`hidden`}function Qc(e,t){e._reconstructActiveFormattingElements(),e._appendElement(t,V.HTML),Zc(t)||(e.framesetOk=!1),t.ackSelfClosing=!0}function $c(e,t){e._appendElement(t,V.HTML),t.ackSelfClosing=!0}function el(e,t){e.openElements.hasInButtonScope(W.P)&&e._closePElement(),e._appendElement(t,V.HTML),e.framesetOk=!1,t.ackSelfClosing=!0}function tl(e,t){t.tagName=U.IMG,t.tagID=W.IMG,Xc(e,t)}function nl(e,t){e._insertElement(t,V.HTML),e.skipNextNewLine=!0,e.tokenizer.state=q.RCDATA,e.originalInsertionMode=e.insertionMode,e.framesetOk=!1,e.insertionMode=Y.TEXT}function rl(e,t){e.openElements.hasInButtonScope(W.P)&&e._closePElement(),e._reconstructActiveFormattingElements(),e.framesetOk=!1,e._switchToTextParsing(t,q.RAWTEXT)}function il(e,t){e.framesetOk=!1,e._switchToTextParsing(t,q.RAWTEXT)}function al(e,t){e._switchToTextParsing(t,q.RAWTEXT)}function ol(e,t){e._reconstructActiveFormattingElements(),e._insertElement(t,V.HTML),e.framesetOk=!1,e.insertionMode=e.insertionMode===Y.IN_TABLE||e.insertionMode===Y.IN_CAPTION||e.insertionMode===Y.IN_TABLE_BODY||e.insertionMode===Y.IN_ROW||e.insertionMode===Y.IN_CELL?Y.IN_SELECT_IN_TABLE:Y.IN_SELECT}function sl(e,t){e.openElements.currentTagId===W.OPTION&&e.openElements.pop(),e._reconstructActiveFormattingElements(),e._insertElement(t,V.HTML)}function cl(e,t){e.openElements.hasInScope(W.RUBY)&&e.openElements.generateImpliedEndTags(),e._insertElement(t,V.HTML)}function ll(e,t){e.openElements.hasInScope(W.RUBY)&&e.openElements.generateImpliedEndTagsWithExclusion(W.RTC),e._insertElement(t,V.HTML)}function ul(e,t){e._reconstructActiveFormattingElements(),qs(t),Ys(t),t.selfClosing?e._appendElement(t,V.MATHML):e._insertElement(t,V.MATHML),t.ackSelfClosing=!0}function dl(e,t){e._reconstructActiveFormattingElements(),Js(t),Ys(t),t.selfClosing?e._appendElement(t,V.SVG):e._insertElement(t,V.SVG),t.ackSelfClosing=!0}function fl(e,t){e._reconstructActiveFormattingElements(),e._insertElement(t,V.HTML)}function Z(e,t){switch(t.tagID){case W.I:case W.S:case W.B:case W.U:case W.EM:case W.TT:case W.BIG:case W.CODE:case W.FONT:case W.SMALL:case W.STRIKE:case W.STRONG:Kc(e,t);break;case W.A:Gc(e,t);break;case W.H1:case W.H2:case W.H3:case W.H4:case W.H5:case W.H6:zc(e,t);break;case W.P:case W.DL:case W.OL:case W.UL:case W.DIV:case W.DIR:case W.NAV:case W.MAIN:case W.MENU:case W.ASIDE:case W.CENTER:case W.FIGURE:case W.FOOTER:case W.HEADER:case W.HGROUP:case W.DIALOG:case W.DETAILS:case W.ADDRESS:case W.ARTICLE:case W.SEARCH:case W.SECTION:case W.SUMMARY:case W.FIELDSET:case W.BLOCKQUOTE:case W.FIGCAPTION:Rc(e,t);break;case W.LI:case W.DD:case W.DT:Hc(e,t);break;case W.BR:case W.IMG:case W.WBR:case W.AREA:case W.EMBED:case W.KEYGEN:Xc(e,t);break;case W.HR:el(e,t);break;case W.RB:case W.RTC:cl(e,t);break;case W.RT:case W.RP:ll(e,t);break;case W.PRE:case W.LISTING:Bc(e,t);break;case W.XMP:rl(e,t);break;case W.SVG:dl(e,t);break;case W.HTML:Fc(e,t);break;case W.BASE:case W.LINK:case W.META:case W.STYLE:case W.TITLE:case W.SCRIPT:case W.BGSOUND:case W.BASEFONT:case W.TEMPLATE:X(e,t);break;case W.BODY:Ic(e,t);break;case W.FORM:Vc(e,t);break;case W.NOBR:qc(e,t);break;case W.MATH:ul(e,t);break;case W.TABLE:Yc(e,t);break;case W.INPUT:Qc(e,t);break;case W.PARAM:case W.TRACK:case W.SOURCE:$c(e,t);break;case W.IMAGE:tl(e,t);break;case W.BUTTON:Wc(e,t);break;case W.APPLET:case W.OBJECT:case W.MARQUEE:Jc(e,t);break;case W.IFRAME:il(e,t);break;case W.SELECT:ol(e,t);break;case W.OPTION:case W.OPTGROUP:sl(e,t);break;case W.NOEMBED:case W.NOFRAMES:al(e,t);break;case W.FRAMESET:Lc(e,t);break;case W.TEXTAREA:nl(e,t);break;case W.NOSCRIPT:e.options.scriptingEnabled?al(e,t):fl(e,t);break;case W.PLAINTEXT:Uc(e,t);break;case W.COL:case W.TH:case W.TD:case W.TR:case W.HEAD:case W.FRAME:case W.TBODY:case W.TFOOT:case W.THEAD:case W.CAPTION:case W.COLGROUP:break;default:fl(e,t)}}function pl(e,t){if(e.openElements.hasInScope(W.BODY)&&(e.insertionMode=Y.AFTER_BODY,e.options.sourceCodeLocationInfo)){let n=e.openElements.tryPeekProperlyNestedBodyElement();n&&e._setEndLocation(n,t)}}function ml(e,t){e.openElements.hasInScope(W.BODY)&&(e.insertionMode=Y.AFTER_BODY,lu(e,t))}function hl(e,t){let n=t.tagID;e.openElements.hasInScope(n)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(n))}function gl(e){let t=e.openElements.tmplCount>0,{formElement:n}=e;t||(e.formElement=null),(n||t)&&e.openElements.hasInScope(W.FORM)&&(e.openElements.generateImpliedEndTags(),t?e.openElements.popUntilTagNamePopped(W.FORM):n&&e.openElements.remove(n))}function _l(e){e.openElements.hasInButtonScope(W.P)||e._insertFakeElement(U.P,W.P),e._closePElement()}function vl(e){e.openElements.hasInListItemScope(W.LI)&&(e.openElements.generateImpliedEndTagsWithExclusion(W.LI),e.openElements.popUntilTagNamePopped(W.LI))}function yl(e,t){let n=t.tagID;e.openElements.hasInScope(n)&&(e.openElements.generateImpliedEndTagsWithExclusion(n),e.openElements.popUntilTagNamePopped(n))}function bl(e){e.openElements.hasNumberedHeaderInScope()&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilNumberedHeaderPopped())}function xl(e,t){let n=t.tagID;e.openElements.hasInScope(n)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(n),e.activeFormattingElements.clearToLastMarker())}function Sl(e){e._reconstructActiveFormattingElements(),e._insertFakeElement(U.BR,W.BR),e.openElements.pop(),e.framesetOk=!1}function Cl(e,t){let n=t.tagName,r=t.tagID;for(let t=e.openElements.stackTop;t>0;t--){let i=e.openElements.items[t],a=e.openElements.tagIDs[t];if(r===a&&(r!==W.UNKNOWN||e.treeAdapter.getTagName(i)===n)){e.openElements.generateImpliedEndTagsWithExclusion(r),e.openElements.stackTop>=t&&e.openElements.shortenToLength(t);break}if(e._isSpecialElement(i,a))break}}function wl(e,t){switch(t.tagID){case W.A:case W.B:case W.I:case W.S:case W.U:case W.EM:case W.TT:case W.BIG:case W.CODE:case W.FONT:case W.NOBR:case W.SMALL:case W.STRIKE:case W.STRONG:uc(e,t);break;case W.P:_l(e);break;case W.DL:case W.UL:case W.OL:case W.DIR:case W.DIV:case W.NAV:case W.PRE:case W.MAIN:case W.MENU:case W.ASIDE:case W.BUTTON:case W.CENTER:case W.FIGURE:case W.FOOTER:case W.HEADER:case W.HGROUP:case W.DIALOG:case W.ADDRESS:case W.ARTICLE:case W.DETAILS:case W.SEARCH:case W.SECTION:case W.SUMMARY:case W.LISTING:case W.FIELDSET:case W.BLOCKQUOTE:case W.FIGCAPTION:hl(e,t);break;case W.LI:vl(e);break;case W.DD:case W.DT:yl(e,t);break;case W.H1:case W.H2:case W.H3:case W.H4:case W.H5:case W.H6:bl(e);break;case W.BR:Sl(e);break;case W.BODY:pl(e,t);break;case W.HTML:ml(e,t);break;case W.FORM:gl(e);break;case W.APPLET:case W.OBJECT:case W.MARQUEE:xl(e,t);break;case W.TEMPLATE:wc(e,t);break;default:Cl(e,t)}}function Tl(e,t){e.tmplInsertionModeStack.length>0?su(e,t):mc(e,t)}function El(e,t){var n;t.tagID===W.SCRIPT&&((n=e.scriptHandler)==null||n.call(e,e.openElements.current)),e.openElements.pop(),e.insertionMode=e.originalInsertionMode}function Dl(e,t){e._err(t,L.eofInElementThatCanContainOnlyText),e.openElements.pop(),e.insertionMode=e.originalInsertionMode,e.onEof(t)}function Ol(e,t){if(e.openElements.currentTagId!==void 0&&tc.has(e.openElements.currentTagId))switch(e.pendingCharacterTokens.length=0,e.hasNonWhitespacePendingCharacterToken=!1,e.originalInsertionMode=e.insertionMode,e.insertionMode=Y.IN_TABLE_TEXT,t.type){case R.CHARACTER:Vl(e,t);break;case R.WHITESPACE_CHARACTER:Bl(e,t);break}else zl(e,t)}function kl(e,t){e.openElements.clearBackToTableContext(),e.activeFormattingElements.insertMarker(),e._insertElement(t,V.HTML),e.insertionMode=Y.IN_CAPTION}function Al(e,t){e.openElements.clearBackToTableContext(),e._insertElement(t,V.HTML),e.insertionMode=Y.IN_COLUMN_GROUP}function jl(e,t){e.openElements.clearBackToTableContext(),e._insertFakeElement(U.COLGROUP,W.COLGROUP),e.insertionMode=Y.IN_COLUMN_GROUP,Kl(e,t)}function Ml(e,t){e.openElements.clearBackToTableContext(),e._insertElement(t,V.HTML),e.insertionMode=Y.IN_TABLE_BODY}function Nl(e,t){e.openElements.clearBackToTableContext(),e._insertFakeElement(U.TBODY,W.TBODY),e.insertionMode=Y.IN_TABLE_BODY,Yl(e,t)}function Pl(e,t){e.openElements.hasInTableScope(W.TABLE)&&(e.openElements.popUntilTagNamePopped(W.TABLE),e._resetInsertionMode(),e._processStartTag(t))}function Fl(e,t){Zc(t)?e._appendElement(t,V.HTML):zl(e,t),t.ackSelfClosing=!0}function Il(e,t){!e.formElement&&e.openElements.tmplCount===0&&(e._insertElement(t,V.HTML),e.formElement=e.openElements.current,e.openElements.pop())}function Ll(e,t){switch(t.tagID){case W.TD:case W.TH:case W.TR:Nl(e,t);break;case W.STYLE:case W.SCRIPT:case W.TEMPLATE:X(e,t);break;case W.COL:jl(e,t);break;case W.FORM:Il(e,t);break;case W.TABLE:Pl(e,t);break;case W.TBODY:case W.TFOOT:case W.THEAD:Ml(e,t);break;case W.INPUT:Fl(e,t);break;case W.CAPTION:kl(e,t);break;case W.COLGROUP:Al(e,t);break;default:zl(e,t)}}function Rl(e,t){switch(t.tagID){case W.TABLE:e.openElements.hasInTableScope(W.TABLE)&&(e.openElements.popUntilTagNamePopped(W.TABLE),e._resetInsertionMode());break;case W.TEMPLATE:wc(e,t);break;case W.BODY:case W.CAPTION:case W.COL:case W.COLGROUP:case W.HTML:case W.TBODY:case W.TD:case W.TFOOT:case W.TH:case W.THEAD:case W.TR:break;default:zl(e,t)}}function zl(e,t){let n=e.fosterParentingEnabled;e.fosterParentingEnabled=!0,Mc(e,t),e.fosterParentingEnabled=n}function Bl(e,t){e.pendingCharacterTokens.push(t)}function Vl(e,t){e.pendingCharacterTokens.push(t),e.hasNonWhitespacePendingCharacterToken=!0}function Hl(e,t){let n=0;if(e.hasNonWhitespacePendingCharacterToken)for(;n<e.pendingCharacterTokens.length;n++)zl(e,e.pendingCharacterTokens[n]);else for(;n<e.pendingCharacterTokens.length;n++)e._insertCharacters(e.pendingCharacterTokens[n]);e.insertionMode=e.originalInsertionMode,e._processToken(t)}let Ul=new Set([W.CAPTION,W.COL,W.COLGROUP,W.TBODY,W.TD,W.TFOOT,W.TH,W.THEAD,W.TR]);function Wl(e,t){let n=t.tagID;Ul.has(n)?e.openElements.hasInTableScope(W.CAPTION)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(W.CAPTION),e.activeFormattingElements.clearToLastMarker(),e.insertionMode=Y.IN_TABLE,Ll(e,t)):Z(e,t)}function Gl(e,t){let n=t.tagID;switch(n){case W.CAPTION:case W.TABLE:e.openElements.hasInTableScope(W.CAPTION)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(W.CAPTION),e.activeFormattingElements.clearToLastMarker(),e.insertionMode=Y.IN_TABLE,n===W.TABLE&&Rl(e,t));break;case W.BODY:case W.COL:case W.COLGROUP:case W.HTML:case W.TBODY:case W.TD:case W.TFOOT:case W.TH:case W.THEAD:case W.TR:break;default:wl(e,t)}}function Kl(e,t){switch(t.tagID){case W.HTML:Z(e,t);break;case W.COL:e._appendElement(t,V.HTML),t.ackSelfClosing=!0;break;case W.TEMPLATE:X(e,t);break;default:Jl(e,t)}}function ql(e,t){switch(t.tagID){case W.COLGROUP:e.openElements.currentTagId===W.COLGROUP&&(e.openElements.pop(),e.insertionMode=Y.IN_TABLE);break;case W.TEMPLATE:wc(e,t);break;case W.COL:break;default:Jl(e,t)}}function Jl(e,t){e.openElements.currentTagId===W.COLGROUP&&(e.openElements.pop(),e.insertionMode=Y.IN_TABLE,e._processToken(t))}function Yl(e,t){switch(t.tagID){case W.TR:e.openElements.clearBackToTableBodyContext(),e._insertElement(t,V.HTML),e.insertionMode=Y.IN_ROW;break;case W.TH:case W.TD:e.openElements.clearBackToTableBodyContext(),e._insertFakeElement(U.TR,W.TR),e.insertionMode=Y.IN_ROW,Zl(e,t);break;case W.CAPTION:case W.COL:case W.COLGROUP:case W.TBODY:case W.TFOOT:case W.THEAD:e.openElements.hasTableBodyContextInTableScope()&&(e.openElements.clearBackToTableBodyContext(),e.openElements.pop(),e.insertionMode=Y.IN_TABLE,Ll(e,t));break;default:Ll(e,t)}}function Xl(e,t){let n=t.tagID;switch(t.tagID){case W.TBODY:case W.TFOOT:case W.THEAD:e.openElements.hasInTableScope(n)&&(e.openElements.clearBackToTableBodyContext(),e.openElements.pop(),e.insertionMode=Y.IN_TABLE);break;case W.TABLE:e.openElements.hasTableBodyContextInTableScope()&&(e.openElements.clearBackToTableBodyContext(),e.openElements.pop(),e.insertionMode=Y.IN_TABLE,Rl(e,t));break;case W.BODY:case W.CAPTION:case W.COL:case W.COLGROUP:case W.HTML:case W.TD:case W.TH:case W.TR:break;default:Rl(e,t)}}function Zl(e,t){switch(t.tagID){case W.TH:case W.TD:e.openElements.clearBackToTableRowContext(),e._insertElement(t,V.HTML),e.insertionMode=Y.IN_CELL,e.activeFormattingElements.insertMarker();break;case W.CAPTION:case W.COL:case W.COLGROUP:case W.TBODY:case W.TFOOT:case W.THEAD:case W.TR:e.openElements.hasInTableScope(W.TR)&&(e.openElements.clearBackToTableRowContext(),e.openElements.pop(),e.insertionMode=Y.IN_TABLE_BODY,Yl(e,t));break;default:Ll(e,t)}}function Ql(e,t){switch(t.tagID){case W.TR:e.openElements.hasInTableScope(W.TR)&&(e.openElements.clearBackToTableRowContext(),e.openElements.pop(),e.insertionMode=Y.IN_TABLE_BODY);break;case W.TABLE:e.openElements.hasInTableScope(W.TR)&&(e.openElements.clearBackToTableRowContext(),e.openElements.pop(),e.insertionMode=Y.IN_TABLE_BODY,Xl(e,t));break;case W.TBODY:case W.TFOOT:case W.THEAD:(e.openElements.hasInTableScope(t.tagID)||e.openElements.hasInTableScope(W.TR))&&(e.openElements.clearBackToTableRowContext(),e.openElements.pop(),e.insertionMode=Y.IN_TABLE_BODY,Xl(e,t));break;case W.BODY:case W.CAPTION:case W.COL:case W.COLGROUP:case W.HTML:case W.TD:case W.TH:break;default:Rl(e,t)}}function $l(e,t){let n=t.tagID;Ul.has(n)?(e.openElements.hasInTableScope(W.TD)||e.openElements.hasInTableScope(W.TH))&&(e._closeTableCell(),Zl(e,t)):Z(e,t)}function eu(e,t){let n=t.tagID;switch(n){case W.TD:case W.TH:e.openElements.hasInTableScope(n)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(n),e.activeFormattingElements.clearToLastMarker(),e.insertionMode=Y.IN_ROW);break;case W.TABLE:case W.TBODY:case W.TFOOT:case W.THEAD:case W.TR:e.openElements.hasInTableScope(n)&&(e._closeTableCell(),Ql(e,t));break;case W.BODY:case W.CAPTION:case W.COL:case W.COLGROUP:case W.HTML:break;default:wl(e,t)}}function tu(e,t){switch(t.tagID){case W.HTML:Z(e,t);break;case W.OPTION:e.openElements.currentTagId===W.OPTION&&e.openElements.pop(),e._insertElement(t,V.HTML);break;case W.OPTGROUP:e.openElements.currentTagId===W.OPTION&&e.openElements.pop(),e.openElements.currentTagId===W.OPTGROUP&&e.openElements.pop(),e._insertElement(t,V.HTML);break;case W.HR:e.openElements.currentTagId===W.OPTION&&e.openElements.pop(),e.openElements.currentTagId===W.OPTGROUP&&e.openElements.pop(),e._appendElement(t,V.HTML),t.ackSelfClosing=!0;break;case W.INPUT:case W.KEYGEN:case W.TEXTAREA:case W.SELECT:e.openElements.hasInSelectScope(W.SELECT)&&(e.openElements.popUntilTagNamePopped(W.SELECT),e._resetInsertionMode(),t.tagID!==W.SELECT&&e._processStartTag(t));break;case W.SCRIPT:case W.TEMPLATE:X(e,t);break;default:}}function nu(e,t){switch(t.tagID){case W.OPTGROUP:e.openElements.stackTop>0&&e.openElements.currentTagId===W.OPTION&&e.openElements.tagIDs[e.openElements.stackTop-1]===W.OPTGROUP&&e.openElements.pop(),e.openElements.currentTagId===W.OPTGROUP&&e.openElements.pop();break;case W.OPTION:e.openElements.currentTagId===W.OPTION&&e.openElements.pop();break;case W.SELECT:e.openElements.hasInSelectScope(W.SELECT)&&(e.openElements.popUntilTagNamePopped(W.SELECT),e._resetInsertionMode());break;case W.TEMPLATE:wc(e,t);break;default:}}function ru(e,t){let n=t.tagID;n===W.CAPTION||n===W.TABLE||n===W.TBODY||n===W.TFOOT||n===W.THEAD||n===W.TR||n===W.TD||n===W.TH?(e.openElements.popUntilTagNamePopped(W.SELECT),e._resetInsertionMode(),e._processStartTag(t)):tu(e,t)}function iu(e,t){let n=t.tagID;n===W.CAPTION||n===W.TABLE||n===W.TBODY||n===W.TFOOT||n===W.THEAD||n===W.TR||n===W.TD||n===W.TH?e.openElements.hasInTableScope(n)&&(e.openElements.popUntilTagNamePopped(W.SELECT),e._resetInsertionMode(),e.onEndTag(t)):nu(e,t)}function au(e,t){switch(t.tagID){case W.BASE:case W.BASEFONT:case W.BGSOUND:case W.LINK:case W.META:case W.NOFRAMES:case W.SCRIPT:case W.STYLE:case W.TEMPLATE:case W.TITLE:X(e,t);break;case W.CAPTION:case W.COLGROUP:case W.TBODY:case W.TFOOT:case W.THEAD:e.tmplInsertionModeStack[0]=Y.IN_TABLE,e.insertionMode=Y.IN_TABLE,Ll(e,t);break;case W.COL:e.tmplInsertionModeStack[0]=Y.IN_COLUMN_GROUP,e.insertionMode=Y.IN_COLUMN_GROUP,Kl(e,t);break;case W.TR:e.tmplInsertionModeStack[0]=Y.IN_TABLE_BODY,e.insertionMode=Y.IN_TABLE_BODY,Yl(e,t);break;case W.TD:case W.TH:e.tmplInsertionModeStack[0]=Y.IN_ROW,e.insertionMode=Y.IN_ROW,Zl(e,t);break;default:e.tmplInsertionModeStack[0]=Y.IN_BODY,e.insertionMode=Y.IN_BODY,Z(e,t)}}function ou(e,t){t.tagID===W.TEMPLATE&&wc(e,t)}function su(e,t){e.openElements.tmplCount>0?(e.openElements.popUntilTagNamePopped(W.TEMPLATE),e.activeFormattingElements.clearToLastMarker(),e.tmplInsertionModeStack.shift(),e._resetInsertionMode(),e.onEof(t)):mc(e,t)}function cu(e,t){t.tagID===W.HTML?Z(e,t):uu(e,t)}function lu(e,t){if(t.tagID===W.HTML){if(e.fragmentContext||(e.insertionMode=Y.AFTER_AFTER_BODY),e.options.sourceCodeLocationInfo&&e.openElements.tagIDs[0]===W.HTML){e._setEndLocation(e.openElements.items[0],t);let n=e.openElements.items[1];n&&!e.treeAdapter.getNodeSourceCodeLocation(n)?.endTag&&e._setEndLocation(n,t)}}else uu(e,t)}function uu(e,t){e.insertionMode=Y.IN_BODY,Mc(e,t)}function du(e,t){switch(t.tagID){case W.HTML:Z(e,t);break;case W.FRAMESET:e._insertElement(t,V.HTML);break;case W.FRAME:e._appendElement(t,V.HTML),t.ackSelfClosing=!0;break;case W.NOFRAMES:X(e,t);break;default:}}function fu(e,t){t.tagID===W.FRAMESET&&!e.openElements.isRootHtmlElementCurrent()&&(e.openElements.pop(),!e.fragmentContext&&e.openElements.currentTagId!==W.FRAMESET&&(e.insertionMode=Y.AFTER_FRAMESET))}function pu(e,t){switch(t.tagID){case W.HTML:Z(e,t);break;case W.NOFRAMES:X(e,t);break;default:}}function mu(e,t){t.tagID===W.HTML&&(e.insertionMode=Y.AFTER_AFTER_FRAMESET)}function hu(e,t){t.tagID===W.HTML?Z(e,t):gu(e,t)}function gu(e,t){e.insertionMode=Y.IN_BODY,Mc(e,t)}function _u(e,t){switch(t.tagID){case W.HTML:Z(e,t);break;case W.NOFRAMES:X(e,t);break;default:}}function vu(e,t){t.chars=`�`,e._insertCharacters(t)}function yu(e,t){e._insertCharacters(t),e.framesetOk=!1}function bu(e){for(;e.treeAdapter.getNamespaceURI(e.openElements.current)!==V.HTML&&e.openElements.currentTagId!==void 0&&!e._isIntegrationPoint(e.openElements.currentTagId,e.openElements.current);)e.openElements.pop()}function xu(e,t){if(Ks(t))bu(e),e._startTagOutsideForeignContent(t);else{let n=e._getAdjustedCurrentElement(),r=e.treeAdapter.getNamespaceURI(n);r===V.MATHML?qs(t):r===V.SVG&&(Xs(t),Js(t)),Ys(t),t.selfClosing?e._appendElement(t,r):e._insertElement(t,r),t.ackSelfClosing=!0}}function Su(e,t){if(t.tagID===W.P||t.tagID===W.BR){bu(e),e._endTagOutsideForeignContent(t);return}for(let n=e.openElements.stackTop;n>0;n--){let r=e.openElements.items[n];if(e.treeAdapter.getNamespaceURI(r)===V.HTML){e._endTagOutsideForeignContent(t);break}let i=e.treeAdapter.getTagName(r);if(i.toLowerCase()===t.tagName){t.tagName=i,e.openElements.shortenToLength(n);break}}}String.prototype.codePointAt;function Cu(e,t){return function(n){let r,i=0,a=``;for(;r=e.exec(n);)i!==r.index&&(a+=n.substring(i,r.index)),a+=t.get(r[0].charCodeAt(0)),i=r.index+1;return a+n.substring(i)}}let wu=Cu(/["&\u00A0]/g,new Map([[34,`&quot;`],[38,`&amp;`],[160,`&nbsp;`]])),Tu=Cu(/[&<>\u00A0]/g,new Map([[38,`&amp;`],[60,`&lt;`],[62,`&gt;`],[160,`&nbsp;`]])),Eu=new Set([U.AREA,U.BASE,U.BASEFONT,U.BGSOUND,U.BR,U.COL,U.EMBED,U.FRAME,U.HR,U.IMG,U.INPUT,U.KEYGEN,U.LINK,U.META,U.PARAM,U.SOURCE,U.TRACK,U.WBR]);function Du(e,t){return t.treeAdapter.isElementNode(e)&&t.treeAdapter.getNamespaceURI(e)===V.HTML&&Eu.has(t.treeAdapter.getTagName(e))}let Ou={treeAdapter:js,scriptingEnabled:!0};function ku(e,t){return ju(e,{...Ou,...t})}function Au(e,t){let n=``,r=t.treeAdapter.isElementNode(e)&&t.treeAdapter.getTagName(e)===U.TEMPLATE&&t.treeAdapter.getNamespaceURI(e)===V.HTML?t.treeAdapter.getTemplateContent(e):e,i=t.treeAdapter.getChildNodes(r);if(i)for(let e of i)n+=ju(e,t);return n}function ju(e,t){return t.treeAdapter.isElementNode(e)?Mu(e,t):t.treeAdapter.isTextNode(e)?Pu(e,t):t.treeAdapter.isCommentNode(e)?Fu(e,t):t.treeAdapter.isDocumentTypeNode(e)?Iu(e,t):``}function Mu(e,t){let n=t.treeAdapter.getTagName(e);return`<${n}${Nu(e,t)}>${Du(e,t)?``:`${Au(e,t)}</${n}>`}`}function Nu(e,{treeAdapter:t}){let n=``;for(let r of t.getAttrList(e)){if(n+=` `,r.namespace)switch(r.namespace){case V.XML:n+=`xml:${r.name}`;break;case V.XMLNS:r.name!==`xmlns`&&(n+=`xmlns:`),n+=r.name;break;case V.XLINK:n+=`xlink:${r.name}`;break;default:n+=`${r.prefix}:${r.name}`}else n+=r.name;n+=`="${wu(r.value)}"`}return n}function Pu(e,t){let{treeAdapter:n}=t,r=n.getTextNodeContent(e),i=n.getParentNode(e),a=i&&n.isElementNode(i)&&n.getTagName(i);return a&&n.getNamespaceURI(i)===V.HTML&&os(a,t.scriptingEnabled)?r:Tu(r)}function Fu(e,{treeAdapter:t}){return`<!--${t.getCommentNodeContent(e)}-->`}function Iu(e,{treeAdapter:t}){return`<!DOCTYPE ${t.getDocumentTypeNodeName(e)}>`}function Lu(e,t){return rc.parse(e,t)}function Ru(e,t,n){typeof e==`string`&&(n=t,t=e,e=null);let r=rc.getFragmentParser(e,n);return r.tokenizer.write(t,!0),r.getFragment()}function zu(e){let t=e.includes(`"`)?`'`:`"`;return t+e+t}function Bu(e,t,n){let r=`!DOCTYPE `;return e&&(r+=e),t?r+=` PUBLIC ${zu(t)}`:n&&(r+=` SYSTEM`),n&&(r+=` ${zu(n)}`),r}let Vu={isCommentNode:Ze,isElementNode:_,isTextNode:v,createDocument(){let e=new Je([]);return e[`x-mode`]=H.NO_QUIRKS,e},createDocumentFragment(){return new Je([])},createElement(e,t,n){let r=Object.create(null),i=Object.create(null),a=Object.create(null);for(let e=0;e<n.length;e++){let t=n[e].name;r[t]=n[e].value,i[t]=n[e].namespace,a[t]=n[e].prefix}let o=new Ye(e,r,[]);return o.namespace=t,o[`x-attribsNamespace`]=i,o[`x-attribsPrefix`]=a,o},createCommentNode(e){return new We(e)},createTextNode(e){return new Ue(e)},appendChild(e,t){let n=e.children[e.children.length-1];n&&(n.next=t,t.prev=n),e.children.push(t),t.parent=e},insertBefore(e,t,n){let r=e.children.indexOf(n),{prev:i}=n;i&&(i.next=t,t.prev=i),n.prev=t,t.next=n,e.children.splice(r,0,t),t.parent=e},setTemplateContent(e,t){Vu.appendChild(e,t)},getTemplateContent(e){return e.children[0]},setDocumentType(e,t,n,r){let i=Bu(t,n,r),a=e.children.find(e=>Qe(e)&&e.name===`!doctype`);a?a.data=i??null:(a=new Ge(`!doctype`,i),Vu.appendChild(e,a)),a[`x-name`]=t,a[`x-publicId`]=n,a[`x-systemId`]=r},setDocumentMode(e,t){e[`x-mode`]=t},getDocumentMode(e){return e[`x-mode`]},detachNode(e){if(e.parent){let t=e.parent.children.indexOf(e),{prev:n,next:r}=e;e.prev=null,e.next=null,n&&(n.next=r),r&&(r.prev=n),e.parent.children.splice(t,1),e.parent=null}},insertText(e,t){let n=e.children[e.children.length-1];n&&v(n)?n.data+=t:Vu.appendChild(e,Vu.createTextNode(t))},insertTextBefore(e,t,n){let r=e.children[e.children.indexOf(n)-1];r&&v(r)?r.data+=t:Vu.insertBefore(e,Vu.createTextNode(t),n)},adoptAttributes(e,t){for(let n=0;n<t.length;n++){let r=t[n].name;e.attribs[r]===void 0&&(e.attribs[r]=t[n].value,e[`x-attribsNamespace`][r]=t[n].namespace,e[`x-attribsPrefix`][r]=t[n].prefix)}},getFirstChild(e){return e.children[0]},getChildNodes(e){return e.children},getParentNode(e){return e.parent},getAttrList(e){return e.attributes},getTagName(e){return e.name},getNamespaceURI(e){return e.namespace},getTextNodeContent(e){return e.data},getCommentNodeContent(e){return e.data},getDocumentTypeNodeName(e){return e[`x-name`]??``},getDocumentTypeNodePublicId(e){return e[`x-publicId`]??``},getDocumentTypeNodeSystemId(e){return e[`x-systemId`]??``},isDocumentTypeNode(e){return Qe(e)&&e.name===`!doctype`},setNodeSourceCodeLocation(e,t){t&&(e.startIndex=t.startOffset,e.endIndex=t.endOffset),e.sourceCodeLocation=t},getNodeSourceCodeLocation(e){return e.sourceCodeLocation},updateNodeSourceCodeLocation(e,t){t.endOffset!=null&&(e.endIndex=t.endOffset),e.sourceCodeLocation={...e.sourceCodeLocation,...t}}};function Hu(e,t,n,r){return t.treeAdapter??(t.treeAdapter=Vu),t.scriptingEnabled!==!1&&(t.scriptingEnabled=!0),n?Lu(e,t):Ru(r,e,t)}let Uu={treeAdapter:Vu};function Wu(e){let t=`length`in e?e:[e];for(let e=0;e<t.length;e+=1){let n=t[e];$e(n)&&Array.prototype.splice.call(t,e,1,...n.children)}let n=``;for(let e=0;e<t.length;e+=1){let r=t[e];n+=ku(r,Uu)}return n}let Gu=No(Wa((e,t,n,r)=>t._useHtmlParser2?fr(e,t):Hu(e,t,n,r)),(e,t)=>t._useHtmlParser2?_t(e,t):Wu(e)),Q=`https://ranobes.net`,Ku={FEATURED:`featured`,LATEST:`latest`,MOST_VIEWED:`most-viewed`,MOST_RATED:`most-rated`,COMPLETED:`completed`},qu=[{id:Ku.FEATURED,title:`Featured`,type:Ae.featured},{id:Ku.LATEST,title:`Latest Updates`,type:Ae.chapterUpdates},{id:Ku.MOST_VIEWED,title:`Most Viewed Novels`,type:Ae.prominentCarousel},{id:Ku.MOST_RATED,title:`Most Rated Novels`,type:Ae.prominentCarousel},{id:Ku.COMPLETED,title:`Completed`,type:Ae.prominentCarousel}],Ju=[{id:`default`,label:`Default`},{id:`rating`,label:`Rating`,sort:`rating`,order:`desc`},{id:`title_asc`,label:`Title (ASC)`,sort:`title`,order:`asc`},{id:`date_desc`,label:`New Novels (DESC)`,sort:`date`,order:`desc`},{id:`date_asc`,label:`Old Novels (ASC)`,sort:`date`,order:`asc`},{id:`comments_desc`,label:`Comments: Most to least`,sort:`comm_num`,order:`desc`},{id:`comments_asc`,label:`Comments: Least to most`,sort:`comm_num`,order:`asc`},{id:`views_desc`,label:`Views: Most to least`,sort:`news_read`,order:`desc`},{id:`views_asc`,label:`Views: Least to most`,sort:`news_read`,order:`asc`},{id:`chapters_desc`,label:`Chapters: Most to least`,sort:`d.chap-num`,order:`desc`},{id:`chapters_asc`,label:`Chapters: Least to most`,sort:`d.chap-num`,order:`asc`},{id:`year_desc`,label:`Year: Newest to oldest`,sort:`d.year`,order:`desc`},{id:`year_asc`,label:`Year: Oldest to newest`,sort:`d.year`,order:`asc`},{id:`modified_desc`,label:`Recently Modified`,sort:`editdate`,order:`desc`}],Yu=[`Chinese`,`Korean`,`English`,`Japanese`].map(e=>({id:e,title:e})),Xu=[{id:`any`,title:`Any`},{id:`Active`,title:`Active`},{id:`Completed`,title:`Completed`},{id:`Unknown`,title:`Unknown`},{id:`Break`,title:`Break`}],Zu=[{id:`any`,title:`Any`},{id:`Ongoing`,title:`Ongoing`},{id:`Completed`,title:`Completed`},{id:`Hiatus`,title:`Hiatus`},{id:`Dropped`,title:`Dropped`}],Qu=/^https?:\/\/(?:www\.)?ranobes\.[a-z.]+/i,$u=e=>encodeURIComponent(e).replace(/[!'()*~]/g,e=>`%${e.charCodeAt(0).toString(16).toUpperCase()}`),ed=e=>{try{return decodeURIComponent(e)}catch{return e}},td=(e,t,n)=>{let r=[],i=(e,t)=>{t&&r.push(`${e}=${encodeURIComponent(t).replace(/%20/g,`+`)}`)},a=(e,t)=>Object.entries(e??{}).filter(([,e])=>e===t).map(([e])=>ed(e)).join(`,`);i(`l.title`,e.trim()),i(`n.genre`,a(t?.genres,`included`)),i(`v.genre`,a(t?.genres,`excluded`)),i(`n.events`,a(t?.events,`included`)),i(`v.events`,a(t?.events,`excluded`)),i(`b.languages`,a(t?.languages,`included`)),i(`v.languages`,a(t?.languages,`excluded`)),i(`f.year`,t?.yearFrom),i(`t.year`,t?.yearTo);let{starsFrom:o,starsTo:s}=t??{};(o!==void 0||s!==void 0)&&i(`r.prate`,`${Number((o??1).toFixed(1))};${Number((s??5).toFixed(1))}`),i(`status-trs`,t?.translationStatus),i(`status-end`,t?.originalStatus),i(`f.chap-num`,t?.chaptersFrom),i(`t.chap-num`,t?.chaptersTo),i(`f.pvotenum`,t?.ratingsFrom),i(`t.pvotenum`,t?.ratingsTo);for(let[e,n,r,o]of[[`n.authors`,`v.authors`,t?.authors,t?.excludedAuthors],[`n.translater`,`v.translater`,t?.translators,t?.excludedTranslators],[`n.l.tags`,`!m.tags`,t?.publishers,t?.excludedPublishers]])typeof r==`object`?(i(e,a(r,`included`)),i(n,a(r,`excluded`))):(i(e,r),i(n,o));t?.onlyTranslated&&i(`g.translater`,`1`),t?.mtlFiles&&i(`g.mtl_files`,`1`),t?.aiTranslated&&i(`b.mtl-ai-translator`,`DeepSeek,LLaMA 4,Gemini Flash,Mistral`);let c=Ju.find(({id:e})=>e===n?.id);return i(`sort`,c&&`sort`in c?c.sort:void 0),i(`order`,c&&`order`in c?c.order:void 0),r.length?`/f/${r.join(`/`)}/`:void 0},nd=new De({storage:`stateManager`}),rd=0,id=()=>{rd=0},ad=`Complete the pending Ranobes verification, then retry. You can also open the site in source settings.`,od=()=>{if(Date.now()<rd)throw Error(ad)},sd=e=>{if(!/\b(?:iPhone|iPad|iPod)\b/.test(e)||/\bSafari\//.test(e))return e;let t=/\bOS (\d+)[_.](\d+)/.exec(e),n=t?`${t[1]}.${t[2]}`:`18.0`,r=/\bVersion\//.test(e)?e:e.replace(/\sMobile\//,` Version/${n} Mobile/`);return/\bSafari\//.test(r)?r:`${r} Safari/604.1`},cd,ld=()=>cd??(cd=Application.getDefaultUserAgent().then(sd)),ud=e=>{let t=e=>`${e.name}:${e.domain.replace(/^(?:www)?\.?/i,``).toLowerCase()}:${e.path?.startsWith(`/`)?e.path:`/${e.path??``}`}`,n=new Set(e.map(t));nd.cookies=nd.cookies.filter(e=>!n.has(t(e)));for(let t of e)(!t.expires||t.expires.getTime()>Date.now())&&nd.setCookie(t);id()},dd=(e,t)=>{let n=Object.keys(e.headers??{}).find(e=>e.toLowerCase()===t.toLowerCase());return n?e.headers?.[n]??``:``};var fd=class extends _e{async interceptRequest(e){return Qu.test(e.url)&&od(),this.withHeaders(e)}async withHeaders(e){let t=e.url.match(Qu)?.[0]??`https://ranobes.net`;return{...e,headers:{accept:`text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8`,"accept-language":`en-US,en;q=0.9`,...e.headers,referer:`${t}/`,"user-agent":await ld()}}}async interceptResponse(e,t,n){if(dd(t,`cf-mitigated`).toLowerCase()===`challenge`||(t.status===403||t.status===503)&&/<div\b[^>]*\bid=["']vb-captcha-shell["']/i.test(Application.arrayBufferToUTF8String(n))){od(),rd=Date.now()+6e4;let n=(t.url||e.url).match(Qu)?.[0]??`https://ranobes.net`;throw new Ce(await this.withHeaders({url:`${n}/`,method:`GET`}),`Ranobes needs browser verification. Complete the check and retry.`)}return n}};let pd=(e,t,n)=>{if(e.status<200||e.status>=300)throw Error(`Ranobes request failed with status ${e.status}: ${n}`);let r=Application.arrayBufferToUTF8String(t);if(!r.trim())throw Error(`Ranobes returned an empty response: ${n}`);return r},md=new Map,hd=async e=>{od();let t=`GET:${e}`,n=md.get(t);if(n)try{return await n}catch(e){throw e instanceof Ce?Error(ad):e}let r=(async()=>{let[t,n]=await Application.scheduleRequest({url:e,method:`GET`});return pd(t,n,e)})();md.set(t,r);try{return await r}finally{md.get(t)===r&&md.delete(t)}},gd=async e=>hd(e.replace(Qu,Q)),_d=(e,t=1)=>gd(`${Q}${e}${t>1?`page/${t}/`:``}`),vd=(e,t=1)=>gd(`${Q}/chapters/${e}/${t>1?`page/${t}/`:``}`);var yd=class extends ge{constructor(e,t){super(),this.taxonomy=t,m(this,`searchMetadata`,void 0),this.searchMetadata={...e.metadata}}getSearchQueryMetadata(){return this.searchMetadata}setMetadata(e,t){t===void 0?delete this.searchMetadata[e]:this.searchMetadata[e]=t}getSections(){return[h({id:`genres`,footer:`Tap once to include, twice to exclude, and a third time to clear.`},[ue(`genres`,{title:`Genres`,layout:`flow`,value:this.searchMetadata.genres??{},items:this.taxonomy.genres,allowExclusion:!0,allowEmptySelection:!0,onValueChange:Application.Selector(this,`handleGenresChange`)})]),h({id:`events`,footer:`Tap once to include, twice to exclude, and a third time to clear.`},[ue(`events`,{title:`Tags`,layout:`list`,value:this.searchMetadata.events??{},items:this.taxonomy.events,allowExclusion:!0,allowEmptySelection:!0,onValueChange:Application.Selector(this,`handleEventsChange`)})]),h(`years`,[oe(`year_from`,{title:`Year of Release From`,value:this.searchMetadata.yearFrom??``,onValueChange:Application.Selector(this,`handleYearFromChange`)}),oe(`year_to`,{title:`Year of Release Up To`,value:this.searchMetadata.yearTo??``,onValueChange:Application.Selector(this,`handleYearToChange`)})]),h({id:`languages`,footer:`Tap once to include, twice to exclude, and a third time to clear.`},[ue(`languages`,{title:`Languages`,layout:`flow`,value:this.searchMetadata.languages??{},items:Yu,allowExclusion:!0,allowEmptySelection:!0,onValueChange:Application.Selector(this,`handleLanguagesChange`)})]),h(`statuses`,[le(`translation_status`,{title:`Translate Status`,layout:`list`,value:[this.searchMetadata.translationStatus??`any`],items:Xu,minItemCount:1,maxItemCount:1,onValueChange:Application.Selector(this,`handleTranslationStatusChange`)}),le(`original_status`,{title:`Status in COO`,layout:`list`,value:[this.searchMetadata.originalStatus??`any`],items:Zu,minItemCount:1,maxItemCount:1,onValueChange:Application.Selector(this,`handleOriginalStatusChange`)})]),h(`chapter_count`,[oe(`chapters_from`,{title:`Minimum Chapters`,value:this.searchMetadata.chaptersFrom??``,onValueChange:Application.Selector(this,`handleChaptersFromChange`)}),oe(`chapters_to`,{title:`Maximum Chapters`,value:this.searchMetadata.chaptersTo??``,onValueChange:Application.Selector(this,`handleChaptersToChange`)})]),h(`rating_count`,[oe(`ratings_from`,{title:`Minimum Votes`,value:this.searchMetadata.ratingsFrom??``,onValueChange:Application.Selector(this,`handleRatingsFromChange`)}),oe(`ratings_to`,{title:`Maximum Votes`,value:this.searchMetadata.ratingsTo??``,onValueChange:Application.Selector(this,`handleRatingsToChange`)})]),h({id:`stars`,footer:`Ranobes filters by star score separately from vote count.`},[se(`stars_from`,{title:`Minimum Stars`,value:this.searchMetadata.starsFrom??1,minValue:1,maxValue:5,stepValue:.1,loopOver:!1,onValueChange:Application.Selector(this,`handleStarsFromChange`)}),se(`stars_to`,{title:`Maximum Stars`,value:this.searchMetadata.starsTo??5,minValue:1,maxValue:5,stepValue:.1,loopOver:!1,onValueChange:Application.Selector(this,`handleStarsToChange`)})]),this.peopleSection(`authors`,`Authors`,this.taxonomy.authors,this.searchMetadata.authors,this.searchMetadata.excludedAuthors,Application.Selector(this,`handleAuthorsSelection`)),this.peopleSection(`translators`,`Translators`,this.taxonomy.translators,this.searchMetadata.translators,this.searchMetadata.excludedTranslators,Application.Selector(this,`handleTranslatorsSelection`)),this.peopleSection(`publishers`,`Publishers`,this.taxonomy.publishers,this.searchMetadata.publishers,this.searchMetadata.excludedPublishers,Application.Selector(this,`handlePublishersSelection`)),h(`translation_types`,[ce(`only_translated`,{title:`Only TL`,value:this.searchMetadata.onlyTranslated??!1,onValueChange:Application.Selector(this,`handleOnlyTranslatedChange`)}),ce(`mtl_files`,{title:`MTL Files`,value:this.searchMetadata.mtlFiles??!1,onValueChange:Application.Selector(this,`handleMtlFilesChange`)}),ce(`ai_translated`,{title:`AI-Based MTL`,value:this.searchMetadata.aiTranslated??!1,onValueChange:Application.Selector(this,`handleAiTranslatedChange`)})]),h(`reset`,[de(`reset_filters`,{title:`Reset Filters`,onSelect:Application.Selector(this,`handleResetFilters`)})])]}peopleSection(e,t,n,r,i,a){let o=typeof r==`object`?r:{},s=new Map(n.map(e=>[e.id,e]));if(typeof r!=`object`)for(let[e,t]of[[r,`included`],[i,`excluded`]])for(let r of(e??``).split(`,`).map(e=>e.trim()).filter(Boolean)){let e=n.find(e=>e.title===r)?.id??$u(r);o[e]=t,s.has(e)||s.set(e,{id:e,title:r})}return h({id:e,footer:`Tap once to include, twice to exclude, and a third time to clear.`},[ue(e,{title:t,layout:`list`,items:[...s.values()],value:o,allowExclusion:!0,allowEmptySelection:!0,onValueChange:a})])}async handleResetFilters(){this.searchMetadata={},this.reloadForm()}async handleAuthorsSelection(e){this.setMetadata(`authors`,e),delete this.searchMetadata.excludedAuthors}async handleTranslatorsSelection(e){this.setMetadata(`translators`,e),delete this.searchMetadata.excludedTranslators}async handlePublishersSelection(e){this.setMetadata(`publishers`,e),delete this.searchMetadata.excludedPublishers}async triStateChange(e,t){this.setMetadata(e,Object.keys(t).length?t:void 0)}async statusChange(e,t){this.setMetadata(e,t[0]&&t[0]!==`any`?t[0]:void 0)}async digitOnlyChange(e,t){this.setMetadata(e,t.replace(/\D/g,``)||void 0)}async booleanChange(e,t){this.setMetadata(e,t||void 0)}async handleGenresChange(e){return this.triStateChange(`genres`,e)}async handleEventsChange(e){return this.triStateChange(`events`,e)}async handleLanguagesChange(e){return this.triStateChange(`languages`,e)}async handleTranslationStatusChange(e){return this.statusChange(`translationStatus`,e)}async handleOriginalStatusChange(e){return this.statusChange(`originalStatus`,e)}async handleYearFromChange(e){return this.digitOnlyChange(`yearFrom`,e)}async handleYearToChange(e){return this.digitOnlyChange(`yearTo`,e)}async handleChaptersFromChange(e){return this.digitOnlyChange(`chaptersFrom`,e)}async handleChaptersToChange(e){return this.digitOnlyChange(`chaptersTo`,e)}async handleRatingsFromChange(e){return this.digitOnlyChange(`ratingsFrom`,e)}async handleRatingsToChange(e){return this.digitOnlyChange(`ratingsTo`,e)}async handleStarsFromChange(e){this.setMetadata(`starsFrom`,e>1?e:void 0)}async handleStarsToChange(e){this.setMetadata(`starsTo`,e<5?e:void 0)}async handleOnlyTranslatedChange(e){return this.booleanChange(`onlyTranslated`,e)}async handleMtlFilesChange(e){return this.booleanChange(`mtlFiles`,e)}async handleAiTranslatedChange(e){return this.booleanChange(`aiTranslated`,e)}},bd=class extends ee{constructor(e,t){super(),this.cookieStorage=e,this.userAgent=t}getSections(){return[h({id:`protection`,footer:`If browsing fails with a protection error, open the site and complete any check it shows — the cleared session carries over. If requests stall or time out, reset the stored session first, then open the site again.`},[fe(`open_site`,{title:`Open ranobes.net`,request:{url:`${Q}/`,method:`GET`,headers:{referer:`${Q}/`,"user-agent":this.userAgent}},onComplete:Application.Selector(this,`handleWebViewComplete`),onCancel:Application.Selector(this,`handleWebViewCancel`)}),de(`reset_session`,{title:`Reset stored session`,onSelect:Application.Selector(this,`handleResetSession`)})])]}async handleWebViewComplete(e){ud(e)}async handleWebViewCancel(){}async handleResetSession(){this.cookieStorage.cookies=[],id()}};let xd=e=>{let t=e.trim();return t?/^https?:\/\//i.test(t)?t:t.startsWith(`//`)?`https:${t}`:`${Q}${t.startsWith(`/`)?``:`/`}${t}`:``},$=e=>Application.decodeHTMLEntities(e.replace(/\s+/g,` `).trim()),Sd=e=>{let t=e.replace(/[^0-9]/g,``);return t?Number(t):void 0},Cd=e=>{let t=[e.attr(`data-src`),e.attr(`data-original`),e.attr(`data-lazy-src`),e.attr(`src`)].find(e=>e?.trim()&&!e.includes(`data:image`));if(t)return xd(t);let n=e.attr(`style`)?.match(/url\(['"]?([^)'"\s]+)['"]?\)/i)?.[1];return n?xd(n):``},wd=e=>{let t=parseFloat(e.find(`.r-date .rate-drop strong`).first().text());return{rating:Number.isFinite(t)?t:void 0,ratingCount:Sd(e.find(`[id^='vote-num-id-'], .rank-story-data-info`).first().text())}},Td=e=>{for(let t of e.find(`.meta_author`).toArray()){let e=(t.type===`tag`?t.attribs.title??``:``).match(/views:\s*([\d\s]+)/i)?.[1];if(e)return Sd(e)}let t=e.find(`.rank-story-data`).first();return t.find(`.fa-eye`).length?Sd(t.find(`.rank-story-data-val`).first().text()):void 0},Ed=(e,t,n)=>t.find(n).toArray().map(t=>$(e(t).text())).filter(Boolean),Dd=e=>{let t=e.toLowerCase().trim();if(!t)return;if(t.includes(`less than a minute`)||t===`just now`)return new Date;let n=Number(t.match(/\d+/)?.[0]??0),r=[[`minute`,6e4],[`hour`,36e5],[`day`,864e5],[`week`,6048e5],[`month`,26298e5],[`year`,315576e5]].find(([e])=>t.includes(String(e)))?.[1];return typeof r==`number`?new Date(Date.now()-n*r):Yd(e)},Od=e=>{let t=xd(e),n=t.replace(/^https?:\/\/[^/]+/i,``).match(/^\/([^/]+)-(\d+)\/\d+\.html$/i);return n?`${Q}/novels/${n[2]}-${n[1].replace(/-\d+$/,``)}.html`:t},kd=e=>{let t=e.match(/\/novels\/(\d+)-/i);if(!t)throw Error(`Ranobes: could not identify novel ${e}`);return t[1]},Ad=e=>{let t=JSON.parse(e),n=e=>{let n=typeof t==`object`&&t?Reflect.get(t,e):void 0;if(!Array.isArray(n)||!n.every(e=>typeof e==`string`&&e.trim().length>0))throw Error(`Ranobes: invalid filter options for ${e}.`);return[...new Set(n)].map(e=>({id:$u(e),title:e}))};return{genres:n(`genre`),events:n(`events`),authors:n(`authors`),translators:n(`translater`),publishers:n(`tags`)}},jd=e=>{let t=e.map(e=>e.toLowerCase());return[`adult`,`hentai`,`smut`,`yaoi`].some(e=>t.includes(e))?ke.ADULT:[`ecchi`,`mature`].some(e=>t.includes(e))?ke.MATURE:ke.EVERYONE},Md=e=>e.toLocaleString(`en-US`),Nd=e=>({type:`featuredCarouselItem`,mangaId:e.mangaId,title:e.title,imageUrl:e.imageUrl,summary:e.description,infoItems:e.rating!==void 0&&e.views!==void 0?[{symbol:`star.fill`,text:`${e.rating.toFixed(1)}${e.ratingCount?` (${e.ratingCount})`:``}`},{symbol:`eye.fill`,text:Md(e.views)}]:e.rating===void 0?e.views===void 0?void 0:[{symbol:`eye.fill`,text:Md(e.views)}]:[{symbol:`star.fill`,text:`${e.rating.toFixed(1)}${e.ratingCount?` (${e.ratingCount})`:``}`}],contentRating:jd(e.genres??[])}),Pd=e=>{if(e.chapterId)return{type:`chapterUpdatesCarouselItem`,mangaId:e.mangaId,chapterId:e.chapterId,title:e.title,imageUrl:e.imageUrl,subtitle:e.chapterTitle||void 0,publishDate:e.publishDate}},Fd=(e,t,n)=>({type:`prominentCarouselItem`,mangaId:e.mangaId,title:e.title,imageUrl:e.imageUrl,subtitle:n?`#${t} • Rating ${e.rating?.toFixed(1)??`unavailable`}${e.ratingCount?` (${e.ratingCount})`:``}`:`#${t} • ${Md(e.views??0)} views`,contentRating:jd(e.genres??[])}),Id=e=>({type:`prominentCarouselItem`,mangaId:e.mangaId,title:e.title,imageUrl:e.imageUrl,subtitle:e.views===void 0?e.rating===void 0?void 0:`Rating ${e.rating.toFixed(1)}`:`${Md(e.views)} views`,contentRating:jd(e.genres??[])}),Ld=e=>({mangaId:e.mangaId,title:e.title,imageUrl:e.imageUrl,subtitle:e.rating===void 0?void 0:`Rating ${e.rating.toFixed(1)}`,contentRating:jd(e.genres??[])}),Rd=(e,t,n)=>{let r=t.find(`h2.title a`).first(),i=xd(r.attr(`href`)??``),a=$(r.text()),o=t.find(n?`figure.fit-cover img`:`figure.cover`).first(),s=Cd(o)||Cd(o.find(`img`).first());if(!(!i||!a||!s))return{mangaId:i,title:a,imageUrl:s,description:$(t.find(n?`.moreless__short`:`.cont-in > div[style*='color']`).first().text()),...wd(t),views:Td(t),genres:Ed(e,t,n?`.rank-story-genre a`:`.r-rate .grey a`)}},zd=e=>{let t=xd(e.find(`a`).first().attr(`href`)??``),n=$(e.find(`h3.title`).text()),r=Cd(e.find(`i.image.cover`).first());if(!(!t||!n||!r))return{mangaId:Od(t),chapterId:t,chapterTitle:$(e.find(`.subtitle`).text()),title:n,imageUrl:r,publishDate:Dd(e.find(`em`).text())}},Bd=(e,t)=>{let n=[];if(t===`updates`){for(let t of e(`div.block.story_line.story_line-img`).toArray()){let r=zd(e(t));r&&n.push(r)}return n}let r=t===`rankings`,i=r?`article.rank-story`:`article.block.story.shortstory`;for(let t of e(i).toArray()){let i=Rd(e,e(t),r);i&&n.push(i)}return n},Vd=e=>e(`#news_top .story_line.story_line-img`).toArray().flatMap(t=>{let n=e(t),r=xd(n.find(`a`).first().attr(`href`)??``),i=$(n.find(`.title`).first().text()),a=Cd(n.find(`i.image.cover`).first());if(!r||!i||!a)return[];let o=$(n.find(`.meta`).text()),s=Number(o.match(/rating:\s*([\d.]+)/i)?.[1]);return[{mangaId:r,title:i,imageUrl:a,rating:Number.isFinite(s)?s:void 0,ratingCount:Sd(n.find(`[id^='vote-num-id-']`).first().text())}]}),Hd=e=>e(`.navigation .page_next a`).length===0,Ud=e=>{let t=e(`.r-desription .cont-text`).first().clone();return t.find(`a[href*="/genre"], a[href*="/tags/"], a[href*="/category/"]`).remove(),$((t.html()??``).replace(/<br\s*\/?>(\s*)/gi,`
`).replace(/<\/p>/gi,`

`).replace(/<[^>]+>/g,` `).replace(/\n\s+/g,`
`))},Wd=(e,t)=>{let n=$(e(`h1.title`).first().contents().filter((e,t)=>t.type===`text`).text());if(!n)throw Error(`Ranobes: no novel title found for ${t}`);let r=$(e(`h1.title .subtitle`).first().text()),i=t=>e(t).toArray().map(t=>$(e(t).text())).filter(Boolean),a=i(`#mc-fs-genre .links a, .r-desription .grey a[href*='/tags/genre/']`),o=i(`#mc-fs-keyw .links a`).slice(0,10),s=e(`.r-fullstory-spec li`),c=t=>s.filter((n,r)=>e(r).text().toLowerCase().includes(t)),l=c(`authors:`).find(`a`).toArray().map(t=>$(e(t).text())).filter(Boolean),u=$(c(`language:`).find(`a`).first().text()),d=$(c(`status in coo`).find(`a`).first().text()),f=parseFloat(e(`#mc-fs-rate .rate-stat-num .bold`).first().text()),p=e(`.r-fullstory-poster figure.cover`).first(),m=Sd(e(`.r-fullstory-spec li[title^='Unique views'] .grey`).first().text()),ee=e=>e.map(e=>({id:$u(e),title:e})),te=[];return a.length&&te.push({id:`genres`,title:`Genres`,tags:ee(a)}),o.length&&te.push({id:`tags`,title:`Tags`,tags:ee(o)}),{mangaId:t,mangaInfo:{primaryTitle:n,secondaryTitles:r?[r]:[],thumbnailUrl:Cd(p)||Cd(p.find(`img`).first())||`https://condufunder.github.io/Condu-Extensions/RanobesReader/static/icon.png`,synopsis:Ud(e),author:l.length?l.join(`, `):void 0,status:d||void 0,contentRating:jd(a),contentType:`novel`,rating:Number.isFinite(f)?Math.min(1,Math.max(0,f/5)):void 0,tagGroups:te.length?te:void 0,additionalInfo:{...u?{Language:u}:{},...m===void 0?{}:{Views:String(m)}},shareUrl:t}}},Gd=e=>typeof e==`object`&&!!e&&`link`in e&&typeof e.link==`string`&&e.link.trim().length>0&&`title`in e&&typeof e.title==`string`,Kd=(e,t,n)=>{if(e==null)return;let r=typeof e==`string`&&/^\d+$/.test(e)?Number(e):e;if(typeof r!=`number`||!Number.isSafeInteger(r)||r<n)throw Error(`Ranobes: invalid chapter pagination field ${t}.`);return r},qd=e=>{let t=e(`script`).toArray().map(t=>/window\.__DATA__\s*=\s*(\{[\s\S]*\})/.exec(e(t).text())?.[1]).find(Boolean);if(!t)throw Error(`Ranobes: chapter data was not found.`);let n;try{n=JSON.parse(t)}catch{throw Error(`Ranobes: could not parse the chapter list.`)}if(!n||typeof n!=`object`||!(`chapters`in n)||!Array.isArray(n.chapters)||!n.chapters.length||!n.chapters.every(Gd))throw Error(`Ranobes: invalid or empty chapter-list page.`);return{chapters:n.chapters,pages_count:Kd(`pages_count`in n?n.pages_count:void 0,`pages_count`,1),count_all:Kd(`count_all`in n?n.count_all:void 0,`count_all`,0),cstart:Kd(`cstart`in n?n.cstart:void 0,`cstart`,1),limit:Kd(`limit`in n?n.limit:void 0,`limit`,1)}},Jd=(e,t)=>e.count_all===t.count_all&&e.pages_count===t.pages_count&&e.limit===t.limit&&e.chapters.length===t.chapters.length&&e.chapters.every((e,n)=>e.link===t.chapters[n].link),Yd=e=>{let t=e.trim();if(!t)return;let n=/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(t),r=/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(t),i;if(n)i=new Date(Date.UTC(+n[1],n[2]-1,+n[3],+(n[4]??0),+(n[5]??0),+(n[6]??0)));else if(r){let e=+r[3]<100?+r[3]+2e3:+r[3];i=new Date(Date.UTC(e,r[2]-1,+r[1],+(r[4]??0),+(r[5]??0),+(r[6]??0)))}else i=new Date(t);if(!(!i||Number.isNaN(i.getTime())))return i},Xd=e=>{let t=$(e),n=/^chapter\s+(\d+(?:\.\d+)?)\s*(?:[:.\-–—]\s*)?(.*)$/i.exec(t);if(!n)return{title:t};let r=$(n[2]);return{chapNum:Number(n[1]),title:r||void 0}},Zd=(e,t)=>{let n=new Set,r=e.flatMap(e=>e.chapters).filter(e=>{let t=xd(e.link);return n.has(t)?!1:(n.add(t),!0)});if(!r.length)throw Error(`Ranobes: no chapters found for ${t.mangaId}`);let i=r.length;return r.map((e,n)=>{let r=Xd(e.title);return{chapterId:xd(e.link),sourceManga:t,langCode:`en`,chapNum:r.chapNum??i-n,...r.title?{title:r.title}:{},volume:0,sortingIndex:i-n,publishDate:typeof e.date==`string`?Yd(e.date):void 0}})},Qd=e=>`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>${Gu(e,null,!1).html({xml:!0}).replace(/\s+epub:[\w-]+=(["'])(.*?)\1/gi,``).replace(/\s+xmlns:[\w-]+=(["'])(.*?)\1/gi,``).replace(/\s+on[\w-]+=(["'])(.*?)\1/gi,``).replace(/<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)(\s[^>]*?)?>/gi,(e,t,n=``)=>e.endsWith(`/>`)?e:`<${t}${n} />`)}</body></html>`,$d=(e,t)=>{let n=e(`#arrticle`).first();if(!n.length)throw Error(`Ranobes: no readable content found for ${t.chapterId}`);n.find(`script, .free-support, .free-support-top, .free-support-bottom, .pubadx`).remove(),n.find(`img`).each((t,n)=>{let r=e(n),i=Cd(r);i&&r.attr(`src`,i),r.removeAttr(`data-src`),r.removeAttr(`data-original`),r.removeAttr(`data-lazy-src`),r.removeAttr(`srcset`)});let r=n.html()?.trim();if(!r)throw Error(`Ranobes: empty chapter content for ${t.chapterId}`);return{type:`html`,id:t.chapterId,mangaId:t.sourceManga.mangaId,html:Qd(r)}};return e.Ranobes=new class{constructor(){m(this,`mainRateLimiter`,new Se(`ranobes-rate-limiter`,{numberOfRequests:1,bufferInterval:1,ignoreImages:!0})),m(this,`requestManager`,new fd(`ranobes-interceptor`)),m(this,`taxonomyPromise`,void 0),m(this,`interruptedChapterList`,void 0),m(this,`completedChapterList`,void 0)}async initialise(){this.mainRateLimiter.registerInterceptor(),nd.registerInterceptor(),this.requestManager.registerInterceptor()}async getSettingsForm(){return new bd(nd,await ld())}async cloudflareBypassCompleted(e,t,n){this.taxonomyPromise=void 0,ud(t)}async getDiscoverSections(){return qu}async getDiscoverSectionItems(e,t){let n=t?.page??1;switch(e.id){case Ku.FEATURED:return{items:Bd(Gu(await gd(`${Q}/`)),`stories`).map(Nd)};case Ku.LATEST:{let e=t===void 0,r=Gu(e?await gd(`${Q}/`):await _d(`/updates/`,n)),i=new Set(t?.collectedIds??[]);return{items:Bd(r,`updates`).filter(e=>!e.chapterId||i.has(e.chapterId)?!1:(i.add(e.chapterId),!0)).flatMap(e=>{let t=Pd(e);return t?[t]:[]}),metadata:e||!Hd(r)?{page:e?1:n+1,collectedIds:[...i]}:void 0}}case Ku.MOST_VIEWED:return this.getRankingItems(`/ranking/`,n,!1);case Ku.MOST_RATED:return{items:Vd(Gu(await gd(`${Q}/`))).map((e,t)=>Fd(e,t+1,!0))};case Ku.COMPLETED:{let e=Gu(await _d(`/tags/status-trs/Completed/`,n));return{items:Bd(e,`stories`).map(Id),metadata:Hd(e)?void 0:{page:n+1}}}default:return{items:[]}}}async getAdvancedSearchForm(e){return new yd(e,await(this.taxonomyPromise??(this.taxonomyPromise=this.getFilterTaxonomy().catch(e=>{throw this.taxonomyPromise=void 0,e}))))}async getSearchResults(e,t,n){let r=t?.page??1,i=Gu(await _d(td(e.title,e.metadata,n)??`/novels/`,r));return{items:Bd(i,`stories`).map(Ld),metadata:Hd(i)?void 0:{page:r+1}}}async getSortingOptions(){return Ju.map(({id:e,label:t})=>({id:e,label:t}))}async getMangaDetails(e){return Wd(Gu(await gd(e)),e)}async getChapters(e){let t=kd(e.mangaId),n=await this.fetchChapterPage(t,1),r=n.pages_count??(n.count_all&&n.limit?Math.ceil(n.count_all/n.limit):1),i=this.completedChapterList;if(i?.novelId===t&&i.expiresAt>Date.now()&&i.pages.length===r&&Jd(n,i.pages[0]))return Zd([n,...i.pages.slice(1)],e);(i?.novelId===t||i&&i.expiresAt<=Date.now())&&(this.completedChapterList=void 0);let a=[n],o=this.interruptedChapterList;if(o&&o.expiresAt<=Date.now())this.interruptedChapterList=void 0;else if(o?.novelId===t){let e=o.pages;if(e.length<=r&&Jd(n,e[0])){let r=await this.fetchChapterPage(t,e.length);Jd(r,e[e.length-1])&&(a=[n,...e.slice(1,-1),r])}this.interruptedChapterList===o&&(this.interruptedChapterList=void 0)}try{for(let e=a.length+1;e<=r;e++)a.push(await this.fetchChapterPage(t,e))}catch(e){throw a.length>1&&(this.interruptedChapterList={novelId:t,pages:a,expiresAt:Date.now()+10*6e4}),e}let s=Zd(a,e);if(n.count_all&&s.length<n.count_all)throw Error(`Ranobes: loaded ${s.length} of ${n.count_all} chapters for ${e.mangaId}`);return a.length>1&&(this.completedChapterList={novelId:t,pages:a,expiresAt:Date.now()+120*6e4}),s}async processTitlesForUpdates(e){let[t]=e.getQueuedItems();if(t)try{await vd(kd(t.mangaId),1)}catch(e){if(e instanceof Ce)throw e}}async getChapterDetails(e){return $d(Gu(await gd(e.chapterId)),e)}async getRankingItems(e,t,n){let r=Gu(await _d(e,t));return{items:Bd(r,`rankings`).map((e,r)=>Fd(e,r+(t-1)*20+1,n)),metadata:Hd(r)?void 0:{page:t+1}}}async getFilterTaxonomy(){return Ad(await gd(`${Q}/engine/mods/dle_filter/ajax.php?action=options`))}async fetchChapterPage(e,t){let n=qd(Gu(await vd(e,t)));if(n.cstart!==void 0&&n.cstart!==t)throw Error(`Ranobes returned chapter page ${n.cstart} instead of ${t}`);return n}},e.readerTools={load:Gu,details:Wd,fetchHtml:gd,searchPath:td,rating:jd},e})({});
source=(function(base,tools){
"use strict";
const REPOSITORY="https://condufunder.github.io/Condu-Extensions"
// SPDX-License-Identifier: GPL-3.0-only
// Paperback 0.9 uses synchronous form sections and a selector for each action.
// Use one JSON value per preference. Each extension has its own state namespace.
function stored(key, fallback) {
  try {
    const raw = Application.getState(namespace + key)
    return raw == null ? fallback : JSON.parse(raw) ?? fallback
  } catch { return fallback }
}
function save(key, value) {
  Application.setState(JSON.stringify(value), namespace + key)
}
function section(id, header, items, footer) {
  return { id, header, footer, items, type: 'listSection', allowAddition: false,
    allowDeletion: false, allowReorder: false }
}
function item(type, id, title, extra = {}) {
  return { id, title, type, isHidden: false, isDisabled: false, ...extra }
}
class SettingsPage {
  constructor(title, build) {
    this.title = title
    this.build = build
    this.requiresExplicitSubmission = false
  }
  getSections() { return this.build(this) }
  reloadForm() {
    if (this.__underlying_formId) Application.formDidChange(this.__underlying_formId)
  }
  selector(id, run) {
    const name = 'change_' + id
    this[name] = async value => { await run(value); this.reloadForm() }
    return Application.Selector(this, name)
  }
  toggle(id, title, value, run) {
    return item('toggleRow', id, title, { value, onValueChange: this.selector(id, run) })
  }
  input(id, title, value, run) {
    return item('inputRow', id, title, { value, onValueChange: this.selector(id, run) })
  }
  button(id, title, run) {
    return item('buttonRow', id, title, { onSelect: this.selector(id, run) })
  }
  link(id, title, build, value) {
    return item('navigationRow', id, title, { form: new SettingsPage(title, build), value })
  }
  choice(id, title, choices, read, write, footer) {
    return this.link(id, title, inner => [
      section(id + '_options', title, choices.map(([key, label], i) => {
        const row = id + '_option_' + i
        return item('labelRow', row, label, {
          isSelectable: true,
          value: read() === key ? { symbol: 'checkmark', style: 'success' } : undefined,
          onSelect: inner.selector(row, async () => { await write(key); this.reloadForm() })
        })
      }), footer)
    ], choices.find(([key]) => read() === key)?.[1])
  }
}

const FONT_DATA={"sans":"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","serif":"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"}

const zip=(function(){const modules=[function(module,exports,getModule){
// Top level file is just a mixin of submodules & constants
'use strict';

var assign    = getModule(1).assign;

var deflate   = getModule(2);
var inflate   = getModule(10);
var constants = getModule(14);

var pako = {};

assign(pako, deflate, inflate, constants);

module.exports = pako;

},
function(module,exports,getModule){
'use strict';


var TYPED_OK =  (typeof Uint8Array !== 'undefined') &&
                (typeof Uint16Array !== 'undefined') &&
                (typeof Int32Array !== 'undefined');

function _has(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

exports.assign = function (obj /*from1, from2, from3, ...*/) {
  var sources = Array.prototype.slice.call(arguments, 1);
  while (sources.length) {
    var source = sources.shift();
    if (!source) { continue; }

    if (typeof source !== 'object') {
      throw new TypeError(source + 'must be non-object');
    }

    for (var p in source) {
      if (_has(source, p)) {
        obj[p] = source[p];
      }
    }
  }

  return obj;
};


// reduce buffer size, avoiding mem copy
exports.shrinkBuf = function (buf, size) {
  if (buf.length === size) { return buf; }
  if (buf.subarray) { return buf.subarray(0, size); }
  buf.length = size;
  return buf;
};


var fnTyped = {
  arraySet: function (dest, src, src_offs, len, dest_offs) {
    if (src.subarray && dest.subarray) {
      dest.set(src.subarray(src_offs, src_offs + len), dest_offs);
      return;
    }
    // Fallback to ordinary array
    for (var i = 0; i < len; i++) {
      dest[dest_offs + i] = src[src_offs + i];
    }
  },
  // Join array of chunks to single array.
  flattenChunks: function (chunks) {
    var i, l, len, pos, chunk, result;

    // calculate data length
    len = 0;
    for (i = 0, l = chunks.length; i < l; i++) {
      len += chunks[i].length;
    }

    // join chunks
    result = new Uint8Array(len);
    pos = 0;
    for (i = 0, l = chunks.length; i < l; i++) {
      chunk = chunks[i];
      result.set(chunk, pos);
      pos += chunk.length;
    }

    return result;
  }
};

var fnUntyped = {
  arraySet: function (dest, src, src_offs, len, dest_offs) {
    for (var i = 0; i < len; i++) {
      dest[dest_offs + i] = src[src_offs + i];
    }
  },
  // Join array of chunks to single array.
  flattenChunks: function (chunks) {
    return [].concat.apply([], chunks);
  }
};


// Enable/Disable typed arrays use, for testing
//
exports.setTyped = function (on) {
  if (on) {
    exports.Buf8  = Uint8Array;
    exports.Buf16 = Uint16Array;
    exports.Buf32 = Int32Array;
    exports.assign(exports, fnTyped);
  } else {
    exports.Buf8  = Array;
    exports.Buf16 = Array;
    exports.Buf32 = Array;
    exports.assign(exports, fnUntyped);
  }
};

exports.setTyped(TYPED_OK);

},
function(module,exports,getModule){
'use strict';


var zlib_deflate = getModule(3);
var utils        = getModule(1);
var strings      = getModule(8);
var msg          = getModule(7);
var ZStream      = getModule(9);

var toString = Object.prototype.toString;

/* Public constants ==========================================================*/
/* ===========================================================================*/

var Z_NO_FLUSH      = 0;
var Z_FINISH        = 4;

var Z_OK            = 0;
var Z_STREAM_END    = 1;
var Z_SYNC_FLUSH    = 2;

var Z_DEFAULT_COMPRESSION = -1;

var Z_DEFAULT_STRATEGY    = 0;

var Z_DEFLATED  = 8;

/* ===========================================================================*/


/**
 * class Deflate
 *
 * Generic JS-style wrapper for zlib calls. If you don't need
 * streaming behaviour - use more simple functions: [[deflate]],
 * [[deflateRaw]] and [[gzip]].
 **/

/* internal
 * Deflate.chunks -> Array
 *
 * Chunks of output data, if [[Deflate#onData]] not overridden.
 **/

/**
 * Deflate.result -> Uint8Array|Array
 *
 * Compressed result, generated by default [[Deflate#onData]]
 * and [[Deflate#onEnd]] handlers. Filled after you push last chunk
 * (call [[Deflate#push]] with `Z_FINISH` / `true` param)  or if you
 * push a chunk with explicit flush (call [[Deflate#push]] with
 * `Z_SYNC_FLUSH` param).
 **/

/**
 * Deflate.err -> Number
 *
 * Error code after deflate finished. 0 (Z_OK) on success.
 * You will not need it in real life, because deflate errors
 * are possible only on wrong options or bad `onData` / `onEnd`
 * custom handlers.
 **/

/**
 * Deflate.msg -> String
 *
 * Error message, if [[Deflate.err]] != 0
 **/


/**
 * new Deflate(options)
 * - options (Object): zlib deflate options.
 *
 * Creates new deflator instance with specified params. Throws exception
 * on bad params. Supported options:
 *
 * - `level`
 * - `windowBits`
 * - `memLevel`
 * - `strategy`
 * - `dictionary`
 *
 * [http://zlib.net/manual.html#Advanced](http://zlib.net/manual.html#Advanced)
 * for more information on these.
 *
 * Additional options, for internal needs:
 *
 * - `chunkSize` - size of generated data chunks (16K by default)
 * - `raw` (Boolean) - do raw deflate
 * - `gzip` (Boolean) - create gzip wrapper
 * - `to` (String) - if equal to 'string', then result will be "binary string"
 *    (each char code [0..255])
 * - `header` (Object) - custom header for gzip
 *   - `text` (Boolean) - true if compressed data believed to be text
 *   - `time` (Number) - modification time, unix timestamp
 *   - `os` (Number) - operation system code
 *   - `extra` (Array) - array of bytes with extra data (max 65536)
 *   - `name` (String) - file name (binary string)
 *   - `comment` (String) - comment (binary string)
 *   - `hcrc` (Boolean) - true if header crc should be added
 *
 * ##### Example:
 *
 * ```javascript
 * var pako = require('pako')
 *   , chunk1 = Uint8Array([1,2,3,4,5,6,7,8,9])
 *   , chunk2 = Uint8Array([10,11,12,13,14,15,16,17,18,19]);
 *
 * var deflate = new pako.Deflate({ level: 3});
 *
 * deflate.push(chunk1, false);
 * deflate.push(chunk2, true);  // true -> last chunk
 *
 * if (deflate.err) { throw new Error(deflate.err); }
 *
 * console.log(deflate.result);
 * ```
 **/
function Deflate(options) {
  if (!(this instanceof Deflate)) return new Deflate(options);

  this.options = utils.assign({
    level: Z_DEFAULT_COMPRESSION,
    method: Z_DEFLATED,
    chunkSize: 16384,
    windowBits: 15,
    memLevel: 8,
    strategy: Z_DEFAULT_STRATEGY,
    to: ''
  }, options || {});

  var opt = this.options;

  if (opt.raw && (opt.windowBits > 0)) {
    opt.windowBits = -opt.windowBits;
  }

  else if (opt.gzip && (opt.windowBits > 0) && (opt.windowBits < 16)) {
    opt.windowBits += 16;
  }

  this.err    = 0;      // error code, if happens (0 = Z_OK)
  this.msg    = '';     // error message
  this.ended  = false;  // used to avoid multiple onEnd() calls
  this.chunks = [];     // chunks of compressed data

  this.strm = new ZStream();
  this.strm.avail_out = 0;

  var status = zlib_deflate.deflateInit2(
    this.strm,
    opt.level,
    opt.method,
    opt.windowBits,
    opt.memLevel,
    opt.strategy
  );

  if (status !== Z_OK) {
    throw new Error(msg[status]);
  }

  if (opt.header) {
    zlib_deflate.deflateSetHeader(this.strm, opt.header);
  }

  if (opt.dictionary) {
    var dict;
    // Convert data if needed
    if (typeof opt.dictionary === 'string') {
      // If we need to compress text, change encoding to utf8.
      dict = strings.string2buf(opt.dictionary);
    } else if (toString.call(opt.dictionary) === '[object ArrayBuffer]') {
      dict = new Uint8Array(opt.dictionary);
    } else {
      dict = opt.dictionary;
    }

    status = zlib_deflate.deflateSetDictionary(this.strm, dict);

    if (status !== Z_OK) {
      throw new Error(msg[status]);
    }

    this._dict_set = true;
  }
}

/**
 * Deflate#push(data[, mode]) -> Boolean
 * - data (Uint8Array|Array|ArrayBuffer|String): input data. Strings will be
 *   converted to utf8 byte sequence.
 * - mode (Number|Boolean): 0..6 for corresponding Z_NO_FLUSH..Z_TREE modes.
 *   See constants. Skipped or `false` means Z_NO_FLUSH, `true` means Z_FINISH.
 *
 * Sends input data to deflate pipe, generating [[Deflate#onData]] calls with
 * new compressed chunks. Returns `true` on success. The last data block must have
 * mode Z_FINISH (or `true`). That will flush internal pending buffers and call
 * [[Deflate#onEnd]]. For interim explicit flushes (without ending the stream) you
 * can use mode Z_SYNC_FLUSH, keeping the compression context.
 *
 * On fail call [[Deflate#onEnd]] with error code and return false.
 *
 * We strongly recommend to use `Uint8Array` on input for best speed (output
 * array format is detected automatically). Also, don't skip last param and always
 * use the same type in your code (boolean or number). That will improve JS speed.
 *
 * For regular `Array`-s make sure all elements are [0..255].
 *
 * ##### Example
 *
 * ```javascript
 * push(chunk, false); // push one of data chunks
 * ...
 * push(chunk, true);  // push last chunk
 * ```
 **/
Deflate.prototype.push = function (data, mode) {
  var strm = this.strm;
  var chunkSize = this.options.chunkSize;
  var status, _mode;

  if (this.ended) { return false; }

  _mode = (mode === ~~mode) ? mode : ((mode === true) ? Z_FINISH : Z_NO_FLUSH);

  // Convert data if needed
  if (typeof data === 'string') {
    // If we need to compress text, change encoding to utf8.
    strm.input = strings.string2buf(data);
  } else if (toString.call(data) === '[object ArrayBuffer]') {
    strm.input = new Uint8Array(data);
  } else {
    strm.input = data;
  }

  strm.next_in = 0;
  strm.avail_in = strm.input.length;

  do {
    if (strm.avail_out === 0) {
      strm.output = new utils.Buf8(chunkSize);
      strm.next_out = 0;
      strm.avail_out = chunkSize;
    }
    status = zlib_deflate.deflate(strm, _mode);    /* no bad return value */

    if (status !== Z_STREAM_END && status !== Z_OK) {
      this.onEnd(status);
      this.ended = true;
      return false;
    }
    if (strm.avail_out === 0 || (strm.avail_in === 0 && (_mode === Z_FINISH || _mode === Z_SYNC_FLUSH))) {
      if (this.options.to === 'string') {
        this.onData(strings.buf2binstring(utils.shrinkBuf(strm.output, strm.next_out)));
      } else {
        this.onData(utils.shrinkBuf(strm.output, strm.next_out));
      }
    }
  } while ((strm.avail_in > 0 || strm.avail_out === 0) && status !== Z_STREAM_END);

  // Finalize on the last chunk.
  if (_mode === Z_FINISH) {
    status = zlib_deflate.deflateEnd(this.strm);
    this.onEnd(status);
    this.ended = true;
    return status === Z_OK;
  }

  // callback interim results if Z_SYNC_FLUSH.
  if (_mode === Z_SYNC_FLUSH) {
    this.onEnd(Z_OK);
    strm.avail_out = 0;
    return true;
  }

  return true;
};


/**
 * Deflate#onData(chunk) -> Void
 * - chunk (Uint8Array|Array|String): output data. Type of array depends
 *   on js engine support. When string output requested, each chunk
 *   will be string.
 *
 * By default, stores data blocks in `chunks[]` property and glue
 * those in `onEnd`. Override this handler, if you need another behaviour.
 **/
Deflate.prototype.onData = function (chunk) {
  this.chunks.push(chunk);
};


/**
 * Deflate#onEnd(status) -> Void
 * - status (Number): deflate status. 0 (Z_OK) on success,
 *   other if not.
 *
 * Called once after you tell deflate that the input stream is
 * complete (Z_FINISH) or should be flushed (Z_SYNC_FLUSH)
 * or if an error happened. By default - join collected chunks,
 * free memory and fill `results` / `err` properties.
 **/
Deflate.prototype.onEnd = function (status) {
  // On success - join
  if (status === Z_OK) {
    if (this.options.to === 'string') {
      this.result = this.chunks.join('');
    } else {
      this.result = utils.flattenChunks(this.chunks);
    }
  }
  this.chunks = [];
  this.err = status;
  this.msg = this.strm.msg;
};


/**
 * deflate(data[, options]) -> Uint8Array|Array|String
 * - data (Uint8Array|Array|String): input data to compress.
 * - options (Object): zlib deflate options.
 *
 * Compress `data` with deflate algorithm and `options`.
 *
 * Supported options are:
 *
 * - level
 * - windowBits
 * - memLevel
 * - strategy
 * - dictionary
 *
 * [http://zlib.net/manual.html#Advanced](http://zlib.net/manual.html#Advanced)
 * for more information on these.
 *
 * Sugar (options):
 *
 * - `raw` (Boolean) - say that we work with raw stream, if you don't wish to specify
 *   negative windowBits implicitly.
 * - `to` (String) - if equal to 'string', then result will be "binary string"
 *    (each char code [0..255])
 *
 * ##### Example:
 *
 * ```javascript
 * var pako = require('pako')
 *   , data = Uint8Array([1,2,3,4,5,6,7,8,9]);
 *
 * console.log(pako.deflate(data));
 * ```
 **/
function deflate(input, options) {
  var deflator = new Deflate(options);

  deflator.push(input, true);

  // That will never happens, if you don't cheat with options :)
  if (deflator.err) { throw deflator.msg || msg[deflator.err]; }

  return deflator.result;
}


/**
 * deflateRaw(data[, options]) -> Uint8Array|Array|String
 * - data (Uint8Array|Array|String): input data to compress.
 * - options (Object): zlib deflate options.
 *
 * The same as [[deflate]], but creates raw data, without wrapper
 * (header and adler32 crc).
 **/
function deflateRaw(input, options) {
  options = options || {};
  options.raw = true;
  return deflate(input, options);
}


/**
 * gzip(data[, options]) -> Uint8Array|Array|String
 * - data (Uint8Array|Array|String): input data to compress.
 * - options (Object): zlib deflate options.
 *
 * The same as [[deflate]], but create gzip wrapper instead of
 * deflate one.
 **/
function gzip(input, options) {
  options = options || {};
  options.gzip = true;
  return deflate(input, options);
}


exports.Deflate = Deflate;
exports.deflate = deflate;
exports.deflateRaw = deflateRaw;
exports.gzip = gzip;

},
function(module,exports,getModule){
'use strict';

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

var utils   = getModule(1);
var trees   = getModule(4);
var adler32 = getModule(5);
var crc32   = getModule(6);
var msg     = getModule(7);

/* Public constants ==========================================================*/
/* ===========================================================================*/


/* Allowed flush values; see deflate() and inflate() below for details */
var Z_NO_FLUSH      = 0;
var Z_PARTIAL_FLUSH = 1;
//var Z_SYNC_FLUSH    = 2;
var Z_FULL_FLUSH    = 3;
var Z_FINISH        = 4;
var Z_BLOCK         = 5;
//var Z_TREES         = 6;


/* Return codes for the compression/decompression functions. Negative values
 * are errors, positive values are used for special but normal events.
 */
var Z_OK            = 0;
var Z_STREAM_END    = 1;
//var Z_NEED_DICT     = 2;
//var Z_ERRNO         = -1;
var Z_STREAM_ERROR  = -2;
var Z_DATA_ERROR    = -3;
//var Z_MEM_ERROR     = -4;
var Z_BUF_ERROR     = -5;
//var Z_VERSION_ERROR = -6;


/* compression levels */
//var Z_NO_COMPRESSION      = 0;
//var Z_BEST_SPEED          = 1;
//var Z_BEST_COMPRESSION    = 9;
var Z_DEFAULT_COMPRESSION = -1;


var Z_FILTERED            = 1;
var Z_HUFFMAN_ONLY        = 2;
var Z_RLE                 = 3;
var Z_FIXED               = 4;
var Z_DEFAULT_STRATEGY    = 0;

/* Possible values of the data_type field (though see inflate()) */
//var Z_BINARY              = 0;
//var Z_TEXT                = 1;
//var Z_ASCII               = 1; // = Z_TEXT
var Z_UNKNOWN             = 2;


/* The deflate compression method */
var Z_DEFLATED  = 8;

/*============================================================================*/


var MAX_MEM_LEVEL = 9;
/* Maximum value for memLevel in deflateInit2 */
var MAX_WBITS = 15;
/* 32K LZ77 window */
var DEF_MEM_LEVEL = 8;


var LENGTH_CODES  = 29;
/* number of length codes, not counting the special END_BLOCK code */
var LITERALS      = 256;
/* number of literal bytes 0..255 */
var L_CODES       = LITERALS + 1 + LENGTH_CODES;
/* number of Literal or Length codes, including the END_BLOCK code */
var D_CODES       = 30;
/* number of distance codes */
var BL_CODES      = 19;
/* number of codes used to transfer the bit lengths */
var HEAP_SIZE     = 2 * L_CODES + 1;
/* maximum heap size */
var MAX_BITS  = 15;
/* All codes must not exceed MAX_BITS bits */

var MIN_MATCH = 3;
var MAX_MATCH = 258;
var MIN_LOOKAHEAD = (MAX_MATCH + MIN_MATCH + 1);

var PRESET_DICT = 0x20;

var INIT_STATE = 42;
var EXTRA_STATE = 69;
var NAME_STATE = 73;
var COMMENT_STATE = 91;
var HCRC_STATE = 103;
var BUSY_STATE = 113;
var FINISH_STATE = 666;

var BS_NEED_MORE      = 1; /* block not completed, need more input or more output */
var BS_BLOCK_DONE     = 2; /* block flush performed */
var BS_FINISH_STARTED = 3; /* finish started, need only more output at next deflate */
var BS_FINISH_DONE    = 4; /* finish done, accept no more input or output */

var OS_CODE = 0x03; // Unix :) . Don't detect, use this default.

function err(strm, errorCode) {
  strm.msg = msg[errorCode];
  return errorCode;
}

function rank(f) {
  return ((f) << 1) - ((f) > 4 ? 9 : 0);
}

function zero(buf) { var len = buf.length; while (--len >= 0) { buf[len] = 0; } }


/* =========================================================================
 * Flush as much pending output as possible. All deflate() output goes
 * through this function so some applications may wish to modify it
 * to avoid allocating a large strm->output buffer and copying into it.
 * (See also read_buf()).
 */
function flush_pending(strm) {
  var s = strm.state;

  //_tr_flush_bits(s);
  var len = s.pending;
  if (len > strm.avail_out) {
    len = strm.avail_out;
  }
  if (len === 0) { return; }

  utils.arraySet(strm.output, s.pending_buf, s.pending_out, len, strm.next_out);
  strm.next_out += len;
  s.pending_out += len;
  strm.total_out += len;
  strm.avail_out -= len;
  s.pending -= len;
  if (s.pending === 0) {
    s.pending_out = 0;
  }
}


function flush_block_only(s, last) {
  trees._tr_flush_block(s, (s.block_start >= 0 ? s.block_start : -1), s.strstart - s.block_start, last);
  s.block_start = s.strstart;
  flush_pending(s.strm);
}


function put_byte(s, b) {
  s.pending_buf[s.pending++] = b;
}


/* =========================================================================
 * Put a short in the pending buffer. The 16-bit value is put in MSB order.
 * IN assertion: the stream state is correct and there is enough room in
 * pending_buf.
 */
function putShortMSB(s, b) {
//  put_byte(s, (Byte)(b >> 8));
//  put_byte(s, (Byte)(b & 0xff));
  s.pending_buf[s.pending++] = (b >>> 8) & 0xff;
  s.pending_buf[s.pending++] = b & 0xff;
}


/* ===========================================================================
 * Read a new buffer from the current input stream, update the adler32
 * and total number of bytes read.  All deflate() input goes through
 * this function so some applications may wish to modify it to avoid
 * allocating a large strm->input buffer and copying from it.
 * (See also flush_pending()).
 */
function read_buf(strm, buf, start, size) {
  var len = strm.avail_in;

  if (len > size) { len = size; }
  if (len === 0) { return 0; }

  strm.avail_in -= len;

  // zmemcpy(buf, strm->next_in, len);
  utils.arraySet(buf, strm.input, strm.next_in, len, start);
  if (strm.state.wrap === 1) {
    strm.adler = adler32(strm.adler, buf, len, start);
  }

  else if (strm.state.wrap === 2) {
    strm.adler = crc32(strm.adler, buf, len, start);
  }

  strm.next_in += len;
  strm.total_in += len;

  return len;
}


/* ===========================================================================
 * Set match_start to the longest match starting at the given string and
 * return its length. Matches shorter or equal to prev_length are discarded,
 * in which case the result is equal to prev_length and match_start is
 * garbage.
 * IN assertions: cur_match is the head of the hash chain for the current
 *   string (strstart) and its distance is <= MAX_DIST, and prev_length >= 1
 * OUT assertion: the match length is not greater than s->lookahead.
 */
function longest_match(s, cur_match) {
  var chain_length = s.max_chain_length;      /* max hash chain length */
  var scan = s.strstart; /* current string */
  var match;                       /* matched string */
  var len;                           /* length of current match */
  var best_len = s.prev_length;              /* best match length so far */
  var nice_match = s.nice_match;             /* stop if match long enough */
  var limit = (s.strstart > (s.w_size - MIN_LOOKAHEAD)) ?
      s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0/*NIL*/;

  var _win = s.window; // shortcut

  var wmask = s.w_mask;
  var prev  = s.prev;

  /* Stop when cur_match becomes <= limit. To simplify the code,
   * we prevent matches with the string of window index 0.
   */

  var strend = s.strstart + MAX_MATCH;
  var scan_end1  = _win[scan + best_len - 1];
  var scan_end   = _win[scan + best_len];

  /* The code is optimized for HASH_BITS >= 8 and MAX_MATCH-2 multiple of 16.
   * It is easy to get rid of this optimization if necessary.
   */
  // Assert(s->hash_bits >= 8 && MAX_MATCH == 258, "Code too clever");

  /* Do not waste too much time if we already have a good match: */
  if (s.prev_length >= s.good_match) {
    chain_length >>= 2;
  }
  /* Do not look for matches beyond the end of the input. This is necessary
   * to make deflate deterministic.
   */
  if (nice_match > s.lookahead) { nice_match = s.lookahead; }

  // Assert((ulg)s->strstart <= s->window_size-MIN_LOOKAHEAD, "need lookahead");

  do {
    // Assert(cur_match < s->strstart, "no future");
    match = cur_match;

    /* Skip to next match if the match length cannot increase
     * or if the match length is less than 2.  Note that the checks below
     * for insufficient lookahead only occur occasionally for performance
     * reasons.  Therefore uninitialized memory will be accessed, and
     * conditional jumps will be made that depend on those values.
     * However the length of the match is limited to the lookahead, so
     * the output of deflate is not affected by the uninitialized values.
     */

    if (_win[match + best_len]     !== scan_end  ||
        _win[match + best_len - 1] !== scan_end1 ||
        _win[match]                !== _win[scan] ||
        _win[++match]              !== _win[scan + 1]) {
      continue;
    }

    /* The check at best_len-1 can be removed because it will be made
     * again later. (This heuristic is not always a win.)
     * It is not necessary to compare scan[2] and match[2] since they
     * are always equal when the other bytes match, given that
     * the hash keys are equal and that HASH_BITS >= 8.
     */
    scan += 2;
    match++;
    // Assert(*scan == *match, "match[2]?");

    /* We check for insufficient lookahead only every 8th comparison;
     * the 256th check will be made at strstart+258.
     */
    do {
      /*jshint noempty:false*/
    } while (_win[++scan] === _win[++match] && _win[++scan] === _win[++match] &&
             _win[++scan] === _win[++match] && _win[++scan] === _win[++match] &&
             _win[++scan] === _win[++match] && _win[++scan] === _win[++match] &&
             _win[++scan] === _win[++match] && _win[++scan] === _win[++match] &&
             scan < strend);

    // Assert(scan <= s->window+(unsigned)(s->window_size-1), "wild scan");

    len = MAX_MATCH - (strend - scan);
    scan = strend - MAX_MATCH;

    if (len > best_len) {
      s.match_start = cur_match;
      best_len = len;
      if (len >= nice_match) {
        break;
      }
      scan_end1  = _win[scan + best_len - 1];
      scan_end   = _win[scan + best_len];
    }
  } while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);

  if (best_len <= s.lookahead) {
    return best_len;
  }
  return s.lookahead;
}


/* ===========================================================================
 * Fill the window when the lookahead becomes insufficient.
 * Updates strstart and lookahead.
 *
 * IN assertion: lookahead < MIN_LOOKAHEAD
 * OUT assertions: strstart <= window_size-MIN_LOOKAHEAD
 *    At least one byte has been read, or avail_in == 0; reads are
 *    performed for at least two bytes (required for the zip translate_eol
 *    option -- not supported here).
 */
function fill_window(s) {
  var _w_size = s.w_size;
  var p, n, m, more, str;

  //Assert(s->lookahead < MIN_LOOKAHEAD, "already enough lookahead");

  do {
    more = s.window_size - s.lookahead - s.strstart;

    // JS ints have 32 bit, block below not needed
    /* Deal with !@#$% 64K limit: */
    //if (sizeof(int) <= 2) {
    //    if (more == 0 && s->strstart == 0 && s->lookahead == 0) {
    //        more = wsize;
    //
    //  } else if (more == (unsigned)(-1)) {
    //        /* Very unlikely, but possible on 16 bit machine if
    //         * strstart == 0 && lookahead == 1 (input done a byte at time)
    //         */
    //        more--;
    //    }
    //}


    /* If the window is almost full and there is insufficient lookahead,
     * move the upper half to the lower one to make room in the upper half.
     */
    if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {

      utils.arraySet(s.window, s.window, _w_size, _w_size, 0);
      s.match_start -= _w_size;
      s.strstart -= _w_size;
      /* we now have strstart >= MAX_DIST */
      s.block_start -= _w_size;

      /* Slide the hash table (could be avoided with 32 bit values
       at the expense of memory usage). We slide even when level == 0
       to keep the hash table consistent if we switch back to level > 0
       later. (Using level 0 permanently is not an optimal usage of
       zlib, so we don't care about this pathological case.)
       */

      n = s.hash_size;
      p = n;
      do {
        m = s.head[--p];
        s.head[p] = (m >= _w_size ? m - _w_size : 0);
      } while (--n);

      n = _w_size;
      p = n;
      do {
        m = s.prev[--p];
        s.prev[p] = (m >= _w_size ? m - _w_size : 0);
        /* If n is not on any hash chain, prev[n] is garbage but
         * its value will never be used.
         */
      } while (--n);

      more += _w_size;
    }
    if (s.strm.avail_in === 0) {
      break;
    }

    /* If there was no sliding:
     *    strstart <= WSIZE+MAX_DIST-1 && lookahead <= MIN_LOOKAHEAD - 1 &&
     *    more == window_size - lookahead - strstart
     * => more >= window_size - (MIN_LOOKAHEAD-1 + WSIZE + MAX_DIST-1)
     * => more >= window_size - 2*WSIZE + 2
     * In the BIG_MEM or MMAP case (not yet supported),
     *   window_size == input_size + MIN_LOOKAHEAD  &&
     *   strstart + s->lookahead <= input_size => more >= MIN_LOOKAHEAD.
     * Otherwise, window_size == 2*WSIZE so more >= 2.
     * If there was sliding, more >= WSIZE. So in all cases, more >= 2.
     */
    //Assert(more >= 2, "more < 2");
    n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
    s.lookahead += n;

    /* Initialize the hash value now that we have some input: */
    if (s.lookahead + s.insert >= MIN_MATCH) {
      str = s.strstart - s.insert;
      s.ins_h = s.window[str];

      /* UPDATE_HASH(s, s->ins_h, s->window[str + 1]); */
      s.ins_h = ((s.ins_h << s.hash_shift) ^ s.window[str + 1]) & s.hash_mask;
//#if MIN_MATCH != 3
//        Call update_hash() MIN_MATCH-3 more times
//#endif
      while (s.insert) {
        /* UPDATE_HASH(s, s->ins_h, s->window[str + MIN_MATCH-1]); */
        s.ins_h = ((s.ins_h << s.hash_shift) ^ s.window[str + MIN_MATCH - 1]) & s.hash_mask;

        s.prev[str & s.w_mask] = s.head[s.ins_h];
        s.head[s.ins_h] = str;
        str++;
        s.insert--;
        if (s.lookahead + s.insert < MIN_MATCH) {
          break;
        }
      }
    }
    /* If the whole input has less than MIN_MATCH bytes, ins_h is garbage,
     * but this is not important since only literal bytes will be emitted.
     */

  } while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);

  /* If the WIN_INIT bytes after the end of the current data have never been
   * written, then zero those bytes in order to avoid memory check reports of
   * the use of uninitialized (or uninitialised as Julian writes) bytes by
   * the longest match routines.  Update the high water mark for the next
   * time through here.  WIN_INIT is set to MAX_MATCH since the longest match
   * routines allow scanning to strstart + MAX_MATCH, ignoring lookahead.
   */
//  if (s.high_water < s.window_size) {
//    var curr = s.strstart + s.lookahead;
//    var init = 0;
//
//    if (s.high_water < curr) {
//      /* Previous high water mark below current data -- zero WIN_INIT
//       * bytes or up to end of window, whichever is less.
//       */
//      init = s.window_size - curr;
//      if (init > WIN_INIT)
//        init = WIN_INIT;
//      zmemzero(s->window + curr, (unsigned)init);
//      s->high_water = curr + init;
//    }
//    else if (s->high_water < (ulg)curr + WIN_INIT) {
//      /* High water mark at or above current data, but below current data
//       * plus WIN_INIT -- zero out to current data plus WIN_INIT, or up
//       * to end of window, whichever is less.
//       */
//      init = (ulg)curr + WIN_INIT - s->high_water;
//      if (init > s->window_size - s->high_water)
//        init = s->window_size - s->high_water;
//      zmemzero(s->window + s->high_water, (unsigned)init);
//      s->high_water += init;
//    }
//  }
//
//  Assert((ulg)s->strstart <= s->window_size - MIN_LOOKAHEAD,
//    "not enough room for search");
}

/* ===========================================================================
 * Copy without compression as much as possible from the input stream, return
 * the current block state.
 * This function does not insert new strings in the dictionary since
 * uncompressible data is probably not useful. This function is used
 * only for the level=0 compression option.
 * NOTE: this function should be optimized to avoid extra copying from
 * window to pending_buf.
 */
function deflate_stored(s, flush) {
  /* Stored blocks are limited to 0xffff bytes, pending_buf is limited
   * to pending_buf_size, and each stored block has a 5 byte header:
   */
  var max_block_size = 0xffff;

  if (max_block_size > s.pending_buf_size - 5) {
    max_block_size = s.pending_buf_size - 5;
  }

  /* Copy as much as possible from input to output: */
  for (;;) {
    /* Fill the window as much as possible: */
    if (s.lookahead <= 1) {

      //Assert(s->strstart < s->w_size+MAX_DIST(s) ||
      //  s->block_start >= (long)s->w_size, "slide too late");
//      if (!(s.strstart < s.w_size + (s.w_size - MIN_LOOKAHEAD) ||
//        s.block_start >= s.w_size)) {
//        throw  new Error("slide too late");
//      }

      fill_window(s);
      if (s.lookahead === 0 && flush === Z_NO_FLUSH) {
        return BS_NEED_MORE;
      }

      if (s.lookahead === 0) {
        break;
      }
      /* flush the current block */
    }
    //Assert(s->block_start >= 0L, "block gone");
//    if (s.block_start < 0) throw new Error("block gone");

    s.strstart += s.lookahead;
    s.lookahead = 0;

    /* Emit a stored block if pending_buf will be full: */
    var max_start = s.block_start + max_block_size;

    if (s.strstart === 0 || s.strstart >= max_start) {
      /* strstart == 0 is possible when wraparound on 16-bit machine */
      s.lookahead = s.strstart - max_start;
      s.strstart = max_start;
      /*** FLUSH_BLOCK(s, 0); ***/
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
      /***/


    }
    /* Flush if we may have to slide, otherwise block_start may become
     * negative and the data will be gone:
     */
    if (s.strstart - s.block_start >= (s.w_size - MIN_LOOKAHEAD)) {
      /*** FLUSH_BLOCK(s, 0); ***/
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
      /***/
    }
  }

  s.insert = 0;

  if (flush === Z_FINISH) {
    /*** FLUSH_BLOCK(s, 1); ***/
    flush_block_only(s, true);
    if (s.strm.avail_out === 0) {
      return BS_FINISH_STARTED;
    }
    /***/
    return BS_FINISH_DONE;
  }

  if (s.strstart > s.block_start) {
    /*** FLUSH_BLOCK(s, 0); ***/
    flush_block_only(s, false);
    if (s.strm.avail_out === 0) {
      return BS_NEED_MORE;
    }
    /***/
  }

  return BS_NEED_MORE;
}

/* ===========================================================================
 * Compress as much as possible from the input stream, return the current
 * block state.
 * This function does not perform lazy evaluation of matches and inserts
 * new strings in the dictionary only for unmatched strings or for short
 * matches. It is used only for the fast compression options.
 */
function deflate_fast(s, flush) {
  var hash_head;        /* head of the hash chain */
  var bflush;           /* set if current block must be flushed */

  for (;;) {
    /* Make sure that we always have enough lookahead, except
     * at the end of the input file. We need MAX_MATCH bytes
     * for the next match, plus MIN_MATCH bytes to insert the
     * string following the next match.
     */
    if (s.lookahead < MIN_LOOKAHEAD) {
      fill_window(s);
      if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) {
        return BS_NEED_MORE;
      }
      if (s.lookahead === 0) {
        break; /* flush the current block */
      }
    }

    /* Insert the string window[strstart .. strstart+2] in the
     * dictionary, and set hash_head to the head of the hash chain:
     */
    hash_head = 0/*NIL*/;
    if (s.lookahead >= MIN_MATCH) {
      /*** INSERT_STRING(s, s.strstart, hash_head); ***/
      s.ins_h = ((s.ins_h << s.hash_shift) ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
      hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
      s.head[s.ins_h] = s.strstart;
      /***/
    }

    /* Find the longest match, discarding those <= prev_length.
     * At this point we have always match_length < MIN_MATCH
     */
    if (hash_head !== 0/*NIL*/ && ((s.strstart - hash_head) <= (s.w_size - MIN_LOOKAHEAD))) {
      /* To simplify the code, we prevent matches with the string
       * of window index 0 (in particular we have to avoid a match
       * of the string with itself at the start of the input file).
       */
      s.match_length = longest_match(s, hash_head);
      /* longest_match() sets match_start */
    }
    if (s.match_length >= MIN_MATCH) {
      // check_match(s, s.strstart, s.match_start, s.match_length); // for debug only

      /*** _tr_tally_dist(s, s.strstart - s.match_start,
                     s.match_length - MIN_MATCH, bflush); ***/
      bflush = trees._tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);

      s.lookahead -= s.match_length;

      /* Insert new strings in the hash table only if the match length
       * is not too large. This saves time but degrades compression.
       */
      if (s.match_length <= s.max_lazy_match/*max_insert_length*/ && s.lookahead >= MIN_MATCH) {
        s.match_length--; /* string at strstart already in table */
        do {
          s.strstart++;
          /*** INSERT_STRING(s, s.strstart, hash_head); ***/
          s.ins_h = ((s.ins_h << s.hash_shift) ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
          hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
          s.head[s.ins_h] = s.strstart;
          /***/
          /* strstart never exceeds WSIZE-MAX_MATCH, so there are
           * always MIN_MATCH bytes ahead.
           */
        } while (--s.match_length !== 0);
        s.strstart++;
      } else
      {
        s.strstart += s.match_length;
        s.match_length = 0;
        s.ins_h = s.window[s.strstart];
        /* UPDATE_HASH(s, s.ins_h, s.window[s.strstart+1]); */
        s.ins_h = ((s.ins_h << s.hash_shift) ^ s.window[s.strstart + 1]) & s.hash_mask;

//#if MIN_MATCH != 3
//                Call UPDATE_HASH() MIN_MATCH-3 more times
//#endif
        /* If lookahead < MIN_MATCH, ins_h is garbage, but it does not
         * matter since it will be recomputed at next deflate call.
         */
      }
    } else {
      /* No match, output a literal byte */
      //Tracevv((stderr,"%c", s.window[s.strstart]));
      /*** _tr_tally_lit(s, s.window[s.strstart], bflush); ***/
      bflush = trees._tr_tally(s, 0, s.window[s.strstart]);

      s.lookahead--;
      s.strstart++;
    }
    if (bflush) {
      /*** FLUSH_BLOCK(s, 0); ***/
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
      /***/
    }
  }
  s.insert = ((s.strstart < (MIN_MATCH - 1)) ? s.strstart : MIN_MATCH - 1);
  if (flush === Z_FINISH) {
    /*** FLUSH_BLOCK(s, 1); ***/
    flush_block_only(s, true);
    if (s.strm.avail_out === 0) {
      return BS_FINISH_STARTED;
    }
    /***/
    return BS_FINISH_DONE;
  }
  if (s.last_lit) {
    /*** FLUSH_BLOCK(s, 0); ***/
    flush_block_only(s, false);
    if (s.strm.avail_out === 0) {
      return BS_NEED_MORE;
    }
    /***/
  }
  return BS_BLOCK_DONE;
}

/* ===========================================================================
 * Same as above, but achieves better compression. We use a lazy
 * evaluation for matches: a match is finally adopted only if there is
 * no better match at the next window position.
 */
function deflate_slow(s, flush) {
  var hash_head;          /* head of hash chain */
  var bflush;              /* set if current block must be flushed */

  var max_insert;

  /* Process the input block. */
  for (;;) {
    /* Make sure that we always have enough lookahead, except
     * at the end of the input file. We need MAX_MATCH bytes
     * for the next match, plus MIN_MATCH bytes to insert the
     * string following the next match.
     */
    if (s.lookahead < MIN_LOOKAHEAD) {
      fill_window(s);
      if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) {
        return BS_NEED_MORE;
      }
      if (s.lookahead === 0) { break; } /* flush the current block */
    }

    /* Insert the string window[strstart .. strstart+2] in the
     * dictionary, and set hash_head to the head of the hash chain:
     */
    hash_head = 0/*NIL*/;
    if (s.lookahead >= MIN_MATCH) {
      /*** INSERT_STRING(s, s.strstart, hash_head); ***/
      s.ins_h = ((s.ins_h << s.hash_shift) ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
      hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
      s.head[s.ins_h] = s.strstart;
      /***/
    }

    /* Find the longest match, discarding those <= prev_length.
     */
    s.prev_length = s.match_length;
    s.prev_match = s.match_start;
    s.match_length = MIN_MATCH - 1;

    if (hash_head !== 0/*NIL*/ && s.prev_length < s.max_lazy_match &&
        s.strstart - hash_head <= (s.w_size - MIN_LOOKAHEAD)/*MAX_DIST(s)*/) {
      /* To simplify the code, we prevent matches with the string
       * of window index 0 (in particular we have to avoid a match
       * of the string with itself at the start of the input file).
       */
      s.match_length = longest_match(s, hash_head);
      /* longest_match() sets match_start */

      if (s.match_length <= 5 &&
         (s.strategy === Z_FILTERED || (s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096/*TOO_FAR*/))) {

        /* If prev_match is also MIN_MATCH, match_start is garbage
         * but we will ignore the current match anyway.
         */
        s.match_length = MIN_MATCH - 1;
      }
    }
    /* If there was a match at the previous step and the current
     * match is not better, output the previous match:
     */
    if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
      max_insert = s.strstart + s.lookahead - MIN_MATCH;
      /* Do not insert strings in hash table beyond this. */

      //check_match(s, s.strstart-1, s.prev_match, s.prev_length);

      /***_tr_tally_dist(s, s.strstart - 1 - s.prev_match,
                     s.prev_length - MIN_MATCH, bflush);***/
      bflush = trees._tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
      /* Insert in hash table all strings up to the end of the match.
       * strstart-1 and strstart are already inserted. If there is not
       * enough lookahead, the last two strings are not inserted in
       * the hash table.
       */
      s.lookahead -= s.prev_length - 1;
      s.prev_length -= 2;
      do {
        if (++s.strstart <= max_insert) {
          /*** INSERT_STRING(s, s.strstart, hash_head); ***/
          s.ins_h = ((s.ins_h << s.hash_shift) ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
          hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
          s.head[s.ins_h] = s.strstart;
          /***/
        }
      } while (--s.prev_length !== 0);
      s.match_available = 0;
      s.match_length = MIN_MATCH - 1;
      s.strstart++;

      if (bflush) {
        /*** FLUSH_BLOCK(s, 0); ***/
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
        /***/
      }

    } else if (s.match_available) {
      /* If there was no match at the previous position, output a
       * single literal. If there was a match but the current match
       * is longer, truncate the previous match to a single literal.
       */
      //Tracevv((stderr,"%c", s->window[s->strstart-1]));
      /*** _tr_tally_lit(s, s.window[s.strstart-1], bflush); ***/
      bflush = trees._tr_tally(s, 0, s.window[s.strstart - 1]);

      if (bflush) {
        /*** FLUSH_BLOCK_ONLY(s, 0) ***/
        flush_block_only(s, false);
        /***/
      }
      s.strstart++;
      s.lookahead--;
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    } else {
      /* There is no previous match to compare with, wait for
       * the next step to decide.
       */
      s.match_available = 1;
      s.strstart++;
      s.lookahead--;
    }
  }
  //Assert (flush != Z_NO_FLUSH, "no flush?");
  if (s.match_available) {
    //Tracevv((stderr,"%c", s->window[s->strstart-1]));
    /*** _tr_tally_lit(s, s.window[s.strstart-1], bflush); ***/
    bflush = trees._tr_tally(s, 0, s.window[s.strstart - 1]);

    s.match_available = 0;
  }
  s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
  if (flush === Z_FINISH) {
    /*** FLUSH_BLOCK(s, 1); ***/
    flush_block_only(s, true);
    if (s.strm.avail_out === 0) {
      return BS_FINISH_STARTED;
    }
    /***/
    return BS_FINISH_DONE;
  }
  if (s.last_lit) {
    /*** FLUSH_BLOCK(s, 0); ***/
    flush_block_only(s, false);
    if (s.strm.avail_out === 0) {
      return BS_NEED_MORE;
    }
    /***/
  }

  return BS_BLOCK_DONE;
}


/* ===========================================================================
 * For Z_RLE, simply look for runs of bytes, generate matches only of distance
 * one.  Do not maintain a hash table.  (It will be regenerated if this run of
 * deflate switches away from Z_RLE.)
 */
function deflate_rle(s, flush) {
  var bflush;            /* set if current block must be flushed */
  var prev;              /* byte at distance one to match */
  var scan, strend;      /* scan goes up to strend for length of run */

  var _win = s.window;

  for (;;) {
    /* Make sure that we always have enough lookahead, except
     * at the end of the input file. We need MAX_MATCH bytes
     * for the longest run, plus one for the unrolled loop.
     */
    if (s.lookahead <= MAX_MATCH) {
      fill_window(s);
      if (s.lookahead <= MAX_MATCH && flush === Z_NO_FLUSH) {
        return BS_NEED_MORE;
      }
      if (s.lookahead === 0) { break; } /* flush the current block */
    }

    /* See how many times the previous byte repeats */
    s.match_length = 0;
    if (s.lookahead >= MIN_MATCH && s.strstart > 0) {
      scan = s.strstart - 1;
      prev = _win[scan];
      if (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan]) {
        strend = s.strstart + MAX_MATCH;
        do {
          /*jshint noempty:false*/
        } while (prev === _win[++scan] && prev === _win[++scan] &&
                 prev === _win[++scan] && prev === _win[++scan] &&
                 prev === _win[++scan] && prev === _win[++scan] &&
                 prev === _win[++scan] && prev === _win[++scan] &&
                 scan < strend);
        s.match_length = MAX_MATCH - (strend - scan);
        if (s.match_length > s.lookahead) {
          s.match_length = s.lookahead;
        }
      }
      //Assert(scan <= s->window+(uInt)(s->window_size-1), "wild scan");
    }

    /* Emit match if have run of MIN_MATCH or longer, else emit literal */
    if (s.match_length >= MIN_MATCH) {
      //check_match(s, s.strstart, s.strstart - 1, s.match_length);

      /*** _tr_tally_dist(s, 1, s.match_length - MIN_MATCH, bflush); ***/
      bflush = trees._tr_tally(s, 1, s.match_length - MIN_MATCH);

      s.lookahead -= s.match_length;
      s.strstart += s.match_length;
      s.match_length = 0;
    } else {
      /* No match, output a literal byte */
      //Tracevv((stderr,"%c", s->window[s->strstart]));
      /*** _tr_tally_lit(s, s.window[s.strstart], bflush); ***/
      bflush = trees._tr_tally(s, 0, s.window[s.strstart]);

      s.lookahead--;
      s.strstart++;
    }
    if (bflush) {
      /*** FLUSH_BLOCK(s, 0); ***/
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
      /***/
    }
  }
  s.insert = 0;
  if (flush === Z_FINISH) {
    /*** FLUSH_BLOCK(s, 1); ***/
    flush_block_only(s, true);
    if (s.strm.avail_out === 0) {
      return BS_FINISH_STARTED;
    }
    /***/
    return BS_FINISH_DONE;
  }
  if (s.last_lit) {
    /*** FLUSH_BLOCK(s, 0); ***/
    flush_block_only(s, false);
    if (s.strm.avail_out === 0) {
      return BS_NEED_MORE;
    }
    /***/
  }
  return BS_BLOCK_DONE;
}

/* ===========================================================================
 * For Z_HUFFMAN_ONLY, do not look for matches.  Do not maintain a hash table.
 * (It will be regenerated if this run of deflate switches away from Huffman.)
 */
function deflate_huff(s, flush) {
  var bflush;             /* set if current block must be flushed */

  for (;;) {
    /* Make sure that we have a literal to write. */
    if (s.lookahead === 0) {
      fill_window(s);
      if (s.lookahead === 0) {
        if (flush === Z_NO_FLUSH) {
          return BS_NEED_MORE;
        }
        break;      /* flush the current block */
      }
    }

    /* Output a literal byte */
    s.match_length = 0;
    //Tracevv((stderr,"%c", s->window[s->strstart]));
    /*** _tr_tally_lit(s, s.window[s.strstart], bflush); ***/
    bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
    s.lookahead--;
    s.strstart++;
    if (bflush) {
      /*** FLUSH_BLOCK(s, 0); ***/
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
      /***/
    }
  }
  s.insert = 0;
  if (flush === Z_FINISH) {
    /*** FLUSH_BLOCK(s, 1); ***/
    flush_block_only(s, true);
    if (s.strm.avail_out === 0) {
      return BS_FINISH_STARTED;
    }
    /***/
    return BS_FINISH_DONE;
  }
  if (s.last_lit) {
    /*** FLUSH_BLOCK(s, 0); ***/
    flush_block_only(s, false);
    if (s.strm.avail_out === 0) {
      return BS_NEED_MORE;
    }
    /***/
  }
  return BS_BLOCK_DONE;
}

/* Values for max_lazy_match, good_match and max_chain_length, depending on
 * the desired pack level (0..9). The values given below have been tuned to
 * exclude worst case performance for pathological files. Better values may be
 * found for specific files.
 */
function Config(good_length, max_lazy, nice_length, max_chain, func) {
  this.good_length = good_length;
  this.max_lazy = max_lazy;
  this.nice_length = nice_length;
  this.max_chain = max_chain;
  this.func = func;
}

var configuration_table;

configuration_table = [
  /*      good lazy nice chain */
  new Config(0, 0, 0, 0, deflate_stored),          /* 0 store only */
  new Config(4, 4, 8, 4, deflate_fast),            /* 1 max speed, no lazy matches */
  new Config(4, 5, 16, 8, deflate_fast),           /* 2 */
  new Config(4, 6, 32, 32, deflate_fast),          /* 3 */

  new Config(4, 4, 16, 16, deflate_slow),          /* 4 lazy matches */
  new Config(8, 16, 32, 32, deflate_slow),         /* 5 */
  new Config(8, 16, 128, 128, deflate_slow),       /* 6 */
  new Config(8, 32, 128, 256, deflate_slow),       /* 7 */
  new Config(32, 128, 258, 1024, deflate_slow),    /* 8 */
  new Config(32, 258, 258, 4096, deflate_slow)     /* 9 max compression */
];


/* ===========================================================================
 * Initialize the "longest match" routines for a new zlib stream
 */
function lm_init(s) {
  s.window_size = 2 * s.w_size;

  /*** CLEAR_HASH(s); ***/
  zero(s.head); // Fill with NIL (= 0);

  /* Set the default configuration parameters:
   */
  s.max_lazy_match = configuration_table[s.level].max_lazy;
  s.good_match = configuration_table[s.level].good_length;
  s.nice_match = configuration_table[s.level].nice_length;
  s.max_chain_length = configuration_table[s.level].max_chain;

  s.strstart = 0;
  s.block_start = 0;
  s.lookahead = 0;
  s.insert = 0;
  s.match_length = s.prev_length = MIN_MATCH - 1;
  s.match_available = 0;
  s.ins_h = 0;
}


function DeflateState() {
  this.strm = null;            /* pointer back to this zlib stream */
  this.status = 0;            /* as the name implies */
  this.pending_buf = null;      /* output still pending */
  this.pending_buf_size = 0;  /* size of pending_buf */
  this.pending_out = 0;       /* next pending byte to output to the stream */
  this.pending = 0;           /* nb of bytes in the pending buffer */
  this.wrap = 0;              /* bit 0 true for zlib, bit 1 true for gzip */
  this.gzhead = null;         /* gzip header information to write */
  this.gzindex = 0;           /* where in extra, name, or comment */
  this.method = Z_DEFLATED; /* can only be DEFLATED */
  this.last_flush = -1;   /* value of flush param for previous deflate call */

  this.w_size = 0;  /* LZ77 window size (32K by default) */
  this.w_bits = 0;  /* log2(w_size)  (8..16) */
  this.w_mask = 0;  /* w_size - 1 */

  this.window = null;
  /* Sliding window. Input bytes are read into the second half of the window,
   * and move to the first half later to keep a dictionary of at least wSize
   * bytes. With this organization, matches are limited to a distance of
   * wSize-MAX_MATCH bytes, but this ensures that IO is always
   * performed with a length multiple of the block size.
   */

  this.window_size = 0;
  /* Actual size of window: 2*wSize, except when the user input buffer
   * is directly used as sliding window.
   */

  this.prev = null;
  /* Link to older string with same hash index. To limit the size of this
   * array to 64K, this link is maintained only for the last 32K strings.
   * An index in this array is thus a window index modulo 32K.
   */

  this.head = null;   /* Heads of the hash chains or NIL. */

  this.ins_h = 0;       /* hash index of string to be inserted */
  this.hash_size = 0;   /* number of elements in hash table */
  this.hash_bits = 0;   /* log2(hash_size) */
  this.hash_mask = 0;   /* hash_size-1 */

  this.hash_shift = 0;
  /* Number of bits by which ins_h must be shifted at each input
   * step. It must be such that after MIN_MATCH steps, the oldest
   * byte no longer takes part in the hash key, that is:
   *   hash_shift * MIN_MATCH >= hash_bits
   */

  this.block_start = 0;
  /* Window position at the beginning of the current output block. Gets
   * negative when the window is moved backwards.
   */

  this.match_length = 0;      /* length of best match */
  this.prev_match = 0;        /* previous match */
  this.match_available = 0;   /* set if previous match exists */
  this.strstart = 0;          /* start of string to insert */
  this.match_start = 0;       /* start of matching string */
  this.lookahead = 0;         /* number of valid bytes ahead in window */

  this.prev_length = 0;
  /* Length of the best match at previous step. Matches not greater than this
   * are discarded. This is used in the lazy match evaluation.
   */

  this.max_chain_length = 0;
  /* To speed up deflation, hash chains are never searched beyond this
   * length.  A higher limit improves compression ratio but degrades the
   * speed.
   */

  this.max_lazy_match = 0;
  /* Attempt to find a better match only when the current match is strictly
   * smaller than this value. This mechanism is used only for compression
   * levels >= 4.
   */
  // That's alias to max_lazy_match, don't use directly
  //this.max_insert_length = 0;
  /* Insert new strings in the hash table only if the match length is not
   * greater than this length. This saves time but degrades compression.
   * max_insert_length is used only for compression levels <= 3.
   */

  this.level = 0;     /* compression level (1..9) */
  this.strategy = 0;  /* favor or force Huffman coding*/

  this.good_match = 0;
  /* Use a faster search when the previous match is longer than this */

  this.nice_match = 0; /* Stop searching when current match exceeds this */

              /* used by trees.c: */

  /* Didn't use ct_data typedef below to suppress compiler warning */

  // struct ct_data_s dyn_ltree[HEAP_SIZE];   /* literal and length tree */
  // struct ct_data_s dyn_dtree[2*D_CODES+1]; /* distance tree */
  // struct ct_data_s bl_tree[2*BL_CODES+1];  /* Huffman tree for bit lengths */

  // Use flat array of DOUBLE size, with interleaved fata,
  // because JS does not support effective
  this.dyn_ltree  = new utils.Buf16(HEAP_SIZE * 2);
  this.dyn_dtree  = new utils.Buf16((2 * D_CODES + 1) * 2);
  this.bl_tree    = new utils.Buf16((2 * BL_CODES + 1) * 2);
  zero(this.dyn_ltree);
  zero(this.dyn_dtree);
  zero(this.bl_tree);

  this.l_desc   = null;         /* desc. for literal tree */
  this.d_desc   = null;         /* desc. for distance tree */
  this.bl_desc  = null;         /* desc. for bit length tree */

  //ush bl_count[MAX_BITS+1];
  this.bl_count = new utils.Buf16(MAX_BITS + 1);
  /* number of codes at each bit length for an optimal tree */

  //int heap[2*L_CODES+1];      /* heap used to build the Huffman trees */
  this.heap = new utils.Buf16(2 * L_CODES + 1);  /* heap used to build the Huffman trees */
  zero(this.heap);

  this.heap_len = 0;               /* number of elements in the heap */
  this.heap_max = 0;               /* element of largest frequency */
  /* The sons of heap[n] are heap[2*n] and heap[2*n+1]. heap[0] is not used.
   * The same heap array is used to build all trees.
   */

  this.depth = new utils.Buf16(2 * L_CODES + 1); //uch depth[2*L_CODES+1];
  zero(this.depth);
  /* Depth of each subtree used as tie breaker for trees of equal frequency
   */

  this.l_buf = 0;          /* buffer index for literals or lengths */

  this.lit_bufsize = 0;
  /* Size of match buffer for literals/lengths.  There are 4 reasons for
   * limiting lit_bufsize to 64K:
   *   - frequencies can be kept in 16 bit counters
   *   - if compression is not successful for the first block, all input
   *     data is still in the window so we can still emit a stored block even
   *     when input comes from standard input.  (This can also be done for
   *     all blocks if lit_bufsize is not greater than 32K.)
   *   - if compression is not successful for a file smaller than 64K, we can
   *     even emit a stored file instead of a stored block (saving 5 bytes).
   *     This is applicable only for zip (not gzip or zlib).
   *   - creating new Huffman trees less frequently may not provide fast
   *     adaptation to changes in the input data statistics. (Take for
   *     example a binary file with poorly compressible code followed by
   *     a highly compressible string table.) Smaller buffer sizes give
   *     fast adaptation but have of course the overhead of transmitting
   *     trees more frequently.
   *   - I can't count above 4
   */

  this.last_lit = 0;      /* running index in l_buf */

  this.d_buf = 0;
  /* Buffer index for distances. To simplify the code, d_buf and l_buf have
   * the same number of elements. To use different lengths, an extra flag
   * array would be necessary.
   */

  this.opt_len = 0;       /* bit length of current block with optimal trees */
  this.static_len = 0;    /* bit length of current block with static trees */
  this.matches = 0;       /* number of string matches in current block */
  this.insert = 0;        /* bytes at end of window left to insert */


  this.bi_buf = 0;
  /* Output buffer. bits are inserted starting at the bottom (least
   * significant bits).
   */
  this.bi_valid = 0;
  /* Number of valid bits in bi_buf.  All bits above the last valid bit
   * are always zero.
   */

  // Used for window memory init. We safely ignore it for JS. That makes
  // sense only for pointers and memory check tools.
  //this.high_water = 0;
  /* High water mark offset in window for initialized bytes -- bytes above
   * this are set to zero in order to avoid memory check warnings when
   * longest match routines access bytes past the input.  This is then
   * updated to the new high water mark.
   */
}


function deflateResetKeep(strm) {
  var s;

  if (!strm || !strm.state) {
    return err(strm, Z_STREAM_ERROR);
  }

  strm.total_in = strm.total_out = 0;
  strm.data_type = Z_UNKNOWN;

  s = strm.state;
  s.pending = 0;
  s.pending_out = 0;

  if (s.wrap < 0) {
    s.wrap = -s.wrap;
    /* was made negative by deflate(..., Z_FINISH); */
  }
  s.status = (s.wrap ? INIT_STATE : BUSY_STATE);
  strm.adler = (s.wrap === 2) ?
    0  // crc32(0, Z_NULL, 0)
  :
    1; // adler32(0, Z_NULL, 0)
  s.last_flush = Z_NO_FLUSH;
  trees._tr_init(s);
  return Z_OK;
}


function deflateReset(strm) {
  var ret = deflateResetKeep(strm);
  if (ret === Z_OK) {
    lm_init(strm.state);
  }
  return ret;
}


function deflateSetHeader(strm, head) {
  if (!strm || !strm.state) { return Z_STREAM_ERROR; }
  if (strm.state.wrap !== 2) { return Z_STREAM_ERROR; }
  strm.state.gzhead = head;
  return Z_OK;
}


function deflateInit2(strm, level, method, windowBits, memLevel, strategy) {
  if (!strm) { // === Z_NULL
    return Z_STREAM_ERROR;
  }
  var wrap = 1;

  if (level === Z_DEFAULT_COMPRESSION) {
    level = 6;
  }

  if (windowBits < 0) { /* suppress zlib wrapper */
    wrap = 0;
    windowBits = -windowBits;
  }

  else if (windowBits > 15) {
    wrap = 2;           /* write gzip wrapper instead */
    windowBits -= 16;
  }


  if (memLevel < 1 || memLevel > MAX_MEM_LEVEL || method !== Z_DEFLATED ||
    windowBits < 8 || windowBits > 15 || level < 0 || level > 9 ||
    strategy < 0 || strategy > Z_FIXED) {
    return err(strm, Z_STREAM_ERROR);
  }


  if (windowBits === 8) {
    windowBits = 9;
  }
  /* until 256-byte window bug fixed */

  var s = new DeflateState();

  strm.state = s;
  s.strm = strm;

  s.wrap = wrap;
  s.gzhead = null;
  s.w_bits = windowBits;
  s.w_size = 1 << s.w_bits;
  s.w_mask = s.w_size - 1;

  s.hash_bits = memLevel + 7;
  s.hash_size = 1 << s.hash_bits;
  s.hash_mask = s.hash_size - 1;
  s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH);

  s.window = new utils.Buf8(s.w_size * 2);
  s.head = new utils.Buf16(s.hash_size);
  s.prev = new utils.Buf16(s.w_size);

  // Don't need mem init magic for JS.
  //s.high_water = 0;  /* nothing written to s->window yet */

  s.lit_bufsize = 1 << (memLevel + 6); /* 16K elements by default */

  s.pending_buf_size = s.lit_bufsize * 4;

  //overlay = (ushf *) ZALLOC(strm, s->lit_bufsize, sizeof(ush)+2);
  //s->pending_buf = (uchf *) overlay;
  s.pending_buf = new utils.Buf8(s.pending_buf_size);

  // It is offset from `s.pending_buf` (size is `s.lit_bufsize * 2`)
  //s->d_buf = overlay + s->lit_bufsize/sizeof(ush);
  s.d_buf = 1 * s.lit_bufsize;

  //s->l_buf = s->pending_buf + (1+sizeof(ush))*s->lit_bufsize;
  s.l_buf = (1 + 2) * s.lit_bufsize;

  s.level = level;
  s.strategy = strategy;
  s.method = method;

  return deflateReset(strm);
}

function deflateInit(strm, level) {
  return deflateInit2(strm, level, Z_DEFLATED, MAX_WBITS, DEF_MEM_LEVEL, Z_DEFAULT_STRATEGY);
}


function deflate(strm, flush) {
  var old_flush, s;
  var beg, val; // for gzip header write only

  if (!strm || !strm.state ||
    flush > Z_BLOCK || flush < 0) {
    return strm ? err(strm, Z_STREAM_ERROR) : Z_STREAM_ERROR;
  }

  s = strm.state;

  if (!strm.output ||
      (!strm.input && strm.avail_in !== 0) ||
      (s.status === FINISH_STATE && flush !== Z_FINISH)) {
    return err(strm, (strm.avail_out === 0) ? Z_BUF_ERROR : Z_STREAM_ERROR);
  }

  s.strm = strm; /* just in case */
  old_flush = s.last_flush;
  s.last_flush = flush;

  /* Write the header */
  if (s.status === INIT_STATE) {

    if (s.wrap === 2) { // GZIP header
      strm.adler = 0;  //crc32(0L, Z_NULL, 0);
      put_byte(s, 31);
      put_byte(s, 139);
      put_byte(s, 8);
      if (!s.gzhead) { // s->gzhead == Z_NULL
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, s.level === 9 ? 2 :
                    (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ?
                     4 : 0));
        put_byte(s, OS_CODE);
        s.status = BUSY_STATE;
      }
      else {
        put_byte(s, (s.gzhead.text ? 1 : 0) +
                    (s.gzhead.hcrc ? 2 : 0) +
                    (!s.gzhead.extra ? 0 : 4) +
                    (!s.gzhead.name ? 0 : 8) +
                    (!s.gzhead.comment ? 0 : 16)
        );
        put_byte(s, s.gzhead.time & 0xff);
        put_byte(s, (s.gzhead.time >> 8) & 0xff);
        put_byte(s, (s.gzhead.time >> 16) & 0xff);
        put_byte(s, (s.gzhead.time >> 24) & 0xff);
        put_byte(s, s.level === 9 ? 2 :
                    (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ?
                     4 : 0));
        put_byte(s, s.gzhead.os & 0xff);
        if (s.gzhead.extra && s.gzhead.extra.length) {
          put_byte(s, s.gzhead.extra.length & 0xff);
          put_byte(s, (s.gzhead.extra.length >> 8) & 0xff);
        }
        if (s.gzhead.hcrc) {
          strm.adler = crc32(strm.adler, s.pending_buf, s.pending, 0);
        }
        s.gzindex = 0;
        s.status = EXTRA_STATE;
      }
    }
    else // DEFLATE header
    {
      var header = (Z_DEFLATED + ((s.w_bits - 8) << 4)) << 8;
      var level_flags = -1;

      if (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2) {
        level_flags = 0;
      } else if (s.level < 6) {
        level_flags = 1;
      } else if (s.level === 6) {
        level_flags = 2;
      } else {
        level_flags = 3;
      }
      header |= (level_flags << 6);
      if (s.strstart !== 0) { header |= PRESET_DICT; }
      header += 31 - (header % 31);

      s.status = BUSY_STATE;
      putShortMSB(s, header);

      /* Save the adler32 of the preset dictionary: */
      if (s.strstart !== 0) {
        putShortMSB(s, strm.adler >>> 16);
        putShortMSB(s, strm.adler & 0xffff);
      }
      strm.adler = 1; // adler32(0L, Z_NULL, 0);
    }
  }

//#ifdef GZIP
  if (s.status === EXTRA_STATE) {
    if (s.gzhead.extra/* != Z_NULL*/) {
      beg = s.pending;  /* start of bytes to update crc */

      while (s.gzindex < (s.gzhead.extra.length & 0xffff)) {
        if (s.pending === s.pending_buf_size) {
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
          flush_pending(strm);
          beg = s.pending;
          if (s.pending === s.pending_buf_size) {
            break;
          }
        }
        put_byte(s, s.gzhead.extra[s.gzindex] & 0xff);
        s.gzindex++;
      }
      if (s.gzhead.hcrc && s.pending > beg) {
        strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
      }
      if (s.gzindex === s.gzhead.extra.length) {
        s.gzindex = 0;
        s.status = NAME_STATE;
      }
    }
    else {
      s.status = NAME_STATE;
    }
  }
  if (s.status === NAME_STATE) {
    if (s.gzhead.name/* != Z_NULL*/) {
      beg = s.pending;  /* start of bytes to update crc */
      //int val;

      do {
        if (s.pending === s.pending_buf_size) {
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
          flush_pending(strm);
          beg = s.pending;
          if (s.pending === s.pending_buf_size) {
            val = 1;
            break;
          }
        }
        // JS specific: little magic to add zero terminator to end of string
        if (s.gzindex < s.gzhead.name.length) {
          val = s.gzhead.name.charCodeAt(s.gzindex++) & 0xff;
        } else {
          val = 0;
        }
        put_byte(s, val);
      } while (val !== 0);

      if (s.gzhead.hcrc && s.pending > beg) {
        strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
      }
      if (val === 0) {
        s.gzindex = 0;
        s.status = COMMENT_STATE;
      }
    }
    else {
      s.status = COMMENT_STATE;
    }
  }
  if (s.status === COMMENT_STATE) {
    if (s.gzhead.comment/* != Z_NULL*/) {
      beg = s.pending;  /* start of bytes to update crc */
      //int val;

      do {
        if (s.pending === s.pending_buf_size) {
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
          flush_pending(strm);
          beg = s.pending;
          if (s.pending === s.pending_buf_size) {
            val = 1;
            break;
          }
        }
        // JS specific: little magic to add zero terminator to end of string
        if (s.gzindex < s.gzhead.comment.length) {
          val = s.gzhead.comment.charCodeAt(s.gzindex++) & 0xff;
        } else {
          val = 0;
        }
        put_byte(s, val);
      } while (val !== 0);

      if (s.gzhead.hcrc && s.pending > beg) {
        strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
      }
      if (val === 0) {
        s.status = HCRC_STATE;
      }
    }
    else {
      s.status = HCRC_STATE;
    }
  }
  if (s.status === HCRC_STATE) {
    if (s.gzhead.hcrc) {
      if (s.pending + 2 > s.pending_buf_size) {
        flush_pending(strm);
      }
      if (s.pending + 2 <= s.pending_buf_size) {
        put_byte(s, strm.adler & 0xff);
        put_byte(s, (strm.adler >> 8) & 0xff);
        strm.adler = 0; //crc32(0L, Z_NULL, 0);
        s.status = BUSY_STATE;
      }
    }
    else {
      s.status = BUSY_STATE;
    }
  }
//#endif

  /* Flush as much pending output as possible */
  if (s.pending !== 0) {
    flush_pending(strm);
    if (strm.avail_out === 0) {
      /* Since avail_out is 0, deflate will be called again with
       * more output space, but possibly with both pending and
       * avail_in equal to zero. There won't be anything to do,
       * but this is not an error situation so make sure we
       * return OK instead of BUF_ERROR at next call of deflate:
       */
      s.last_flush = -1;
      return Z_OK;
    }

    /* Make sure there is something to do and avoid duplicate consecutive
     * flushes. For repeated and useless calls with Z_FINISH, we keep
     * returning Z_STREAM_END instead of Z_BUF_ERROR.
     */
  } else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) &&
    flush !== Z_FINISH) {
    return err(strm, Z_BUF_ERROR);
  }

  /* User must not provide more input after the first FINISH: */
  if (s.status === FINISH_STATE && strm.avail_in !== 0) {
    return err(strm, Z_BUF_ERROR);
  }

  /* Start a new block or continue the current one.
   */
  if (strm.avail_in !== 0 || s.lookahead !== 0 ||
    (flush !== Z_NO_FLUSH && s.status !== FINISH_STATE)) {
    var bstate = (s.strategy === Z_HUFFMAN_ONLY) ? deflate_huff(s, flush) :
      (s.strategy === Z_RLE ? deflate_rle(s, flush) :
        configuration_table[s.level].func(s, flush));

    if (bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) {
      s.status = FINISH_STATE;
    }
    if (bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED) {
      if (strm.avail_out === 0) {
        s.last_flush = -1;
        /* avoid BUF_ERROR next call, see above */
      }
      return Z_OK;
      /* If flush != Z_NO_FLUSH && avail_out == 0, the next call
       * of deflate should use the same flush parameter to make sure
       * that the flush is complete. So we don't have to output an
       * empty block here, this will be done at next call. This also
       * ensures that for a very small output buffer, we emit at most
       * one empty block.
       */
    }
    if (bstate === BS_BLOCK_DONE) {
      if (flush === Z_PARTIAL_FLUSH) {
        trees._tr_align(s);
      }
      else if (flush !== Z_BLOCK) { /* FULL_FLUSH or SYNC_FLUSH */

        trees._tr_stored_block(s, 0, 0, false);
        /* For a full flush, this empty block will be recognized
         * as a special marker by inflate_sync().
         */
        if (flush === Z_FULL_FLUSH) {
          /*** CLEAR_HASH(s); ***/             /* forget history */
          zero(s.head); // Fill with NIL (= 0);

          if (s.lookahead === 0) {
            s.strstart = 0;
            s.block_start = 0;
            s.insert = 0;
          }
        }
      }
      flush_pending(strm);
      if (strm.avail_out === 0) {
        s.last_flush = -1; /* avoid BUF_ERROR at next call, see above */
        return Z_OK;
      }
    }
  }
  //Assert(strm->avail_out > 0, "bug2");
  //if (strm.avail_out <= 0) { throw new Error("bug2");}

  if (flush !== Z_FINISH) { return Z_OK; }
  if (s.wrap <= 0) { return Z_STREAM_END; }

  /* Write the trailer */
  if (s.wrap === 2) {
    put_byte(s, strm.adler & 0xff);
    put_byte(s, (strm.adler >> 8) & 0xff);
    put_byte(s, (strm.adler >> 16) & 0xff);
    put_byte(s, (strm.adler >> 24) & 0xff);
    put_byte(s, strm.total_in & 0xff);
    put_byte(s, (strm.total_in >> 8) & 0xff);
    put_byte(s, (strm.total_in >> 16) & 0xff);
    put_byte(s, (strm.total_in >> 24) & 0xff);
  }
  else
  {
    putShortMSB(s, strm.adler >>> 16);
    putShortMSB(s, strm.adler & 0xffff);
  }

  flush_pending(strm);
  /* If avail_out is zero, the application will call deflate again
   * to flush the rest.
   */
  if (s.wrap > 0) { s.wrap = -s.wrap; }
  /* write the trailer only once! */
  return s.pending !== 0 ? Z_OK : Z_STREAM_END;
}

function deflateEnd(strm) {
  var status;

  if (!strm/*== Z_NULL*/ || !strm.state/*== Z_NULL*/) {
    return Z_STREAM_ERROR;
  }

  status = strm.state.status;
  if (status !== INIT_STATE &&
    status !== EXTRA_STATE &&
    status !== NAME_STATE &&
    status !== COMMENT_STATE &&
    status !== HCRC_STATE &&
    status !== BUSY_STATE &&
    status !== FINISH_STATE
  ) {
    return err(strm, Z_STREAM_ERROR);
  }

  strm.state = null;

  return status === BUSY_STATE ? err(strm, Z_DATA_ERROR) : Z_OK;
}


/* =========================================================================
 * Initializes the compression dictionary from the given byte
 * sequence without producing any compressed output.
 */
function deflateSetDictionary(strm, dictionary) {
  var dictLength = dictionary.length;

  var s;
  var str, n;
  var wrap;
  var avail;
  var next;
  var input;
  var tmpDict;

  if (!strm/*== Z_NULL*/ || !strm.state/*== Z_NULL*/) {
    return Z_STREAM_ERROR;
  }

  s = strm.state;
  wrap = s.wrap;

  if (wrap === 2 || (wrap === 1 && s.status !== INIT_STATE) || s.lookahead) {
    return Z_STREAM_ERROR;
  }

  /* when using zlib wrappers, compute Adler-32 for provided dictionary */
  if (wrap === 1) {
    /* adler32(strm->adler, dictionary, dictLength); */
    strm.adler = adler32(strm.adler, dictionary, dictLength, 0);
  }

  s.wrap = 0;   /* avoid computing Adler-32 in read_buf */

  /* if dictionary would fill window, just replace the history */
  if (dictLength >= s.w_size) {
    if (wrap === 0) {            /* already empty otherwise */
      /*** CLEAR_HASH(s); ***/
      zero(s.head); // Fill with NIL (= 0);
      s.strstart = 0;
      s.block_start = 0;
      s.insert = 0;
    }
    /* use the tail */
    // dictionary = dictionary.slice(dictLength - s.w_size);
    tmpDict = new utils.Buf8(s.w_size);
    utils.arraySet(tmpDict, dictionary, dictLength - s.w_size, s.w_size, 0);
    dictionary = tmpDict;
    dictLength = s.w_size;
  }
  /* insert dictionary into window and hash */
  avail = strm.avail_in;
  next = strm.next_in;
  input = strm.input;
  strm.avail_in = dictLength;
  strm.next_in = 0;
  strm.input = dictionary;
  fill_window(s);
  while (s.lookahead >= MIN_MATCH) {
    str = s.strstart;
    n = s.lookahead - (MIN_MATCH - 1);
    do {
      /* UPDATE_HASH(s, s->ins_h, s->window[str + MIN_MATCH-1]); */
      s.ins_h = ((s.ins_h << s.hash_shift) ^ s.window[str + MIN_MATCH - 1]) & s.hash_mask;

      s.prev[str & s.w_mask] = s.head[s.ins_h];

      s.head[s.ins_h] = str;
      str++;
    } while (--n);
    s.strstart = str;
    s.lookahead = MIN_MATCH - 1;
    fill_window(s);
  }
  s.strstart += s.lookahead;
  s.block_start = s.strstart;
  s.insert = s.lookahead;
  s.lookahead = 0;
  s.match_length = s.prev_length = MIN_MATCH - 1;
  s.match_available = 0;
  strm.next_in = next;
  strm.input = input;
  strm.avail_in = avail;
  s.wrap = wrap;
  return Z_OK;
}


exports.deflateInit = deflateInit;
exports.deflateInit2 = deflateInit2;
exports.deflateReset = deflateReset;
exports.deflateResetKeep = deflateResetKeep;
exports.deflateSetHeader = deflateSetHeader;
exports.deflate = deflate;
exports.deflateEnd = deflateEnd;
exports.deflateSetDictionary = deflateSetDictionary;
exports.deflateInfo = 'pako deflate (from Nodeca project)';

/* Not implemented
exports.deflateBound = deflateBound;
exports.deflateCopy = deflateCopy;
exports.deflateParams = deflateParams;
exports.deflatePending = deflatePending;
exports.deflatePrime = deflatePrime;
exports.deflateTune = deflateTune;
*/

},
function(module,exports,getModule){
'use strict';

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

/* eslint-disable space-unary-ops */

var utils = getModule(1);

/* Public constants ==========================================================*/
/* ===========================================================================*/


//var Z_FILTERED          = 1;
//var Z_HUFFMAN_ONLY      = 2;
//var Z_RLE               = 3;
var Z_FIXED               = 4;
//var Z_DEFAULT_STRATEGY  = 0;

/* Possible values of the data_type field (though see inflate()) */
var Z_BINARY              = 0;
var Z_TEXT                = 1;
//var Z_ASCII             = 1; // = Z_TEXT
var Z_UNKNOWN             = 2;

/*============================================================================*/


function zero(buf) { var len = buf.length; while (--len >= 0) { buf[len] = 0; } }

// From zutil.h

var STORED_BLOCK = 0;
var STATIC_TREES = 1;
var DYN_TREES    = 2;
/* The three kinds of block type */

var MIN_MATCH    = 3;
var MAX_MATCH    = 258;
/* The minimum and maximum match lengths */

// From deflate.h
/* ===========================================================================
 * Internal compression state.
 */

var LENGTH_CODES  = 29;
/* number of length codes, not counting the special END_BLOCK code */

var LITERALS      = 256;
/* number of literal bytes 0..255 */

var L_CODES       = LITERALS + 1 + LENGTH_CODES;
/* number of Literal or Length codes, including the END_BLOCK code */

var D_CODES       = 30;
/* number of distance codes */

var BL_CODES      = 19;
/* number of codes used to transfer the bit lengths */

var HEAP_SIZE     = 2 * L_CODES + 1;
/* maximum heap size */

var MAX_BITS      = 15;
/* All codes must not exceed MAX_BITS bits */

var Buf_size      = 16;
/* size of bit buffer in bi_buf */


/* ===========================================================================
 * Constants
 */

var MAX_BL_BITS = 7;
/* Bit length codes must not exceed MAX_BL_BITS bits */

var END_BLOCK   = 256;
/* end of block literal code */

var REP_3_6     = 16;
/* repeat previous bit length 3-6 times (2 bits of repeat count) */

var REPZ_3_10   = 17;
/* repeat a zero length 3-10 times  (3 bits of repeat count) */

var REPZ_11_138 = 18;
/* repeat a zero length 11-138 times  (7 bits of repeat count) */

/* eslint-disable comma-spacing,array-bracket-spacing */
var extra_lbits =   /* extra bits for each length code */
  [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];

var extra_dbits =   /* extra bits for each distance code */
  [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];

var extra_blbits =  /* extra bits for each bit length code */
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7];

var bl_order =
  [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
/* eslint-enable comma-spacing,array-bracket-spacing */

/* The lengths of the bit length codes are sent in order of decreasing
 * probability, to avoid transmitting the lengths for unused bit length codes.
 */

/* ===========================================================================
 * Local data. These are initialized only once.
 */

// We pre-fill arrays with 0 to avoid uninitialized gaps

var DIST_CODE_LEN = 512; /* see definition of array dist_code below */

// !!!! Use flat array instead of structure, Freq = i*2, Len = i*2+1
var static_ltree  = new Array((L_CODES + 2) * 2);
zero(static_ltree);
/* The static literal tree. Since the bit lengths are imposed, there is no
 * need for the L_CODES extra codes used during heap construction. However
 * The codes 286 and 287 are needed to build a canonical tree (see _tr_init
 * below).
 */

var static_dtree  = new Array(D_CODES * 2);
zero(static_dtree);
/* The static distance tree. (Actually a trivial tree since all codes use
 * 5 bits.)
 */

var _dist_code    = new Array(DIST_CODE_LEN);
zero(_dist_code);
/* Distance codes. The first 256 values correspond to the distances
 * 3 .. 258, the last 256 values correspond to the top 8 bits of
 * the 15 bit distances.
 */

var _length_code  = new Array(MAX_MATCH - MIN_MATCH + 1);
zero(_length_code);
/* length code for each normalized match length (0 == MIN_MATCH) */

var base_length   = new Array(LENGTH_CODES);
zero(base_length);
/* First normalized length for each code (0 = MIN_MATCH) */

var base_dist     = new Array(D_CODES);
zero(base_dist);
/* First normalized distance for each code (0 = distance of 1) */


function StaticTreeDesc(static_tree, extra_bits, extra_base, elems, max_length) {

  this.static_tree  = static_tree;  /* static tree or NULL */
  this.extra_bits   = extra_bits;   /* extra bits for each code or NULL */
  this.extra_base   = extra_base;   /* base index for extra_bits */
  this.elems        = elems;        /* max number of elements in the tree */
  this.max_length   = max_length;   /* max bit length for the codes */

  // show if `static_tree` has data or dummy - needed for monomorphic objects
  this.has_stree    = static_tree && static_tree.length;
}


var static_l_desc;
var static_d_desc;
var static_bl_desc;


function TreeDesc(dyn_tree, stat_desc) {
  this.dyn_tree = dyn_tree;     /* the dynamic tree */
  this.max_code = 0;            /* largest code with non zero frequency */
  this.stat_desc = stat_desc;   /* the corresponding static tree */
}



function d_code(dist) {
  return dist < 256 ? _dist_code[dist] : _dist_code[256 + (dist >>> 7)];
}


/* ===========================================================================
 * Output a short LSB first on the stream.
 * IN assertion: there is enough room in pendingBuf.
 */
function put_short(s, w) {
//    put_byte(s, (uch)((w) & 0xff));
//    put_byte(s, (uch)((ush)(w) >> 8));
  s.pending_buf[s.pending++] = (w) & 0xff;
  s.pending_buf[s.pending++] = (w >>> 8) & 0xff;
}


/* ===========================================================================
 * Send a value on a given number of bits.
 * IN assertion: length <= 16 and value fits in length bits.
 */
function send_bits(s, value, length) {
  if (s.bi_valid > (Buf_size - length)) {
    s.bi_buf |= (value << s.bi_valid) & 0xffff;
    put_short(s, s.bi_buf);
    s.bi_buf = value >> (Buf_size - s.bi_valid);
    s.bi_valid += length - Buf_size;
  } else {
    s.bi_buf |= (value << s.bi_valid) & 0xffff;
    s.bi_valid += length;
  }
}


function send_code(s, c, tree) {
  send_bits(s, tree[c * 2]/*.Code*/, tree[c * 2 + 1]/*.Len*/);
}


/* ===========================================================================
 * Reverse the first len bits of a code, using straightforward code (a faster
 * method would use a table)
 * IN assertion: 1 <= len <= 15
 */
function bi_reverse(code, len) {
  var res = 0;
  do {
    res |= code & 1;
    code >>>= 1;
    res <<= 1;
  } while (--len > 0);
  return res >>> 1;
}


/* ===========================================================================
 * Flush the bit buffer, keeping at most 7 bits in it.
 */
function bi_flush(s) {
  if (s.bi_valid === 16) {
    put_short(s, s.bi_buf);
    s.bi_buf = 0;
    s.bi_valid = 0;

  } else if (s.bi_valid >= 8) {
    s.pending_buf[s.pending++] = s.bi_buf & 0xff;
    s.bi_buf >>= 8;
    s.bi_valid -= 8;
  }
}


/* ===========================================================================
 * Compute the optimal bit lengths for a tree and update the total bit length
 * for the current block.
 * IN assertion: the fields freq and dad are set, heap[heap_max] and
 *    above are the tree nodes sorted by increasing frequency.
 * OUT assertions: the field len is set to the optimal bit length, the
 *     array bl_count contains the frequencies for each bit length.
 *     The length opt_len is updated; static_len is also updated if stree is
 *     not null.
 */
function gen_bitlen(s, desc)
//    deflate_state *s;
//    tree_desc *desc;    /* the tree descriptor */
{
  var tree            = desc.dyn_tree;
  var max_code        = desc.max_code;
  var stree           = desc.stat_desc.static_tree;
  var has_stree       = desc.stat_desc.has_stree;
  var extra           = desc.stat_desc.extra_bits;
  var base            = desc.stat_desc.extra_base;
  var max_length      = desc.stat_desc.max_length;
  var h;              /* heap index */
  var n, m;           /* iterate over the tree elements */
  var bits;           /* bit length */
  var xbits;          /* extra bits */
  var f;              /* frequency */
  var overflow = 0;   /* number of elements with bit length too large */

  for (bits = 0; bits <= MAX_BITS; bits++) {
    s.bl_count[bits] = 0;
  }

  /* In a first pass, compute the optimal bit lengths (which may
   * overflow in the case of the bit length tree).
   */
  tree[s.heap[s.heap_max] * 2 + 1]/*.Len*/ = 0; /* root of the heap */

  for (h = s.heap_max + 1; h < HEAP_SIZE; h++) {
    n = s.heap[h];
    bits = tree[tree[n * 2 + 1]/*.Dad*/ * 2 + 1]/*.Len*/ + 1;
    if (bits > max_length) {
      bits = max_length;
      overflow++;
    }
    tree[n * 2 + 1]/*.Len*/ = bits;
    /* We overwrite tree[n].Dad which is no longer needed */

    if (n > max_code) { continue; } /* not a leaf node */

    s.bl_count[bits]++;
    xbits = 0;
    if (n >= base) {
      xbits = extra[n - base];
    }
    f = tree[n * 2]/*.Freq*/;
    s.opt_len += f * (bits + xbits);
    if (has_stree) {
      s.static_len += f * (stree[n * 2 + 1]/*.Len*/ + xbits);
    }
  }
  if (overflow === 0) { return; }

  // Trace((stderr,"\nbit length overflow\n"));
  /* This happens for example on obj2 and pic of the Calgary corpus */

  /* Find the first bit length which could increase: */
  do {
    bits = max_length - 1;
    while (s.bl_count[bits] === 0) { bits--; }
    s.bl_count[bits]--;      /* move one leaf down the tree */
    s.bl_count[bits + 1] += 2; /* move one overflow item as its brother */
    s.bl_count[max_length]--;
    /* The brother of the overflow item also moves one step up,
     * but this does not affect bl_count[max_length]
     */
    overflow -= 2;
  } while (overflow > 0);

  /* Now recompute all bit lengths, scanning in increasing frequency.
   * h is still equal to HEAP_SIZE. (It is simpler to reconstruct all
   * lengths instead of fixing only the wrong ones. This idea is taken
   * from 'ar' written by Haruhiko Okumura.)
   */
  for (bits = max_length; bits !== 0; bits--) {
    n = s.bl_count[bits];
    while (n !== 0) {
      m = s.heap[--h];
      if (m > max_code) { continue; }
      if (tree[m * 2 + 1]/*.Len*/ !== bits) {
        // Trace((stderr,"code %d bits %d->%d\n", m, tree[m].Len, bits));
        s.opt_len += (bits - tree[m * 2 + 1]/*.Len*/) * tree[m * 2]/*.Freq*/;
        tree[m * 2 + 1]/*.Len*/ = bits;
      }
      n--;
    }
  }
}


/* ===========================================================================
 * Generate the codes for a given tree and bit counts (which need not be
 * optimal).
 * IN assertion: the array bl_count contains the bit length statistics for
 * the given tree and the field len is set for all tree elements.
 * OUT assertion: the field code is set for all tree elements of non
 *     zero code length.
 */
function gen_codes(tree, max_code, bl_count)
//    ct_data *tree;             /* the tree to decorate */
//    int max_code;              /* largest code with non zero frequency */
//    ushf *bl_count;            /* number of codes at each bit length */
{
  var next_code = new Array(MAX_BITS + 1); /* next code value for each bit length */
  var code = 0;              /* running code value */
  var bits;                  /* bit index */
  var n;                     /* code index */

  /* The distribution counts are first used to generate the code values
   * without bit reversal.
   */
  for (bits = 1; bits <= MAX_BITS; bits++) {
    next_code[bits] = code = (code + bl_count[bits - 1]) << 1;
  }
  /* Check that the bit counts in bl_count are consistent. The last code
   * must be all ones.
   */
  //Assert (code + bl_count[MAX_BITS]-1 == (1<<MAX_BITS)-1,
  //        "inconsistent bit counts");
  //Tracev((stderr,"\ngen_codes: max_code %d ", max_code));

  for (n = 0;  n <= max_code; n++) {
    var len = tree[n * 2 + 1]/*.Len*/;
    if (len === 0) { continue; }
    /* Now reverse the bits */
    tree[n * 2]/*.Code*/ = bi_reverse(next_code[len]++, len);

    //Tracecv(tree != static_ltree, (stderr,"\nn %3d %c l %2d c %4x (%x) ",
    //     n, (isgraph(n) ? n : ' '), len, tree[n].Code, next_code[len]-1));
  }
}


/* ===========================================================================
 * Initialize the various 'constant' tables.
 */
function tr_static_init() {
  var n;        /* iterates over tree elements */
  var bits;     /* bit counter */
  var length;   /* length value */
  var code;     /* code value */
  var dist;     /* distance index */
  var bl_count = new Array(MAX_BITS + 1);
  /* number of codes at each bit length for an optimal tree */

  // do check in _tr_init()
  //if (static_init_done) return;

  /* For some embedded targets, global variables are not initialized: */
/*#ifdef NO_INIT_GLOBAL_POINTERS
  static_l_desc.static_tree = static_ltree;
  static_l_desc.extra_bits = extra_lbits;
  static_d_desc.static_tree = static_dtree;
  static_d_desc.extra_bits = extra_dbits;
  static_bl_desc.extra_bits = extra_blbits;
#endif*/

  /* Initialize the mapping length (0..255) -> length code (0..28) */
  length = 0;
  for (code = 0; code < LENGTH_CODES - 1; code++) {
    base_length[code] = length;
    for (n = 0; n < (1 << extra_lbits[code]); n++) {
      _length_code[length++] = code;
    }
  }
  //Assert (length == 256, "tr_static_init: length != 256");
  /* Note that the length 255 (match length 258) can be represented
   * in two different ways: code 284 + 5 bits or code 285, so we
   * overwrite length_code[255] to use the best encoding:
   */
  _length_code[length - 1] = code;

  /* Initialize the mapping dist (0..32K) -> dist code (0..29) */
  dist = 0;
  for (code = 0; code < 16; code++) {
    base_dist[code] = dist;
    for (n = 0; n < (1 << extra_dbits[code]); n++) {
      _dist_code[dist++] = code;
    }
  }
  //Assert (dist == 256, "tr_static_init: dist != 256");
  dist >>= 7; /* from now on, all distances are divided by 128 */
  for (; code < D_CODES; code++) {
    base_dist[code] = dist << 7;
    for (n = 0; n < (1 << (extra_dbits[code] - 7)); n++) {
      _dist_code[256 + dist++] = code;
    }
  }
  //Assert (dist == 256, "tr_static_init: 256+dist != 512");

  /* Construct the codes of the static literal tree */
  for (bits = 0; bits <= MAX_BITS; bits++) {
    bl_count[bits] = 0;
  }

  n = 0;
  while (n <= 143) {
    static_ltree[n * 2 + 1]/*.Len*/ = 8;
    n++;
    bl_count[8]++;
  }
  while (n <= 255) {
    static_ltree[n * 2 + 1]/*.Len*/ = 9;
    n++;
    bl_count[9]++;
  }
  while (n <= 279) {
    static_ltree[n * 2 + 1]/*.Len*/ = 7;
    n++;
    bl_count[7]++;
  }
  while (n <= 287) {
    static_ltree[n * 2 + 1]/*.Len*/ = 8;
    n++;
    bl_count[8]++;
  }
  /* Codes 286 and 287 do not exist, but we must include them in the
   * tree construction to get a canonical Huffman tree (longest code
   * all ones)
   */
  gen_codes(static_ltree, L_CODES + 1, bl_count);

  /* The static distance tree is trivial: */
  for (n = 0; n < D_CODES; n++) {
    static_dtree[n * 2 + 1]/*.Len*/ = 5;
    static_dtree[n * 2]/*.Code*/ = bi_reverse(n, 5);
  }

  // Now data ready and we can init static trees
  static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, LITERALS + 1, L_CODES, MAX_BITS);
  static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0,          D_CODES, MAX_BITS);
  static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0,         BL_CODES, MAX_BL_BITS);

  //static_init_done = true;
}


/* ===========================================================================
 * Initialize a new block.
 */
function init_block(s) {
  var n; /* iterates over tree elements */

  /* Initialize the trees. */
  for (n = 0; n < L_CODES;  n++) { s.dyn_ltree[n * 2]/*.Freq*/ = 0; }
  for (n = 0; n < D_CODES;  n++) { s.dyn_dtree[n * 2]/*.Freq*/ = 0; }
  for (n = 0; n < BL_CODES; n++) { s.bl_tree[n * 2]/*.Freq*/ = 0; }

  s.dyn_ltree[END_BLOCK * 2]/*.Freq*/ = 1;
  s.opt_len = s.static_len = 0;
  s.last_lit = s.matches = 0;
}


/* ===========================================================================
 * Flush the bit buffer and align the output on a byte boundary
 */
function bi_windup(s)
{
  if (s.bi_valid > 8) {
    put_short(s, s.bi_buf);
  } else if (s.bi_valid > 0) {
    //put_byte(s, (Byte)s->bi_buf);
    s.pending_buf[s.pending++] = s.bi_buf;
  }
  s.bi_buf = 0;
  s.bi_valid = 0;
}

/* ===========================================================================
 * Copy a stored block, storing first the length and its
 * one's complement if requested.
 */
function copy_block(s, buf, len, header)
//DeflateState *s;
//charf    *buf;    /* the input data */
//unsigned len;     /* its length */
//int      header;  /* true if block header must be written */
{
  bi_windup(s);        /* align on byte boundary */

  if (header) {
    put_short(s, len);
    put_short(s, ~len);
  }
//  while (len--) {
//    put_byte(s, *buf++);
//  }
  utils.arraySet(s.pending_buf, s.window, buf, len, s.pending);
  s.pending += len;
}

/* ===========================================================================
 * Compares to subtrees, using the tree depth as tie breaker when
 * the subtrees have equal frequency. This minimizes the worst case length.
 */
function smaller(tree, n, m, depth) {
  var _n2 = n * 2;
  var _m2 = m * 2;
  return (tree[_n2]/*.Freq*/ < tree[_m2]/*.Freq*/ ||
         (tree[_n2]/*.Freq*/ === tree[_m2]/*.Freq*/ && depth[n] <= depth[m]));
}

/* ===========================================================================
 * Restore the heap property by moving down the tree starting at node k,
 * exchanging a node with the smallest of its two sons if necessary, stopping
 * when the heap property is re-established (each father smaller than its
 * two sons).
 */
function pqdownheap(s, tree, k)
//    deflate_state *s;
//    ct_data *tree;  /* the tree to restore */
//    int k;               /* node to move down */
{
  var v = s.heap[k];
  var j = k << 1;  /* left son of k */
  while (j <= s.heap_len) {
    /* Set j to the smallest of the two sons: */
    if (j < s.heap_len &&
      smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) {
      j++;
    }
    /* Exit if v is smaller than both sons */
    if (smaller(tree, v, s.heap[j], s.depth)) { break; }

    /* Exchange v with the smallest son */
    s.heap[k] = s.heap[j];
    k = j;

    /* And continue down the tree, setting j to the left son of k */
    j <<= 1;
  }
  s.heap[k] = v;
}


// inlined manually
// var SMALLEST = 1;

/* ===========================================================================
 * Send the block data compressed using the given Huffman trees
 */
function compress_block(s, ltree, dtree)
//    deflate_state *s;
//    const ct_data *ltree; /* literal tree */
//    const ct_data *dtree; /* distance tree */
{
  var dist;           /* distance of matched string */
  var lc;             /* match length or unmatched char (if dist == 0) */
  var lx = 0;         /* running index in l_buf */
  var code;           /* the code to send */
  var extra;          /* number of extra bits to send */

  if (s.last_lit !== 0) {
    do {
      dist = (s.pending_buf[s.d_buf + lx * 2] << 8) | (s.pending_buf[s.d_buf + lx * 2 + 1]);
      lc = s.pending_buf[s.l_buf + lx];
      lx++;

      if (dist === 0) {
        send_code(s, lc, ltree); /* send a literal byte */
        //Tracecv(isgraph(lc), (stderr," '%c' ", lc));
      } else {
        /* Here, lc is the match length - MIN_MATCH */
        code = _length_code[lc];
        send_code(s, code + LITERALS + 1, ltree); /* send the length code */
        extra = extra_lbits[code];
        if (extra !== 0) {
          lc -= base_length[code];
          send_bits(s, lc, extra);       /* send the extra length bits */
        }
        dist--; /* dist is now the match distance - 1 */
        code = d_code(dist);
        //Assert (code < D_CODES, "bad d_code");

        send_code(s, code, dtree);       /* send the distance code */
        extra = extra_dbits[code];
        if (extra !== 0) {
          dist -= base_dist[code];
          send_bits(s, dist, extra);   /* send the extra distance bits */
        }
      } /* literal or match pair ? */

      /* Check that the overlay between pending_buf and d_buf+l_buf is ok: */
      //Assert((uInt)(s->pending) < s->lit_bufsize + 2*lx,
      //       "pendingBuf overflow");

    } while (lx < s.last_lit);
  }

  send_code(s, END_BLOCK, ltree);
}


/* ===========================================================================
 * Construct one Huffman tree and assigns the code bit strings and lengths.
 * Update the total bit length for the current block.
 * IN assertion: the field freq is set for all tree elements.
 * OUT assertions: the fields len and code are set to the optimal bit length
 *     and corresponding code. The length opt_len is updated; static_len is
 *     also updated if stree is not null. The field max_code is set.
 */
function build_tree(s, desc)
//    deflate_state *s;
//    tree_desc *desc; /* the tree descriptor */
{
  var tree     = desc.dyn_tree;
  var stree    = desc.stat_desc.static_tree;
  var has_stree = desc.stat_desc.has_stree;
  var elems    = desc.stat_desc.elems;
  var n, m;          /* iterate over heap elements */
  var max_code = -1; /* largest code with non zero frequency */
  var node;          /* new node being created */

  /* Construct the initial heap, with least frequent element in
   * heap[SMALLEST]. The sons of heap[n] are heap[2*n] and heap[2*n+1].
   * heap[0] is not used.
   */
  s.heap_len = 0;
  s.heap_max = HEAP_SIZE;

  for (n = 0; n < elems; n++) {
    if (tree[n * 2]/*.Freq*/ !== 0) {
      s.heap[++s.heap_len] = max_code = n;
      s.depth[n] = 0;

    } else {
      tree[n * 2 + 1]/*.Len*/ = 0;
    }
  }

  /* The pkzip format requires that at least one distance code exists,
   * and that at least one bit should be sent even if there is only one
   * possible code. So to avoid special checks later on we force at least
   * two codes of non zero frequency.
   */
  while (s.heap_len < 2) {
    node = s.heap[++s.heap_len] = (max_code < 2 ? ++max_code : 0);
    tree[node * 2]/*.Freq*/ = 1;
    s.depth[node] = 0;
    s.opt_len--;

    if (has_stree) {
      s.static_len -= stree[node * 2 + 1]/*.Len*/;
    }
    /* node is 0 or 1 so it does not have extra bits */
  }
  desc.max_code = max_code;

  /* The elements heap[heap_len/2+1 .. heap_len] are leaves of the tree,
   * establish sub-heaps of increasing lengths:
   */
  for (n = (s.heap_len >> 1/*int /2*/); n >= 1; n--) { pqdownheap(s, tree, n); }

  /* Construct the Huffman tree by repeatedly combining the least two
   * frequent nodes.
   */
  node = elems;              /* next internal node of the tree */
  do {
    //pqremove(s, tree, n);  /* n = node of least frequency */
    /*** pqremove ***/
    n = s.heap[1/*SMALLEST*/];
    s.heap[1/*SMALLEST*/] = s.heap[s.heap_len--];
    pqdownheap(s, tree, 1/*SMALLEST*/);
    /***/

    m = s.heap[1/*SMALLEST*/]; /* m = node of next least frequency */

    s.heap[--s.heap_max] = n; /* keep the nodes sorted by frequency */
    s.heap[--s.heap_max] = m;

    /* Create a new node father of n and m */
    tree[node * 2]/*.Freq*/ = tree[n * 2]/*.Freq*/ + tree[m * 2]/*.Freq*/;
    s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
    tree[n * 2 + 1]/*.Dad*/ = tree[m * 2 + 1]/*.Dad*/ = node;

    /* and insert the new node in the heap */
    s.heap[1/*SMALLEST*/] = node++;
    pqdownheap(s, tree, 1/*SMALLEST*/);

  } while (s.heap_len >= 2);

  s.heap[--s.heap_max] = s.heap[1/*SMALLEST*/];

  /* At this point, the fields freq and dad are set. We can now
   * generate the bit lengths.
   */
  gen_bitlen(s, desc);

  /* The field len is now set, we can generate the bit codes */
  gen_codes(tree, max_code, s.bl_count);
}


/* ===========================================================================
 * Scan a literal or distance tree to determine the frequencies of the codes
 * in the bit length tree.
 */
function scan_tree(s, tree, max_code)
//    deflate_state *s;
//    ct_data *tree;   /* the tree to be scanned */
//    int max_code;    /* and its largest code of non zero frequency */
{
  var n;                     /* iterates over all tree elements */
  var prevlen = -1;          /* last emitted length */
  var curlen;                /* length of current code */

  var nextlen = tree[0 * 2 + 1]/*.Len*/; /* length of next code */

  var count = 0;             /* repeat count of the current code */
  var max_count = 7;         /* max repeat count */
  var min_count = 4;         /* min repeat count */

  if (nextlen === 0) {
    max_count = 138;
    min_count = 3;
  }
  tree[(max_code + 1) * 2 + 1]/*.Len*/ = 0xffff; /* guard */

  for (n = 0; n <= max_code; n++) {
    curlen = nextlen;
    nextlen = tree[(n + 1) * 2 + 1]/*.Len*/;

    if (++count < max_count && curlen === nextlen) {
      continue;

    } else if (count < min_count) {
      s.bl_tree[curlen * 2]/*.Freq*/ += count;

    } else if (curlen !== 0) {

      if (curlen !== prevlen) { s.bl_tree[curlen * 2]/*.Freq*/++; }
      s.bl_tree[REP_3_6 * 2]/*.Freq*/++;

    } else if (count <= 10) {
      s.bl_tree[REPZ_3_10 * 2]/*.Freq*/++;

    } else {
      s.bl_tree[REPZ_11_138 * 2]/*.Freq*/++;
    }

    count = 0;
    prevlen = curlen;

    if (nextlen === 0) {
      max_count = 138;
      min_count = 3;

    } else if (curlen === nextlen) {
      max_count = 6;
      min_count = 3;

    } else {
      max_count = 7;
      min_count = 4;
    }
  }
}


/* ===========================================================================
 * Send a literal or distance tree in compressed form, using the codes in
 * bl_tree.
 */
function send_tree(s, tree, max_code)
//    deflate_state *s;
//    ct_data *tree; /* the tree to be scanned */
//    int max_code;       /* and its largest code of non zero frequency */
{
  var n;                     /* iterates over all tree elements */
  var prevlen = -1;          /* last emitted length */
  var curlen;                /* length of current code */

  var nextlen = tree[0 * 2 + 1]/*.Len*/; /* length of next code */

  var count = 0;             /* repeat count of the current code */
  var max_count = 7;         /* max repeat count */
  var min_count = 4;         /* min repeat count */

  /* tree[max_code+1].Len = -1; */  /* guard already set */
  if (nextlen === 0) {
    max_count = 138;
    min_count = 3;
  }

  for (n = 0; n <= max_code; n++) {
    curlen = nextlen;
    nextlen = tree[(n + 1) * 2 + 1]/*.Len*/;

    if (++count < max_count && curlen === nextlen) {
      continue;

    } else if (count < min_count) {
      do { send_code(s, curlen, s.bl_tree); } while (--count !== 0);

    } else if (curlen !== 0) {
      if (curlen !== prevlen) {
        send_code(s, curlen, s.bl_tree);
        count--;
      }
      //Assert(count >= 3 && count <= 6, " 3_6?");
      send_code(s, REP_3_6, s.bl_tree);
      send_bits(s, count - 3, 2);

    } else if (count <= 10) {
      send_code(s, REPZ_3_10, s.bl_tree);
      send_bits(s, count - 3, 3);

    } else {
      send_code(s, REPZ_11_138, s.bl_tree);
      send_bits(s, count - 11, 7);
    }

    count = 0;
    prevlen = curlen;
    if (nextlen === 0) {
      max_count = 138;
      min_count = 3;

    } else if (curlen === nextlen) {
      max_count = 6;
      min_count = 3;

    } else {
      max_count = 7;
      min_count = 4;
    }
  }
}


/* ===========================================================================
 * Construct the Huffman tree for the bit lengths and return the index in
 * bl_order of the last bit length code to send.
 */
function build_bl_tree(s) {
  var max_blindex;  /* index of last bit length code of non zero freq */

  /* Determine the bit length frequencies for literal and distance trees */
  scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
  scan_tree(s, s.dyn_dtree, s.d_desc.max_code);

  /* Build the bit length tree: */
  build_tree(s, s.bl_desc);
  /* opt_len now includes the length of the tree representations, except
   * the lengths of the bit lengths codes and the 5+5+4 bits for the counts.
   */

  /* Determine the number of bit length codes to send. The pkzip format
   * requires that at least 4 bit length codes be sent. (appnote.txt says
   * 3 but the actual value used is 4.)
   */
  for (max_blindex = BL_CODES - 1; max_blindex >= 3; max_blindex--) {
    if (s.bl_tree[bl_order[max_blindex] * 2 + 1]/*.Len*/ !== 0) {
      break;
    }
  }
  /* Update opt_len to include the bit length tree and counts */
  s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
  //Tracev((stderr, "\ndyn trees: dyn %ld, stat %ld",
  //        s->opt_len, s->static_len));

  return max_blindex;
}


/* ===========================================================================
 * Send the header for a block using dynamic Huffman trees: the counts, the
 * lengths of the bit length codes, the literal tree and the distance tree.
 * IN assertion: lcodes >= 257, dcodes >= 1, blcodes >= 4.
 */
function send_all_trees(s, lcodes, dcodes, blcodes)
//    deflate_state *s;
//    int lcodes, dcodes, blcodes; /* number of codes for each tree */
{
  var rank;                    /* index in bl_order */

  //Assert (lcodes >= 257 && dcodes >= 1 && blcodes >= 4, "not enough codes");
  //Assert (lcodes <= L_CODES && dcodes <= D_CODES && blcodes <= BL_CODES,
  //        "too many codes");
  //Tracev((stderr, "\nbl counts: "));
  send_bits(s, lcodes - 257, 5); /* not +255 as stated in appnote.txt */
  send_bits(s, dcodes - 1,   5);
  send_bits(s, blcodes - 4,  4); /* not -3 as stated in appnote.txt */
  for (rank = 0; rank < blcodes; rank++) {
    //Tracev((stderr, "\nbl code %2d ", bl_order[rank]));
    send_bits(s, s.bl_tree[bl_order[rank] * 2 + 1]/*.Len*/, 3);
  }
  //Tracev((stderr, "\nbl tree: sent %ld", s->bits_sent));

  send_tree(s, s.dyn_ltree, lcodes - 1); /* literal tree */
  //Tracev((stderr, "\nlit tree: sent %ld", s->bits_sent));

  send_tree(s, s.dyn_dtree, dcodes - 1); /* distance tree */
  //Tracev((stderr, "\ndist tree: sent %ld", s->bits_sent));
}


/* ===========================================================================
 * Check if the data type is TEXT or BINARY, using the following algorithm:
 * - TEXT if the two conditions below are satisfied:
 *    a) There are no non-portable control characters belonging to the
 *       "black list" (0..6, 14..25, 28..31).
 *    b) There is at least one printable character belonging to the
 *       "white list" (9 {TAB}, 10 {LF}, 13 {CR}, 32..255).
 * - BINARY otherwise.
 * - The following partially-portable control characters form a
 *   "gray list" that is ignored in this detection algorithm:
 *   (7 {BEL}, 8 {BS}, 11 {VT}, 12 {FF}, 26 {SUB}, 27 {ESC}).
 * IN assertion: the fields Freq of dyn_ltree are set.
 */
function detect_data_type(s) {
  /* black_mask is the bit mask of black-listed bytes
   * set bits 0..6, 14..25, and 28..31
   * 0xf3ffc07f = binary 11110011111111111100000001111111
   */
  var black_mask = 0xf3ffc07f;
  var n;

  /* Check for non-textual ("black-listed") bytes. */
  for (n = 0; n <= 31; n++, black_mask >>>= 1) {
    if ((black_mask & 1) && (s.dyn_ltree[n * 2]/*.Freq*/ !== 0)) {
      return Z_BINARY;
    }
  }

  /* Check for textual ("white-listed") bytes. */
  if (s.dyn_ltree[9 * 2]/*.Freq*/ !== 0 || s.dyn_ltree[10 * 2]/*.Freq*/ !== 0 ||
      s.dyn_ltree[13 * 2]/*.Freq*/ !== 0) {
    return Z_TEXT;
  }
  for (n = 32; n < LITERALS; n++) {
    if (s.dyn_ltree[n * 2]/*.Freq*/ !== 0) {
      return Z_TEXT;
    }
  }

  /* There are no "black-listed" or "white-listed" bytes:
   * this stream either is empty or has tolerated ("gray-listed") bytes only.
   */
  return Z_BINARY;
}


var static_init_done = false;

/* ===========================================================================
 * Initialize the tree data structures for a new zlib stream.
 */
function _tr_init(s)
{

  if (!static_init_done) {
    tr_static_init();
    static_init_done = true;
  }

  s.l_desc  = new TreeDesc(s.dyn_ltree, static_l_desc);
  s.d_desc  = new TreeDesc(s.dyn_dtree, static_d_desc);
  s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc);

  s.bi_buf = 0;
  s.bi_valid = 0;

  /* Initialize the first block of the first file: */
  init_block(s);
}


/* ===========================================================================
 * Send a stored block
 */
function _tr_stored_block(s, buf, stored_len, last)
//DeflateState *s;
//charf *buf;       /* input block */
//ulg stored_len;   /* length of input block */
//int last;         /* one if this is the last block for a file */
{
  send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3);    /* send block type */
  copy_block(s, buf, stored_len, true); /* with header */
}


/* ===========================================================================
 * Send one empty static block to give enough lookahead for inflate.
 * This takes 10 bits, of which 7 may remain in the bit buffer.
 */
function _tr_align(s) {
  send_bits(s, STATIC_TREES << 1, 3);
  send_code(s, END_BLOCK, static_ltree);
  bi_flush(s);
}


/* ===========================================================================
 * Determine the best encoding for the current block: dynamic trees, static
 * trees or store, and output the encoded block to the zip file.
 */
function _tr_flush_block(s, buf, stored_len, last)
//DeflateState *s;
//charf *buf;       /* input block, or NULL if too old */
//ulg stored_len;   /* length of input block */
//int last;         /* one if this is the last block for a file */
{
  var opt_lenb, static_lenb;  /* opt_len and static_len in bytes */
  var max_blindex = 0;        /* index of last bit length code of non zero freq */

  /* Build the Huffman trees unless a stored block is forced */
  if (s.level > 0) {

    /* Check if the file is binary or text */
    if (s.strm.data_type === Z_UNKNOWN) {
      s.strm.data_type = detect_data_type(s);
    }

    /* Construct the literal and distance trees */
    build_tree(s, s.l_desc);
    // Tracev((stderr, "\nlit data: dyn %ld, stat %ld", s->opt_len,
    //        s->static_len));

    build_tree(s, s.d_desc);
    // Tracev((stderr, "\ndist data: dyn %ld, stat %ld", s->opt_len,
    //        s->static_len));
    /* At this point, opt_len and static_len are the total bit lengths of
     * the compressed block data, excluding the tree representations.
     */

    /* Build the bit length tree for the above two trees, and get the index
     * in bl_order of the last bit length code to send.
     */
    max_blindex = build_bl_tree(s);

    /* Determine the best encoding. Compute the block lengths in bytes. */
    opt_lenb = (s.opt_len + 3 + 7) >>> 3;
    static_lenb = (s.static_len + 3 + 7) >>> 3;

    // Tracev((stderr, "\nopt %lu(%lu) stat %lu(%lu) stored %lu lit %u ",
    //        opt_lenb, s->opt_len, static_lenb, s->static_len, stored_len,
    //        s->last_lit));

    if (static_lenb <= opt_lenb) { opt_lenb = static_lenb; }

  } else {
    // Assert(buf != (char*)0, "lost buf");
    opt_lenb = static_lenb = stored_len + 5; /* force a stored block */
  }

  if ((stored_len + 4 <= opt_lenb) && (buf !== -1)) {
    /* 4: two words for the lengths */

    /* The test buf != NULL is only necessary if LIT_BUFSIZE > WSIZE.
     * Otherwise we can't have processed more than WSIZE input bytes since
     * the last block flush, because compression would have been
     * successful. If LIT_BUFSIZE <= WSIZE, it is never too late to
     * transform a block into a stored block.
     */
    _tr_stored_block(s, buf, stored_len, last);

  } else if (s.strategy === Z_FIXED || static_lenb === opt_lenb) {

    send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3);
    compress_block(s, static_ltree, static_dtree);

  } else {
    send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3);
    send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
    compress_block(s, s.dyn_ltree, s.dyn_dtree);
  }
  // Assert (s->compressed_len == s->bits_sent, "bad compressed size");
  /* The above check is made mod 2^32, for files larger than 512 MB
   * and uLong implemented on 32 bits.
   */
  init_block(s);

  if (last) {
    bi_windup(s);
  }
  // Tracev((stderr,"\ncomprlen %lu(%lu) ", s->compressed_len>>3,
  //       s->compressed_len-7*last));
}

/* ===========================================================================
 * Save the match info and tally the frequency counts. Return true if
 * the current block must be flushed.
 */
function _tr_tally(s, dist, lc)
//    deflate_state *s;
//    unsigned dist;  /* distance of matched string */
//    unsigned lc;    /* match length-MIN_MATCH or unmatched char (if dist==0) */
{
  //var out_length, in_length, dcode;

  s.pending_buf[s.d_buf + s.last_lit * 2]     = (dist >>> 8) & 0xff;
  s.pending_buf[s.d_buf + s.last_lit * 2 + 1] = dist & 0xff;

  s.pending_buf[s.l_buf + s.last_lit] = lc & 0xff;
  s.last_lit++;

  if (dist === 0) {
    /* lc is the unmatched char */
    s.dyn_ltree[lc * 2]/*.Freq*/++;
  } else {
    s.matches++;
    /* Here, lc is the match length - MIN_MATCH */
    dist--;             /* dist = match distance - 1 */
    //Assert((ush)dist < (ush)MAX_DIST(s) &&
    //       (ush)lc <= (ush)(MAX_MATCH-MIN_MATCH) &&
    //       (ush)d_code(dist) < (ush)D_CODES,  "_tr_tally: bad match");

    s.dyn_ltree[(_length_code[lc] + LITERALS + 1) * 2]/*.Freq*/++;
    s.dyn_dtree[d_code(dist) * 2]/*.Freq*/++;
  }

// (!) This block is disabled in zlib defaults,
// don't enable it for binary compatibility

//#ifdef TRUNCATE_BLOCK
//  /* Try to guess if it is profitable to stop the current block here */
//  if ((s.last_lit & 0x1fff) === 0 && s.level > 2) {
//    /* Compute an upper bound for the compressed length */
//    out_length = s.last_lit*8;
//    in_length = s.strstart - s.block_start;
//
//    for (dcode = 0; dcode < D_CODES; dcode++) {
//      out_length += s.dyn_dtree[dcode*2]/*.Freq*/ * (5 + extra_dbits[dcode]);
//    }
//    out_length >>>= 3;
//    //Tracev((stderr,"\nlast_lit %u, in %ld, out ~%ld(%ld%%) ",
//    //       s->last_lit, in_length, out_length,
//    //       100L - out_length*100L/in_length));
//    if (s.matches < (s.last_lit>>1)/*int /2*/ && out_length < (in_length>>1)/*int /2*/) {
//      return true;
//    }
//  }
//#endif

  return (s.last_lit === s.lit_bufsize - 1);
  /* We avoid equality with lit_bufsize because of wraparound at 64K
   * on 16 bit machines and because stored blocks are restricted to
   * 64K-1 bytes.
   */
}

exports._tr_init  = _tr_init;
exports._tr_stored_block = _tr_stored_block;
exports._tr_flush_block  = _tr_flush_block;
exports._tr_tally = _tr_tally;
exports._tr_align = _tr_align;

},
function(module,exports,getModule){
'use strict';

// Note: adler32 takes 12% for level 0 and 2% for level 6.
// It isn't worth it to make additional optimizations as in original.
// Small size is preferable.

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

function adler32(adler, buf, len, pos) {
  var s1 = (adler & 0xffff) |0,
      s2 = ((adler >>> 16) & 0xffff) |0,
      n = 0;

  while (len !== 0) {
    // Set limit ~ twice less than 5552, to keep
    // s2 in 31-bits, because we force signed ints.
    // in other case %= will fail.
    n = len > 2000 ? 2000 : len;
    len -= n;

    do {
      s1 = (s1 + buf[pos++]) |0;
      s2 = (s2 + s1) |0;
    } while (--n);

    s1 %= 65521;
    s2 %= 65521;
  }

  return (s1 | (s2 << 16)) |0;
}


module.exports = adler32;

},
function(module,exports,getModule){
'use strict';

// Note: we can't get significant speed boost here.
// So write code to minimize size - no pregenerated tables
// and array tools dependencies.

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

// Use ordinary array, since untyped makes no boost here
function makeTable() {
  var c, table = [];

  for (var n = 0; n < 256; n++) {
    c = n;
    for (var k = 0; k < 8; k++) {
      c = ((c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1));
    }
    table[n] = c;
  }

  return table;
}

// Create table on load. Just 255 signed longs. Not a problem.
var crcTable = makeTable();


function crc32(crc, buf, len, pos) {
  var t = crcTable,
      end = pos + len;

  crc ^= -1;

  for (var i = pos; i < end; i++) {
    crc = (crc >>> 8) ^ t[(crc ^ buf[i]) & 0xFF];
  }

  return (crc ^ (-1)); // >>> 0;
}


module.exports = crc32;

},
function(module,exports,getModule){
'use strict';

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

module.exports = {
  2:      'need dictionary',     /* Z_NEED_DICT       2  */
  1:      'stream end',          /* Z_STREAM_END      1  */
  0:      '',                    /* Z_OK              0  */
  '-1':   'file error',          /* Z_ERRNO         (-1) */
  '-2':   'stream error',        /* Z_STREAM_ERROR  (-2) */
  '-3':   'data error',          /* Z_DATA_ERROR    (-3) */
  '-4':   'insufficient memory', /* Z_MEM_ERROR     (-4) */
  '-5':   'buffer error',        /* Z_BUF_ERROR     (-5) */
  '-6':   'incompatible version' /* Z_VERSION_ERROR (-6) */
};

},
function(module,exports,getModule){
// String encode/decode helpers
'use strict';


var utils = getModule(1);


// Quick check if we can use fast array to bin string conversion
//
// - apply(Array) can fail on Android 2.2
// - apply(Uint8Array) can fail on iOS 5.1 Safari
//
var STR_APPLY_OK = true;
var STR_APPLY_UIA_OK = true;

try { String.fromCharCode.apply(null, [ 0 ]); } catch (__) { STR_APPLY_OK = false; }
try { String.fromCharCode.apply(null, new Uint8Array(1)); } catch (__) { STR_APPLY_UIA_OK = false; }


// Table with utf8 lengths (calculated by first byte of sequence)
// Note, that 5 & 6-byte values and some 4-byte values can not be represented in JS,
// because max possible codepoint is 0x10ffff
var _utf8len = new utils.Buf8(256);
for (var q = 0; q < 256; q++) {
  _utf8len[q] = (q >= 252 ? 6 : q >= 248 ? 5 : q >= 240 ? 4 : q >= 224 ? 3 : q >= 192 ? 2 : 1);
}
_utf8len[254] = _utf8len[254] = 1; // Invalid sequence start


// convert string to array (typed, when possible)
exports.string2buf = function (str) {
  var buf, c, c2, m_pos, i, str_len = str.length, buf_len = 0;

  // count binary size
  for (m_pos = 0; m_pos < str_len; m_pos++) {
    c = str.charCodeAt(m_pos);
    if ((c & 0xfc00) === 0xd800 && (m_pos + 1 < str_len)) {
      c2 = str.charCodeAt(m_pos + 1);
      if ((c2 & 0xfc00) === 0xdc00) {
        c = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
        m_pos++;
      }
    }
    buf_len += c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4;
  }

  // allocate buffer
  buf = new utils.Buf8(buf_len);

  // convert
  for (i = 0, m_pos = 0; i < buf_len; m_pos++) {
    c = str.charCodeAt(m_pos);
    if ((c & 0xfc00) === 0xd800 && (m_pos + 1 < str_len)) {
      c2 = str.charCodeAt(m_pos + 1);
      if ((c2 & 0xfc00) === 0xdc00) {
        c = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
        m_pos++;
      }
    }
    if (c < 0x80) {
      /* one byte */
      buf[i++] = c;
    } else if (c < 0x800) {
      /* two bytes */
      buf[i++] = 0xC0 | (c >>> 6);
      buf[i++] = 0x80 | (c & 0x3f);
    } else if (c < 0x10000) {
      /* three bytes */
      buf[i++] = 0xE0 | (c >>> 12);
      buf[i++] = 0x80 | (c >>> 6 & 0x3f);
      buf[i++] = 0x80 | (c & 0x3f);
    } else {
      /* four bytes */
      buf[i++] = 0xf0 | (c >>> 18);
      buf[i++] = 0x80 | (c >>> 12 & 0x3f);
      buf[i++] = 0x80 | (c >>> 6 & 0x3f);
      buf[i++] = 0x80 | (c & 0x3f);
    }
  }

  return buf;
};

// Helper (used in 2 places)
function buf2binstring(buf, len) {
  // On Chrome, the arguments in a function call that are allowed is `65534`.
  // If the length of the buffer is smaller than that, we can use this optimization,
  // otherwise we will take a slower path.
  if (len < 65534) {
    if ((buf.subarray && STR_APPLY_UIA_OK) || (!buf.subarray && STR_APPLY_OK)) {
      return String.fromCharCode.apply(null, utils.shrinkBuf(buf, len));
    }
  }

  var result = '';
  for (var i = 0; i < len; i++) {
    result += String.fromCharCode(buf[i]);
  }
  return result;
}


// Convert byte array to binary string
exports.buf2binstring = function (buf) {
  return buf2binstring(buf, buf.length);
};


// Convert binary string (typed, when possible)
exports.binstring2buf = function (str) {
  var buf = new utils.Buf8(str.length);
  for (var i = 0, len = buf.length; i < len; i++) {
    buf[i] = str.charCodeAt(i);
  }
  return buf;
};


// convert array to string
exports.buf2string = function (buf, max) {
  var i, out, c, c_len;
  var len = max || buf.length;

  // Reserve max possible length (2 words per char)
  // NB: by unknown reasons, Array is significantly faster for
  //     String.fromCharCode.apply than Uint16Array.
  var utf16buf = new Array(len * 2);

  for (out = 0, i = 0; i < len;) {
    c = buf[i++];
    // quick process ascii
    if (c < 0x80) { utf16buf[out++] = c; continue; }

    c_len = _utf8len[c];
    // skip 5 & 6 byte codes
    if (c_len > 4) { utf16buf[out++] = 0xfffd; i += c_len - 1; continue; }

    // apply mask on first byte
    c &= c_len === 2 ? 0x1f : c_len === 3 ? 0x0f : 0x07;
    // join the rest
    while (c_len > 1 && i < len) {
      c = (c << 6) | (buf[i++] & 0x3f);
      c_len--;
    }

    // terminated by end of string?
    if (c_len > 1) { utf16buf[out++] = 0xfffd; continue; }

    if (c < 0x10000) {
      utf16buf[out++] = c;
    } else {
      c -= 0x10000;
      utf16buf[out++] = 0xd800 | ((c >> 10) & 0x3ff);
      utf16buf[out++] = 0xdc00 | (c & 0x3ff);
    }
  }

  return buf2binstring(utf16buf, out);
};


// Calculate max possible position in utf8 buffer,
// that will not break sequence. If that's not possible
// - (very small limits) return max size as is.
//
// buf[] - utf8 bytes array
// max   - length limit (mandatory);
exports.utf8border = function (buf, max) {
  var pos;

  max = max || buf.length;
  if (max > buf.length) { max = buf.length; }

  // go back from last position, until start of sequence found
  pos = max - 1;
  while (pos >= 0 && (buf[pos] & 0xC0) === 0x80) { pos--; }

  // Very small and broken sequence,
  // return max, because we should return something anyway.
  if (pos < 0) { return max; }

  // If we came to start of buffer - that means buffer is too small,
  // return max too.
  if (pos === 0) { return max; }

  return (pos + _utf8len[buf[pos]] > max) ? pos : max;
};

},
function(module,exports,getModule){
'use strict';

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

function ZStream() {
  /* next input byte */
  this.input = null; // JS specific, because we have no pointers
  this.next_in = 0;
  /* number of bytes available at input */
  this.avail_in = 0;
  /* total number of input bytes read so far */
  this.total_in = 0;
  /* next output byte should be put there */
  this.output = null; // JS specific, because we have no pointers
  this.next_out = 0;
  /* remaining free space at output */
  this.avail_out = 0;
  /* total number of bytes output so far */
  this.total_out = 0;
  /* last error message, NULL if no error */
  this.msg = ''/*Z_NULL*/;
  /* not visible by applications */
  this.state = null;
  /* best guess about the data type: binary or text */
  this.data_type = 2/*Z_UNKNOWN*/;
  /* adler32 value of the uncompressed data */
  this.adler = 0;
}

module.exports = ZStream;

},
function(module,exports,getModule){
'use strict';


var zlib_inflate = getModule(11);
var utils        = getModule(1);
var strings      = getModule(8);
var c            = getModule(14);
var msg          = getModule(7);
var ZStream      = getModule(9);
var GZheader     = getModule(15);

var toString = Object.prototype.toString;

/**
 * class Inflate
 *
 * Generic JS-style wrapper for zlib calls. If you don't need
 * streaming behaviour - use more simple functions: [[inflate]]
 * and [[inflateRaw]].
 **/

/* internal
 * inflate.chunks -> Array
 *
 * Chunks of output data, if [[Inflate#onData]] not overridden.
 **/

/**
 * Inflate.result -> Uint8Array|Array|String
 *
 * Uncompressed result, generated by default [[Inflate#onData]]
 * and [[Inflate#onEnd]] handlers. Filled after you push last chunk
 * (call [[Inflate#push]] with `Z_FINISH` / `true` param) or if you
 * push a chunk with explicit flush (call [[Inflate#push]] with
 * `Z_SYNC_FLUSH` param).
 **/

/**
 * Inflate.err -> Number
 *
 * Error code after inflate finished. 0 (Z_OK) on success.
 * Should be checked if broken data possible.
 **/

/**
 * Inflate.msg -> String
 *
 * Error message, if [[Inflate.err]] != 0
 **/


/**
 * new Inflate(options)
 * - options (Object): zlib inflate options.
 *
 * Creates new inflator instance with specified params. Throws exception
 * on bad params. Supported options:
 *
 * - `windowBits`
 * - `dictionary`
 *
 * [http://zlib.net/manual.html#Advanced](http://zlib.net/manual.html#Advanced)
 * for more information on these.
 *
 * Additional options, for internal needs:
 *
 * - `chunkSize` - size of generated data chunks (16K by default)
 * - `raw` (Boolean) - do raw inflate
 * - `to` (String) - if equal to 'string', then result will be converted
 *   from utf8 to utf16 (javascript) string. When string output requested,
 *   chunk length can differ from `chunkSize`, depending on content.
 *
 * By default, when no options set, autodetect deflate/gzip data format via
 * wrapper header.
 *
 * ##### Example:
 *
 * ```javascript
 * var pako = require('pako')
 *   , chunk1 = Uint8Array([1,2,3,4,5,6,7,8,9])
 *   , chunk2 = Uint8Array([10,11,12,13,14,15,16,17,18,19]);
 *
 * var inflate = new pako.Inflate({ level: 3});
 *
 * inflate.push(chunk1, false);
 * inflate.push(chunk2, true);  // true -> last chunk
 *
 * if (inflate.err) { throw new Error(inflate.err); }
 *
 * console.log(inflate.result);
 * ```
 **/
function Inflate(options) {
  if (!(this instanceof Inflate)) return new Inflate(options);

  this.options = utils.assign({
    chunkSize: 16384,
    windowBits: 0,
    to: ''
  }, options || {});

  var opt = this.options;

  // Force window size for `raw` data, if not set directly,
  // because we have no header for autodetect.
  if (opt.raw && (opt.windowBits >= 0) && (opt.windowBits < 16)) {
    opt.windowBits = -opt.windowBits;
    if (opt.windowBits === 0) { opt.windowBits = -15; }
  }

  // If `windowBits` not defined (and mode not raw) - set autodetect flag for gzip/deflate
  if ((opt.windowBits >= 0) && (opt.windowBits < 16) &&
      !(options && options.windowBits)) {
    opt.windowBits += 32;
  }

  // Gzip header has no info about windows size, we can do autodetect only
  // for deflate. So, if window size not set, force it to max when gzip possible
  if ((opt.windowBits > 15) && (opt.windowBits < 48)) {
    // bit 3 (16) -> gzipped data
    // bit 4 (32) -> autodetect gzip/deflate
    if ((opt.windowBits & 15) === 0) {
      opt.windowBits |= 15;
    }
  }

  this.err    = 0;      // error code, if happens (0 = Z_OK)
  this.msg    = '';     // error message
  this.ended  = false;  // used to avoid multiple onEnd() calls
  this.chunks = [];     // chunks of compressed data

  this.strm   = new ZStream();
  this.strm.avail_out = 0;

  var status  = zlib_inflate.inflateInit2(
    this.strm,
    opt.windowBits
  );

  if (status !== c.Z_OK) {
    throw new Error(msg[status]);
  }

  this.header = new GZheader();

  zlib_inflate.inflateGetHeader(this.strm, this.header);

  // Setup dictionary
  if (opt.dictionary) {
    // Convert data if needed
    if (typeof opt.dictionary === 'string') {
      opt.dictionary = strings.string2buf(opt.dictionary);
    } else if (toString.call(opt.dictionary) === '[object ArrayBuffer]') {
      opt.dictionary = new Uint8Array(opt.dictionary);
    }
    if (opt.raw) { //In raw mode we need to set the dictionary early
      status = zlib_inflate.inflateSetDictionary(this.strm, opt.dictionary);
      if (status !== c.Z_OK) {
        throw new Error(msg[status]);
      }
    }
  }
}

/**
 * Inflate#push(data[, mode]) -> Boolean
 * - data (Uint8Array|Array|ArrayBuffer|String): input data
 * - mode (Number|Boolean): 0..6 for corresponding Z_NO_FLUSH..Z_TREE modes.
 *   See constants. Skipped or `false` means Z_NO_FLUSH, `true` means Z_FINISH.
 *
 * Sends input data to inflate pipe, generating [[Inflate#onData]] calls with
 * new output chunks. Returns `true` on success. The last data block must have
 * mode Z_FINISH (or `true`). That will flush internal pending buffers and call
 * [[Inflate#onEnd]]. For interim explicit flushes (without ending the stream) you
 * can use mode Z_SYNC_FLUSH, keeping the decompression context.
 *
 * On fail call [[Inflate#onEnd]] with error code and return false.
 *
 * We strongly recommend to use `Uint8Array` on input for best speed (output
 * format is detected automatically). Also, don't skip last param and always
 * use the same type in your code (boolean or number). That will improve JS speed.
 *
 * For regular `Array`-s make sure all elements are [0..255].
 *
 * ##### Example
 *
 * ```javascript
 * push(chunk, false); // push one of data chunks
 * ...
 * push(chunk, true);  // push last chunk
 * ```
 **/
Inflate.prototype.push = function (data, mode) {
  var strm = this.strm;
  var chunkSize = this.options.chunkSize;
  var dictionary = this.options.dictionary;
  var status, _mode;
  var next_out_utf8, tail, utf8str;

  // Flag to properly process Z_BUF_ERROR on testing inflate call
  // when we check that all output data was flushed.
  var allowBufError = false;

  if (this.ended) { return false; }
  _mode = (mode === ~~mode) ? mode : ((mode === true) ? c.Z_FINISH : c.Z_NO_FLUSH);

  // Convert data if needed
  if (typeof data === 'string') {
    // Only binary strings can be decompressed on practice
    strm.input = strings.binstring2buf(data);
  } else if (toString.call(data) === '[object ArrayBuffer]') {
    strm.input = new Uint8Array(data);
  } else {
    strm.input = data;
  }

  strm.next_in = 0;
  strm.avail_in = strm.input.length;

  do {
    if (strm.avail_out === 0) {
      strm.output = new utils.Buf8(chunkSize);
      strm.next_out = 0;
      strm.avail_out = chunkSize;
    }

    status = zlib_inflate.inflate(strm, c.Z_NO_FLUSH);    /* no bad return value */

    if (status === c.Z_NEED_DICT && dictionary) {
      status = zlib_inflate.inflateSetDictionary(this.strm, dictionary);
    }

    if (status === c.Z_BUF_ERROR && allowBufError === true) {
      status = c.Z_OK;
      allowBufError = false;
    }

    if (status !== c.Z_STREAM_END && status !== c.Z_OK) {
      this.onEnd(status);
      this.ended = true;
      return false;
    }

    if (strm.next_out) {
      if (strm.avail_out === 0 || status === c.Z_STREAM_END || (strm.avail_in === 0 && (_mode === c.Z_FINISH || _mode === c.Z_SYNC_FLUSH))) {

        if (this.options.to === 'string') {

          next_out_utf8 = strings.utf8border(strm.output, strm.next_out);

          tail = strm.next_out - next_out_utf8;
          utf8str = strings.buf2string(strm.output, next_out_utf8);

          // move tail
          strm.next_out = tail;
          strm.avail_out = chunkSize - tail;
          if (tail) { utils.arraySet(strm.output, strm.output, next_out_utf8, tail, 0); }

          this.onData(utf8str);

        } else {
          this.onData(utils.shrinkBuf(strm.output, strm.next_out));
        }
      }
    }

    // When no more input data, we should check that internal inflate buffers
    // are flushed. The only way to do it when avail_out = 0 - run one more
    // inflate pass. But if output data not exists, inflate return Z_BUF_ERROR.
    // Here we set flag to process this error properly.
    //
    // NOTE. Deflate does not return error in this case and does not needs such
    // logic.
    if (strm.avail_in === 0 && strm.avail_out === 0) {
      allowBufError = true;
    }

  } while ((strm.avail_in > 0 || strm.avail_out === 0) && status !== c.Z_STREAM_END);

  if (status === c.Z_STREAM_END) {
    _mode = c.Z_FINISH;
  }

  // Finalize on the last chunk.
  if (_mode === c.Z_FINISH) {
    status = zlib_inflate.inflateEnd(this.strm);
    this.onEnd(status);
    this.ended = true;
    return status === c.Z_OK;
  }

  // callback interim results if Z_SYNC_FLUSH.
  if (_mode === c.Z_SYNC_FLUSH) {
    this.onEnd(c.Z_OK);
    strm.avail_out = 0;
    return true;
  }

  return true;
};


/**
 * Inflate#onData(chunk) -> Void
 * - chunk (Uint8Array|Array|String): output data. Type of array depends
 *   on js engine support. When string output requested, each chunk
 *   will be string.
 *
 * By default, stores data blocks in `chunks[]` property and glue
 * those in `onEnd`. Override this handler, if you need another behaviour.
 **/
Inflate.prototype.onData = function (chunk) {
  this.chunks.push(chunk);
};


/**
 * Inflate#onEnd(status) -> Void
 * - status (Number): inflate status. 0 (Z_OK) on success,
 *   other if not.
 *
 * Called either after you tell inflate that the input stream is
 * complete (Z_FINISH) or should be flushed (Z_SYNC_FLUSH)
 * or if an error happened. By default - join collected chunks,
 * free memory and fill `results` / `err` properties.
 **/
Inflate.prototype.onEnd = function (status) {
  // On success - join
  if (status === c.Z_OK) {
    if (this.options.to === 'string') {
      // Glue & convert here, until we teach pako to send
      // utf8 aligned strings to onData
      this.result = this.chunks.join('');
    } else {
      this.result = utils.flattenChunks(this.chunks);
    }
  }
  this.chunks = [];
  this.err = status;
  this.msg = this.strm.msg;
};


/**
 * inflate(data[, options]) -> Uint8Array|Array|String
 * - data (Uint8Array|Array|String): input data to decompress.
 * - options (Object): zlib inflate options.
 *
 * Decompress `data` with inflate/ungzip and `options`. Autodetect
 * format via wrapper header by default. That's why we don't provide
 * separate `ungzip` method.
 *
 * Supported options are:
 *
 * - windowBits
 *
 * [http://zlib.net/manual.html#Advanced](http://zlib.net/manual.html#Advanced)
 * for more information.
 *
 * Sugar (options):
 *
 * - `raw` (Boolean) - say that we work with raw stream, if you don't wish to specify
 *   negative windowBits implicitly.
 * - `to` (String) - if equal to 'string', then result will be converted
 *   from utf8 to utf16 (javascript) string. When string output requested,
 *   chunk length can differ from `chunkSize`, depending on content.
 *
 *
 * ##### Example:
 *
 * ```javascript
 * var pako = require('pako')
 *   , input = pako.deflate([1,2,3,4,5,6,7,8,9])
 *   , output;
 *
 * try {
 *   output = pako.inflate(input);
 * } catch (err)
 *   console.log(err);
 * }
 * ```
 **/
function inflate(input, options) {
  var inflator = new Inflate(options);

  inflator.push(input, true);

  // That will never happens, if you don't cheat with options :)
  if (inflator.err) { throw inflator.msg || msg[inflator.err]; }

  return inflator.result;
}


/**
 * inflateRaw(data[, options]) -> Uint8Array|Array|String
 * - data (Uint8Array|Array|String): input data to decompress.
 * - options (Object): zlib inflate options.
 *
 * The same as [[inflate]], but creates raw data, without wrapper
 * (header and adler32 crc).
 **/
function inflateRaw(input, options) {
  options = options || {};
  options.raw = true;
  return inflate(input, options);
}


/**
 * ungzip(data[, options]) -> Uint8Array|Array|String
 * - data (Uint8Array|Array|String): input data to decompress.
 * - options (Object): zlib inflate options.
 *
 * Just shortcut to [[inflate]], because it autodetects format
 * by header.content. Done for convenience.
 **/


exports.Inflate = Inflate;
exports.inflate = inflate;
exports.inflateRaw = inflateRaw;
exports.ungzip  = inflate;

},
function(module,exports,getModule){
'use strict';

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

var utils         = getModule(1);
var adler32       = getModule(5);
var crc32         = getModule(6);
var inflate_fast  = getModule(12);
var inflate_table = getModule(13);

var CODES = 0;
var LENS = 1;
var DISTS = 2;

/* Public constants ==========================================================*/
/* ===========================================================================*/


/* Allowed flush values; see deflate() and inflate() below for details */
//var Z_NO_FLUSH      = 0;
//var Z_PARTIAL_FLUSH = 1;
//var Z_SYNC_FLUSH    = 2;
//var Z_FULL_FLUSH    = 3;
var Z_FINISH        = 4;
var Z_BLOCK         = 5;
var Z_TREES         = 6;


/* Return codes for the compression/decompression functions. Negative values
 * are errors, positive values are used for special but normal events.
 */
var Z_OK            = 0;
var Z_STREAM_END    = 1;
var Z_NEED_DICT     = 2;
//var Z_ERRNO         = -1;
var Z_STREAM_ERROR  = -2;
var Z_DATA_ERROR    = -3;
var Z_MEM_ERROR     = -4;
var Z_BUF_ERROR     = -5;
//var Z_VERSION_ERROR = -6;

/* The deflate compression method */
var Z_DEFLATED  = 8;


/* STATES ====================================================================*/
/* ===========================================================================*/


var    HEAD = 1;       /* i: waiting for magic header */
var    FLAGS = 2;      /* i: waiting for method and flags (gzip) */
var    TIME = 3;       /* i: waiting for modification time (gzip) */
var    OS = 4;         /* i: waiting for extra flags and operating system (gzip) */
var    EXLEN = 5;      /* i: waiting for extra length (gzip) */
var    EXTRA = 6;      /* i: waiting for extra bytes (gzip) */
var    NAME = 7;       /* i: waiting for end of file name (gzip) */
var    COMMENT = 8;    /* i: waiting for end of comment (gzip) */
var    HCRC = 9;       /* i: waiting for header crc (gzip) */
var    DICTID = 10;    /* i: waiting for dictionary check value */
var    DICT = 11;      /* waiting for inflateSetDictionary() call */
var        TYPE = 12;      /* i: waiting for type bits, including last-flag bit */
var        TYPEDO = 13;    /* i: same, but skip check to exit inflate on new block */
var        STORED = 14;    /* i: waiting for stored size (length and complement) */
var        COPY_ = 15;     /* i/o: same as COPY below, but only first time in */
var        COPY = 16;      /* i/o: waiting for input or output to copy stored block */
var        TABLE = 17;     /* i: waiting for dynamic block table lengths */
var        LENLENS = 18;   /* i: waiting for code length code lengths */
var        CODELENS = 19;  /* i: waiting for length/lit and distance code lengths */
var            LEN_ = 20;      /* i: same as LEN below, but only first time in */
var            LEN = 21;       /* i: waiting for length/lit/eob code */
var            LENEXT = 22;    /* i: waiting for length extra bits */
var            DIST = 23;      /* i: waiting for distance code */
var            DISTEXT = 24;   /* i: waiting for distance extra bits */
var            MATCH = 25;     /* o: waiting for output space to copy string */
var            LIT = 26;       /* o: waiting for output space to write literal */
var    CHECK = 27;     /* i: waiting for 32-bit check value */
var    LENGTH = 28;    /* i: waiting for 32-bit length (gzip) */
var    DONE = 29;      /* finished check, done -- remain here until reset */
var    BAD = 30;       /* got a data error -- remain here until reset */
var    MEM = 31;       /* got an inflate() memory error -- remain here until reset */
var    SYNC = 32;      /* looking for synchronization bytes to restart inflate() */

/* ===========================================================================*/



var ENOUGH_LENS = 852;
var ENOUGH_DISTS = 592;
//var ENOUGH =  (ENOUGH_LENS+ENOUGH_DISTS);

var MAX_WBITS = 15;
/* 32K LZ77 window */
var DEF_WBITS = MAX_WBITS;


function zswap32(q) {
  return  (((q >>> 24) & 0xff) +
          ((q >>> 8) & 0xff00) +
          ((q & 0xff00) << 8) +
          ((q & 0xff) << 24));
}


function InflateState() {
  this.mode = 0;             /* current inflate mode */
  this.last = false;          /* true if processing last block */
  this.wrap = 0;              /* bit 0 true for zlib, bit 1 true for gzip */
  this.havedict = false;      /* true if dictionary provided */
  this.flags = 0;             /* gzip header method and flags (0 if zlib) */
  this.dmax = 0;              /* zlib header max distance (INFLATE_STRICT) */
  this.check = 0;             /* protected copy of check value */
  this.total = 0;             /* protected copy of output count */
  // TODO: may be {}
  this.head = null;           /* where to save gzip header information */

  /* sliding window */
  this.wbits = 0;             /* log base 2 of requested window size */
  this.wsize = 0;             /* window size or zero if not using window */
  this.whave = 0;             /* valid bytes in the window */
  this.wnext = 0;             /* window write index */
  this.window = null;         /* allocated sliding window, if needed */

  /* bit accumulator */
  this.hold = 0;              /* input bit accumulator */
  this.bits = 0;              /* number of bits in "in" */

  /* for string and stored block copying */
  this.length = 0;            /* literal or length of data to copy */
  this.offset = 0;            /* distance back to copy string from */

  /* for table and code decoding */
  this.extra = 0;             /* extra bits needed */

  /* fixed and dynamic code tables */
  this.lencode = null;          /* starting table for length/literal codes */
  this.distcode = null;         /* starting table for distance codes */
  this.lenbits = 0;           /* index bits for lencode */
  this.distbits = 0;          /* index bits for distcode */

  /* dynamic table building */
  this.ncode = 0;             /* number of code length code lengths */
  this.nlen = 0;              /* number of length code lengths */
  this.ndist = 0;             /* number of distance code lengths */
  this.have = 0;              /* number of code lengths in lens[] */
  this.next = null;              /* next available space in codes[] */

  this.lens = new utils.Buf16(320); /* temporary storage for code lengths */
  this.work = new utils.Buf16(288); /* work area for code table building */

  /*
   because we don't have pointers in js, we use lencode and distcode directly
   as buffers so we don't need codes
  */
  //this.codes = new utils.Buf32(ENOUGH);       /* space for code tables */
  this.lendyn = null;              /* dynamic table for length/literal codes (JS specific) */
  this.distdyn = null;             /* dynamic table for distance codes (JS specific) */
  this.sane = 0;                   /* if false, allow invalid distance too far */
  this.back = 0;                   /* bits back of last unprocessed length/lit */
  this.was = 0;                    /* initial length of match */
}

function inflateResetKeep(strm) {
  var state;

  if (!strm || !strm.state) { return Z_STREAM_ERROR; }
  state = strm.state;
  strm.total_in = strm.total_out = state.total = 0;
  strm.msg = ''; /*Z_NULL*/
  if (state.wrap) {       /* to support ill-conceived Java test suite */
    strm.adler = state.wrap & 1;
  }
  state.mode = HEAD;
  state.last = 0;
  state.havedict = 0;
  state.dmax = 32768;
  state.head = null/*Z_NULL*/;
  state.hold = 0;
  state.bits = 0;
  //state.lencode = state.distcode = state.next = state.codes;
  state.lencode = state.lendyn = new utils.Buf32(ENOUGH_LENS);
  state.distcode = state.distdyn = new utils.Buf32(ENOUGH_DISTS);

  state.sane = 1;
  state.back = -1;
  //Tracev((stderr, "inflate: reset\n"));
  return Z_OK;
}

function inflateReset(strm) {
  var state;

  if (!strm || !strm.state) { return Z_STREAM_ERROR; }
  state = strm.state;
  state.wsize = 0;
  state.whave = 0;
  state.wnext = 0;
  return inflateResetKeep(strm);

}

function inflateReset2(strm, windowBits) {
  var wrap;
  var state;

  /* get the state */
  if (!strm || !strm.state) { return Z_STREAM_ERROR; }
  state = strm.state;

  /* extract wrap request from windowBits parameter */
  if (windowBits < 0) {
    wrap = 0;
    windowBits = -windowBits;
  }
  else {
    wrap = (windowBits >> 4) + 1;
    if (windowBits < 48) {
      windowBits &= 15;
    }
  }

  /* set number of window bits, free window if different */
  if (windowBits && (windowBits < 8 || windowBits > 15)) {
    return Z_STREAM_ERROR;
  }
  if (state.window !== null && state.wbits !== windowBits) {
    state.window = null;
  }

  /* update state and reset the rest of it */
  state.wrap = wrap;
  state.wbits = windowBits;
  return inflateReset(strm);
}

function inflateInit2(strm, windowBits) {
  var ret;
  var state;

  if (!strm) { return Z_STREAM_ERROR; }
  //strm.msg = Z_NULL;                 /* in case we return an error */

  state = new InflateState();

  //if (state === Z_NULL) return Z_MEM_ERROR;
  //Tracev((stderr, "inflate: allocated\n"));
  strm.state = state;
  state.window = null/*Z_NULL*/;
  ret = inflateReset2(strm, windowBits);
  if (ret !== Z_OK) {
    strm.state = null/*Z_NULL*/;
  }
  return ret;
}

function inflateInit(strm) {
  return inflateInit2(strm, DEF_WBITS);
}


/*
 Return state with length and distance decoding tables and index sizes set to
 fixed code decoding.  Normally this returns fixed tables from inffixed.h.
 If BUILDFIXED is defined, then instead this routine builds the tables the
 first time it's called, and returns those tables the first time and
 thereafter.  This reduces the size of the code by about 2K bytes, in
 exchange for a little execution time.  However, BUILDFIXED should not be
 used for threaded applications, since the rewriting of the tables and virgin
 may not be thread-safe.
 */
var virgin = true;

var lenfix, distfix; // We have no pointers in JS, so keep tables separate

function fixedtables(state) {
  /* build fixed huffman tables if first call (may not be thread safe) */
  if (virgin) {
    var sym;

    lenfix = new utils.Buf32(512);
    distfix = new utils.Buf32(32);

    /* literal/length table */
    sym = 0;
    while (sym < 144) { state.lens[sym++] = 8; }
    while (sym < 256) { state.lens[sym++] = 9; }
    while (sym < 280) { state.lens[sym++] = 7; }
    while (sym < 288) { state.lens[sym++] = 8; }

    inflate_table(LENS,  state.lens, 0, 288, lenfix,   0, state.work, { bits: 9 });

    /* distance table */
    sym = 0;
    while (sym < 32) { state.lens[sym++] = 5; }

    inflate_table(DISTS, state.lens, 0, 32,   distfix, 0, state.work, { bits: 5 });

    /* do this just once */
    virgin = false;
  }

  state.lencode = lenfix;
  state.lenbits = 9;
  state.distcode = distfix;
  state.distbits = 5;
}


/*
 Update the window with the last wsize (normally 32K) bytes written before
 returning.  If window does not exist yet, create it.  This is only called
 when a window is already in use, or when output has been written during this
 inflate call, but the end of the deflate stream has not been reached yet.
 It is also called to create a window for dictionary data when a dictionary
 is loaded.

 Providing output buffers larger than 32K to inflate() should provide a speed
 advantage, since only the last 32K of output is copied to the sliding window
 upon return from inflate(), and since all distances after the first 32K of
 output will fall in the output data, making match copies simpler and faster.
 The advantage may be dependent on the size of the processor's data caches.
 */
function updatewindow(strm, src, end, copy) {
  var dist;
  var state = strm.state;

  /* if it hasn't been done already, allocate space for the window */
  if (state.window === null) {
    state.wsize = 1 << state.wbits;
    state.wnext = 0;
    state.whave = 0;

    state.window = new utils.Buf8(state.wsize);
  }

  /* copy state->wsize or less output bytes into the circular window */
  if (copy >= state.wsize) {
    utils.arraySet(state.window, src, end - state.wsize, state.wsize, 0);
    state.wnext = 0;
    state.whave = state.wsize;
  }
  else {
    dist = state.wsize - state.wnext;
    if (dist > copy) {
      dist = copy;
    }
    //zmemcpy(state->window + state->wnext, end - copy, dist);
    utils.arraySet(state.window, src, end - copy, dist, state.wnext);
    copy -= dist;
    if (copy) {
      //zmemcpy(state->window, end - copy, copy);
      utils.arraySet(state.window, src, end - copy, copy, 0);
      state.wnext = copy;
      state.whave = state.wsize;
    }
    else {
      state.wnext += dist;
      if (state.wnext === state.wsize) { state.wnext = 0; }
      if (state.whave < state.wsize) { state.whave += dist; }
    }
  }
  return 0;
}

function inflate(strm, flush) {
  var state;
  var input, output;          // input/output buffers
  var next;                   /* next input INDEX */
  var put;                    /* next output INDEX */
  var have, left;             /* available input and output */
  var hold;                   /* bit buffer */
  var bits;                   /* bits in bit buffer */
  var _in, _out;              /* save starting available input and output */
  var copy;                   /* number of stored or match bytes to copy */
  var from;                   /* where to copy match bytes from */
  var from_source;
  var here = 0;               /* current decoding table entry */
  var here_bits, here_op, here_val; // paked "here" denormalized (JS specific)
  //var last;                   /* parent table entry */
  var last_bits, last_op, last_val; // paked "last" denormalized (JS specific)
  var len;                    /* length to copy for repeats, bits to drop */
  var ret;                    /* return code */
  var hbuf = new utils.Buf8(4);    /* buffer for gzip header crc calculation */
  var opts;

  var n; // temporary var for NEED_BITS

  var order = /* permutation of code lengths */
    [ 16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15 ];


  if (!strm || !strm.state || !strm.output ||
      (!strm.input && strm.avail_in !== 0)) {
    return Z_STREAM_ERROR;
  }

  state = strm.state;
  if (state.mode === TYPE) { state.mode = TYPEDO; }    /* skip check */


  //--- LOAD() ---
  put = strm.next_out;
  output = strm.output;
  left = strm.avail_out;
  next = strm.next_in;
  input = strm.input;
  have = strm.avail_in;
  hold = state.hold;
  bits = state.bits;
  //---

  _in = have;
  _out = left;
  ret = Z_OK;

  inf_leave: // goto emulation
  for (;;) {
    switch (state.mode) {
      case HEAD:
        if (state.wrap === 0) {
          state.mode = TYPEDO;
          break;
        }
        //=== NEEDBITS(16);
        while (bits < 16) {
          if (have === 0) { break inf_leave; }
          have--;
          hold += input[next++] << bits;
          bits += 8;
        }
        //===//
        if ((state.wrap & 2) && hold === 0x8b1f) {  /* gzip header */
          state.check = 0/*crc32(0L, Z_NULL, 0)*/;
          //=== CRC2(state.check, hold);
          hbuf[0] = hold & 0xff;
          hbuf[1] = (hold >>> 8) & 0xff;
          state.check = crc32(state.check, hbuf, 2, 0);
          //===//

          //=== INITBITS();
          hold = 0;
          bits = 0;
          //===//
          state.mode = FLAGS;
          break;
        }
        state.flags = 0;           /* expect zlib header */
        if (state.head) {
          state.head.done = false;
        }
        if (!(state.wrap & 1) ||   /* check if zlib header allowed */
          (((hold & 0xff)/*BITS(8)*/ << 8) + (hold >> 8)) % 31) {
          strm.msg = 'incorrect header check';
          state.mode = BAD;
          break;
        }
        if ((hold & 0x0f)/*BITS(4)*/ !== Z_DEFLATED) {
          strm.msg = 'unknown compression method';
          state.mode = BAD;
          break;
        }
        //--- DROPBITS(4) ---//
        hold >>>= 4;
        bits -= 4;
        //---//
        len = (hold & 0x0f)/*BITS(4)*/ + 8;
        if (state.wbits === 0) {
          state.wbits = len;
        }
        else if (len > state.wbits) {
          strm.msg = 'invalid window size';
          state.mode = BAD;
          break;
        }
        state.dmax = 1 << len;
        //Tracev((stderr, "inflate:   zlib header ok\n"));
        strm.adler = state.check = 1/*adler32(0L, Z_NULL, 0)*/;
        state.mode = hold & 0x200 ? DICTID : TYPE;
        //=== INITBITS();
        hold = 0;
        bits = 0;
        //===//
        break;
      case FLAGS:
        //=== NEEDBITS(16); */
        while (bits < 16) {
          if (have === 0) { break inf_leave; }
          have--;
          hold += input[next++] << bits;
          bits += 8;
        }
        //===//
        state.flags = hold;
        if ((state.flags & 0xff) !== Z_DEFLATED) {
          strm.msg = 'unknown compression method';
          state.mode = BAD;
          break;
        }
        if (state.flags & 0xe000) {
          strm.msg = 'unknown header flags set';
          state.mode = BAD;
          break;
        }
        if (state.head) {
          state.head.text = ((hold >> 8) & 1);
        }
        if (state.flags & 0x0200) {
          //=== CRC2(state.check, hold);
          hbuf[0] = hold & 0xff;
          hbuf[1] = (hold >>> 8) & 0xff;
          state.check = crc32(state.check, hbuf, 2, 0);
          //===//
        }
        //=== INITBITS();
        hold = 0;
        bits = 0;
        //===//
        state.mode = TIME;
        /* falls through */
      case TIME:
        //=== NEEDBITS(32); */
        while (bits < 32) {
          if (have === 0) { break inf_leave; }
          have--;
          hold += input[next++] << bits;
          bits += 8;
        }
        //===//
        if (state.head) {
          state.head.time = hold;
        }
        if (state.flags & 0x0200) {
          //=== CRC4(state.check, hold)
          hbuf[0] = hold & 0xff;
          hbuf[1] = (hold >>> 8) & 0xff;
          hbuf[2] = (hold >>> 16) & 0xff;
          hbuf[3] = (hold >>> 24) & 0xff;
          state.check = crc32(state.check, hbuf, 4, 0);
          //===
        }
        //=== INITBITS();
        hold = 0;
        bits = 0;
        //===//
        state.mode = OS;
        /* falls through */
      case OS:
        //=== NEEDBITS(16); */
        while (bits < 16) {
          if (have === 0) { break inf_leave; }
          have--;
          hold += input[next++] << bits;
          bits += 8;
        }
        //===//
        if (state.head) {
          state.head.xflags = (hold & 0xff);
          state.head.os = (hold >> 8);
        }
        if (state.flags & 0x0200) {
          //=== CRC2(state.check, hold);
          hbuf[0] = hold & 0xff;
          hbuf[1] = (hold >>> 8) & 0xff;
          state.check = crc32(state.check, hbuf, 2, 0);
          //===//
        }
        //=== INITBITS();
        hold = 0;
        bits = 0;
        //===//
        state.mode = EXLEN;
        /* falls through */
      case EXLEN:
        if (state.flags & 0x0400) {
          //=== NEEDBITS(16); */
          while (bits < 16) {
            if (have === 0) { break inf_leave; }
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          //===//
          state.length = hold;
          if (state.head) {
            state.head.extra_len = hold;
          }
          if (state.flags & 0x0200) {
            //=== CRC2(state.check, hold);
            hbuf[0] = hold & 0xff;
            hbuf[1] = (hold >>> 8) & 0xff;
            state.check = crc32(state.check, hbuf, 2, 0);
            //===//
          }
          //=== INITBITS();
          hold = 0;
          bits = 0;
          //===//
        }
        else if (state.head) {
          state.head.extra = null/*Z_NULL*/;
        }
        state.mode = EXTRA;
        /* falls through */
      case EXTRA:
        if (state.flags & 0x0400) {
          copy = state.length;
          if (copy > have) { copy = have; }
          if (copy) {
            if (state.head) {
              len = state.head.extra_len - state.length;
              if (!state.head.extra) {
                // Use untyped array for more convenient processing later
                state.head.extra = new Array(state.head.extra_len);
              }
              utils.arraySet(
                state.head.extra,
                input,
                next,
                // extra field is limited to 65536 bytes
                // - no need for additional size check
                copy,
                /*len + copy > state.head.extra_max - len ? state.head.extra_max : copy,*/
                len
              );
              //zmemcpy(state.head.extra + len, next,
              //        len + copy > state.head.extra_max ?
              //        state.head.extra_max - len : copy);
            }
            if (state.flags & 0x0200) {
              state.check = crc32(state.check, input, copy, next);
            }
            have -= copy;
            next += copy;
            state.length -= copy;
          }
          if (state.length) { break inf_leave; }
        }
        state.length = 0;
        state.mode = NAME;
        /* falls through */
      case NAME:
        if (state.flags & 0x0800) {
          if (have === 0) { break inf_leave; }
          copy = 0;
          do {
            // TODO: 2 or 1 bytes?
            len = input[next + copy++];
            /* use constant limit because in js we should not preallocate memory */
            if (state.head && len &&
                (state.length < 65536 /*state.head.name_max*/)) {
              state.head.name += String.fromCharCode(len);
            }
          } while (len && copy < have);

          if (state.flags & 0x0200) {
            state.check = crc32(state.check, input, copy, next);
          }
          have -= copy;
          next += copy;
          if (len) { break inf_leave; }
        }
        else if (state.head) {
          state.head.name = null;
        }
        state.length = 0;
        state.mode = COMMENT;
        /* falls through */
      case COMMENT:
        if (state.flags & 0x1000) {
          if (have === 0) { break inf_leave; }
          copy = 0;
          do {
            len = input[next + copy++];
            /* use constant limit because in js we should not preallocate memory */
            if (state.head && len &&
                (state.length < 65536 /*state.head.comm_max*/)) {
              state.head.comment += String.fromCharCode(len);
            }
          } while (len && copy < have);
          if (state.flags & 0x0200) {
            state.check = crc32(state.check, input, copy, next);
          }
          have -= copy;
          next += copy;
          if (len) { break inf_leave; }
        }
        else if (state.head) {
          state.head.comment = null;
        }
        state.mode = HCRC;
        /* falls through */
      case HCRC:
        if (state.flags & 0x0200) {
          //=== NEEDBITS(16); */
          while (bits < 16) {
            if (have === 0) { break inf_leave; }
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          //===//
          if (hold !== (state.check & 0xffff)) {
            strm.msg = 'header crc mismatch';
            state.mode = BAD;
            break;
          }
          //=== INITBITS();
          hold = 0;
          bits = 0;
          //===//
        }
        if (state.head) {
          state.head.hcrc = ((state.flags >> 9) & 1);
          state.head.done = true;
        }
        strm.adler = state.check = 0;
        state.mode = TYPE;
        break;
      case DICTID:
        //=== NEEDBITS(32); */
        while (bits < 32) {
          if (have === 0) { break inf_leave; }
          have--;
          hold += input[next++] << bits;
          bits += 8;
        }
        //===//
        strm.adler = state.check = zswap32(hold);
        //=== INITBITS();
        hold = 0;
        bits = 0;
        //===//
        state.mode = DICT;
        /* falls through */
      case DICT:
        if (state.havedict === 0) {
          //--- RESTORE() ---
          strm.next_out = put;
          strm.avail_out = left;
          strm.next_in = next;
          strm.avail_in = have;
          state.hold = hold;
          state.bits = bits;
          //---
          return Z_NEED_DICT;
        }
        strm.adler = state.check = 1/*adler32(0L, Z_NULL, 0)*/;
        state.mode = TYPE;
        /* falls through */
      case TYPE:
        if (flush === Z_BLOCK || flush === Z_TREES) { break inf_leave; }
        /* falls through */
      case TYPEDO:
        if (state.last) {
          //--- BYTEBITS() ---//
          hold >>>= bits & 7;
          bits -= bits & 7;
          //---//
          state.mode = CHECK;
          break;
        }
        //=== NEEDBITS(3); */
        while (bits < 3) {
          if (have === 0) { break inf_leave; }
          have--;
          hold += input[next++] << bits;
          bits += 8;
        }
        //===//
        state.last = (hold & 0x01)/*BITS(1)*/;
        //--- DROPBITS(1) ---//
        hold >>>= 1;
        bits -= 1;
        //---//

        switch ((hold & 0x03)/*BITS(2)*/) {
          case 0:                             /* stored block */
            //Tracev((stderr, "inflate:     stored block%s\n",
            //        state.last ? " (last)" : ""));
            state.mode = STORED;
            break;
          case 1:                             /* fixed block */
            fixedtables(state);
            //Tracev((stderr, "inflate:     fixed codes block%s\n",
            //        state.last ? " (last)" : ""));
            state.mode = LEN_;             /* decode codes */
            if (flush === Z_TREES) {
              //--- DROPBITS(2) ---//
              hold >>>= 2;
              bits -= 2;
              //---//
              break inf_leave;
            }
            break;
          case 2:                             /* dynamic block */
            //Tracev((stderr, "inflate:     dynamic codes block%s\n",
            //        state.last ? " (last)" : ""));
            state.mode = TABLE;
            break;
          case 3:
            strm.msg = 'invalid block type';
            state.mode = BAD;
        }
        //--- DROPBITS(2) ---//
        hold >>>= 2;
        bits -= 2;
        //---//
        break;
      case STORED:
        //--- BYTEBITS() ---// /* go to byte boundary */
        hold >>>= bits & 7;
        bits -= bits & 7;
        //---//
        //=== NEEDBITS(32); */
        while (bits < 32) {
          if (have === 0) { break inf_leave; }
          have--;
          hold += input[next++] << bits;
          bits += 8;
        }
        //===//
        if ((hold & 0xffff) !== ((hold >>> 16) ^ 0xffff)) {
          strm.msg = 'invalid stored block lengths';
          state.mode = BAD;
          break;
        }
        state.length = hold & 0xffff;
        //Tracev((stderr, "inflate:       stored length %u\n",
        //        state.length));
        //=== INITBITS();
        hold = 0;
        bits = 0;
        //===//
        state.mode = COPY_;
        if (flush === Z_TREES) { break inf_leave; }
        /* falls through */
      case COPY_:
        state.mode = COPY;
        /* falls through */
      case COPY:
        copy = state.length;
        if (copy) {
          if (copy > have) { copy = have; }
          if (copy > left) { copy = left; }
          if (copy === 0) { break inf_leave; }
          //--- zmemcpy(put, next, copy); ---
          utils.arraySet(output, input, next, copy, put);
          //---//
          have -= copy;
          next += copy;
          left -= copy;
          put += copy;
          state.length -= copy;
          break;
        }
        //Tracev((stderr, "inflate:       stored end\n"));
        state.mode = TYPE;
        break;
      case TABLE:
        //=== NEEDBITS(14); */
        while (bits < 14) {
          if (have === 0) { break inf_leave; }
          have--;
          hold += input[next++] << bits;
          bits += 8;
        }
        //===//
        state.nlen = (hold & 0x1f)/*BITS(5)*/ + 257;
        //--- DROPBITS(5) ---//
        hold >>>= 5;
        bits -= 5;
        //---//
        state.ndist = (hold & 0x1f)/*BITS(5)*/ + 1;
        //--- DROPBITS(5) ---//
        hold >>>= 5;
        bits -= 5;
        //---//
        state.ncode = (hold & 0x0f)/*BITS(4)*/ + 4;
        //--- DROPBITS(4) ---//
        hold >>>= 4;
        bits -= 4;
        //---//
//#ifndef PKZIP_BUG_WORKAROUND
        if (state.nlen > 286 || state.ndist > 30) {
          strm.msg = 'too many length or distance symbols';
          state.mode = BAD;
          break;
        }
//#endif
        //Tracev((stderr, "inflate:       table sizes ok\n"));
        state.have = 0;
        state.mode = LENLENS;
        /* falls through */
      case LENLENS:
        while (state.have < state.ncode) {
          //=== NEEDBITS(3);
          while (bits < 3) {
            if (have === 0) { break inf_leave; }
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          //===//
          state.lens[order[state.have++]] = (hold & 0x07);//BITS(3);
          //--- DROPBITS(3) ---//
          hold >>>= 3;
          bits -= 3;
          //---//
        }
        while (state.have < 19) {
          state.lens[order[state.have++]] = 0;
        }
        // We have separate tables & no pointers. 2 commented lines below not needed.
        //state.next = state.codes;
        //state.lencode = state.next;
        // Switch to use dynamic table
        state.lencode = state.lendyn;
        state.lenbits = 7;

        opts = { bits: state.lenbits };
        ret = inflate_table(CODES, state.lens, 0, 19, state.lencode, 0, state.work, opts);
        state.lenbits = opts.bits;

        if (ret) {
          strm.msg = 'invalid code lengths set';
          state.mode = BAD;
          break;
        }
        //Tracev((stderr, "inflate:       code lengths ok\n"));
        state.have = 0;
        state.mode = CODELENS;
        /* falls through */
      case CODELENS:
        while (state.have < state.nlen + state.ndist) {
          for (;;) {
            here = state.lencode[hold & ((1 << state.lenbits) - 1)];/*BITS(state.lenbits)*/
            here_bits = here >>> 24;
            here_op = (here >>> 16) & 0xff;
            here_val = here & 0xffff;

            if ((here_bits) <= bits) { break; }
            //--- PULLBYTE() ---//
            if (have === 0) { break inf_leave; }
            have--;
            hold += input[next++] << bits;
            bits += 8;
            //---//
          }
          if (here_val < 16) {
            //--- DROPBITS(here.bits) ---//
            hold >>>= here_bits;
            bits -= here_bits;
            //---//
            state.lens[state.have++] = here_val;
          }
          else {
            if (here_val === 16) {
              //=== NEEDBITS(here.bits + 2);
              n = here_bits + 2;
              while (bits < n) {
                if (have === 0) { break inf_leave; }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              //===//
              //--- DROPBITS(here.bits) ---//
              hold >>>= here_bits;
              bits -= here_bits;
              //---//
              if (state.have === 0) {
                strm.msg = 'invalid bit length repeat';
                state.mode = BAD;
                break;
              }
              len = state.lens[state.have - 1];
              copy = 3 + (hold & 0x03);//BITS(2);
              //--- DROPBITS(2) ---//
              hold >>>= 2;
              bits -= 2;
              //---//
            }
            else if (here_val === 17) {
              //=== NEEDBITS(here.bits + 3);
              n = here_bits + 3;
              while (bits < n) {
                if (have === 0) { break inf_leave; }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              //===//
              //--- DROPBITS(here.bits) ---//
              hold >>>= here_bits;
              bits -= here_bits;
              //---//
              len = 0;
              copy = 3 + (hold & 0x07);//BITS(3);
              //--- DROPBITS(3) ---//
              hold >>>= 3;
              bits -= 3;
              //---//
            }
            else {
              //=== NEEDBITS(here.bits + 7);
              n = here_bits + 7;
              while (bits < n) {
                if (have === 0) { break inf_leave; }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              //===//
              //--- DROPBITS(here.bits) ---//
              hold >>>= here_bits;
              bits -= here_bits;
              //---//
              len = 0;
              copy = 11 + (hold & 0x7f);//BITS(7);
              //--- DROPBITS(7) ---//
              hold >>>= 7;
              bits -= 7;
              //---//
            }
            if (state.have + copy > state.nlen + state.ndist) {
              strm.msg = 'invalid bit length repeat';
              state.mode = BAD;
              break;
            }
            while (copy--) {
              state.lens[state.have++] = len;
            }
          }
        }

        /* handle error breaks in while */
        if (state.mode === BAD) { break; }

        /* check for end-of-block code (better have one) */
        if (state.lens[256] === 0) {
          strm.msg = 'invalid code -- missing end-of-block';
          state.mode = BAD;
          break;
        }

        /* build code tables -- note: do not change the lenbits or distbits
           values here (9 and 6) without reading the comments in inftrees.h
           concerning the ENOUGH constants, which depend on those values */
        state.lenbits = 9;

        opts = { bits: state.lenbits };
        ret = inflate_table(LENS, state.lens, 0, state.nlen, state.lencode, 0, state.work, opts);
        // We have separate tables & no pointers. 2 commented lines below not needed.
        // state.next_index = opts.table_index;
        state.lenbits = opts.bits;
        // state.lencode = state.next;

        if (ret) {
          strm.msg = 'invalid literal/lengths set';
          state.mode = BAD;
          break;
        }

        state.distbits = 6;
        //state.distcode.copy(state.codes);
        // Switch to use dynamic table
        state.distcode = state.distdyn;
        opts = { bits: state.distbits };
        ret = inflate_table(DISTS, state.lens, state.nlen, state.ndist, state.distcode, 0, state.work, opts);
        // We have separate tables & no pointers. 2 commented lines below not needed.
        // state.next_index = opts.table_index;
        state.distbits = opts.bits;
        // state.distcode = state.next;

        if (ret) {
          strm.msg = 'invalid distances set';
          state.mode = BAD;
          break;
        }
        //Tracev((stderr, 'inflate:       codes ok\n'));
        state.mode = LEN_;
        if (flush === Z_TREES) { break inf_leave; }
        /* falls through */
      case LEN_:
        state.mode = LEN;
        /* falls through */
      case LEN:
        if (have >= 6 && left >= 258) {
          //--- RESTORE() ---
          strm.next_out = put;
          strm.avail_out = left;
          strm.next_in = next;
          strm.avail_in = have;
          state.hold = hold;
          state.bits = bits;
          //---
          inflate_fast(strm, _out);
          //--- LOAD() ---
          put = strm.next_out;
          output = strm.output;
          left = strm.avail_out;
          next = strm.next_in;
          input = strm.input;
          have = strm.avail_in;
          hold = state.hold;
          bits = state.bits;
          //---

          if (state.mode === TYPE) {
            state.back = -1;
          }
          break;
        }
        state.back = 0;
        for (;;) {
          here = state.lencode[hold & ((1 << state.lenbits) - 1)];  /*BITS(state.lenbits)*/
          here_bits = here >>> 24;
          here_op = (here >>> 16) & 0xff;
          here_val = here & 0xffff;

          if (here_bits <= bits) { break; }
          //--- PULLBYTE() ---//
          if (have === 0) { break inf_leave; }
          have--;
          hold += input[next++] << bits;
          bits += 8;
          //---//
        }
        if (here_op && (here_op & 0xf0) === 0) {
          last_bits = here_bits;
          last_op = here_op;
          last_val = here_val;
          for (;;) {
            here = state.lencode[last_val +
                    ((hold & ((1 << (last_bits + last_op)) - 1))/*BITS(last.bits + last.op)*/ >> last_bits)];
            here_bits = here >>> 24;
            here_op = (here >>> 16) & 0xff;
            here_val = here & 0xffff;

            if ((last_bits + here_bits) <= bits) { break; }
            //--- PULLBYTE() ---//
            if (have === 0) { break inf_leave; }
            have--;
            hold += input[next++] << bits;
            bits += 8;
            //---//
          }
          //--- DROPBITS(last.bits) ---//
          hold >>>= last_bits;
          bits -= last_bits;
          //---//
          state.back += last_bits;
        }
        //--- DROPBITS(here.bits) ---//
        hold >>>= here_bits;
        bits -= here_bits;
        //---//
        state.back += here_bits;
        state.length = here_val;
        if (here_op === 0) {
          //Tracevv((stderr, here.val >= 0x20 && here.val < 0x7f ?
          //        "inflate:         literal '%c'\n" :
          //        "inflate:         literal 0x%02x\n", here.val));
          state.mode = LIT;
          break;
        }
        if (here_op & 32) {
          //Tracevv((stderr, "inflate:         end of block\n"));
          state.back = -1;
          state.mode = TYPE;
          break;
        }
        if (here_op & 64) {
          strm.msg = 'invalid literal/length code';
          state.mode = BAD;
          break;
        }
        state.extra = here_op & 15;
        state.mode = LENEXT;
        /* falls through */
      case LENEXT:
        if (state.extra) {
          //=== NEEDBITS(state.extra);
          n = state.extra;
          while (bits < n) {
            if (have === 0) { break inf_leave; }
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          //===//
          state.length += hold & ((1 << state.extra) - 1)/*BITS(state.extra)*/;
          //--- DROPBITS(state.extra) ---//
          hold >>>= state.extra;
          bits -= state.extra;
          //---//
          state.back += state.extra;
        }
        //Tracevv((stderr, "inflate:         length %u\n", state.length));
        state.was = state.length;
        state.mode = DIST;
        /* falls through */
      case DIST:
        for (;;) {
          here = state.distcode[hold & ((1 << state.distbits) - 1)];/*BITS(state.distbits)*/
          here_bits = here >>> 24;
          here_op = (here >>> 16) & 0xff;
          here_val = here & 0xffff;

          if ((here_bits) <= bits) { break; }
          //--- PULLBYTE() ---//
          if (have === 0) { break inf_leave; }
          have--;
          hold += input[next++] << bits;
          bits += 8;
          //---//
        }
        if ((here_op & 0xf0) === 0) {
          last_bits = here_bits;
          last_op = here_op;
          last_val = here_val;
          for (;;) {
            here = state.distcode[last_val +
                    ((hold & ((1 << (last_bits + last_op)) - 1))/*BITS(last.bits + last.op)*/ >> last_bits)];
            here_bits = here >>> 24;
            here_op = (here >>> 16) & 0xff;
            here_val = here & 0xffff;

            if ((last_bits + here_bits) <= bits) { break; }
            //--- PULLBYTE() ---//
            if (have === 0) { break inf_leave; }
            have--;
            hold += input[next++] << bits;
            bits += 8;
            //---//
          }
          //--- DROPBITS(last.bits) ---//
          hold >>>= last_bits;
          bits -= last_bits;
          //---//
          state.back += last_bits;
        }
        //--- DROPBITS(here.bits) ---//
        hold >>>= here_bits;
        bits -= here_bits;
        //---//
        state.back += here_bits;
        if (here_op & 64) {
          strm.msg = 'invalid distance code';
          state.mode = BAD;
          break;
        }
        state.offset = here_val;
        state.extra = (here_op) & 15;
        state.mode = DISTEXT;
        /* falls through */
      case DISTEXT:
        if (state.extra) {
          //=== NEEDBITS(state.extra);
          n = state.extra;
          while (bits < n) {
            if (have === 0) { break inf_leave; }
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          //===//
          state.offset += hold & ((1 << state.extra) - 1)/*BITS(state.extra)*/;
          //--- DROPBITS(state.extra) ---//
          hold >>>= state.extra;
          bits -= state.extra;
          //---//
          state.back += state.extra;
        }
//#ifdef INFLATE_STRICT
        if (state.offset > state.dmax) {
          strm.msg = 'invalid distance too far back';
          state.mode = BAD;
          break;
        }
//#endif
        //Tracevv((stderr, "inflate:         distance %u\n", state.offset));
        state.mode = MATCH;
        /* falls through */
      case MATCH:
        if (left === 0) { break inf_leave; }
        copy = _out - left;
        if (state.offset > copy) {         /* copy from window */
          copy = state.offset - copy;
          if (copy > state.whave) {
            if (state.sane) {
              strm.msg = 'invalid distance too far back';
              state.mode = BAD;
              break;
            }
// (!) This block is disabled in zlib defaults,
// don't enable it for binary compatibility
//#ifdef INFLATE_ALLOW_INVALID_DISTANCE_TOOFAR_ARRR
//          Trace((stderr, "inflate.c too far\n"));
//          copy -= state.whave;
//          if (copy > state.length) { copy = state.length; }
//          if (copy > left) { copy = left; }
//          left -= copy;
//          state.length -= copy;
//          do {
//            output[put++] = 0;
//          } while (--copy);
//          if (state.length === 0) { state.mode = LEN; }
//          break;
//#endif
          }
          if (copy > state.wnext) {
            copy -= state.wnext;
            from = state.wsize - copy;
          }
          else {
            from = state.wnext - copy;
          }
          if (copy > state.length) { copy = state.length; }
          from_source = state.window;
        }
        else {                              /* copy from output */
          from_source = output;
          from = put - state.offset;
          copy = state.length;
        }
        if (copy > left) { copy = left; }
        left -= copy;
        state.length -= copy;
        do {
          output[put++] = from_source[from++];
        } while (--copy);
        if (state.length === 0) { state.mode = LEN; }
        break;
      case LIT:
        if (left === 0) { break inf_leave; }
        output[put++] = state.length;
        left--;
        state.mode = LEN;
        break;
      case CHECK:
        if (state.wrap) {
          //=== NEEDBITS(32);
          while (bits < 32) {
            if (have === 0) { break inf_leave; }
            have--;
            // Use '|' instead of '+' to make sure that result is signed
            hold |= input[next++] << bits;
            bits += 8;
          }
          //===//
          _out -= left;
          strm.total_out += _out;
          state.total += _out;
          if (_out) {
            strm.adler = state.check =
                /*UPDATE(state.check, put - _out, _out);*/
                (state.flags ? crc32(state.check, output, _out, put - _out) : adler32(state.check, output, _out, put - _out));

          }
          _out = left;
          // NB: crc32 stored as signed 32-bit int, zswap32 returns signed too
          if ((state.flags ? hold : zswap32(hold)) !== state.check) {
            strm.msg = 'incorrect data check';
            state.mode = BAD;
            break;
          }
          //=== INITBITS();
          hold = 0;
          bits = 0;
          //===//
          //Tracev((stderr, "inflate:   check matches trailer\n"));
        }
        state.mode = LENGTH;
        /* falls through */
      case LENGTH:
        if (state.wrap && state.flags) {
          //=== NEEDBITS(32);
          while (bits < 32) {
            if (have === 0) { break inf_leave; }
            have--;
            hold += input[next++] << bits;
            bits += 8;
          }
          //===//
          if (hold !== (state.total & 0xffffffff)) {
            strm.msg = 'incorrect length check';
            state.mode = BAD;
            break;
          }
          //=== INITBITS();
          hold = 0;
          bits = 0;
          //===//
          //Tracev((stderr, "inflate:   length matches trailer\n"));
        }
        state.mode = DONE;
        /* falls through */
      case DONE:
        ret = Z_STREAM_END;
        break inf_leave;
      case BAD:
        ret = Z_DATA_ERROR;
        break inf_leave;
      case MEM:
        return Z_MEM_ERROR;
      case SYNC:
        /* falls through */
      default:
        return Z_STREAM_ERROR;
    }
  }

  // inf_leave <- here is real place for "goto inf_leave", emulated via "break inf_leave"

  /*
     Return from inflate(), updating the total counts and the check value.
     If there was no progress during the inflate() call, return a buffer
     error.  Call updatewindow() to create and/or update the window state.
     Note: a memory error from inflate() is non-recoverable.
   */

  //--- RESTORE() ---
  strm.next_out = put;
  strm.avail_out = left;
  strm.next_in = next;
  strm.avail_in = have;
  state.hold = hold;
  state.bits = bits;
  //---

  if (state.wsize || (_out !== strm.avail_out && state.mode < BAD &&
                      (state.mode < CHECK || flush !== Z_FINISH))) {
    if (updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out)) {
      state.mode = MEM;
      return Z_MEM_ERROR;
    }
  }
  _in -= strm.avail_in;
  _out -= strm.avail_out;
  strm.total_in += _in;
  strm.total_out += _out;
  state.total += _out;
  if (state.wrap && _out) {
    strm.adler = state.check = /*UPDATE(state.check, strm.next_out - _out, _out);*/
      (state.flags ? crc32(state.check, output, _out, strm.next_out - _out) : adler32(state.check, output, _out, strm.next_out - _out));
  }
  strm.data_type = state.bits + (state.last ? 64 : 0) +
                    (state.mode === TYPE ? 128 : 0) +
                    (state.mode === LEN_ || state.mode === COPY_ ? 256 : 0);
  if (((_in === 0 && _out === 0) || flush === Z_FINISH) && ret === Z_OK) {
    ret = Z_BUF_ERROR;
  }
  return ret;
}

function inflateEnd(strm) {

  if (!strm || !strm.state /*|| strm->zfree == (free_func)0*/) {
    return Z_STREAM_ERROR;
  }

  var state = strm.state;
  if (state.window) {
    state.window = null;
  }
  strm.state = null;
  return Z_OK;
}

function inflateGetHeader(strm, head) {
  var state;

  /* check state */
  if (!strm || !strm.state) { return Z_STREAM_ERROR; }
  state = strm.state;
  if ((state.wrap & 2) === 0) { return Z_STREAM_ERROR; }

  /* save header structure */
  state.head = head;
  head.done = false;
  return Z_OK;
}

function inflateSetDictionary(strm, dictionary) {
  var dictLength = dictionary.length;

  var state;
  var dictid;
  var ret;

  /* check state */
  if (!strm /* == Z_NULL */ || !strm.state /* == Z_NULL */) { return Z_STREAM_ERROR; }
  state = strm.state;

  if (state.wrap !== 0 && state.mode !== DICT) {
    return Z_STREAM_ERROR;
  }

  /* check for correct dictionary identifier */
  if (state.mode === DICT) {
    dictid = 1; /* adler32(0, null, 0)*/
    /* dictid = adler32(dictid, dictionary, dictLength); */
    dictid = adler32(dictid, dictionary, dictLength, 0);
    if (dictid !== state.check) {
      return Z_DATA_ERROR;
    }
  }
  /* copy dictionary to window using updatewindow(), which will amend the
   existing dictionary if appropriate */
  ret = updatewindow(strm, dictionary, dictLength, dictLength);
  if (ret) {
    state.mode = MEM;
    return Z_MEM_ERROR;
  }
  state.havedict = 1;
  // Tracev((stderr, "inflate:   dictionary set\n"));
  return Z_OK;
}

exports.inflateReset = inflateReset;
exports.inflateReset2 = inflateReset2;
exports.inflateResetKeep = inflateResetKeep;
exports.inflateInit = inflateInit;
exports.inflateInit2 = inflateInit2;
exports.inflate = inflate;
exports.inflateEnd = inflateEnd;
exports.inflateGetHeader = inflateGetHeader;
exports.inflateSetDictionary = inflateSetDictionary;
exports.inflateInfo = 'pako inflate (from Nodeca project)';

/* Not implemented
exports.inflateCopy = inflateCopy;
exports.inflateGetDictionary = inflateGetDictionary;
exports.inflateMark = inflateMark;
exports.inflatePrime = inflatePrime;
exports.inflateSync = inflateSync;
exports.inflateSyncPoint = inflateSyncPoint;
exports.inflateUndermine = inflateUndermine;
*/

},
function(module,exports,getModule){
'use strict';

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

// See state defs from inflate.js
var BAD = 30;       /* got a data error -- remain here until reset */
var TYPE = 12;      /* i: waiting for type bits, including last-flag bit */

/*
   Decode literal, length, and distance codes and write out the resulting
   literal and match bytes until either not enough input or output is
   available, an end-of-block is encountered, or a data error is encountered.
   When large enough input and output buffers are supplied to inflate(), for
   example, a 16K input buffer and a 64K output buffer, more than 95% of the
   inflate execution time is spent in this routine.

   Entry assumptions:

        state.mode === LEN
        strm.avail_in >= 6
        strm.avail_out >= 258
        start >= strm.avail_out
        state.bits < 8

   On return, state.mode is one of:

        LEN -- ran out of enough output space or enough available input
        TYPE -- reached end of block code, inflate() to interpret next block
        BAD -- error in block data

   Notes:

    - The maximum input bits used by a length/distance pair is 15 bits for the
      length code, 5 bits for the length extra, 15 bits for the distance code,
      and 13 bits for the distance extra.  This totals 48 bits, or six bytes.
      Therefore if strm.avail_in >= 6, then there is enough input to avoid
      checking for available input while decoding.

    - The maximum bytes that a single length/distance pair can output is 258
      bytes, which is the maximum length that can be coded.  inflate_fast()
      requires strm.avail_out >= 258 for each loop to avoid checking for
      output space.
 */
module.exports = function inflate_fast(strm, start) {
  var state;
  var _in;                    /* local strm.input */
  var last;                   /* have enough input while in < last */
  var _out;                   /* local strm.output */
  var beg;                    /* inflate()'s initial strm.output */
  var end;                    /* while out < end, enough space available */
//#ifdef INFLATE_STRICT
  var dmax;                   /* maximum distance from zlib header */
//#endif
  var wsize;                  /* window size or zero if not using window */
  var whave;                  /* valid bytes in the window */
  var wnext;                  /* window write index */
  // Use `s_window` instead `window`, avoid conflict with instrumentation tools
  var s_window;               /* allocated sliding window, if wsize != 0 */
  var hold;                   /* local strm.hold */
  var bits;                   /* local strm.bits */
  var lcode;                  /* local strm.lencode */
  var dcode;                  /* local strm.distcode */
  var lmask;                  /* mask for first level of length codes */
  var dmask;                  /* mask for first level of distance codes */
  var here;                   /* retrieved table entry */
  var op;                     /* code bits, operation, extra bits, or */
                              /*  window position, window bytes to copy */
  var len;                    /* match length, unused bytes */
  var dist;                   /* match distance */
  var from;                   /* where to copy match from */
  var from_source;


  var input, output; // JS specific, because we have no pointers

  /* copy state to local variables */
  state = strm.state;
  //here = state.here;
  _in = strm.next_in;
  input = strm.input;
  last = _in + (strm.avail_in - 5);
  _out = strm.next_out;
  output = strm.output;
  beg = _out - (start - strm.avail_out);
  end = _out + (strm.avail_out - 257);
//#ifdef INFLATE_STRICT
  dmax = state.dmax;
//#endif
  wsize = state.wsize;
  whave = state.whave;
  wnext = state.wnext;
  s_window = state.window;
  hold = state.hold;
  bits = state.bits;
  lcode = state.lencode;
  dcode = state.distcode;
  lmask = (1 << state.lenbits) - 1;
  dmask = (1 << state.distbits) - 1;


  /* decode literals and length/distances until end-of-block or not enough
     input data or output space */

  top:
  do {
    if (bits < 15) {
      hold += input[_in++] << bits;
      bits += 8;
      hold += input[_in++] << bits;
      bits += 8;
    }

    here = lcode[hold & lmask];

    dolen:
    for (;;) { // Goto emulation
      op = here >>> 24/*here.bits*/;
      hold >>>= op;
      bits -= op;
      op = (here >>> 16) & 0xff/*here.op*/;
      if (op === 0) {                          /* literal */
        //Tracevv((stderr, here.val >= 0x20 && here.val < 0x7f ?
        //        "inflate:         literal '%c'\n" :
        //        "inflate:         literal 0x%02x\n", here.val));
        output[_out++] = here & 0xffff/*here.val*/;
      }
      else if (op & 16) {                     /* length base */
        len = here & 0xffff/*here.val*/;
        op &= 15;                           /* number of extra bits */
        if (op) {
          if (bits < op) {
            hold += input[_in++] << bits;
            bits += 8;
          }
          len += hold & ((1 << op) - 1);
          hold >>>= op;
          bits -= op;
        }
        //Tracevv((stderr, "inflate:         length %u\n", len));
        if (bits < 15) {
          hold += input[_in++] << bits;
          bits += 8;
          hold += input[_in++] << bits;
          bits += 8;
        }
        here = dcode[hold & dmask];

        dodist:
        for (;;) { // goto emulation
          op = here >>> 24/*here.bits*/;
          hold >>>= op;
          bits -= op;
          op = (here >>> 16) & 0xff/*here.op*/;

          if (op & 16) {                      /* distance base */
            dist = here & 0xffff/*here.val*/;
            op &= 15;                       /* number of extra bits */
            if (bits < op) {
              hold += input[_in++] << bits;
              bits += 8;
              if (bits < op) {
                hold += input[_in++] << bits;
                bits += 8;
              }
            }
            dist += hold & ((1 << op) - 1);
//#ifdef INFLATE_STRICT
            if (dist > dmax) {
              strm.msg = 'invalid distance too far back';
              state.mode = BAD;
              break top;
            }
//#endif
            hold >>>= op;
            bits -= op;
            //Tracevv((stderr, "inflate:         distance %u\n", dist));
            op = _out - beg;                /* max distance in output */
            if (dist > op) {                /* see if copy from window */
              op = dist - op;               /* distance back in window */
              if (op > whave) {
                if (state.sane) {
                  strm.msg = 'invalid distance too far back';
                  state.mode = BAD;
                  break top;
                }

// (!) This block is disabled in zlib defaults,
// don't enable it for binary compatibility
//#ifdef INFLATE_ALLOW_INVALID_DISTANCE_TOOFAR_ARRR
//                if (len <= op - whave) {
//                  do {
//                    output[_out++] = 0;
//                  } while (--len);
//                  continue top;
//                }
//                len -= op - whave;
//                do {
//                  output[_out++] = 0;
//                } while (--op > whave);
//                if (op === 0) {
//                  from = _out - dist;
//                  do {
//                    output[_out++] = output[from++];
//                  } while (--len);
//                  continue top;
//                }
//#endif
              }
              from = 0; // window index
              from_source = s_window;
              if (wnext === 0) {           /* very common case */
                from += wsize - op;
                if (op < len) {         /* some from window */
                  len -= op;
                  do {
                    output[_out++] = s_window[from++];
                  } while (--op);
                  from = _out - dist;  /* rest from output */
                  from_source = output;
                }
              }
              else if (wnext < op) {      /* wrap around window */
                from += wsize + wnext - op;
                op -= wnext;
                if (op < len) {         /* some from end of window */
                  len -= op;
                  do {
                    output[_out++] = s_window[from++];
                  } while (--op);
                  from = 0;
                  if (wnext < len) {  /* some from start of window */
                    op = wnext;
                    len -= op;
                    do {
                      output[_out++] = s_window[from++];
                    } while (--op);
                    from = _out - dist;      /* rest from output */
                    from_source = output;
                  }
                }
              }
              else {                      /* contiguous in window */
                from += wnext - op;
                if (op < len) {         /* some from window */
                  len -= op;
                  do {
                    output[_out++] = s_window[from++];
                  } while (--op);
                  from = _out - dist;  /* rest from output */
                  from_source = output;
                }
              }
              while (len > 2) {
                output[_out++] = from_source[from++];
                output[_out++] = from_source[from++];
                output[_out++] = from_source[from++];
                len -= 3;
              }
              if (len) {
                output[_out++] = from_source[from++];
                if (len > 1) {
                  output[_out++] = from_source[from++];
                }
              }
            }
            else {
              from = _out - dist;          /* copy direct from output */
              do {                        /* minimum length is three */
                output[_out++] = output[from++];
                output[_out++] = output[from++];
                output[_out++] = output[from++];
                len -= 3;
              } while (len > 2);
              if (len) {
                output[_out++] = output[from++];
                if (len > 1) {
                  output[_out++] = output[from++];
                }
              }
            }
          }
          else if ((op & 64) === 0) {          /* 2nd level distance code */
            here = dcode[(here & 0xffff)/*here.val*/ + (hold & ((1 << op) - 1))];
            continue dodist;
          }
          else {
            strm.msg = 'invalid distance code';
            state.mode = BAD;
            break top;
          }

          break; // need to emulate goto via "continue"
        }
      }
      else if ((op & 64) === 0) {              /* 2nd level length code */
        here = lcode[(here & 0xffff)/*here.val*/ + (hold & ((1 << op) - 1))];
        continue dolen;
      }
      else if (op & 32) {                     /* end-of-block */
        //Tracevv((stderr, "inflate:         end of block\n"));
        state.mode = TYPE;
        break top;
      }
      else {
        strm.msg = 'invalid literal/length code';
        state.mode = BAD;
        break top;
      }

      break; // need to emulate goto via "continue"
    }
  } while (_in < last && _out < end);

  /* return unused bytes (on entry, bits < 8, so in won't go too far back) */
  len = bits >> 3;
  _in -= len;
  bits -= len << 3;
  hold &= (1 << bits) - 1;

  /* update state and return */
  strm.next_in = _in;
  strm.next_out = _out;
  strm.avail_in = (_in < last ? 5 + (last - _in) : 5 - (_in - last));
  strm.avail_out = (_out < end ? 257 + (end - _out) : 257 - (_out - end));
  state.hold = hold;
  state.bits = bits;
  return;
};

},
function(module,exports,getModule){
'use strict';

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

var utils = getModule(1);

var MAXBITS = 15;
var ENOUGH_LENS = 852;
var ENOUGH_DISTS = 592;
//var ENOUGH = (ENOUGH_LENS+ENOUGH_DISTS);

var CODES = 0;
var LENS = 1;
var DISTS = 2;

var lbase = [ /* Length codes 257..285 base */
  3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31,
  35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0
];

var lext = [ /* Length codes 257..285 extra */
  16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18,
  19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78
];

var dbase = [ /* Distance codes 0..29 base */
  1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193,
  257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145,
  8193, 12289, 16385, 24577, 0, 0
];

var dext = [ /* Distance codes 0..29 extra */
  16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22,
  23, 23, 24, 24, 25, 25, 26, 26, 27, 27,
  28, 28, 29, 29, 64, 64
];

module.exports = function inflate_table(type, lens, lens_index, codes, table, table_index, work, opts)
{
  var bits = opts.bits;
      //here = opts.here; /* table entry for duplication */

  var len = 0;               /* a code's length in bits */
  var sym = 0;               /* index of code symbols */
  var min = 0, max = 0;          /* minimum and maximum code lengths */
  var root = 0;              /* number of index bits for root table */
  var curr = 0;              /* number of index bits for current table */
  var drop = 0;              /* code bits to drop for sub-table */
  var left = 0;                   /* number of prefix codes available */
  var used = 0;              /* code entries in table used */
  var huff = 0;              /* Huffman code */
  var incr;              /* for incrementing code, index */
  var fill;              /* index for replicating entries */
  var low;               /* low bits for current root entry */
  var mask;              /* mask for low root bits */
  var next;             /* next available space in table */
  var base = null;     /* base value table to use */
  var base_index = 0;
//  var shoextra;    /* extra bits table to use */
  var end;                    /* use base and extra for symbol > end */
  var count = new utils.Buf16(MAXBITS + 1); //[MAXBITS+1];    /* number of codes of each length */
  var offs = new utils.Buf16(MAXBITS + 1); //[MAXBITS+1];     /* offsets in table for each length */
  var extra = null;
  var extra_index = 0;

  var here_bits, here_op, here_val;

  /*
   Process a set of code lengths to create a canonical Huffman code.  The
   code lengths are lens[0..codes-1].  Each length corresponds to the
   symbols 0..codes-1.  The Huffman code is generated by first sorting the
   symbols by length from short to long, and retaining the symbol order
   for codes with equal lengths.  Then the code starts with all zero bits
   for the first code of the shortest length, and the codes are integer
   increments for the same length, and zeros are appended as the length
   increases.  For the deflate format, these bits are stored backwards
   from their more natural integer increment ordering, and so when the
   decoding tables are built in the large loop below, the integer codes
   are incremented backwards.

   This routine assumes, but does not check, that all of the entries in
   lens[] are in the range 0..MAXBITS.  The caller must assure this.
   1..MAXBITS is interpreted as that code length.  zero means that that
   symbol does not occur in this code.

   The codes are sorted by computing a count of codes for each length,
   creating from that a table of starting indices for each length in the
   sorted table, and then entering the symbols in order in the sorted
   table.  The sorted table is work[], with that space being provided by
   the caller.

   The length counts are used for other purposes as well, i.e. finding
   the minimum and maximum length codes, determining if there are any
   codes at all, checking for a valid set of lengths, and looking ahead
   at length counts to determine sub-table sizes when building the
   decoding tables.
   */

  /* accumulate lengths for codes (assumes lens[] all in 0..MAXBITS) */
  for (len = 0; len <= MAXBITS; len++) {
    count[len] = 0;
  }
  for (sym = 0; sym < codes; sym++) {
    count[lens[lens_index + sym]]++;
  }

  /* bound code lengths, force root to be within code lengths */
  root = bits;
  for (max = MAXBITS; max >= 1; max--) {
    if (count[max] !== 0) { break; }
  }
  if (root > max) {
    root = max;
  }
  if (max === 0) {                     /* no symbols to code at all */
    //table.op[opts.table_index] = 64;  //here.op = (var char)64;    /* invalid code marker */
    //table.bits[opts.table_index] = 1;   //here.bits = (var char)1;
    //table.val[opts.table_index++] = 0;   //here.val = (var short)0;
    table[table_index++] = (1 << 24) | (64 << 16) | 0;


    //table.op[opts.table_index] = 64;
    //table.bits[opts.table_index] = 1;
    //table.val[opts.table_index++] = 0;
    table[table_index++] = (1 << 24) | (64 << 16) | 0;

    opts.bits = 1;
    return 0;     /* no symbols, but wait for decoding to report error */
  }
  for (min = 1; min < max; min++) {
    if (count[min] !== 0) { break; }
  }
  if (root < min) {
    root = min;
  }

  /* check for an over-subscribed or incomplete set of lengths */
  left = 1;
  for (len = 1; len <= MAXBITS; len++) {
    left <<= 1;
    left -= count[len];
    if (left < 0) {
      return -1;
    }        /* over-subscribed */
  }
  if (left > 0 && (type === CODES || max !== 1)) {
    return -1;                      /* incomplete set */
  }

  /* generate offsets into symbol table for each length for sorting */
  offs[1] = 0;
  for (len = 1; len < MAXBITS; len++) {
    offs[len + 1] = offs[len] + count[len];
  }

  /* sort symbols by length, by symbol order within each length */
  for (sym = 0; sym < codes; sym++) {
    if (lens[lens_index + sym] !== 0) {
      work[offs[lens[lens_index + sym]]++] = sym;
    }
  }

  /*
   Create and fill in decoding tables.  In this loop, the table being
   filled is at next and has curr index bits.  The code being used is huff
   with length len.  That code is converted to an index by dropping drop
   bits off of the bottom.  For codes where len is less than drop + curr,
   those top drop + curr - len bits are incremented through all values to
   fill the table with replicated entries.

   root is the number of index bits for the root table.  When len exceeds
   root, sub-tables are created pointed to by the root entry with an index
   of the low root bits of huff.  This is saved in low to check for when a
   new sub-table should be started.  drop is zero when the root table is
   being filled, and drop is root when sub-tables are being filled.

   When a new sub-table is needed, it is necessary to look ahead in the
   code lengths to determine what size sub-table is needed.  The length
   counts are used for this, and so count[] is decremented as codes are
   entered in the tables.

   used keeps track of how many table entries have been allocated from the
   provided *table space.  It is checked for LENS and DIST tables against
   the constants ENOUGH_LENS and ENOUGH_DISTS to guard against changes in
   the initial root table size constants.  See the comments in inftrees.h
   for more information.

   sym increments through all symbols, and the loop terminates when
   all codes of length max, i.e. all codes, have been processed.  This
   routine permits incomplete codes, so another loop after this one fills
   in the rest of the decoding tables with invalid code markers.
   */

  /* set up for code type */
  // poor man optimization - use if-else instead of switch,
  // to avoid deopts in old v8
  if (type === CODES) {
    base = extra = work;    /* dummy value--not used */
    end = 19;

  } else if (type === LENS) {
    base = lbase;
    base_index -= 257;
    extra = lext;
    extra_index -= 257;
    end = 256;

  } else {                    /* DISTS */
    base = dbase;
    extra = dext;
    end = -1;
  }

  /* initialize opts for loop */
  huff = 0;                   /* starting code */
  sym = 0;                    /* starting code symbol */
  len = min;                  /* starting code length */
  next = table_index;              /* current table to fill in */
  curr = root;                /* current table index bits */
  drop = 0;                   /* current bits to drop from code for index */
  low = -1;                   /* trigger new sub-table when len > root */
  used = 1 << root;          /* use root table entries */
  mask = used - 1;            /* mask for comparing low */

  /* check available table space */
  if ((type === LENS && used > ENOUGH_LENS) ||
    (type === DISTS && used > ENOUGH_DISTS)) {
    return 1;
  }

  /* process all codes and make table entries */
  for (;;) {
    /* create table entry */
    here_bits = len - drop;
    if (work[sym] < end) {
      here_op = 0;
      here_val = work[sym];
    }
    else if (work[sym] > end) {
      here_op = extra[extra_index + work[sym]];
      here_val = base[base_index + work[sym]];
    }
    else {
      here_op = 32 + 64;         /* end of block */
      here_val = 0;
    }

    /* replicate for those indices with low len bits equal to huff */
    incr = 1 << (len - drop);
    fill = 1 << curr;
    min = fill;                 /* save offset to next table */
    do {
      fill -= incr;
      table[next + (huff >> drop) + fill] = (here_bits << 24) | (here_op << 16) | here_val |0;
    } while (fill !== 0);

    /* backwards increment the len-bit code huff */
    incr = 1 << (len - 1);
    while (huff & incr) {
      incr >>= 1;
    }
    if (incr !== 0) {
      huff &= incr - 1;
      huff += incr;
    } else {
      huff = 0;
    }

    /* go to next symbol, update count, len */
    sym++;
    if (--count[len] === 0) {
      if (len === max) { break; }
      len = lens[lens_index + work[sym]];
    }

    /* create new sub-table if needed */
    if (len > root && (huff & mask) !== low) {
      /* if first time, transition to sub-tables */
      if (drop === 0) {
        drop = root;
      }

      /* increment past last table */
      next += min;            /* here min is 1 << curr */

      /* determine length of next table */
      curr = len - drop;
      left = 1 << curr;
      while (curr + drop < max) {
        left -= count[curr + drop];
        if (left <= 0) { break; }
        curr++;
        left <<= 1;
      }

      /* check for enough space */
      used += 1 << curr;
      if ((type === LENS && used > ENOUGH_LENS) ||
        (type === DISTS && used > ENOUGH_DISTS)) {
        return 1;
      }

      /* point entry in root table to sub-table */
      low = huff & mask;
      /*table.op[low] = curr;
      table.bits[low] = root;
      table.val[low] = next - opts.table_index;*/
      table[low] = (root << 24) | (curr << 16) | (next - table_index) |0;
    }
  }

  /* fill in remaining table entry if code is incomplete (guaranteed to have
   at most one remaining entry, since if the code is incomplete, the
   maximum code length that was allowed to get this far is one bit) */
  if (huff !== 0) {
    //table.op[next + huff] = 64;            /* invalid code marker */
    //table.bits[next + huff] = len - drop;
    //table.val[next + huff] = 0;
    table[next + huff] = ((len - drop) << 24) | (64 << 16) |0;
  }

  /* set return parameters */
  //opts.table_index += used;
  opts.bits = root;
  return 0;
};

},
function(module,exports,getModule){
'use strict';

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

module.exports = {

  /* Allowed flush values; see deflate() and inflate() below for details */
  Z_NO_FLUSH:         0,
  Z_PARTIAL_FLUSH:    1,
  Z_SYNC_FLUSH:       2,
  Z_FULL_FLUSH:       3,
  Z_FINISH:           4,
  Z_BLOCK:            5,
  Z_TREES:            6,

  /* Return codes for the compression/decompression functions. Negative values
  * are errors, positive values are used for special but normal events.
  */
  Z_OK:               0,
  Z_STREAM_END:       1,
  Z_NEED_DICT:        2,
  Z_ERRNO:           -1,
  Z_STREAM_ERROR:    -2,
  Z_DATA_ERROR:      -3,
  //Z_MEM_ERROR:     -4,
  Z_BUF_ERROR:       -5,
  //Z_VERSION_ERROR: -6,

  /* compression levels */
  Z_NO_COMPRESSION:         0,
  Z_BEST_SPEED:             1,
  Z_BEST_COMPRESSION:       9,
  Z_DEFAULT_COMPRESSION:   -1,


  Z_FILTERED:               1,
  Z_HUFFMAN_ONLY:           2,
  Z_RLE:                    3,
  Z_FIXED:                  4,
  Z_DEFAULT_STRATEGY:       0,

  /* Possible values of the data_type field (though see inflate()) */
  Z_BINARY:                 0,
  Z_TEXT:                   1,
  //Z_ASCII:                1, // = Z_TEXT (deprecated)
  Z_UNKNOWN:                2,

  /* The deflate compression method */
  Z_DEFLATED:               8
  //Z_NULL:                 null // Use -1 or null inline, depending on var type
};

},
function(module,exports,getModule){
'use strict';

// (C) 1995-2013 Jean-loup Gailly and Mark Adler
// (C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//   claim that you wrote the original software. If you use this software
//   in a product, an acknowledgment in the product documentation would be
//   appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//   misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

function GZheader() {
  /* true if compressed data believed to be text */
  this.text       = 0;
  /* modification time */
  this.time       = 0;
  /* extra flags (not used when writing a gzip file) */
  this.xflags     = 0;
  /* operating system */
  this.os         = 0;
  /* pointer to extra field or Z_NULL if none */
  this.extra      = null;
  /* extra field length (valid if extra != Z_NULL) */
  this.extra_len  = 0; // Actually, we don't need it in JS,
                       // but leave for few code modifications

  //
  // Setup limits is not necessary because in js we should not preallocate memory
  // for inflate use constant limit in 65536 bytes
  //

  /* space at extra (only when reading header) */
  // this.extra_max  = 0;
  /* pointer to zero-terminated file name or Z_NULL */
  this.name       = '';
  /* space at name (only when reading header) */
  // this.name_max   = 0;
  /* pointer to zero-terminated comment or Z_NULL */
  this.comment    = '';
  /* space at comment (only when reading header) */
  // this.comm_max   = 0;
  /* true if there was or will be a header crc */
  this.hcrc       = 0;
  /* true when done reading gzip header (not used when writing a gzip file) */
  this.done       = false;
}

module.exports = GZheader;

}], cache=[];
function getModule(i){if(!cache[i]){const m=cache[i]={exports:{}};modules[i](m,m.exports,getModule)}return cache[i].exports}
return getModule(0)})()
// SPDX-License-Identifier: GPL-3.0-or-later
// These are the computed chapter surface and paragraph colors on Ranobes.
const themes = {
  green:  ['Green',       '#ffffff', '#1a1a1a'],
  dark:   ['Dark Green',  '#474747', '#cccccc'],
  blue:   ['Dark Blue',   '#2d3649', '#bec3ce'],
  amoled: ['Dark Amoled', '#19191a', '#cccccc']
}
const sampleText = [
  'The Last Lantern',
  'The lighthouse had been dark for thirty years. On the first night of winter, it sent a single line of light across the ice.',
  'Mira set down her tea. A second flash followed, then two more, close together.',
  '“It’s spelling something,” she said.',
  'Her brother unfolded a chart on the kitchen table. He watched the light in the reflection of the window, tapping each beat with a pencil.',
  'When the signal stopped, he turned the chart around. There, in the margin, was tomorrow’s date.',
  'Outside, a path of little gold lights had appeared on the frozen sea.',
  'They led away from the shore.'
]
const b64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
function encodeBytes(bytes) {
  let chunks=[], part=''
  for(let i=0;i<bytes.length;i+=3) {
    const bits=(bytes[i]<<16)|(bytes[i+1]<<8)|(bytes[i+2]|0)
    part+=b64[bits>>>18]+b64[(bits>>>12)&63]+(i+1<bytes.length?b64[(bits>>>6)&63]:'=')+
      (i+2<bytes.length?b64[bits&63]:'=')
    if(part.length>=8192) {chunks.push(part);part=''}
  }
  return chunks.join('')+part
}
function decodeBytes(text) {
  const bytes=new Uint8Array(Math.floor(text.length*3/4))
  let n=0,acc=0,bits=0
  for(let i=0;i<text.length;i++){
    const value=b64.indexOf(text.charAt(i))
    if(value<0) break
    acc=(acc<<6)|value;bits+=6
    if(bits>=8){bits-=8;bytes[n++]=acc>>>bits}
  }
  return bytes.subarray(0,n)
}
const loadedFonts = Object.create(null)
function fontFace(key) {
  if(loadedFonts[key]) return loadedFonts[key]
  const bytes=zip.inflate(decodeBytes(FONT_DATA[key]))
  const glyphs=Object.create(null)
  let i=0
  while(i<bytes.length){
    const ch=String.fromCharCode((bytes[i]<<8)|bytes[i+1])
    const adv=((bytes[i+2]<<8)|bytes[i+3])/8
    const x=bytes[i+4]-128,y=bytes[i+5]-128,w=bytes[i+6],h=bytes[i+7]
    i+=8
    glyphs[ch]={adv,x,y,w,h,mask:bytes.subarray(i,i+w*h)}
    i+=w*h
  }
  loadedFonts[key]=glyphs
  return glyphs
}
function typeset(paragraphs,style) {
  // Use a fixed 48px em, scaling the virtual page to keep the glyphs sharp.
  const width=2*Math.round(48*390/(2*Number(style.size)))
  const height=Math.round(width*1.86)
  const margin=Math.round(width*0.056)
  const maxWidth=width-2*margin
  const step=Math.round(48*Number(style.leading))
  const font=fontFace(style.face)
  const space=font[' '].adv
  const pages=[]
  let page=[], y=margin+45
  const finish=()=>{if(page.length) pages.push(page);page=[];y=margin+45}
  for(const raw of paragraphs) {
    const paragraph=raw.replace(/[\u00ad\u200b-\u200f\ufeff]/g,'')
      .replace(/[　\s]+/g,' ').replace(/[！-～]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-0xfee0)).trim()
    if(!paragraph) continue
    let line='',lineWidth=0
    const lines=[]
    const flush=()=>{if(line) lines.push(line);line='';lineWidth=0}
    for(const word of paragraph.split(' ')) {
      let wordWidth=0
      for(const ch of word) wordWidth+=(font[ch]||font['�']).adv
      if(line && lineWidth+space+wordWidth>maxWidth) flush()
      if(wordWidth>maxWidth) {
        for(const ch of word){
          const adv=(font[ch]||font['�']).adv
          if(lineWidth+adv>maxWidth) flush()
          line+=ch;lineWidth+=adv
        }
      }else{
        if(line){line+=' ';lineWidth+=space}
        line+=word;lineWidth+=wordWidth
      }
    }
    flush()
    if(page.length) y+=Math.round(step*0.44)
    for(let j=0;j<lines.length;j++){
      const available=1+Math.floor((height-margin-17-y)/step)
      const left=lines.length-j
      if(available<=0 || (available===1 && left>1 && (j===0 || left===2))) finish()
      page.push([y,lines[j]])
      y+=step
    }
  }
  finish()
  if(!pages.length) throw Error('No readable paragraphs in this chapter.')
  return {style,width,height,margin,pages}
}
const crcTable = new Uint32Array(256)
for(let i=0;i<256;i++){
  let c=i
  for(let k=0;k<8;k++) c=c&1 ? (c>>>1)^0xedb88320 : c>>>1
  crcTable[i]=c
}
function chunk(tag,data){
  const result=new Uint8Array(data.length+12)
  const view=new DataView(result.buffer)
  view.setUint32(0,data.length)
  for(let i=0;i<4;i++) result[i+4]=tag.charCodeAt(i)
  result.set(data,8)
  let crc=0xffffffff
  for(let i=4;i<8+data.length;i++) crc=crcTable[(crc^result[i])&255]^(crc>>>8)
  view.setUint32(8+data.length,(crc^0xffffffff)>>>0)
  return result
}
// Paperback 0.8 lets us edit a response in place, but not grow its native
// data. A private PNG ancillary chunk gives the final image an exact length.
// Keeping IEND last also makes the file valid for strict offline decoders.
function fitPNG(bytes,capacity) {
  if(!capacity || capacity===bytes.length) return bytes
  const space=capacity-bytes.length
  if(space<12) throw Error('This page is too dense. Increase Text size and reopen the chapter.')
  const end=bytes.length-12
  const result=new Uint8Array(capacity)
  result.set(bytes.subarray(0,end))
  result.set(chunk('rpAd',new Uint8Array(space-12)),end)
  result.set(bytes.subarray(end),capacity-12)
  return result
}
function png(book,index,capacity) {
  const {width,height,margin,pages,style}=book
  const font=fontFace(style.face)
  const stride=1+width/2
  const raster=new Uint8Array(stride*height)
  // One byte of PNG filter followed by two 4-bit palette indices per byte.
  for(const [baseline,text] of pages[index]){
    let pen=margin
    for(const ch of text){
      const glyph=font[ch] || font['�']
      const x=Math.round(pen)+glyph.x,y=baseline+glyph.y
      let g=0
      for(let j=0;j<glyph.h;j++) {
        const offset=(j+y)*stride+1
        for(let i=0;i<glyph.w;i++){
          const coverage=glyph.mask[g++]
          if(!coverage) continue
          const slot=offset+((x+i)>>>1)
          const shift=((x+i)&1)?0:4
          if(((raster[slot]>>>shift)&15)<coverage)
            raster[slot]=(raster[slot]&~(15<<shift))|(coverage<<shift)
        }
      }
      pen+=glyph.adv
    }
  }
  const palette=new Uint8Array(16*3)
  for(let k=0;k<3;k++) {
    const start=1+k*2
    const a=parseInt(style.bg.slice(start,start+2),16)
    const b=parseInt(style.fg.slice(start,start+2),16)
    for(let n=0;n<16;n++) palette[n*3+k]=Math.round(a+(b-a)*n/15)
  }
  const header=new Uint8Array(13)
  const view=new DataView(header.buffer)
  view.setUint32(0,width);view.setUint32(4,height)
  header[8]=4;header[9]=3
  let payload=zip.deflate(raster,{level:1})
  if(capacity && payload.length+160>capacity) payload=zip.deflate(raster,{level:8})
  const chunks=[new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('PLTE',palette),
    chunk('IDAT',payload),chunk('IEND',new Uint8Array(0))]
  const result=new Uint8Array(chunks.reduce((size,a)=>size+a.length,0))
  let offset=0
  for(const c of chunks){ result.set(c,offset);offset+=c.length }
  return fitPNG(result,capacity)
}


// SPDX-License-Identifier: GPL-3.0-only
// Adapted from Condufunder’s 0.8 Ranobes Reader. Only parse data, never run site scripts.
const clean = value => String(value || '').replace(/\s+/g,' ').trim()
const hex = value => /^#?[0-9a-f]{6}$/i.test(clean(value)) ? '#'+clean(value).replace(/^#/,'').toLowerCase() : ''
function styleFor(theme,face,size,leading,bg,fg){
  const pair = themes[theme] || themes.amoled
  let paper=pair[1], ink=pair[2]
  if(theme==='custom'){
    paper=hex(bg)||paper; ink=hex(fg)||ink
    if(paper===ink) throw Error('Choose two different custom colors.')
  }
  return {face,size,leading,bg:paper,fg:ink}
}
function localPath(raw,kind) {
  // Index links sometimes use the site's .top alias. Keep only a checked
  // relative path. Requests always go to the configured .net host.
  const path=clean(raw).replace(/^(?:https?:)?\/\/(?:www\.)?ranobes\.(?:net|top)\//i,'/').split(/[?#]/)[0]
  if(!path || /^(?:[a-z]+:|\/\/)/i.test(path) || /[\s\\]/.test(path) || path.indexOf('..')!==-1) return ''
  const s=path[0]==='/'?path:'/'+path
  if(kind==='novel') return /^\/novels\/\d+-[^/]+\.html$/i.test(s) ? s : ''
  if(kind==='chapter') return /^\/[^/]+-\d+\/\d+\.html$/i.test(s) ? s : ''
  return /^\/(?:uploads|templates|images)\//.test(s)?s:''
}
function mustPath(id,kind) {
  const path=localPath(id,kind)
  if(!path) throw Error('Invalid Ranobes '+kind+' link. Find the novel again in Search.')
  return path
}
function imageFor(container){
  const figure=container.find('figure.cover, .fit-cover, i.image.cover').first()
  const image=figure.find('img').first()
  for(const el of [figure,image]){
    const css=(el.attr('style')||'').match(/url\(\s*['"]?([^\s'")]+)/i)
    for(const value of [el.attr('data-src'),el.attr('data-original'),el.attr('data-lazy-src'),el.attr('src'),css && css[1]]) {
      const path=localPath(value,'image')
      if(path) return origin+path
    }
  }
  return media+'icon.png'
}
// Update links lead to individual chapters. Rebuild the same novel path
// used by title search so opening a card preserves the library identity.
function updateNovel(card){
  const path=localPath(card.find('a[href]').first().attr('href'),'chapter')
  const match=path.match(/^\/([^/]+)-(\d+)\/\d+\.html$/i)
  return match?localPath('/novels/'+match[2]+'-'+match[1]+'.html','novel'):''
}
function updateLabel(card) {
  const chapter=clean(card.find('.subtitle').first().text())
  const match=/^chapter\s+(\d+(?:\.\d+)?)/i.exec(chapter)
  const age=clean(card.find('em').first().text())
  return [match?'Ch. '+match[1]:chapter,age].filter(Boolean).join(' · ')
}
function viewLabel(card) {
  const stat=card.find('.meta_author[title]').toArray().map(el=>el.attribs.title)
    .find(title=>/^(?:unique\s+)?views\s*:/i.test(title))
  const digits=stat && stat.replace(/[^\d]/g,'')
  return digits?digits.replace(/\B(?=(\d{3})+(?!\d))/g,',')+' views':''
}
function catalog($,updates,order,seen) {
  const rows=[]
  const selector=updates?'div.block.story_line.story_line-img':'article.block.story.shortstory, article.rank-story'
  $(selector).each((_,node)=>{
    const card=$(node), link=card.find('h2.title a').first()
    const mangaId=updates?updateNovel(card):localPath(link.attr('href'),'novel')
    const title=clean(updates?card.find('h3.title').first().text():link.text())
    if(!mangaId||!title) return
    const key=mangaId.match(/^\/novels\/(\d+)-/)[1]
    if(seen.has(key)) return
    seen.add(key)
    const item={mangaId,title,image:imageFor(card),contentRating:updates?'ADULT':tools.rating(card.find('.r-rate .grey a, .rank-story-genre a').toArray().map(el=>clean($(el).text())))}
    const time=card.find('.up_label time, time[data-ago]').first()
    const seconds=Number(time.attr('data-ago')) || Date.parse(time.attr('datetime')||'')/1000 || 0
    const subtitle=updates?updateLabel(card):order==='popular'?viewLabel(card):order==='latest'?clean(time.text()):''
    if(subtitle)item.subtitle=subtitle
    rows.push({item,seconds})
  })
  return {rows,more:$('.navigation .page_next a, a[rel="next"]').length>0}
}
// Read JSON directly from the response. Some 0.8 Cheerio builds omit script
// text. Never run site code, including the JSON.parse bootstrap script.
function indexPayload(html){
  const scripts=/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi
  let block,legacy
  while((block=scripts.exec(html))){
    const body=block[2]
    if(/(?:^|\s)id\s*=\s*(?:"chapters-data"|'chapters-data'|chapters-data(?=\s|$))/i.test(block[1])){
      try{
        const data=JSON.parse(body.trim())
        if(data && Array.isArray(data.chapters) && data.chapters.length)return data
      }catch(_){/* Look for the old format or rendered rows. */}
    }
    const assignment=/window\.__DATA__\s*=\s*(?=\{)/.exec(body)
    if(!assignment || legacy)continue
    const start=assignment.index+assignment[0].length
    let depth=0,quoted=false
    for(let i=start;i<body.length;i++){
      const ch=body[i]
      if(ch==='\\'&&quoted){i++;continue}
      if(ch==='"'){quoted=!quoted;continue}
      if(quoted)continue
      if(ch==='{')depth++
      if(ch==='}'&&--depth===0){
        try{
          const data=JSON.parse(body.slice(start,i+1))
          if(data && Array.isArray(data.chapters) && data.chapters.length)legacy=data
        }catch(_){}
        break
      }
    }
  }
  return legacy
}
function chapterPage(html,number,bookId,cheerio){
  const data=indexPayload(html)
  const rows=[]
  let count=0,pages=number
  if(data){
    if((data.book_id!=null && String(data.book_id)!==bookId) ||
       (data.cstart!=null && Number(data.cstart)!==number))
      throw Error('Ranobes returned another chapter page. Refresh to resume.')
    count=Number(data.count_all||0)
    pages=Number(data.pages_count || (count && data.limit?Math.ceil(count/Number(data.limit)):1))
    const book=localPath(data.book_link,'novel')
    const prefix='/novels/'+bookId+'-'
    const slug=book.startsWith(prefix)?book.slice(prefix.length,-5):''
    for(const row of data.chapters){
      let id=localPath(row && row.link,'chapter')
      if(row && !row.link && slug && /^\d+$/.test(String(row.id)))
        id=localPath('/'+slug+'-'+bookId+'/'+row.id+'.html','chapter')
      if(!id || !id.includes('-'+bookId+'/'))
        throw Error('Ranobes returned an invalid chapter link on list page '+number+'. Refresh chapters.')
      rows.push({id,title:clean(row.title),date:clean(row.date)})
    }
  }else{
    const $=cheerio.load(html)
    $('.chapters__container .cat_block a[href], .cat_block.cat_line > a[href]').each((_,el)=>{
      const a=$(el),id=localPath(a.attr('href'),'chapter')
      if(id.includes('-'+bookId+'/'))rows.push({id,title:clean(a.attr('title')||a.find('h6').text()||a.text()),date:clean(a.find('time').attr('datetime'))})
    })
    $('.navigation a[href], .pagination a[href]').each((_,el)=>{
      const m=($(el).attr('href')||'').match(/\/chapters\/(\d+)\/page\/(\d+)/)
      if(m && m[1]===bookId)pages=Math.max(pages,Number(m[2]))
    })
  }
  if(!rows.length)throw Error('No chapter data on Ranobes list page '+number+'. Check website access in Paperback, then refresh chapters.')
  if(!Number.isSafeInteger(pages)||pages<number||pages>1000||!Number.isSafeInteger(count)||count<0||count>100000)
    throw Error('Invalid chapter count on Ranobes list page '+number+'. Refresh chapters.')
  return {rows,count,pages}
}
function chapterDate(s) {
  const short=/^(\d\d?)\.(\d\d?)\.(\d{2}|\d{4})(?:[ T](\d\d?):(\d\d)(?::(\d\d))?)?$/.exec(s)
  if(short) return new Date(Date.UTC(+short[3]+(short[3].length===2?2000:0),+short[2]-1,+short[1],+short[4]||0,+short[5]||0,+short[6]||0))
  const normalized=/^\d{4}-\d\d-\d\d[ T]\d\d:\d\d(:\d\d)?$/.test(s)?s.replace(' ','T')+'Z':s
  const timestamp=Date.parse(normalized)
  return Number.isFinite(timestamp) ? new Date(timestamp) : undefined
}
function chapterRows(rows) {
  const seen=new Set()
  const list=rows.filter(row=>{if(seen.has(row.id))return false;seen.add(row.id);return true})
  return list.map((row,i)=>{
    const m=/^(?:chapter|ch\.?)\s*#?\s*(\d+(?:\.\d+)?)\s*[:.\-–—]?\s*(.*)$/i.exec(row.title)
    const order=list.length-i
    const fields={id:row.id,chapNum:m?Number(m[1]):order,name:m?m[2]:row.title,langCode:'en',sortingIndex:order}
    const date=chapterDate(row.date)
    if(date) fields.time=date
    return fields
  })
}
// A position is counted from the oldest entry, never from the newest page.
// This keeps IDs stable when new chapters are added at the front of the feed.
const onDemandThreshold=12
function positionAt(index,position){
  if(!Number.isSafeInteger(position)||position<1||position>index.total)
    throw Error('That chapter is outside the current list. Refresh chapters.')
  const fromNewest=index.total-position
  if(fromNewest<index.head)return [1,fromNewest]
  if(position<=index.tail)return [index.pages,index.tail-position]
  const middle=fromNewest-index.head
  return [2+Math.floor(middle/index.width),middle%index.width]
}
function positionRows(index){
  const chapters=[]
  for(let position=index.total;position>=1;position--){
    const [page,offset]=positionAt(index,position)
    const row=index.saved[page] && index.saved[page][offset]
    const number=position+index.shift
    const fields={id:'rn-pos-'+index.number+'-'+position,chapNum:number,langCode:'en',sortingIndex:position}
    if(row){
      const m=/^(?:chapter|ch\.?)\s*#?\s*(\d+(?:\.\d+)?)\s*[:.\-–—]?\s*(.*)$/i.exec(row.title)
      fields.name=m && Number(m[1])===number?m[2]:row.title
      const date=chapterDate(row.date)
      if(date)fields.time=date
    }else{
      fields.name=''
      fields.group='Reading order'
    }
    chapters.push(fields)
  }
  return chapters
}
function paragraphsFrom($){
  const body=$('#arrticle, #article .chapter-content').first()
  if(!body.length) throw Error('No chapter text found. View Ranobes in Paperback to check access, then reopen the chapter.')
  body.find('script,style,noscript,iframe,button,form,svg,template,.free-support,.free-support-top,.free-support-bottom,.pubadx,[hidden],[aria-hidden="true"]').remove()
  const blocks=[]
  let line=''
  const end=()=>{const text=clean(line);if(text)blocks.push(text);line=''}
  function visit(node){
    if(node.type==='text'){line+=node.data;return}
    if(node.type!=='tag')return
    const name=node.name.toLowerCase()
    const separate=/^(?:p|br|div|hr|h[1-6]|li|blockquote|section|pre|tr)$/.test(name)
    if(separate)end()
    if(name==='hr') blocks.push('•  •  •')
    if(name==='td') line+=' '
    if(name==='img' && node.attribs && node.attribs.alt)line+=' ['+node.attribs.alt+'] '
    for(const child of node.children||[])visit(child)
    if(separate)end()
  }
  body.contents().each((_,node)=>visit(node))
  end()
  if(!blocks.length)throw Error('This page has no readable text. Open the chapter on Ranobes to check it.')
  return blocks
}

class BookIndex {
  constructor(){
    this.cheerio={load:tools.load}
    this.active=new Map()
  }
  async html(path){return tools.fetchHtml(origin+path)}
  async loadObject(key){return stored(key,null)}
  async write(key,value){save(key,value?JSON.parse(value):null)}
  async getChapters(id){
    const number=mustPath(id,'novel').match(/^\/novels\/(\d+)-/)[1]
    if(this.active.has(number))return this.active.get(number)
    const pending=this.list(number)
    this.active.set(number,pending)
    try{return await pending}finally{this.active.delete(number)}
  }
  async indexPage(number,n){
    const path='/chapters/'+number+'/'+(n>1?'page/'+n+'/':'')
    return chapterPage(await this.html(path),n,number,this.cheerio)
  }
  async savePositions(index){
    this.currentIndex=index
    try{await this.write('index',JSON.stringify(index))}catch(_){/* Usable for this session. */}
  }
  async positions(number,first,prior){
    const stamp=first.rows.map(r=>r.id).join('|')
    if(prior && prior.format==='positions-v1' && prior.number===number && prior.stamp===stamp &&
       prior.pages===first.pages && (!first.count||prior.total===first.count) && Date.now()-prior.checked<15*60*1000){
      prior.saved[1]=first.rows
      prior.checked=Date.now()
      await this.savePositions(prior)
      return prior
    }
    // Ranobes packs the middle pages but either end can be short. Measure
    // both boundaries and check the calculated size against the site's count.
    const second=await this.indexPage(number,2)
    const last=await this.indexPage(number,first.pages)
    const head=first.rows.length,tail=last.rows.length,width=second.rows.length
    const total=head+tail+width*(first.pages-2)
    if(total>100000 || [first,second,last].some(p=>p.pages!==first.pages || (p.count && p.count!==total)) ||
       new Set([...first.rows,...second.rows,...last.rows].map(row=>row.id)).size!==head+width+tail)
      throw Error('The chapter boundaries changed during loading. Refresh chapters to check them again.')
    const oldest=last.rows[tail-1].title
    const shift=/^(?:chapter|ch\.?)\s*0\b(?!\.\d)/i.test(oldest)?-1:0
    const index={format:'positions-v1',number,stamp,total,head,tail,width,shift,pages:first.pages,
      checked:Date.now(),saved:{1:first.rows,2:second.rows,[first.pages]:last.rows},recent:[]}
    await this.savePositions(index)
    return index
  }
  async resolvePosition(number,position){
    let index=this.currentIndex
    if(!index || index.number!==number)index=await this.loadObject('index')
    if(!index || index.format!=='positions-v1' || index.number!==number || Date.now()-index.checked>15*60*1000){
      const first=await this.indexPage(number,1)
      if(first.pages<=onDemandThreshold)throw Error('The book length changed. Refresh chapters.')
      index=await this.positions(number,first,index)
    }
    const [page,offset]=positionAt(index,position)
    if(!index.saved[page]){
      const result=await this.indexPage(number,page)
      if(result.pages!==index.pages || (result.count && result.count!==index.total) ||
          result.rows.length!==index.width){
        index.checked=0
        await this.savePositions(index)
        throw Error('The chapter index has changed. Refresh chapters and reopen this entry.')
      }
      index.saved[page]=result.rows
      index.recent=index.recent.filter(n=>n!==page)
      index.recent.push(page)
      if(index.recent.length>5)delete index.saved[index.recent.shift()]
      await this.savePositions(index)
    }
    const entry=index.saved[page][offset]
    if(!entry)throw Error('Missing entry on Ranobes list page '+page+'. Refresh chapters.')
    return entry
  }
  async list(number){
    const fetchPage=n=>this.indexPage(number,n)
    const first=await fetchPage(1)
    const stamp=first.rows.map(r=>r.id).join('|')
    const record={number,stamp,total:first.count,limit:first.pages,at:Date.now(),last:1,rows:first.rows.slice()}
    const prior=await this.loadObject('index')
    if(first.pages>onDemandThreshold){
      return positionRows(await this.positions(number,first,prior))
    }
    if(first.pages>1 && prior && prior.number===number && prior.stamp===stamp &&
       prior.total===first.count && prior.limit===first.pages && prior.last>1 && Date.now()-prior.at<15*60*1000){
      const boundary=await fetchPage(prior.last)
      const tail=prior.rows.slice(-boundary.rows.length)
      if(tail.length===boundary.rows.length&&tail.every((row,i)=>row.id===boundary.rows[i].id)){
        record.rows=first.rows.concat(prior.rows.slice(first.rows.length))
        record.last=prior.last
      }
    }
    const save=async()=>{try{await this.write('index',JSON.stringify(record))}catch(_){/* Cache is optional. */}}
    for(let n=record.last+1;n<=first.pages;n++){
      let next
      try{next=await fetchPage(n)}catch(error){if(record.last>1)await save();throw error}
      if((next.count && first.count && next.count!==first.count)||next.pages!==first.pages||
        (record.rows.length && next.rows[0].id===record.rows[record.rows.length-1].id && next.rows.length===1))
        throw Error('The chapter list changed. Refresh chapters to load it again.')
      record.rows.push(...next.rows)
      record.last=n
      if(n%5===0 && n<first.pages) await save()
    }
    const result=chapterRows(record.rows)
    if(record.total>0 && result.length<record.total){
      await this.write('index','')
      throw Error('Only '+result.length+' of '+record.total+' chapters loaded. Refresh chapters to retry.')
    }
    if(first.pages>1)await save()
    return result
  }
}

// SPDX-License-Identifier: GPL-3.0-only
// Extend Inkdex / Popmango's native reader with chapter indexing, optional
// image pages, matched colors, a local preview and updated discovery lists.
const namespace = 'ranobes.reader.09.'
const media = REPOSITORY + '/RanobesReader/static/'
const origin = 'https://ranobes.net'
const example = 'reader-preview'
const index = new BookIndex()
const options = {
  mode:['Reading format','text',{text:'Text',images:'Images'}],
  theme:['Page theme','amoled',{green:'Green',dark:'Dark Green',blue:'Dark Blue',amoled:'Dark AMOLED',custom:'Custom colors'}],
  face:['Typeface','sans',{sans:'Sans serif',serif:'Serif'}],
  size:['Text size','18',{'14':'14','16':'16','18':'18','20':'20','22':'22','24':'24'}],
  leading:['Line spacing','1.5',{'1.35':'Compact','1.5':'Regular','1.75':'Relaxed'}],
  browse:['Browse order','latest',{latest:'Latest Updates',popular:'Most Popular',novels:'All Novels'}]
}
function option(key) {
  const [,fallback,choices] = options[key]
  const value = stored(key,fallback)
  return Object.prototype.hasOwnProperty.call(choices,value) ? value : fallback
}
function style() {
  return styleFor(option('theme'),option('face'),option('size'),option('leading'),stored('bg',''),stored('fg',''))
}
const imageMode = () => option('mode') === 'images'
// Paperback selects its reader from the title before it asks for the chapter.
// A preference can change between these calls, or in another process. Scope
// both cache keys to the chosen format, retaining old untagged library keys.
const typeFor = mode => mode === 'images' ? 'comic' : 'novel'
const formatLabel = mode => mode === 'images' ? 'Images' : 'Text'
const typedId = (id,mode) => 'rn-'+mode+'/'+id.replace(/^\//,'')
function untag(id) {
  const prefix = /^rn-(text|images)\/(.+)$/.exec(id)
  if (!prefix) return {path:id}
  const key = prefix[2]
  const path = key===example || /^rn-pos-\d+-\d+$/.test(key) ? key : '/'+key
  return {path,mode:prefix[1]}
}
function savedMode(manga) {
  const type = manga.mangaInfo?.contentType
  if (type === 'comic') return 'images'
  if (type === 'novel') return 'text'
  return undefined
}
function searchItem(row,mode=option('mode')) {
  return {...row,mangaId:typedId(row.mangaId,mode),
    subtitle:[formatLabel(mode),row.subtitle].filter(Boolean).join(' · ')}
}
function makeTitle(id,info) {
  const {mode,path}=untag(id)
  const selected = mode || option('mode')
  const alternatives = mode ? [mode==='text'?'images':'text'] : ['text','images']
  const relation = {type:'relation',id:'formats',title:'Reading format',items:alternatives.map(other=>({
    id:typedId(path,other),title:'Open as '+formatLabel(other),imageUrl:info.thumbnailUrl,
    subtitle:info.primaryTitle
  }))}
  return {mangaId:id,mangaInfo:{...info,contentType:typeFor(selected),
    additionalInfo:{...info.additionalInfo,'Reading format':formatLabel(selected)},
    extras:[relation,...(info.extras||[])]}}
}
const originalSettings = base.getSettingsForm.bind(base)
base.getSettingsForm = async () => {
  const original = await originalSettings()
  return new SettingsPage('Ranobes Reader', page => {
    const select = key => page.choice(key, options[key][0], Object.entries(options[key][2]),
      () => option(key), value => {
        save(key,value)
        if (key === 'browse' || key === 'mode') Application.invalidateDiscoverSections?.()
      })
    const color = (key,title,fallback) =>
      page.input(key,title,stored(key,fallback),v => save(key,clean(v)))
    const rows = [select('theme')]
    if (option('theme') === 'custom') {
      rows.push(color('bg','Background','#19191a'),color('fg','Text color','#cccccc'))
    }
    rows.push(select('face'),select('size'),select('leading'))
    if (!imageMode()) rows.push(page.toggle('styled','Apply style to text',stored('styled',true),v => save('styled',!!v)))
    return [
      section('format','Reader',[select('mode')],
        'Choose the format for Search and Discover. Saved entries keep their reader. To switch, search again and open the result marked Text or Images.'),
      section('appearance','Appearance',rows,
        'Both formats share the same colors. Use six hex digits for each custom color. Paperback may override text styles. Images fixes the palette and layout.'),
      section('discover','Discovery',[select('browse')],'Choose the first list and the default order for an empty search.'),
      ...original.getSections(),
      section('storage','Local storage',[page.button('clear','Clear page and list cache',() => {
        index.currentIndex = null
        save('index',null)
        for (let i=0;i<8;i++) save('slot'+i,null)
      })],'Close open chapters first. This clears locally rendered layouts and the last chapter index. Your library and downloads stay in Paperback.')
    ]
  })
}

// Keep upstream search filters and metadata. The reading order feed is the
// actual updates page. Views are sorted at the site, not by local page rank.
const standardSections = base.getDiscoverSections.bind(base)
const standardItems = base.getDiscoverSectionItems.bind(base)
const standardSearch = base.getSearchResults.bind(base)
const standardSorts = base.getSortingOptions.bind(base)
const preview = () => searchItem({mangaId:example,title:'Reader Preview',imageUrl:media+'icon.png',
  subtitle:'The Last Lantern',contentRating:'SAFE'})
function fixItem(item) {
  const id = localPath(item.mangaId,'novel')
  return id ? searchItem({...item,mangaId:id}) : null
}
function fixList(result) {
  return { ...result, items:result.items.map(fixItem).filter(Boolean) }
}
async function listing(order,query,metadata) {
  const title = clean(query.title)
  const filtered = tools.searchPath(title,query.metadata,order==='popular'?{id:'views_desc'}:undefined)
  const chronological = order==='latest' && !filtered
  const route = chronological ? '/updates/' : filtered || '/novels/'
  const state = metadata?.route === route ? metadata : {}
  const seen = new Set(state.seen || [])
  const rows = []
  let page = state.page || 1, more = false
  for (let pass=0;pass<5;pass++){
    const $ = tools.load(await tools.fetchHtml(origin+route+(page>1?'page/'+page+'/':'')))
    const data = catalog($,chronological,order,seen)
    rows.push(...data.rows)
    more = data.more
    page++
    if (!more || ((order!=='latest' || chronological) && rows.length)) break
  }
  if (order==='latest' && filtered) rows.sort((a,b)=>b.seconds-a.seconds)
  const mode = option('mode')
  const items = rows.map(({item:{image,...item}})=>searchItem({...item,imageUrl:image},mode))
  return {items,metadata:more && rows.length ? {route,page,seen:Array.from(seen)} : undefined}
}
base.getDiscoverSections = async () => {
  const all = await standardSections()
  const type = all.find(x=>x.id==='most-viewed').type
  const feeds = ['latest','popular','novels'].map(id=>({id,title:options.browse[2][id],type}))
  return [feeds.find(s=>s.id===option('browse')),...feeds.filter(s=>s.id!==option('browse')),
    ...all.filter(s=>['most-rated','completed'].includes(s.id)),{id:'sample',title:'Try the reader',type}]
}
base.getDiscoverSectionItems = async (section,metadata) => {
  if (section.id==='sample') return {items:[{...preview(),type:'prominentCarouselItem'}]}
  if (!['latest','popular','novels'].includes(section.id)) return fixList(await standardItems(section,metadata))
  const result = await listing(section.id,{title:''},metadata)
  return {...result,items:result.items.map(row=>({...row,type:'prominentCarouselItem'}))}
}
base.getSortingOptions = async () => [{id:'default',label:'Default'},{id:'latest',label:'Latest Updates'},
  {id:'views_desc',label:'Most Popular (views)'},...(await standardSorts()).filter(o=>!['default','views_desc'].includes(o.id))]
base.getSearchResults = async (query, metadata, sort) => {
  const title = clean(query.title)
  if (/^reader preview$/i.test(title)) return {items:[preview()]}
  const direct = localPath(title,'novel')
  if (direct) {
    const mode = option('mode')
    const {mangaInfo:info} = await base.getMangaDetails(typedId(direct,mode))
    return {items:[searchItem({mangaId:direct,title:info.primaryTitle,imageUrl:info.thumbnailUrl,contentRating:info.contentRating},mode)]}
  }
  if (sort?.id === 'latest' || sort?.id === 'views_desc')
    return listing(sort.id==='latest'?'latest':'popular',{...query,title},metadata)
  if ((!sort || sort.id==='default') && !title && !tools.searchPath('',query.metadata))
    return listing(option('browse'),{...query,title},metadata)
  return fixList(await standardSearch({...query,title},metadata,sort))
}
base.getMangaDetails = async id => {
  const {path:raw} = untag(id)
  if (raw===example) return makeTitle(id,{
    primaryTitle:'Reader Preview',secondaryTitles:[],thumbnailUrl:media+'icon.png',
    synopsis:'Try the selected format and colors on a short original chapter.',
    author:'Condufunder',status:'Completed',contentRating:'SAFE'})
  const path = mustPath(raw,'novel')
  const $ = tools.load(await tools.fetchHtml(origin+path))
  const wrap = $('.r-desription .cont-text, .r-description .cont-text').first()
  const full = wrap.find('.moreless__full').first()
  const copy = (clean(full.text()) ? full : wrap).clone()
  copy.find('script,style,button,.grey,.moreless__toggle,.moreless_btns,a[href*="/tags/genre/"]').remove()
  copy.find('br').replaceWith(' ')
  copy.find('p, div').each((_,el)=>{$(el).append(' ')})
  const result = tools.details($,origin+path)
  const info = result.mangaInfo
  info.synopsis = clean(copy.text()) || info.synopsis
  info.author ||= clean($('h1.title a').first().text()) || undefined
  info.shareUrl = origin+path
  return makeTitle(id,info)
}

base.getChapters = async manga => {
  const {path,mode} = untag(manga.mangaId)
  const contentType = typeFor(mode || savedMode(manga) || option('mode'))
  const sourceManga = {...manga,mangaInfo:{...manga.mangaInfo,contentType}}
  const rows = path===example ? [{id:example,name:'The Last Lantern',chapNum:1,sortingIndex:1}] :
    await index.getChapters(path)
  return rows.map(row=>({chapterId:mode ? typedId(row.id,mode) : row.id,sourceManga,langCode:'en',chapNum:row.chapNum,
    volume:0,title:row.name || undefined,sortingIndex:row.sortingIndex,publishDate:row.time}))
}

function escapeXML(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
}
// Build clean XHTML from the reading area. Only passive, typographic tags
// survive. Links, ads, handlers, forms and site styling cannot enter the reader.
function textPage($, paragraphs, heading) {
  let body
  if ($) {
    const root = $('#arrticle, #article .chapter-content').first().clone()
    const allowed = /^(?:p|div|br|em|i|strong|b|u|s|sup|sub|small|hr|li|ol|ul|h[1-6]|blockquote|pre|span|section|ruby|rt)$/
    root.find('*').toArray().reverse().forEach(node => {
      const el = $(node)
      if (node.name==='img') {
        el.replaceWith(escapeXML(node.attribs.alt ? '['+node.attribs.alt+']' : ''))
      } else if (!allowed.test(node.name)) el.replaceWith(el.contents())
      else for (const key of Object.keys(node.attribs || {})) el.removeAttr(key)
    })
    body = tools.load(root.html() || '', null, false).html({xml:true}).trim()
    if (body && heading) body = '<h3>'+escapeXML(heading)+'</h3>'+body
  }
  if (!body) body = paragraphs.map(p=>'<p>'+escapeXML(p)+'</p>').join('')
  let css='', inline=''
  if (stored('styled',true)) {
    const s=style()
    const colors='background-color:'+s.bg+' !important;color:'+s.fg+' !important;'
    const font='font-family:'+(s.face==='serif'?'Georgia,serif':'-apple-system,sans-serif')+
      ';font-size:'+s.size+'px;line-height:'+s.leading+';'
    css='<style type="text/css">html,body,body *{'+colors+'}body{'+font+'}p{margin:0 0 0.8em}</style>'
    inline=' style="'+colors+font+'"'
  }
  return '<html xmlns="http://www.w3.org/1999/xhtml"><head>'+css+'</head><body'+inline+'>'+body+'</body></html>'
}

// Only opaque page tokens, slot numbers and page numbers appear on GitHub
// Pages. The 0.9 response hook returns a new ArrayBuffer for every PNG.
const marker = media+'page.png?rn='
const interceptor = base.requestManager
const request = interceptor.interceptRequest.bind(interceptor)
const response = interceptor.interceptResponse.bind(interceptor)
interceptor.interceptRequest = async req => req.url.startsWith(marker) ?
  {url:req.url,method:'GET',headers:{accept:'image/png'}} : request(req)
interceptor.interceptResponse = async (req,res,data) => {
  if (!req.url.startsWith(marker)) return response(req,res,data)
  const match = /^([0-7])-([a-z0-9]+)-(\d+)$/.exec(req.url.slice(marker.length))
  const record = match && stored('slot'+match[1],null)
  if (!record || record.token!==match[2] || !record.book.pages[+match[3]])
    throw Error('This local page expired. Close and reopen the chapter.')
  if (res.status!==200) throw Error('The page template is unavailable. Retry or choose Text.')
  return png(record.book,+match[3]).buffer
}
function imagePages(paragraphs) {
  const book = typeset(paragraphs,style())
  const slot = stored('next',0)%8
  const token = Date.now().toString(36)+Math.random().toString(36).slice(2,12)
  save('slot'+slot,{token,book})
  save('next',(slot+1)%8)
  return book.pages.map((_,i)=>marker+slot+'-'+token+'-'+i)
}
base.getChapterDetails = async chapter => {
  const mangaId = chapter.sourceManga.mangaId, id = chapter.chapterId
  const title = untag(mangaId), part = untag(id)
  if (title.mode !== part.mode) throw Error('Chapter format changed. Refresh chapters or reopen the matching Search result.')
  // For an already opened title, the reader chosen by the app takes priority.
  const mode = savedMode(chapter.sourceManga) || title.mode || option('mode')
  let $, heading, paragraphs
  if (title.path===example && part.path===example) paragraphs = sampleText
  else {
    const number = mustPath(title.path,'novel').match(/^\/novels\/(\d+)-/)[1]
    const match = /^rn-pos-(\d+)-(\d+)$/.exec(part.path)
    if (match && match[1]!==number) throw Error('That entry belongs to another novel.')
    const row = match ? await index.resolvePosition(number,+match[2]) : null
    const path = mustPath(row ? row.id : part.path,'chapter')
    if (!path.includes('-'+number+'/')) throw Error('Refresh chapters to update this novel’s links.')
    $ = tools.load(await tools.fetchHtml(origin+path))
    paragraphs = paragraphsFrom($)
    if (row?.title && clean(paragraphs[0])!==row.title) {
      heading=row.title
      paragraphs.unshift(heading)
    }
  }
  if (mode==='images') return {id,mangaId,type:'images',pages:imagePages(paragraphs)}
  return {id,mangaId,type:'html',html:textPage($,paragraphs,heading)}
}
return { RanobesReader:base }

})(source.Ranobes,source.readerTools);
