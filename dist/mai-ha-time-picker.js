const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let o=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=r.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(i,e))}return e}toString(){return this.cssText}};const n=(e,...t)=>{const r=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new o(r,e,i)},s=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new o("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:a,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,m=u.trustedTypes,f=m?m.emptyScript:"",g=u.reactiveElementPolyfillSupport,b=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},y=(e,t)=>!a(e,t),_={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=_){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&l(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:o}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const n=r?.call(this);o?.call(this,t),this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??_}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=p(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...d(e),...h(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(s(e))}else void 0!==e&&t.push(s(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,r)=>{if(t)i.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of r){const r=document.createElement("style"),o=e.litNonce;void 0!==o&&r.setAttribute("nonce",o),r.textContent=t.cssText,i.appendChild(r)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=r;const n=o.fromAttribute(t,e.type);this[r]=n??this._$Ej?.get(r)??n,this._$Em=null}}requestUpdate(e,t,i,r=!1,o){if(void 0!==e){const n=this.constructor;if(!1===r&&(o=this[e]),i??=n.getPropertyOptions(e),!((i.hasChanged??y)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:o},n){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),!0!==o||void 0!==n)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[b("elementProperties")]=new Map,$[b("finalized")]=new Map,g?.({ReactiveElement:$}),(u.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,x=e=>e,A=w.trustedTypes,k=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,M=`<${C}>`,P=document,T=()=>P.createComment(""),H=e=>null===e||"object"!=typeof e&&"function"!=typeof e,z=Array.isArray,L="[ \t\n\f\r]",U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,N=/>/g,j=RegExp(`>|${L}(?:([^\\s"'>=/]+)(${L}*=${L}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,I=/"/g,W=/^(?:script|style|textarea|title)$/i,D=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),F=D(1),V=D(2),B=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),K=new WeakMap,Z=P.createTreeWalker(P,129);function Y(e,t){if(!z(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(t):t}const X=(e,t)=>{const i=e.length-1,r=[];let o,n=2===t?"<svg>":3===t?"<math>":"",s=U;for(let t=0;t<i;t++){const i=e[t];let a,l,c=-1,d=0;for(;d<i.length&&(s.lastIndex=d,l=s.exec(i),null!==l);)d=s.lastIndex,s===U?"!--"===l[1]?s=O:void 0!==l[1]?s=N:void 0!==l[2]?(W.test(l[2])&&(o=RegExp("</"+l[2],"g")),s=j):void 0!==l[3]&&(s=j):s===j?">"===l[0]?(s=o??U,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,a=l[1],s=void 0===l[3]?j:'"'===l[3]?I:R):s===I||s===R?s=j:s===O||s===N?s=U:(s=j,o=void 0);const h=s===j&&e[t+1].startsWith("/>")?" ":"";n+=s===U?i+M:c>=0?(r.push(a),i.slice(0,c)+S+i.slice(c)+E+h):i+E+(-2===c?t:h)}return[Y(e,n+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]};class J{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let o=0,n=0;const s=e.length-1,a=this.parts,[l,c]=X(e,t);if(this.el=J.createElement(l,i),Z.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=Z.nextNode())&&a.length<s;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(S)){const t=c[n++],i=r.getAttribute(e).split(E),s=/([.?@])?(.*)/.exec(t);a.push({type:1,index:o,name:s[2],strings:i,ctor:"."===s[1]?ie:"?"===s[1]?re:"@"===s[1]?oe:te}),r.removeAttribute(e)}else e.startsWith(E)&&(a.push({type:6,index:o}),r.removeAttribute(e));if(W.test(r.tagName)){const e=r.textContent.split(E),t=e.length-1;if(t>0){r.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)r.append(e[i],T()),Z.nextNode(),a.push({type:2,index:++o});r.append(e[t],T())}}}else if(8===r.nodeType)if(r.data===C)a.push({type:2,index:o});else{let e=-1;for(;-1!==(e=r.data.indexOf(E,e+1));)a.push({type:7,index:o}),e+=E.length-1}o++}}static createElement(e,t){const i=P.createElement("template");return i.innerHTML=e,i}}function G(e,t,i=e,r){if(t===B)return t;let o=void 0!==r?i._$Co?.[r]:i._$Cl;const n=H(t)?void 0:t._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),void 0===n?o=void 0:(o=new n(e),o._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=o:i._$Cl=o),void 0!==o&&(t=G(e,o._$AS(e,t.values),o,r)),t}class Q{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??P).importNode(t,!0);Z.currentNode=r;let o=Z.nextNode(),n=0,s=0,a=i[0];for(;void 0!==a;){if(n===a.index){let t;2===a.type?t=new ee(o,o.nextSibling,this,e):1===a.type?t=new a.ctor(o,a.name,a.strings,this,e):6===a.type&&(t=new ne(o,this,e)),this._$AV.push(t),a=i[++s]}n!==a?.index&&(o=Z.nextNode(),n++)}return Z.currentNode=P,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ee{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=G(this,e,t),H(e)?e===q||null==e||""===e?(this._$AH!==q&&this._$AR(),this._$AH=q):e!==this._$AH&&e!==B&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>z(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==q&&H(this._$AH)?this._$AA.nextSibling.data=e:this.T(P.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=J.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new Q(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=K.get(e.strings);return void 0===t&&K.set(e.strings,t=new J(e)),t}k(e){z(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const o of e)r===t.length?t.push(i=new ee(this.O(T()),this.O(T()),this,this.options)):i=t[r],i._$AI(o),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=x(e).nextSibling;x(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class te{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,o){this.type=1,this._$AH=q,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(e,t=this,i,r){const o=this.strings;let n=!1;if(void 0===o)e=G(this,e,t,0),n=!H(e)||e!==this._$AH&&e!==B,n&&(this._$AH=e);else{const r=e;let s,a;for(e=o[0],s=0;s<o.length-1;s++)a=G(this,r[i+s],t,s),a===B&&(a=this._$AH[s]),n||=!H(a)||a!==this._$AH[s],a===q?e=q:e!==q&&(e+=(a??"")+o[s+1]),this._$AH[s]=a}n&&!r&&this.j(e)}j(e){e===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ie extends te{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===q?void 0:e}}class re extends te{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==q)}}class oe extends te{constructor(e,t,i,r,o){super(e,t,i,r,o),this.type=5}_$AI(e,t=this){if((e=G(this,e,t,0)??q)===B)return;const i=this._$AH,r=e===q&&i!==q||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==q&&(i===q||r);r&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ne{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){G(this,e)}}const se=w.litHtmlPolyfillSupport;se?.(J,ee),(w.litHtmlVersions??=[]).push("3.3.3");const ae=globalThis;let le=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let o=r._$litPart$;if(void 0===o){const e=i?.renderBefore??null;r._$litPart$=o=new ee(t.insertBefore(T(),e),e,void 0,i??{})}return o._$AI(e),o})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};le._$litElement$=!0,le.finalized=!0,ae.litElementHydrateSupport?.({LitElement:le});const ce=ae.litElementPolyfillSupport;ce?.({LitElement:le}),(ae.litElementVersions??=[]).push("4.2.2");const de=1,he=3,pe=4,ue=e=>(...t)=>({_$litDirective$:e,values:t});class me{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}const fe=ue(class extends me{constructor(e){if(super(e),e.type!==de||"class"!==e.name||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(void 0===this.st){this.st=new Set,void 0!==e.strings&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(e=>""!==e)));for(const e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}const i=e.element.classList;for(const e of this.st)e in t||(i.remove(e),this.st.delete(e));for(const e in t){const r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(i.add(e),this.st.add(e)):(i.remove(e),this.st.delete(e)))}return B}}),ge={},be=ue(class extends me{constructor(e){if(super(e),e.type!==he&&e.type!==de&&e.type!==pe)throw Error("The `live` directive is not allowed on child or event bindings");if(!(e=>void 0===e.strings)(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===B||t===q)return t;const i=e.element,r=e.name;if(e.type===he){if(t===i[r])return B}else if(e.type===pe){if(!!t===i.hasAttribute(r))return B}else if(e.type===de&&i.getAttribute(r)===t+"")return B;return((e,t=ge)=>{e._$AH=t})(e),t}}),ve={primary:"#03a9f4",accent:"#ff9800",red:"#f44336",pink:"#e91e63",purple:"#926bc7","deep-purple":"#6e41ab",indigo:"#3f51b5",blue:"#2196f3","light-blue":"#03a9f4",cyan:"#00bcd4",teal:"#009688",green:"#4caf50","light-green":"#8bc34a",lime:"#cddc39",yellow:"#ffeb3b",amber:"#ffc107",orange:"#ff9800","deep-orange":"#ff6f22",brown:"#795548",grey:"#9e9e9e","blue-grey":"#607d8b",black:"#000000",white:"#ffffff"},ye=["accent","text","header","icon","controls","background"],_e=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,$e=e=>Array.isArray(e)&&3===e.length&&e.every(e=>"number"==typeof e&&e>=0&&e<=255);function we(e){if(null==e)return;if($e(e))return`rgb(${e.map(Math.round).join(", ")})`;if("string"!=typeof e)throw new Error(`Invalid color: ${JSON.stringify(e)}`);const t=e.trim();if(!t||"none"===t||"default"===t)return;const i=t.toLowerCase();if(i in ve){return`var(${"primary"===i?"--primary-color":"accent"===i?"--accent-color":`--${i}-color`}, ${ve[i]})`}return _e.test(t)?t.startsWith("#")?t:`#${t}`:t}function xe(e){if($e(e))return`#${e.map(e=>Math.round(e).toString(16).padStart(2,"0")).join("")}`;if("string"!=typeof e)return;const t=e.trim().toLowerCase();if(t in ve)return ve[t];const i=_e.exec(t)?.[1];if(i){const e=i.length<=4?[...i.slice(0,3)].map(e=>e+e).join(""):i.slice(0,6);return`#${e}`}const r=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/.exec(t);return r?xe(r.slice(1,4).map(Number)):void 0}function Ae(e){const t=xe(e);if(t)return 1.05/(function(e){const[t,i,r]=[1,3,5].map(t=>{const i=parseInt(e.slice(t,t+2),16)/255;return i<=.03928?i/12.92:((i+.055)/1.055)**2.4});return.2126*t+.7152*i+.0722*r}(t)+.05)>=2.5?"#ffffff":"#1c1c1c"}const ke=["hour","minute","second"],Se=["arrows","buttons","wheel","input"],Ee=["auto","vertical","horizontal"],Ce=["row","column","grid"],Me=["start","center","end","stretch"],Pe=["hidden","above","below","start","end"],Te=["top","bottom","start","end","hidden"],He=["plain","bar"],ze=["start","center","end"],Le=["start","end","top","hidden"],Ue=["auto","stacked","inline","toggle"],Oe=["shrink","fill","none"],Ne=24,je=0,Re={hour:1,minute:5,second:5},Ie={arrangement:"row",columns:2,align:"center",separator:":",period:"auto",fit:"shrink"},We={style:"arrows",direction:"auto"},De={position:"hidden",text:{hour:"Hours",minute:"Minutes",second:"Seconds",period:""}},Fe={position:"top",style:"plain",align:"start",icon:"start"},Ve=e=>"object"==typeof e&&null!==e&&!Array.isArray(e);function Be(e,t,i,r){if(null==e||""===e)return i;if(t.includes(e))return e;throw new Error(`Invalid ${r}: "${String(e)}". Use one of: ${t.join(", ")}`)}function qe(e,t,i,r=1/0){if(null==e||""===e)return t;const o=Number(e);if(!Number.isInteger(o)||o<1||o>r)throw new Error(`Invalid ${i}: "${String(e)}". Use a whole number from 1 to ${r}`);return o}function Ke(e,t){const i=Be(e,Ee,We.direction,"controls.direction");return"auto"!==i?i:"column"===t?"horizontal":"vertical"}function Ze(e){const t={...e};return"string"==typeof t.controls&&(t.controls={style:t.controls}),"string"==typeof t.labels&&(t.labels={position:t.labels}),"string"==typeof t.header&&(t.header={position:t.header}),t}const Ye="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z",Xe="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",Je="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",Ge="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",Qe="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",et="M19,13H5V11H19V13Z",tt=n`
  :host {
    /* --_s is the fit scale (set by the card); every size inside the fields uses it. */
    --_s: 1;
    /* Padding and gaps around the fields tighten too, but only down to half. */
    --_chrome: clamp(0.5, var(--_s), 1);
    --_gap: calc(var(--mtp-gap, 8px) * var(--_s));
    --_pad: calc(var(--mtp-card-padding, 16px) * var(--_chrome));
    --_font: calc(var(--mtp-font-size, 1.6rem) * var(--_s));
    --_value-bg: var(--mtp-value-background, color-mix(in srgb, var(--_accent) 14%, transparent));
    --_value-color: var(--mtp-value-color, var(--primary-text-color, #212121));
    --_value-radius: calc(var(--mtp-value-radius, 10px) * var(--_s));
    --_value-pad: var(--mtp-value-padding, 0.2em 0.35em);
    --_control-color: var(--mtp-control-color, var(--secondary-text-color, #727272));
    --_control-size: calc(var(--mtp-control-size, 36px) * var(--_s));
    --_button-bg: var(--mtp-button-background, rgba(var(--rgb-primary-text-color, 33, 33, 33), 0.06));
    --_accent: var(--mtp-accent-color, var(--primary-color, #03a9f4));
    --_on-accent: var(--mtp-on-accent-color, var(--text-primary-color, #fff));
    --_label-color: var(--mtp-label-color, var(--secondary-text-color, #727272));
    --_label-size: calc(var(--mtp-label-size, 0.75rem) * var(--_s));
    --_header-bg: var(--mtp-header-background, var(--_accent));
    --_header-color: var(--mtp-header-color, var(--_on-accent));
    --_radius: var(--ha-card-border-radius, 12px);
    --_wheel-item: var(--mtp-wheel-item-size, 1.5em);
    --_wheel-item-w: var(--mtp-wheel-item-width, calc(2ch + 0.7em));
    display: block;
    height: 100%;
  }

  /* Never spill into neighboring cards: the fields scale down to fit instead. */
  ha-card {
    height: 100%;
    overflow: hidden;
    box-sizing: border-box;
  }

  ha-card.embedded {
    background: none;
    border: none;
    box-shadow: none;
  }

  /* ---------- Card frame and header placement ---------- */

  .card {
    display: flex;
    flex-direction: column;
    height: 100%;
    box-sizing: border-box;
  }

  .card.compact {
    --_pad: calc(var(--mtp-card-padding, 8px) * var(--_chrome));
    --_gap: calc(var(--mtp-gap, 4px) * var(--_s));
  }

  .card.embedded {
    --_pad: 0px;
  }

  .card.pos-start,
  .card.pos-end {
    flex-direction: row;
  }

  .card.hs-plain {
    padding: var(--_pad);
    gap: calc(var(--mtp-header-gap, 12px) * var(--_chrome));
  }

  .card.hs-plain.pos-start,
  .card.hs-plain.pos-end {
    align-items: center;
    gap: calc(var(--mtp-header-gap, 16px) * var(--_chrome));
  }

  .card.hs-bar .picker {
    padding: var(--_pad);
  }

  .picker {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    font-size: var(--mtp-header-font-size, 1rem);
    font-weight: 500;
    line-height: 1.3;
    color: var(--mtp-header-text-color, var(--primary-text-color, #212121));
    -webkit-tap-highlight-color: transparent;
  }

  .header[role='button'] {
    cursor: pointer;
  }

  .header:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: 2px;
    border-radius: 4px;
  }

  .header.align-start {
    justify-content: flex-start;
    text-align: start;
  }
  .header.align-center {
    justify-content: center;
    text-align: center;
  }
  .header.align-end {
    justify-content: flex-end;
    text-align: end;
  }

  .header.icon-end .header-icon {
    order: 1;
  }

  .header.icon-top {
    flex-direction: column;
    gap: 4px;
  }
  .header.icon-top.align-start {
    align-items: flex-start;
  }
  .header.icon-top.align-center {
    align-items: center;
  }
  .header.icon-top.align-end {
    align-items: flex-end;
  }

  .pos-start > .header,
  .pos-end > .header {
    flex: 0 1 auto;
    max-width: 45%;
  }

  .name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .header-icon {
    flex: none;
    --mdc-icon-size: var(--mtp-icon-size, 24px);
    color: var(--mtp-icon-color, var(--state-icon-color, var(--paper-item-icon-color, #44739e)));
  }

  .header.style-bar {
    background: var(--_header-bg);
    color: var(--_header-color);
    padding: calc(12px * var(--_chrome)) var(--_pad);
  }
  .header.style-bar .header-icon {
    color: inherit;
  }
  .pos-top > .header.style-bar {
    border-radius: calc(var(--_radius) - 1px) calc(var(--_radius) - 1px) 0 0;
  }
  .pos-bottom > .header.style-bar {
    border-radius: 0 0 calc(var(--_radius) - 1px) calc(var(--_radius) - 1px);
  }
  .pos-start > .header.style-bar {
    border-radius: calc(var(--_radius) - 1px) 0 0 calc(var(--_radius) - 1px);
  }
  .pos-end > .header.style-bar {
    border-radius: 0 calc(var(--_radius) - 1px) calc(var(--_radius) - 1px) 0;
  }
  .embedded > .header.style-bar {
    border-radius: var(--_value-radius);
  }

  /* ---------- Field arrangement ---------- */

  .fields {
    display: flex;
    gap: var(--_gap);
    font-variant-numeric: tabular-nums;
  }

  .fields.arr-row {
    flex-direction: row;
    align-items: stretch;
  }
  .arr-row.align-start {
    justify-content: flex-start;
  }
  .arr-row.align-center {
    justify-content: center;
  }
  .arr-row.align-end {
    justify-content: flex-end;
  }
  .arr-row.align-stretch {
    justify-content: space-between;
  }
  .arr-row.align-stretch > .field:not(.separator) {
    flex: 1 1 0;
  }

  .fields.arr-column {
    flex-direction: column;
  }
  .arr-column.align-start {
    align-items: flex-start;
  }
  .arr-column.align-center {
    align-items: center;
  }
  .arr-column.align-end {
    align-items: flex-end;
  }
  .arr-column.align-stretch {
    align-items: stretch;
  }
  .arr-column.align-stretch > .field {
    justify-content: space-between;
  }

  .fields.arr-grid {
    display: grid;
    grid-template-columns: repeat(var(--mtp-columns, 2), auto);
    justify-content: center;
    justify-items: center;
    align-items: center;
    column-gap: calc(var(--_gap) * 2);
  }
  .arr-grid.align-start {
    justify-content: start;
    justify-items: start;
  }
  .arr-grid.align-end {
    justify-content: end;
    justify-items: end;
  }
  .arr-grid.align-stretch {
    grid-template-columns: repeat(var(--mtp-columns, 2), minmax(0, 1fr));
  }

  /* ---------- One field: label + control ---------- */

  .field {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: calc(4px * var(--_s));
    min-width: 0;
  }

  .labels-below .field > .label {
    order: 1;
  }
  .labels-start .field,
  .labels-end .field {
    flex-direction: row;
    gap: calc(12px * var(--_s));
  }
  .labels-end .field > .label {
    order: 1;
  }

  .label {
    font-size: var(--_label-size);
    line-height: 1.2;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: var(--_label-color);
    white-space: nowrap;
  }
  .arr-column.labels-start .label,
  .arr-column.labels-end .label {
    min-width: var(--mtp-label-width, 5em);
  }

  .separator .label {
    visibility: hidden;
  }
  .labels-start .separator .label,
  .labels-end .separator .label {
    display: none;
  }
  .separator .control {
    flex: 1 1 auto;
    font-size: var(--_font);
    font-weight: 500;
    line-height: 1;
    color: var(--_control-color);
  }

  .control {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
  }
  .control.vertical {
    flex-direction: column;
  }

  .unavailable .control {
    opacity: 0.45;
  }

  /* ---------- Value field ---------- */

  .value {
    appearance: none;
    -moz-appearance: textfield;
    box-sizing: content-box;
    width: 2ch;
    margin: 0;
    border: 0;
    padding: var(--_value-pad);
    border-radius: var(--_value-radius);
    background: var(--_value-bg);
    color: var(--_value-color);
    caret-color: var(--_accent);
    font: inherit;
    font-size: var(--_font);
    font-weight: 500;
    line-height: 1.2;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .value:focus {
    outline: 2px solid var(--_accent);
    outline-offset: 0;
  }
  .value:disabled {
    cursor: default;
  }

  /* ---------- Step buttons: arrows and +/- ---------- */

  .step {
    appearance: none;
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--_control-size);
    height: var(--_control-size);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--_control-color);
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition:
      background-color 0.15s,
      color 0.15s;
  }
  .step svg {
    width: 70%;
    height: 70%;
    fill: currentColor;
  }
  .step.buttons {
    background: var(--_button-bg);
  }
  .step.buttons svg {
    width: 55%;
    height: 55%;
  }
  .control.vertical .step.arrows {
    height: calc(var(--_control-size) * 0.8);
    border-radius: 999px;
  }
  .control:not(.vertical) .step.arrows {
    width: calc(var(--_control-size) * 0.8);
    border-radius: 999px;
  }
  .step:hover {
    background: var(--_button-bg);
    color: var(--_accent);
  }
  .step:active {
    background: color-mix(in srgb, var(--_accent) 22%, transparent);
  }
  .step:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: 1px;
  }
  .step:disabled {
    cursor: default;
    background: transparent;
    color: var(--_control-color);
  }

  /* ---------- Scroll wheel ---------- */

  .wheel {
    position: relative;
    box-sizing: border-box;
    width: var(--_wheel-item-w);
    height: calc(var(--_wheel-item) * 3);
    overflow: hidden;
    font-size: var(--_font);
    font-weight: 500;
    line-height: 1;
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
    touch-action: none;
    border-radius: var(--_value-radius);
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 30%, #000 70%, transparent 100%);
    mask-image: linear-gradient(to bottom, transparent 0%, #000 30%, #000 70%, transparent 100%);
    -webkit-tap-highlight-color: transparent;
  }
  .wheel.dragging {
    cursor: grabbing;
  }
  .wheel::before {
    content: '';
    position: absolute;
    inset: var(--_wheel-item) 0;
    border-radius: var(--_value-radius);
    background: var(--_value-bg);
  }
  .wheel:focus-visible {
    outline: none;
  }
  .wheel:focus-visible::before {
    box-shadow: inset 0 0 0 2px var(--_accent);
  }
  .wheel-track {
    position: relative;
    display: flex;
    flex-direction: column;
    transform: translateY(calc(-1 * var(--_wheel-item) + var(--mtp-wheel-offset, 0px)));
  }
  .wheel:not(.dragging) .wheel-track {
    transition: transform 0.16s ease-out;
  }
  .wheel-item {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    height: var(--_wheel-item);
    color: var(--_control-color);
    opacity: 0.6;
    transform: scale(0.78);
  }
  .wheel-item.current {
    color: var(--_value-color);
    opacity: 1;
    transform: none;
  }

  .wheel.horizontal {
    width: calc(var(--_wheel-item-w) * 3);
    height: var(--_wheel-item);
    touch-action: pan-y;
    -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 30%, #000 70%, transparent 100%);
    mask-image: linear-gradient(to right, transparent 0%, #000 30%, #000 70%, transparent 100%);
  }
  .wheel.horizontal::before {
    inset: 0 var(--_wheel-item-w);
  }
  .wheel.horizontal .wheel-track {
    flex-direction: row;
    height: 100%;
    transform: translateX(calc(-1 * var(--_wheel-item-w) + var(--mtp-wheel-offset, 0px)));
  }
  .wheel.horizontal .wheel-item {
    width: var(--_wheel-item-w);
    height: 100%;
  }
  .wheel[aria-disabled='true'] {
    cursor: default;
  }

  /* ---------- AM / PM ---------- */

  .period-group {
    display: flex;
    overflow: hidden;
    border-radius: var(--_value-radius);
    background: var(--_button-bg);
  }
  .period-group.stacked {
    flex-direction: column;
  }
  .period-btn {
    appearance: none;
    margin: 0;
    border: 0;
    padding: 0.45em 0.7em;
    background: transparent;
    color: var(--_control-color);
    font: inherit;
    font-size: calc(0.85rem * var(--_s));
    font-weight: 600;
    letter-spacing: 0.04em;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition:
      background-color 0.15s,
      color 0.15s;
  }
  .period-btn.active {
    background: var(--_accent);
    color: var(--_on-accent);
  }
  .period-btn.toggle {
    border-radius: var(--_value-radius);
  }
  .period-btn:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: -2px;
  }
  .period-btn:disabled {
    cursor: default;
  }

  /* ---------- Warnings ---------- */

  .warning {
    padding: 12px 16px;
    color: var(--error-color, #db4437);
    font-size: 0.9rem;
  }
`,it=(e,t)=>(e%t+t)%t,rt=e=>String(e).padStart(2,"0"),ot=(e,t)=>!!e&&!!t&&e.h===t.h&&e.m===t.m&&e.s===t.s;function nt(e,t,i,r,o){let{h:n,m:s,s:a}=e;if("hour"===t)n=it(n+i*r,24);else if("minute"===t){const e=s+i*r;o&&(n=it(n+Math.floor(e/60),24)),s=it(e,60)}else{const e=a+i*r;if(o){const t=s+Math.floor(e/60);n=it(n+Math.floor(t/60),24),s=it(t,60)}a=it(e,60)}return{h:n,m:s,s:a}}function st(e,t,i){return rt("hour"===t?12===i?it(e.h,12)||12:e.h:"minute"===t?e.m:e.s)}function at(e,t){return"hour"===e?12===t?[1,12]:[0,23]:[0,59]}const lt=e=>`${rt(e.h)}:${rt(e.m)}:${rt(e.s)}`;const ct={entity:"Entity (input_datetime or time)",name:"Name",icon:"Icon",hour_mode:"Clock",show_seconds:"Show seconds",link_values:"Carry over (11:55 + 5 min = 12:00)",delay:"Delay before sending",arrangement:"Arrangement",columns:"Grid columns",align:"Alignment",separator:"Separator (row only)",period:"AM/PM style",fit:"Fit to card size",embedded:"Embedded (no card background)",compact:"Compact spacing",style:"Style",direction:"Direction",position:"Position",show_name:"Show name",tap_action:"Tap action",hold_action:"Hold action"},dt={steps:{hour:"Hour step",minute:"Minute step",second:"Second step"},controls:{hour:"Hours style (override)",minute:"Minutes style (override)",second:"Seconds style (override)"},labels:{hour:"Hours label",minute:"Minutes label",second:"Seconds label",period:"AM/PM label"},header:{icon:"Icon position",style:"Style",align:"Alignment"}},ht={hour:"Hours",minute:"Minutes",second:"Seconds"},pt=e=>({select:{mode:"dropdown",options:e.map(e=>({value:e,label:e}))}}),ut=(e,t)=>({name:e,selector:{number:{min:1,max:t,step:1,mode:"box"}}});function mt(e){const[t,i]=(e?.config?.version??"").split(".").map(Number);return t>2025||2025===t&&i>=11}function ft(e){if(Array.isArray(e)||"object"!=typeof e||null===e)return e;const t={};for(const[i,r]of Object.entries(e)){if(null==r||""===r)continue;const e=ft(r);("object"!=typeof e||null===e||Array.isArray(e)||0!==Object.keys(e).length)&&(t[i]=e)}return t}const gt=[{key:"text",label:"Digits",hint:"The numbers"},{key:"controls",label:"Controls",hint:"Arrows, +/- and wheel neighbors"},{key:"header",label:"Header",hint:"Bar background, or name color when plain"},{key:"icon",label:"Icon",hint:"Header icon"},{key:"background",label:"Card background",hint:"Text colors adjust to stay readable"}];class bt extends le{constructor(){super(),this.computeLabel=(e,t,i)=>{const r=i?.path??[],o=r[r.length-1];return(o&&dt[o]?.[e.name])??ct[e.name]??ht[e.name]??e.name},this._invalid={}}setConfig(e){const t=Ze(e);if("string"==typeof t.colors)t.color=t.color??t.colors,delete t.colors;else if(t.colors&&void 0!==t.colors.accent){const{accent:e,...i}=t.colors;t.color=t.color??e,t.colors=i}this._config=t}dispatch(e){const t=ft(e);this._config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}valueChanged(e){e.stopPropagation();const t={...this._config,...e.detail.value};void 0!==t.hour_mode&&(t.hour_mode=Number(t.hour_mode)),this.dispatch(t)}getColor(e){if("accent"===e)return this._config?.color;const t=this._config?.colors;return"object"==typeof t?t[e]:void 0}setColor(e,t){if(!this._config)return;this._invalid={...this._invalid,[e]:!1};const i={...this._config};if("accent"===e)i.color=t;else{const r="object"==typeof i.colors?{...i.colors}:{};r[e]=t,i.colors=r}this.dispatch(i)}onColorText(e,t){const i=t.target.value.trim();if(!i)return void this.setColor(e,void 0);let r;try{r=we(i)}catch{r=void 0}if(!(!!r&&("undefined"==typeof CSS||CSS.supports("color",r))))return void(this._invalid={...this._invalid,[e]:!0});const o=/^#?[0-9a-f]{3,8}$/i.test(i);this.setColor(e,o?(i.startsWith("#")?i:`#${i}`).toLowerCase():i)}renderColorField(e,t,i,r){const o=this.getColor(e),n=Array.isArray(o)?xe(o)??"":o??"";let s;try{s=we(o)}catch{s=void 0}const a="string"==typeof o?o.toLowerCase():"";return F`<div class="color-field">
      <div class="color-head">
        <span class="color-label">${t}</span>
        <span class="color-hint">${i}</span>
      </div>
      <div class="color-inputs">
        <label class="swatch ${s?"":"empty"}" style=${s?`--swatch: ${s}`:""} title="Open color picker">
          <input
            type="color"
            aria-label="${t} color picker"
            .value=${be(xe(o)??"#888888")}
            @input=${t=>this.setColor(e,t.target.value)}
          />
        </label>
        <input
          class=${this._invalid[e]?"hex invalid":"hex"}
          type="text"
          spellcheck="false"
          autocomplete="off"
          aria-label="${t} color value"
          placeholder="Theme default"
          .value=${be(String(n))}
          @change=${t=>this.onColorText(e,t)}
          @keydown=${e=>"Enter"===e.key&&e.target.blur()}
        />
        ${void 0!==o?F`<button class="reset" type="button" title="Back to theme default" aria-label="Reset ${t} color" @click=${()=>this.setColor(e,void 0)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"></path></svg>
            </button>`:q}
      </div>
      ${r?F`<div class="presets" role="group" aria-label="Home Assistant colors">
            ${Object.entries(ve).map(([t,i])=>F`<button
                  type="button"
                  class=${a===t?"chip selected":"chip"}
                  style="--chip: var(${"primary"===t?"--primary-color":"accent"===t?"--accent-color":`--${t}-color`}, ${i})"
                  title=${t}
                  aria-label=${t}
                  aria-pressed=${a===t}
                  @click=${()=>this.setColor(e,t)}
                ></button>`)}
          </div>`:q}
    </div>`}renderColors(){const e=gt.map(e=>this.renderColorField(e.key,e.label,e.hint,!1)),t=gt.filter(e=>void 0!==this.getColor(e.key)).length,i=t?`More colors (${t} set)`:"More colors";return F`<div class="colors">
      ${this.renderColorField("accent","Color","Highlights, AM/PM, wheel band, header bar",!0)}
      ${customElements.get("ha-expansion-panel")?F`<ha-expansion-panel outlined .header=${i}><div class="more">${e}</div></ha-expansion-panel>`:F`<details class="fallback-panel"><summary>${i}</summary><div class="more">${e}</div></details>`}
    </div>`}render(){if(!this._config)return q;const e={...this._config,hour_mode:void 0!==this._config.hour_mode?String(this._config.hour_mode):void 0},t=[{name:"entity",required:!0,selector:{entity:{domain:["input_datetime","time"]}}},mt(this.hass)?{name:"name",selector:{entity_name:{}},context:{entity:"entity"}}:{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{type:"grid",name:"",schema:[{name:"hour_mode",selector:{select:{mode:"dropdown",options:[{value:"24",label:"24-hour"},{value:"12",label:"12-hour (AM/PM)"}]}}},{name:"delay",selector:{number:{min:0,max:5e3,step:50,mode:"box",unit_of_measurement:"ms"}}},{name:"show_seconds",selector:{boolean:{}}},{name:"link_values",selector:{boolean:{}}}]},{type:"expandable",name:"layout",title:"Layout",icon:"mdi:view-grid-outline",schema:[{type:"grid",name:"",schema:[{name:"arrangement",selector:pt(Ce)},{name:"columns",selector:{number:{min:1,max:4,step:1,mode:"box"}}},{name:"align",selector:pt(Me)},{name:"period",selector:pt(Ue)},{name:"fit",selector:pt(Oe)},{name:"separator",selector:{select:{mode:"dropdown",custom_value:!0,options:[":",".","h","none"].map(e=>({value:e,label:e}))}}}]},{name:"compact",selector:{boolean:{}}},{name:"embedded",selector:{boolean:{}}}]},{type:"expandable",name:"controls",title:"Controls",icon:"mdi:gesture-tap-button",schema:[{type:"grid",name:"",schema:[{name:"style",selector:pt(Se)},{name:"direction",selector:pt(Ee)},{name:"hour",selector:pt(Se)},{name:"minute",selector:pt(Se)},{name:"second",selector:pt(Se)}]}]},{type:"expandable",name:"labels",title:"Field labels",icon:"mdi:label-outline",schema:[{name:"position",selector:pt(Pe)},{type:"grid",name:"",schema:[{name:"hour",selector:{text:{}}},{name:"minute",selector:{text:{}}},{name:"second",selector:{text:{}}},{name:"period",selector:{text:{}}}]}]},{type:"expandable",name:"header",title:"Header (name and icon)",icon:"mdi:page-layout-header",schema:[{type:"grid",name:"",schema:[{name:"position",selector:pt(Te)},{name:"style",selector:pt(He)},{name:"align",selector:pt(ze)},{name:"icon",selector:pt(Le)}]},{name:"show_name",selector:{boolean:{}}}]},{type:"expandable",name:"steps",title:"Steps",icon:"mdi:debug-step-over",schema:[{type:"grid",name:"",schema:[ut("hour",23),ut("minute",59),ut("second",59)]}]},{type:"expandable",title:"Interactions",icon:"mdi:gesture-tap",schema:[{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}]}];const i=t=>F`<ha-form
      .hass=${this.hass}
      .data=${e}
      .schema=${t}
      .computeLabel=${this.computeLabel}
      @value-changed=${this.valueChanged}
    ></ha-form>`;return F`${i(t.slice(0,4))}${this.renderColors()}${i(t.slice(4))}`}}bt.properties={hass:{attribute:!1},_config:{state:!0},_invalid:{state:!0}},bt.styles=n`
    :host {
      display: block;
    }
    .colors {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin: 24px 0;
    }
    .color-field {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .more {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 8px 0 4px;
    }
    .color-head {
      display: flex;
      align-items: baseline;
      gap: 8px;
      flex-wrap: wrap;
    }
    .color-label {
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .color-hint {
      font-size: 0.85em;
      color: var(--secondary-text-color);
    }
    .color-inputs {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .swatch {
      position: relative;
      flex: none;
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: var(--swatch);
      box-shadow: inset 0 0 0 1px rgba(127, 127, 127, 0.35);
      cursor: pointer;
      overflow: hidden;
    }
    .swatch.empty {
      background:
        linear-gradient(135deg, transparent 46%, var(--error-color, #db4437) 46%, var(--error-color, #db4437) 54%, transparent 54%),
        var(--card-background-color, #fff);
    }
    .swatch input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
      border: 0;
      padding: 0;
    }
    .swatch:focus-within {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .hex {
      flex: 1 1 auto;
      min-width: 0;
      height: 40px;
      box-sizing: border-box;
      padding: 0 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 10px;
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
      font-family: ui-monospace, Menlo, Consolas, monospace;
      font-size: 0.95em;
    }
    .hex:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 1px var(--primary-color);
    }
    .hex.invalid {
      border-color: var(--error-color, #db4437);
      box-shadow: 0 0 0 1px var(--error-color, #db4437);
    }
    .reset {
      flex: none;
      width: 36px;
      height: 36px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .reset:hover {
      background: rgba(127, 127, 127, 0.15);
      color: var(--primary-text-color);
    }
    .reset svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .presets {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .chip {
      width: 24px;
      height: 24px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: var(--chip);
      box-shadow: inset 0 0 0 1px rgba(127, 127, 127, 0.35);
      cursor: pointer;
      transition: transform 0.12s;
    }
    .chip:hover {
      transform: scale(1.12);
    }
    .chip.selected {
      box-shadow:
        0 0 0 2px var(--card-background-color, #fff),
        0 0 0 4px var(--primary-text-color);
    }
    .chip:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .fallback-panel {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 12px;
      padding: 12px 16px;
    }
    .fallback-panel summary {
      cursor: pointer;
      font-weight: 500;
    }
  `,customElements.get("mai-ha-time-picker-editor")||customElements.define("mai-ha-time-picker-editor",bt);const vt="mai-ha-time-picker",yt={hour:"hours",minute:"minutes",second:"seconds"},_t=500;class $t extends le{constructor(){super(),this.inFlight=0,this.repeated=!1,this.held=!1,this.wheelAcc=0,this.scale=1,this.observed=[],this._dragOffset=0}setConfig(e){this._config=function(e){if(!Ve(e))throw new Error("Invalid configuration");if(!e.entity||"string"!=typeof e.entity)throw new Error("You must set an entity");const t=Ze(e),i=Ve(t.layout)?t.layout:{},r=Ve(t.controls)?t.controls:{},o=Ve(t.labels)?t.labels:{},n=Ve(t.header)?t.header:{},s=Ve(t.steps)?t.steps:{},a={},l={},c="string"==typeof t.colors?{accent:t.colors}:Ve(t.colors)?t.colors:{};for(const e of ye){const i="accent"===e?t.color??c.accent:c[e];let r;try{r=we(i)}catch{throw new Error(`Invalid ${"accent"===e?"color":`colors.${e}`}: use a name like orange, a hex like #ff9800, or [r, g, b]`)}r&&void 0!==i&&(a[e]=i,l[e]=r)}const d=Be(i.arrangement,Ce,Ie.arrangement,"layout.arrangement"),h=Number(t.hour_mode??Ne);if(12!==h&&24!==h)throw new Error("Invalid hour_mode: use 12 or 24");const p=Number(t.delay??je);if(!Number.isFinite(p)||p<0)throw new Error("Invalid delay: use 0 or more (ms)");const u=Be(r.style,Se,We.style,"controls.style"),m={};for(const e of ke)m[e]=Be(r[e],Se,u,`controls.${e}`);let f=String(i.separator??Ie.separator);"none"===f&&(f="");const g={...De.text};for(const e of[...ke,"period"])"string"==typeof o[e]&&(g[e]=o[e]);return{entity:t.entity,name:""===t.name?void 0:t.name,icon:t.icon||void 0,hourMode:h,showSeconds:!0===t.show_seconds,linkValues:!0===t.link_values,delay:p,steps:{hour:qe(s.hour,Re.hour,"steps.hour",23),minute:qe(s.minute,Re.minute,"steps.minute",59),second:qe(s.second,Re.second,"steps.second",59)},layout:{arrangement:d,columns:qe(i.columns,Ie.columns,"layout.columns",4),align:Be(i.align,Me,Ie.align,"layout.align"),separator:f,period:Be(i.period,Ue,Ie.period,"layout.period"),fit:Be(i.fit,Oe,Ie.fit,"layout.fit"),embedded:!0===i.embedded,compact:!0===i.compact},controls:{direction:Ke(r.direction,d),style:m},labels:{position:Be(o.position,Pe,De.position,"labels.position"),text:g},header:{position:Be(n.position,Te,Fe.position,"header.position"),style:Be(n.style,He,Fe.style,"header.style"),align:Be(n.align,ze,Fe.align,"header.align"),icon:Be(n.icon,Le,Fe.icon,"header.icon"),show_name:!1!==n.show_name},tapAction:t.tap_action??{action:"more-info"},holdAction:t.hold_action??{action:"none"},colors:{raw:a,css:l}}}(e),this.heightLimit=void 0}getCardSize(){const e=this._config;if(!e)return 3;const t="top"===e.header.position||"bottom"===e.header.position?1:0;return"column"===e.layout.arrangement?t+(e.showSeconds?3:2)+(12===e.hourMode?1:0):t+2}getGridOptions(){const e=this._config;return{columns:!!e&&"row"===e.layout.arrangement&&!e.showSeconds&&24===e.hourMode&&"start"!==e.header.position&&"end"!==e.header.position&&"start"!==e.labels.position&&"end"!==e.labels.position?6:12,rows:"auto",min_columns:3,min_rows:1}}static getConfigElement(){return document.createElement(`${vt}-editor`)}static getStubConfig(e){const t=Object.values(e?.states??{}).find(e=>e.entity_id.startsWith("time.")||e.entity_id.startsWith("input_datetime.")&&!1!==e.attributes.has_time);return{entity:t?.entity_id??""}}connectedCallback(){super.connectedCallback(),"undefined"==typeof ResizeObserver||this.resizeObserver||(this.resizeObserver=new ResizeObserver(()=>this.scheduleFit())),this.observed=[],this.hasUpdated&&this.observeFitTargets()}updated(){this.observeFitTargets()}observeFitTargets(){const e=[".picker",".fields"].map(e=>this.renderRoot.querySelector(e)).filter(e=>!!e);e.length===this.observed.length&&e.every((e,t)=>e===this.observed[t])||(this.resizeObserver?.disconnect(),e.forEach(e=>this.resizeObserver?.observe(e)),this.observed=e,this.scheduleFit())}scheduleFit(){this.fitFrame||(this.fitFrame=requestAnimationFrame(()=>{this.fitFrame=void 0,this.fit()}))}setScale(e){this.scale=e,1===e?this.style.removeProperty("--_s"):this.style.setProperty("--_s",e.toFixed(4))}fit(){const e=this._config?.layout.fit??"shrink",t=this.renderRoot.querySelector(".picker"),i=this.renderRoot.querySelector(".fields");if("none"===e||!t||!i||!this.isConnected)return void(1!==this.scale&&this.setScale(1));const r=getComputedStyle(t),o=t.clientWidth-parseFloat(r.paddingLeft)-parseFloat(r.paddingRight),n=t.clientHeight-parseFloat(r.paddingTop)-parseFloat(r.paddingBottom);if(o<=0)return;const s=i.style.width;i.style.width="max-content";const a=i.offsetWidth/this.scale,l=i.offsetHeight/this.scale;if(i.style.width=s,!a||!l)return;const c=l*this.scale;let d=1/0;n<c-1?(d=n/l,this.heightLimit=n):void 0!==this.heightLimit&&Math.abs(n-this.heightLimit)<=1?d=n/l:n>c+1?(d=n/l,this.heightLimit=n):this.heightLimit=void 0;const h="fill"===e?3:1,p=Math.max(.45,Math.min(h,o/a,d));Math.abs(p-this.scale)>.005&&this.setScale(Math.round(1e3*p)/1e3)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),this.observed=[],this.fitFrame&&cancelAnimationFrame(this.fitFrame),this.fitFrame=void 0,this.commitTimer&&(clearTimeout(this.commitTimer),this.commit()),this.stopRepeat(),clearTimeout(this.holdTimer)}get entity(){return this._config?this.hass?.states[this._config.entity]:void 0}get entityTime(){const e=this.entity;return e&&"unavailable"!==e.state&&"unknown"!==e.state?function(e){const t=/(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(e.state??"");if(t){const[e,i,r]=[Number(t[1]),Number(t[2]),Number(t[3]??0)];if(e<24&&i<60&&r<60)return{h:e,m:i,s:r}}const{hour:i,minute:r,second:o}=e.attributes??{};return"number"==typeof i&&"number"==typeof r?{h:i,m:r,s:"number"==typeof o?o:0}:null}(e):null}get time(){return this._pending??this.entityTime}applyColors(){const{raw:e,css:t}=this._config.colors,i=e.header??e.accent,r={"--mtp-accent-color":t.accent,"--mtp-on-accent-color":void 0!==e.accent?Ae(e.accent):void 0,"--mtp-value-color":t.text,"--mtp-header-background":t.header,"--mtp-header-text-color":t.header,"--mtp-header-color":void 0!==i?Ae(i):void 0,"--mtp-icon-color":t.icon,"--mtp-control-color":t.controls,"--ha-card-background":t.background,...this.backgroundTextVars(e.background)};for(const[e,t]of Object.entries(r))t?this.style.setProperty(e,t):this.style.removeProperty(e)}backgroundTextVars(e){const t=void 0!==e?Ae(e):void 0,i="#ffffff"===t;return{"--primary-text-color":t?i?"#f1f1f1":"#1c1c1c":void 0,"--secondary-text-color":t?i?"rgba(255, 255, 255, 0.62)":"rgba(0, 0, 0, 0.6)":void 0,"--rgb-primary-text-color":t?i?"255, 255, 255":"0, 0, 0":void 0}}willUpdate(e){e.has("_config")&&this._config&&this.applyColors(),e.has("hass")&&this._pending&&this.isSettled()&&ot(this.entityTime??void 0,this._pending)&&this.clearPending()}isSettled(){return!this.commitTimer&&0===this.inFlight&&!this.drag}clearPending(){clearTimeout(this.pendingTimer),this.pendingTimer=void 0,this._pending=void 0}change(e,t=0){ot(e,this.time??void 0)&&!this.commitTimer||(this._pending=e,clearTimeout(this.pendingTimer),clearTimeout(this.commitTimer),this.commitTimer=window.setTimeout(()=>this.commit(),Math.max(this._config?.delay??0,t)))}commit(){this.commitTimer=void 0;const e=this._pending,t=this.entity;if(!e||!t||!this.hass)return;const i=t.entity_id.startsWith("time.");this.inFlight++,this.hass.callService(i?"time":"input_datetime",i?"set_value":"set_datetime",{entity_id:t.entity_id,time:lt(e)}).catch(e=>{console.error(`${vt}: could not set ${t.entity_id}`,e),this.commitTimer||this.drag||this.clearPending()}).finally(()=>{this.inFlight--,this._pending&&this.isSettled()&&(ot(this.entityTime??void 0,this._pending)?this.clearPending():this.pendingTimer=window.setTimeout(()=>this.clearPending(),4e3))})}step(e,t,i=0,r=!1){const o=this._config,n=this.time;o&&n&&(this.change(nt(n,e,t,o.steps[e],o.linkValues),i),r&&"wheel"===o.controls.style[e]&&this.animateWheel(e,t))}get hasHeaderAction(){const e=this._config;return"none"!==e.tapAction.action||"none"!==e.holdAction.action}computeName(e){const t=this._config.name,i=this.hass;if("function"==typeof i.formatEntityName&&function(e,t,i){const[r,o]=(e.config?.version??"").split(".").map(Number);return r>t||r===t&&o>=i}(i,2026,4))try{return i.formatEntityName(e,t)}catch{}return"string"==typeof t?t:String(e.attributes.friendly_name??e.entity_id)}runAction(e){const t=this._config,i="tap"===e?t.tapAction:t.holdAction;i&&"none"!==i.action&&("more-info"!==i.action?this.fire("hass-action",{config:{entity:t.entity,tap_action:t.tapAction,hold_action:t.holdAction},action:e}):this.fire("hass-more-info",{entityId:i.entity??t.entity}))}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}onHeaderPointerDown(e){0===e.button&&(this.held=!1,"none"!==this._config.holdAction.action&&(clearTimeout(this.holdTimer),this.holdTimer=window.setTimeout(()=>{this.held=!0,this.runAction("hold")},500)))}onHeaderPointerUp(){clearTimeout(this.holdTimer)}onHeaderClick(){this.held?this.held=!1:this.runAction("tap")}onHeaderKey(e){"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this.runAction("tap"))}onStepPointerDown(e,t,i){0===e.button&&(this.stopRepeat(),this.repeated=!1,this.repeatTimer=window.setTimeout(()=>{this.repeatTimer=window.setInterval(()=>{this.repeated=!0,this.step(t,i,_t)},90)},450))}stopRepeat(){clearTimeout(this.repeatTimer),clearInterval(this.repeatTimer),this.repeatTimer=void 0}onStepClick(e,t){this.repeated?this.repeated=!1:this.step(e,t)}onValueChange(e,t){const i=t.target,r=this.time,o=r?function(e,t,i,r){const o=i.trim();if(!/^\d{1,2}$/.test(o))return null;const n=Number(o),[s,a]=at(t,r);if(n<s||n>a)return null;if("hour"===t){const t=12===r?n%12+(e.h>=12?12:0):n;return{...e,h:t}}return"minute"===t?{...e,m:n}:{...e,s:n}}(r,e,i.value,this._config.hourMode):null;o?this.change(o):r&&(i.value=st(r,e,this._config.hourMode))}onValueKey(e,t){"ArrowUp"===t.key||"ArrowDown"===t.key?(t.preventDefault(),this.step(e,"ArrowUp"===t.key?1:-1,_t)):"Enter"===t.key&&t.target.blur()}onWheelEvent(e,t,i){if(i&&this.shadowRoot?.activeElement!==t.currentTarget)return;if(!this.time)return;t.preventDefault();const r=1===t.deltaMode?16:2===t.deltaMode?100:1,o=(Math.abs(t.deltaY)>=Math.abs(t.deltaX)?t.deltaY:t.deltaX)*r,n=!i;if(Math.abs(o)>=50)return this.wheelAcc=0,void this.step(e,o>0?1:-1,_t,n);for(this.wheelAcc+=o;Math.abs(this.wheelAcc)>=30;){const t=this.wheelAcc>0?1:-1;this.wheelAcc-=30*t,this.step(e,t,_t,n)}}onWheelPointerDown(e,t){if(0!==t.button||!this.time)return;const i=t.currentTarget,r=i.querySelector(".wheel-item.current"),o=i.classList.contains("horizontal"),n=(o?r?.offsetWidth:r?.offsetHeight)||32,s=o?t.clientX:t.clientY;i.setPointerCapture(t.pointerId),i.focus({preventScroll:!0}),this.drag={unit:e,pointerId:t.pointerId,origin:s,anchor:s,size:n,horizontal:o,moved:!1,target:t.target}}onWheelPointerMove(e){const t=this.drag;if(!t||e.pointerId!==t.pointerId)return;const i=t.horizontal?e.clientX:e.clientY;if(!t.moved&&Math.abs(i-t.origin)<5)return;t.moved=!0;let r=i-t.anchor;for(;r<=-t.size/2;)this.step(t.unit,1,_t),t.anchor-=t.size,r+=t.size;for(;r>=t.size/2;)this.step(t.unit,-1,_t),t.anchor+=t.size,r-=t.size;this._dragUnit=t.unit,this._dragOffset=r}onWheelPointerUp(e){const t=this.drag;if(t&&e.pointerId===t.pointerId){if(this.drag=void 0,this._dragUnit=void 0,this._dragOffset=0,!t.moved){const e=t.target?.closest?.(".wheel-item"),i=Number(e?.dataset.step??0);if(i){const e=i>0?1:-1;for(let r=0;r<Math.abs(i);r++)this.step(t.unit,e,0,r===Math.abs(i)-1)}return}this._pending&&this.change(this._pending)}}onWheelKey(e,t){const i="ArrowUp"===t.key||"ArrowRight"===t.key,r="ArrowDown"===t.key||"ArrowLeft"===t.key;(i||r)&&(t.preventDefault(),this.step(e,i?1:-1,_t,!0))}async animateWheel(e,t){await this.updateComplete;const i=this.renderRoot.querySelector(`.unit-${e} .wheel-track`),r=i?.querySelector(".wheel-item.current");if(!i||!r||"function"!=typeof i.animate)return;const o="horizontal"===this._config.controls.direction,n=o?r.offsetWidth:r.offsetHeight,s=o?"X":"Y";i.getAnimations().forEach(e=>e.cancel()),i.animate([{transform:`translate${s}(${t*n-n}px)`},{transform:`translate${s}(${-n}px)`}],{duration:180,easing:"cubic-bezier(0.2, 0.8, 0.3, 1)"})}render(){const e=this._config;if(!e||!this.hass)return q;const t=this.entity;if(!t)return this.renderWarning(`Entity not found: ${e.entity}`);const i=t.entity_id.split(".")[0];if("input_datetime"!==i&&"time"!==i)return this.renderWarning("Use an input_datetime or time entity");if("input_datetime"===i&&!1===t.attributes.has_time)return this.renderWarning(`${t.entity_id} has no time. Set has_time: true on the helper.`);const r=this.time,o=!r,n=this.renderHeader(t),s=n?e.header.position:"none",a=n?e.header.style:"plain";return F`
      <ha-card class=${fe({embedded:e.layout.embedded})}>
        <div
          class=${fe({card:!0,[`pos-${s}`]:!0,[`hs-${a}`]:!0,compact:e.layout.compact,embedded:e.layout.embedded,unavailable:o})}
        >
          ${"top"===s||"start"===s?n:q}
          <div class="picker">${this.renderFields(r)}</div>
          ${"bottom"===s||"end"===s?n:q}
        </div>
      </ha-card>
    `}renderWarning(e){return F`<ha-card><div class="warning">${e}</div></ha-card>`}renderHeader(e){const t=this._config,i=t.header;if("hidden"===i.position)return null;const r=i.show_name?this.computeName(e):"",o="hidden"!==i.icon;if(!r&&!o)return null;const n=t.icon??e.attributes.icon??"mdi:clock-outline",s=this.hasHeaderAction;return F`<div
      class="header style-${i.style} align-${i.align} icon-${i.icon}"
      role=${s?"button":q}
      tabindex=${s?0:q}
      @click=${s?this.onHeaderClick:q}
      @pointerdown=${s?this.onHeaderPointerDown:q}
      @pointerup=${s?this.onHeaderPointerUp:q}
      @pointercancel=${s?this.onHeaderPointerUp:q}
      @pointerleave=${s?this.onHeaderPointerUp:q}
      @keydown=${s?this.onHeaderKey:q}
    >
      ${o?F`<ha-icon class="header-icon" .icon=${n}></ha-icon>`:q}
      ${r?F`<span class="name">${r}</span>`:q}
    </div>`}renderFields(e){const t=this._config,i=!e,r=e??{h:0,m:0,s:0},o=t.layout.arrangement,n=ke.filter(e=>"second"!==e||t.showSeconds),s=[];return n.forEach((e,n)=>{n>0&&"row"===o&&t.layout.separator&&s.push(this.renderSeparator()),s.push(this.renderUnit(e,r,i))}),12===t.hourMode&&s.push(this.renderPeriod(r,i,n)),F`<div
      class="fields arr-${o} align-${t.layout.align} labels-${t.labels.position}"
      style=${"grid"===o?`--mtp-columns: ${t.layout.columns}`:q}
    >
      ${s}
    </div>`}renderLabel(e){return"hidden"===this._config.labels.position?q:F`<span class="label">${e||" "}</span>`}renderSeparator(){return F`<div class="field separator" aria-hidden="true">
      ${this.renderLabel("")}
      <div class="control">${this._config.layout.separator}</div>
    </div>`}renderUnit(e,t,i){const r=this._config,o=r.controls.style[e],n="vertical"===r.controls.direction;return F`<div class="field unit unit-${e} style-${o}">
      ${this.renderLabel(r.labels.text[e])}
      <div class=${fe({control:!0,vertical:n&&"wheel"!==o})}>
        ${"wheel"===o?this.renderWheel(e,t,i):this.renderStepper(e,t,o,i)}
      </div>
    </div>`}show(e,t,i){return i?"--":st(e,t,this._config.hourMode)}renderValue(e,t,i){return F`<input
      class="value"
      type="text"
      inputmode="numeric"
      autocomplete="off"
      maxlength="2"
      aria-label=${yt[e]}
      .value=${be(this.show(t,e,i))}
      ?disabled=${i}
      @focus=${e=>e.target.select()}
      @change=${t=>this.onValueChange(e,t)}
      @keydown=${t=>this.onValueKey(e,t)}
      @wheel=${t=>this.onWheelEvent(e,t,!0)}
    />`}renderStepper(e,t,i,r){const o=this.renderValue(e,t,r);if("input"===i)return o;const n="vertical"===this._config.controls.direction,s="arrows"===i,a=this.renderStepButton(e,1,s?n?Ye:Ge:Qe,i,r),l=this.renderStepButton(e,-1,s?n?Xe:Je:et,i,r);return n?F`${a}${o}${l}`:F`${l}${o}${a}`}renderStepButton(e,t,i,r,o){return F`<button
      class="step ${r}"
      type="button"
      aria-label="${t>0?"Increase":"Decrease"} ${yt[e]}"
      ?disabled=${o}
      @click=${()=>this.onStepClick(e,t)}
      @pointerdown=${i=>this.onStepPointerDown(i,e,t)}
      @pointerup=${this.stopRepeat}
      @pointerleave=${this.stopRepeat}
      @pointercancel=${this.stopRepeat}
      @contextmenu=${e=>e.preventDefault()}
    >
      ${(e=>V`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${e}></path></svg>`)(i)}
    </button>`}renderWheel(e,t,i){const r=this._config,o="horizontal"===r.controls.direction,n=r.steps[e],[s,a]=at(e,r.hourMode),l=this.show(t,e,i),c=this._dragUnit===e;return F`<div
      class=${fe({wheel:!0,horizontal:o,dragging:c})}
      role="spinbutton"
      tabindex=${i?-1:0}
      aria-label=${yt[e]}
      aria-valuemin=${s}
      aria-valuemax=${a}
      aria-valuenow=${i?q:Number(l)}
      aria-valuetext=${l}
      aria-disabled=${i?"true":"false"}
      @wheel=${t=>!i&&this.onWheelEvent(e,t,!1)}
      @pointerdown=${t=>!i&&this.onWheelPointerDown(e,t)}
      @pointermove=${this.onWheelPointerMove}
      @pointerup=${this.onWheelPointerUp}
      @pointercancel=${this.onWheelPointerUp}
      @keydown=${t=>!i&&this.onWheelKey(e,t)}
    >
      <div class="wheel-track" style="--mtp-wheel-offset: ${c?this._dragOffset:0}px">
        ${[-2,-1,0,1,2].map(o=>F`<span
              class=${fe({"wheel-item":!0,current:0===o})}
              data-step=${o}
              aria-hidden=${0===o?"false":"true"}
              >${0===o?l:(o=>{let s=t;for(let t=0;t<Math.abs(o);t++)s=nt(s,e,o>0?1:-1,n,!1);return i?"":st(s,e,r.hourMode)})(o)}</span
            >`)}
      </div>
    </div>`}renderPeriod(e,t,i){const r=this._config;let o=r.layout.period;if("auto"===o){const e=i.some(e=>"wheel"===r.controls.style[e]||"input"!==r.controls.style[e]&&"vertical"===r.controls.direction);o="row"===r.layout.arrangement&&e?"stacked":"inline"}const n=(e=>e.h>=12)(e),s=t=>()=>this.change(function(e,t){return{...e,h:it(e.h,12)+(t?12:0)}}(e,t)),a="toggle"===o?F`<button
            class="period-btn toggle active"
            type="button"
            aria-label="${n?"PM":"AM"}, switch to ${n?"AM":"PM"}"
            ?disabled=${t}
            @click=${s(!n)}
          >
            ${n?"PM":"AM"}
          </button>`:F`<div class="period-group ${o}" role="group" aria-label="AM or PM">
            <button class=${fe({"period-btn":!0,active:!n})} type="button" aria-pressed=${!n} ?disabled=${t} @click=${s(!1)}>
              AM
            </button>
            <button class=${fe({"period-btn":!0,active:n})} type="button" aria-pressed=${n} ?disabled=${t} @click=${s(!0)}>
              PM
            </button>
          </div>`;return F`<div class="field period">
      ${this.renderLabel(r.labels.text.period)}
      <div class="control">${a}</div>
    </div>`}}if($t.styles=tt,$t.properties={hass:{attribute:!1},_config:{state:!0},_pending:{state:!0},_dragOffset:{state:!0},_dragUnit:{state:!0}},!customElements.get(vt)){customElements.define(vt,$t);const e=window;e.customCards=e.customCards||[],e.customCards.push({type:vt,name:"mAI HA Time Picker",description:"Time picker for input_datetime and time entities with flexible layouts and control styles.",preview:!0}),console.info("%c MAI-HA-TIME-PICKER %c v0.3.0 ","color:#fff;background:#03a9f4;font-weight:700","color:#03a9f4;background:#fff")}export{$t as MaiHaTimePicker};
