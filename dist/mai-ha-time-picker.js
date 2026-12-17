const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let n=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=r.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(i,e))}return e}toString(){return this.cssText}};const o=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new n("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:s,defineProperty:a,getOwnPropertyDescriptor:l,getOwnPropertyNames:c,getOwnPropertySymbols:h,getPrototypeOf:d}=Object,u=globalThis,p=u.trustedTypes,m=p?p.emptyScript:"",f=u.reactiveElementPolyfillSupport,g=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?m:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},_=(e,t)=>!s(e,t),v={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:_};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=v){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&a(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:n}=l(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const o=r?.call(this);n?.call(this,t),this.requestUpdate(e,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??v}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const e=d(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const e=this.properties,t=[...c(e),...h(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(o(e))}else void 0!==e&&t.push(o(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,r)=>{if(t)i.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of r){const r=document.createElement("style"),n=e.litNonce;void 0!==n&&r.setAttribute("nonce",n),r.textContent=t.cssText,i.appendChild(r)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(t,i.type);this._$Em=e,null==n?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=r;const o=n.fromAttribute(t,e.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(e,t,i,r=!1,n){if(void 0!==e){const o=this.constructor;if(!1===r&&(n=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??_)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:n},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),!0!==n||void 0!==o)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[g("elementProperties")]=new Map,y[g("finalized")]=new Map,f?.({ReactiveElement:y}),(u.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,w=e=>e,A=$.trustedTypes,x=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+E,M=`<${k}>`,C=document,P=()=>C.createComment(""),T=e=>null===e||"object"!=typeof e&&"function"!=typeof e,H=Array.isArray,U="[ \t\n\f\r]",z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,L=/>/g,O=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,R=/"/g,I=/^(?:script|style|textarea|title)$/i,W=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),D=W(1),V=W(2),B=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),F=new WeakMap,K=C.createTreeWalker(C,129);function Z(e,t){if(!H(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==x?x.createHTML(t):t}const Y=(e,t)=>{const i=e.length-1,r=[];let n,o=2===t?"<svg>":3===t?"<math>":"",s=z;for(let t=0;t<i;t++){const i=e[t];let a,l,c=-1,h=0;for(;h<i.length&&(s.lastIndex=h,l=s.exec(i),null!==l);)h=s.lastIndex,s===z?"!--"===l[1]?s=N:void 0!==l[1]?s=L:void 0!==l[2]?(I.test(l[2])&&(n=RegExp("</"+l[2],"g")),s=O):void 0!==l[3]&&(s=O):s===O?">"===l[0]?(s=n??z,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,a=l[1],s=void 0===l[3]?O:'"'===l[3]?R:j):s===R||s===j?s=O:s===N||s===L?s=z:(s=O,n=void 0);const d=s===O&&e[t+1].startsWith("/>")?" ":"";o+=s===z?i+M:c>=0?(r.push(a),i.slice(0,c)+S+i.slice(c)+E+d):i+E+(-2===c?t:d)}return[Z(e,o+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]};class X{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let n=0,o=0;const s=e.length-1,a=this.parts,[l,c]=Y(e,t);if(this.el=X.createElement(l,i),K.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=K.nextNode())&&a.length<s;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(S)){const t=c[o++],i=r.getAttribute(e).split(E),s=/([.?@])?(.*)/.exec(t);a.push({type:1,index:n,name:s[2],strings:i,ctor:"."===s[1]?te:"?"===s[1]?ie:"@"===s[1]?re:ee}),r.removeAttribute(e)}else e.startsWith(E)&&(a.push({type:6,index:n}),r.removeAttribute(e));if(I.test(r.tagName)){const e=r.textContent.split(E),t=e.length-1;if(t>0){r.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)r.append(e[i],P()),K.nextNode(),a.push({type:2,index:++n});r.append(e[t],P())}}}else if(8===r.nodeType)if(r.data===k)a.push({type:2,index:n});else{let e=-1;for(;-1!==(e=r.data.indexOf(E,e+1));)a.push({type:7,index:n}),e+=E.length-1}n++}}static createElement(e,t){const i=C.createElement("template");return i.innerHTML=e,i}}function G(e,t,i=e,r){if(t===B)return t;let n=void 0!==r?i._$Co?.[r]:i._$Cl;const o=T(t)?void 0:t._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(e),n._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=n:i._$Cl=n),void 0!==n&&(t=G(e,n._$AS(e,t.values),n,r)),t}class J{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??C).importNode(t,!0);K.currentNode=r;let n=K.nextNode(),o=0,s=0,a=i[0];for(;void 0!==a;){if(o===a.index){let t;2===a.type?t=new Q(n,n.nextSibling,this,e):1===a.type?t=new a.ctor(n,a.name,a.strings,this,e):6===a.type&&(t=new ne(n,this,e)),this._$AV.push(t),a=i[++s]}o!==a?.index&&(n=K.nextNode(),o++)}return K.currentNode=C,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=G(this,e,t),T(e)?e===q||null==e||""===e?(this._$AH!==q&&this._$AR(),this._$AH=q):e!==this._$AH&&e!==B&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>H(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==q&&T(this._$AH)?this._$AA.nextSibling.data=e:this.T(C.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=X.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new J(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=F.get(e.strings);return void 0===t&&F.set(e.strings,t=new X(e)),t}k(e){H(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const n of e)r===t.length?t.push(i=new Q(this.O(P()),this.O(P()),this,this.options)):i=t[r],i._$AI(n),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=w(e).nextSibling;w(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,n){this.type=1,this._$AH=q,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(e,t=this,i,r){const n=this.strings;let o=!1;if(void 0===n)e=G(this,e,t,0),o=!T(e)||e!==this._$AH&&e!==B,o&&(this._$AH=e);else{const r=e;let s,a;for(e=n[0],s=0;s<n.length-1;s++)a=G(this,r[i+s],t,s),a===B&&(a=this._$AH[s]),o||=!T(a)||a!==this._$AH[s],a===q?e=q:e!==q&&(e+=(a??"")+n[s+1]),this._$AH[s]=a}o&&!r&&this.j(e)}j(e){e===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===q?void 0:e}}class ie extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==q)}}class re extends ee{constructor(e,t,i,r,n){super(e,t,i,r,n),this.type=5}_$AI(e,t=this){if((e=G(this,e,t,0)??q)===B)return;const i=this._$AH,r=e===q&&i!==q||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==q&&(i===q||r);r&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ne{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){G(this,e)}}const oe=$.litHtmlPolyfillSupport;oe?.(X,Q),($.litHtmlVersions??=[]).push("3.3.3");const se=globalThis;let ae=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let n=r._$litPart$;if(void 0===n){const e=i?.renderBefore??null;r._$litPart$=n=new Q(t.insertBefore(P(),e),e,void 0,i??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};ae._$litElement$=!0,ae.finalized=!0,se.litElementHydrateSupport?.({LitElement:ae});const le=se.litElementPolyfillSupport;le?.({LitElement:ae}),(se.litElementVersions??=[]).push("4.2.2");const ce=1,he=3,de=4,ue=e=>(...t)=>({_$litDirective$:e,values:t});class pe{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}const me=ue(class extends pe{constructor(e){if(super(e),e.type!==ce||"class"!==e.name||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(void 0===this.st){this.st=new Set,void 0!==e.strings&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(e=>""!==e)));for(const e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}const i=e.element.classList;for(const e of this.st)e in t||(i.remove(e),this.st.delete(e));for(const e in t){const r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(i.add(e),this.st.add(e)):(i.remove(e),this.st.delete(e)))}return B}}),fe={},ge=ue(class extends pe{constructor(e){if(super(e),e.type!==he&&e.type!==ce&&e.type!==de)throw Error("The `live` directive is not allowed on child or event bindings");if(!(e=>void 0===e.strings)(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===B||t===q)return t;const i=e.element,r=e.name;if(e.type===he){if(t===i[r])return B}else if(e.type===de){if(!!t===i.hasAttribute(r))return B}else if(e.type===ce&&i.getAttribute(r)===t+"")return B;return((e,t=fe)=>{e._$AH=t})(e),t}}),be=["hour","minute","second"],_e=["arrows","buttons","wheel","input"],ve=["auto","vertical","horizontal"],ye=["row","column","grid"],$e=["start","center","end","stretch"],we=["hidden","above","below","start","end"],Ae=["top","bottom","start","end","hidden"],xe=["plain","bar"],Se=["start","center","end"],Ee=["start","end","top","hidden"],ke=["auto","stacked","inline","toggle"],Me=24,Ce=0,Pe={hour:1,minute:5,second:5},Te={arrangement:"row",columns:2,align:"center",separator:":",period:"auto"},He={style:"arrows",direction:"auto"},Ue={position:"hidden",text:{hour:"Hours",minute:"Minutes",second:"Seconds",period:""}},ze={position:"top",style:"plain",align:"start",icon:"start"},Ne=e=>"object"==typeof e&&null!==e&&!Array.isArray(e);function Le(e,t,i,r){if(null==e||""===e)return i;if(t.includes(e))return e;throw new Error(`Invalid ${r}: "${String(e)}". Use one of: ${t.join(", ")}`)}function Oe(e,t,i,r=1/0){if(null==e||""===e)return t;const n=Number(e);if(!Number.isInteger(n)||n<1||n>r)throw new Error(`Invalid ${i}: "${String(e)}". Use a whole number from 1 to ${r}`);return n}function je(e,t){const i=Le(e,ve,He.direction,"controls.direction");return"auto"!==i?i:"column"===t?"horizontal":"vertical"}function Re(e){const t={...e};return"string"==typeof t.controls&&(t.controls={style:t.controls}),"string"==typeof t.labels&&(t.labels={position:t.labels}),"string"==typeof t.header&&(t.header={position:t.header}),t}const Ie="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z",We="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",De="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",Ve="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",Be="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",qe="M19,13H5V11H19V13Z",Fe=((e,...t)=>{const r=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new n(r,e,i)})`
  :host {
    --_gap: var(--mtp-gap, 8px);
    --_pad: var(--mtp-card-padding, 16px);
    --_font: var(--mtp-font-size, 1.6rem);
    --_value-bg: var(--mtp-value-background, rgba(var(--rgb-primary-color, 3, 169, 244), 0.12));
    --_value-color: var(--mtp-value-color, var(--primary-text-color, #212121));
    --_value-radius: var(--mtp-value-radius, 10px);
    --_value-pad: var(--mtp-value-padding, 0.2em 0.35em);
    --_control-color: var(--mtp-control-color, var(--secondary-text-color, #727272));
    --_control-size: var(--mtp-control-size, 36px);
    --_button-bg: var(--mtp-button-background, rgba(var(--rgb-primary-text-color, 33, 33, 33), 0.06));
    --_accent: var(--mtp-accent-color, var(--primary-color, #03a9f4));
    --_on-accent: var(--mtp-on-accent-color, var(--text-primary-color, #fff));
    --_label-color: var(--mtp-label-color, var(--secondary-text-color, #727272));
    --_label-size: var(--mtp-label-size, 0.75rem);
    --_header-bg: var(--mtp-header-background, var(--primary-color, #03a9f4));
    --_header-color: var(--mtp-header-color, var(--text-primary-color, #fff));
    --_radius: var(--ha-card-border-radius, 12px);
    --_wheel-item: var(--mtp-wheel-item-size, 1.5em);
    --_wheel-item-w: var(--mtp-wheel-item-width, calc(2ch + 0.7em));
    display: block;
  }

  ha-card {
    height: 100%;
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
    --_pad: var(--mtp-card-padding, 8px);
    --_gap: var(--mtp-gap, 4px);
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
    gap: var(--mtp-header-gap, 12px);
  }

  .card.hs-plain.pos-start,
  .card.hs-plain.pos-end {
    align-items: center;
    gap: var(--mtp-header-gap, 16px);
  }

  .card.hs-bar .picker {
    padding: var(--_pad);
  }

  .picker {
    flex: 1 1 auto;
    min-width: 0;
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
    padding: 12px var(--_pad);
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
    gap: 4px;
    min-width: 0;
  }

  .labels-below .field > .label {
    order: 1;
  }
  .labels-start .field,
  .labels-end .field {
    flex-direction: row;
    gap: 12px;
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
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.2);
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
    font-size: 0.85rem;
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
`,Ke=(e,t)=>(e%t+t)%t,Ze=e=>String(e).padStart(2,"0"),Ye=(e,t)=>!!e&&!!t&&e.h===t.h&&e.m===t.m&&e.s===t.s;function Xe(e,t,i,r,n){let{h:o,m:s,s:a}=e;if("hour"===t)o=Ke(o+i*r,24);else if("minute"===t){const e=s+i*r;n&&(o=Ke(o+Math.floor(e/60),24)),s=Ke(e,60)}else{const e=a+i*r;if(n){const t=s+Math.floor(e/60);o=Ke(o+Math.floor(t/60),24),s=Ke(t,60)}a=Ke(e,60)}return{h:o,m:s,s:a}}function Ge(e,t,i){return Ze("hour"===t?12===i?Ke(e.h,12)||12:e.h:"minute"===t?e.m:e.s)}function Je(e,t){return"hour"===e?12===t?[1,12]:[0,23]:[0,59]}const Qe=e=>`${Ze(e.h)}:${Ze(e.m)}:${Ze(e.s)}`;const et={entity:"Entity (input_datetime or time)",name:"Name",icon:"Icon",hour_mode:"Clock",show_seconds:"Show seconds",link_values:"Carry over (11:55 + 5 min = 12:00)",delay:"Delay before sending",arrangement:"Arrangement",columns:"Grid columns",align:"Alignment",separator:"Separator (row only)",period:"AM/PM style",embedded:"Embedded (no card background)",compact:"Compact spacing",style:"Style",direction:"Direction",position:"Position",show_name:"Show name",tap_action:"Tap action",hold_action:"Hold action"},tt={steps:{hour:"Hour step",minute:"Minute step",second:"Second step"},controls:{hour:"Hours style (override)",minute:"Minutes style (override)",second:"Seconds style (override)"},labels:{hour:"Hours label",minute:"Minutes label",second:"Seconds label",period:"AM/PM label"},header:{icon:"Icon position",style:"Style",align:"Alignment"}},it={hour:"Hours",minute:"Minutes",second:"Seconds"},rt=e=>({select:{mode:"dropdown",options:e.map(e=>({value:e,label:e}))}}),nt=(e,t)=>({name:e,selector:{number:{min:1,max:t,step:1,mode:"box"}}});function ot(e){const[t,i]=(e?.config?.version??"").split(".").map(Number);return t>2025||2025===t&&i>=11}function st(e){if(Array.isArray(e)||"object"!=typeof e||null===e)return e;const t={};for(const[i,r]of Object.entries(e)){if(null==r||""===r)continue;const e=st(r);("object"!=typeof e||null===e||Array.isArray(e)||0!==Object.keys(e).length)&&(t[i]=e)}return t}class at extends ae{constructor(){super(...arguments),this.computeLabel=(e,t,i)=>{const r=i?.path??[],n=r[r.length-1];return(n&&tt[n]?.[e.name])??et[e.name]??it[e.name]??e.name}}setConfig(e){this._config=Re(e)}valueChanged(e){e.stopPropagation();const t={...e.detail.value};void 0!==t.hour_mode&&(t.hour_mode=Number(t.hour_mode));const i=st(t);this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}render(){if(!this._config)return q;const e={...this._config,hour_mode:void 0!==this._config.hour_mode?String(this._config.hour_mode):void 0};return D`<ha-form
      .hass=${this.hass}
      .data=${e}
      .schema=${t=this.hass,[{name:"entity",required:!0,selector:{entity:{domain:["input_datetime","time"]}}},ot(t)?{name:"name",selector:{entity_name:{}},context:{entity:"entity"}}:{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{type:"grid",name:"",schema:[{name:"hour_mode",selector:{select:{mode:"dropdown",options:[{value:"24",label:"24-hour"},{value:"12",label:"12-hour (AM/PM)"}]}}},{name:"delay",selector:{number:{min:0,max:5e3,step:50,mode:"box",unit_of_measurement:"ms"}}},{name:"show_seconds",selector:{boolean:{}}},{name:"link_values",selector:{boolean:{}}}]},{type:"expandable",name:"layout",title:"Layout",icon:"mdi:view-grid-outline",schema:[{type:"grid",name:"",schema:[{name:"arrangement",selector:rt(ye)},{name:"columns",selector:{number:{min:1,max:4,step:1,mode:"box"}}},{name:"align",selector:rt($e)},{name:"period",selector:rt(ke)},{name:"separator",selector:{select:{mode:"dropdown",custom_value:!0,options:[":",".","h","none"].map(e=>({value:e,label:e}))}}}]},{name:"compact",selector:{boolean:{}}},{name:"embedded",selector:{boolean:{}}}]},{type:"expandable",name:"controls",title:"Controls",icon:"mdi:gesture-tap-button",schema:[{type:"grid",name:"",schema:[{name:"style",selector:rt(_e)},{name:"direction",selector:rt(ve)},{name:"hour",selector:rt(_e)},{name:"minute",selector:rt(_e)},{name:"second",selector:rt(_e)}]}]},{type:"expandable",name:"labels",title:"Field labels",icon:"mdi:label-outline",schema:[{name:"position",selector:rt(we)},{type:"grid",name:"",schema:[{name:"hour",selector:{text:{}}},{name:"minute",selector:{text:{}}},{name:"second",selector:{text:{}}},{name:"period",selector:{text:{}}}]}]},{type:"expandable",name:"header",title:"Header (name and icon)",icon:"mdi:page-layout-header",schema:[{type:"grid",name:"",schema:[{name:"position",selector:rt(Ae)},{name:"style",selector:rt(xe)},{name:"align",selector:rt(Se)},{name:"icon",selector:rt(Ee)}]},{name:"show_name",selector:{boolean:{}}}]},{type:"expandable",name:"steps",title:"Steps",icon:"mdi:debug-step-over",schema:[{type:"grid",name:"",schema:[nt("hour",23),nt("minute",59),nt("second",59)]}]},{type:"expandable",title:"Interactions",icon:"mdi:gesture-tap",schema:[{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}]}]}
      .computeLabel=${this.computeLabel}
      @value-changed=${this.valueChanged}
    ></ha-form>`;var t}}at.properties={hass:{attribute:!1},_config:{state:!0}},customElements.get("mai-ha-time-picker-editor")||customElements.define("mai-ha-time-picker-editor",at);const lt="mai-ha-time-picker",ct={hour:"hours",minute:"minutes",second:"seconds"},ht=500;class dt extends ae{constructor(){super(),this.inFlight=0,this.repeated=!1,this.held=!1,this.wheelAcc=0,this._dragOffset=0}setConfig(e){this._config=function(e){if(!Ne(e))throw new Error("Invalid configuration");if(!e.entity||"string"!=typeof e.entity)throw new Error("You must set an entity");const t=Re(e),i=Ne(t.layout)?t.layout:{},r=Ne(t.controls)?t.controls:{},n=Ne(t.labels)?t.labels:{},o=Ne(t.header)?t.header:{},s=Ne(t.steps)?t.steps:{},a=Le(i.arrangement,ye,Te.arrangement,"layout.arrangement"),l=Number(t.hour_mode??Me);if(12!==l&&24!==l)throw new Error("Invalid hour_mode: use 12 or 24");const c=Number(t.delay??Ce);if(!Number.isFinite(c)||c<0)throw new Error("Invalid delay: use 0 or more (ms)");const h=Le(r.style,_e,He.style,"controls.style"),d={};for(const e of be)d[e]=Le(r[e],_e,h,`controls.${e}`);let u=String(i.separator??Te.separator);"none"===u&&(u="");const p={...Ue.text};for(const e of[...be,"period"])"string"==typeof n[e]&&(p[e]=n[e]);return{entity:t.entity,name:""===t.name?void 0:t.name,icon:t.icon||void 0,hourMode:l,showSeconds:!0===t.show_seconds,linkValues:!0===t.link_values,delay:c,steps:{hour:Oe(s.hour,Pe.hour,"steps.hour",23),minute:Oe(s.minute,Pe.minute,"steps.minute",59),second:Oe(s.second,Pe.second,"steps.second",59)},layout:{arrangement:a,columns:Oe(i.columns,Te.columns,"layout.columns",4),align:Le(i.align,$e,Te.align,"layout.align"),separator:u,period:Le(i.period,ke,Te.period,"layout.period"),embedded:!0===i.embedded,compact:!0===i.compact},controls:{direction:je(r.direction,a),style:d},labels:{position:Le(n.position,we,Ue.position,"labels.position"),text:p},header:{position:Le(o.position,Ae,ze.position,"header.position"),style:Le(o.style,xe,ze.style,"header.style"),align:Le(o.align,Se,ze.align,"header.align"),icon:Le(o.icon,Ee,ze.icon,"header.icon"),show_name:!1!==o.show_name},tapAction:t.tap_action??{action:"more-info"},holdAction:t.hold_action??{action:"none"}}}(e)}getCardSize(){const e=this._config;if(!e)return 3;const t="top"===e.header.position||"bottom"===e.header.position?1:0;return"column"===e.layout.arrangement?t+(e.showSeconds?3:2)+(12===e.hourMode?1:0):t+2}getGridOptions(){return{columns:6,rows:"auto",min_columns:3}}static getConfigElement(){return document.createElement(`${lt}-editor`)}static getStubConfig(e){const t=Object.values(e?.states??{}).find(e=>e.entity_id.startsWith("time.")||e.entity_id.startsWith("input_datetime.")&&!1!==e.attributes.has_time);return{entity:t?.entity_id??""}}disconnectedCallback(){super.disconnectedCallback(),this.commitTimer&&(clearTimeout(this.commitTimer),this.commit()),this.stopRepeat(),clearTimeout(this.holdTimer)}get entity(){return this._config?this.hass?.states[this._config.entity]:void 0}get entityTime(){const e=this.entity;return e&&"unavailable"!==e.state&&"unknown"!==e.state?function(e){const t=/(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(e.state??"");if(t){const[e,i,r]=[Number(t[1]),Number(t[2]),Number(t[3]??0)];if(e<24&&i<60&&r<60)return{h:e,m:i,s:r}}const{hour:i,minute:r,second:n}=e.attributes??{};return"number"==typeof i&&"number"==typeof r?{h:i,m:r,s:"number"==typeof n?n:0}:null}(e):null}get time(){return this._pending??this.entityTime}willUpdate(e){e.has("hass")&&this._pending&&this.isSettled()&&Ye(this.entityTime??void 0,this._pending)&&this.clearPending()}isSettled(){return!this.commitTimer&&0===this.inFlight&&!this.drag}clearPending(){clearTimeout(this.pendingTimer),this.pendingTimer=void 0,this._pending=void 0}change(e,t=0){Ye(e,this.time??void 0)&&!this.commitTimer||(this._pending=e,clearTimeout(this.pendingTimer),clearTimeout(this.commitTimer),this.commitTimer=window.setTimeout(()=>this.commit(),Math.max(this._config?.delay??0,t)))}commit(){this.commitTimer=void 0;const e=this._pending,t=this.entity;if(!e||!t||!this.hass)return;const i=t.entity_id.startsWith("time.");this.inFlight++,this.hass.callService(i?"time":"input_datetime",i?"set_value":"set_datetime",{entity_id:t.entity_id,time:Qe(e)}).catch(e=>{console.error(`${lt}: could not set ${t.entity_id}`,e),this.commitTimer||this.drag||this.clearPending()}).finally(()=>{this.inFlight--,this._pending&&this.isSettled()&&(Ye(this.entityTime??void 0,this._pending)?this.clearPending():this.pendingTimer=window.setTimeout(()=>this.clearPending(),4e3))})}step(e,t,i=0,r=!1){const n=this._config,o=this.time;n&&o&&(this.change(Xe(o,e,t,n.steps[e],n.linkValues),i),r&&"wheel"===n.controls.style[e]&&this.animateWheel(e,t))}get hasHeaderAction(){const e=this._config;return"none"!==e.tapAction.action||"none"!==e.holdAction.action}computeName(e){const t=this._config.name,i=this.hass;if("function"==typeof i.formatEntityName&&function(e,t,i){const[r,n]=(e.config?.version??"").split(".").map(Number);return r>t||r===t&&n>=i}(i,2026,4))try{return i.formatEntityName(e,t)}catch{}return"string"==typeof t?t:String(e.attributes.friendly_name??e.entity_id)}runAction(e){const t=this._config,i="tap"===e?t.tapAction:t.holdAction;i&&"none"!==i.action&&("more-info"!==i.action?this.fire("hass-action",{config:{entity:t.entity,tap_action:t.tapAction,hold_action:t.holdAction},action:e}):this.fire("hass-more-info",{entityId:i.entity??t.entity}))}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}onHeaderPointerDown(e){0===e.button&&(this.held=!1,"none"!==this._config.holdAction.action&&(clearTimeout(this.holdTimer),this.holdTimer=window.setTimeout(()=>{this.held=!0,this.runAction("hold")},500)))}onHeaderPointerUp(){clearTimeout(this.holdTimer)}onHeaderClick(){this.held?this.held=!1:this.runAction("tap")}onHeaderKey(e){"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this.runAction("tap"))}onStepPointerDown(e,t,i){0===e.button&&(this.stopRepeat(),this.repeated=!1,this.repeatTimer=window.setTimeout(()=>{this.repeatTimer=window.setInterval(()=>{this.repeated=!0,this.step(t,i,ht)},90)},450))}stopRepeat(){clearTimeout(this.repeatTimer),clearInterval(this.repeatTimer),this.repeatTimer=void 0}onStepClick(e,t){this.repeated?this.repeated=!1:this.step(e,t)}onValueChange(e,t){const i=t.target,r=this.time,n=r?function(e,t,i,r){const n=i.trim();if(!/^\d{1,2}$/.test(n))return null;const o=Number(n),[s,a]=Je(t,r);if(o<s||o>a)return null;if("hour"===t){const t=12===r?o%12+(e.h>=12?12:0):o;return{...e,h:t}}return"minute"===t?{...e,m:o}:{...e,s:o}}(r,e,i.value,this._config.hourMode):null;n?this.change(n):r&&(i.value=Ge(r,e,this._config.hourMode))}onValueKey(e,t){"ArrowUp"===t.key||"ArrowDown"===t.key?(t.preventDefault(),this.step(e,"ArrowUp"===t.key?1:-1,ht)):"Enter"===t.key&&t.target.blur()}onWheelEvent(e,t,i){if(i&&this.shadowRoot?.activeElement!==t.currentTarget)return;if(!this.time)return;t.preventDefault();const r=1===t.deltaMode?16:2===t.deltaMode?100:1,n=(Math.abs(t.deltaY)>=Math.abs(t.deltaX)?t.deltaY:t.deltaX)*r,o=!i;if(Math.abs(n)>=50)return this.wheelAcc=0,void this.step(e,n>0?1:-1,ht,o);for(this.wheelAcc+=n;Math.abs(this.wheelAcc)>=30;){const t=this.wheelAcc>0?1:-1;this.wheelAcc-=30*t,this.step(e,t,ht,o)}}onWheelPointerDown(e,t){if(0!==t.button||!this.time)return;const i=t.currentTarget,r=i.querySelector(".wheel-item.current"),n=i.classList.contains("horizontal"),o=(n?r?.offsetWidth:r?.offsetHeight)||32,s=n?t.clientX:t.clientY;i.setPointerCapture(t.pointerId),i.focus({preventScroll:!0}),this.drag={unit:e,pointerId:t.pointerId,origin:s,anchor:s,size:o,horizontal:n,moved:!1,target:t.target}}onWheelPointerMove(e){const t=this.drag;if(!t||e.pointerId!==t.pointerId)return;const i=t.horizontal?e.clientX:e.clientY;if(!t.moved&&Math.abs(i-t.origin)<5)return;t.moved=!0;let r=i-t.anchor;for(;r<=-t.size/2;)this.step(t.unit,1,ht),t.anchor-=t.size,r+=t.size;for(;r>=t.size/2;)this.step(t.unit,-1,ht),t.anchor+=t.size,r-=t.size;this._dragUnit=t.unit,this._dragOffset=r}onWheelPointerUp(e){const t=this.drag;if(t&&e.pointerId===t.pointerId){if(this.drag=void 0,this._dragUnit=void 0,this._dragOffset=0,!t.moved){const e=t.target?.closest?.(".wheel-item"),i=Number(e?.dataset.step??0);if(i){const e=i>0?1:-1;for(let r=0;r<Math.abs(i);r++)this.step(t.unit,e,0,r===Math.abs(i)-1)}return}this._pending&&this.change(this._pending)}}onWheelKey(e,t){const i="ArrowUp"===t.key||"ArrowRight"===t.key,r="ArrowDown"===t.key||"ArrowLeft"===t.key;(i||r)&&(t.preventDefault(),this.step(e,i?1:-1,ht,!0))}async animateWheel(e,t){await this.updateComplete;const i=this.renderRoot.querySelector(`.unit-${e} .wheel-track`),r=i?.querySelector(".wheel-item.current");if(!i||!r||"function"!=typeof i.animate)return;const n="horizontal"===this._config.controls.direction,o=n?r.offsetWidth:r.offsetHeight,s=n?"X":"Y";i.getAnimations().forEach(e=>e.cancel()),i.animate([{transform:`translate${s}(${t*o-o}px)`},{transform:`translate${s}(${-o}px)`}],{duration:180,easing:"cubic-bezier(0.2, 0.8, 0.3, 1)"})}render(){const e=this._config;if(!e||!this.hass)return q;const t=this.entity;if(!t)return this.renderWarning(`Entity not found: ${e.entity}`);const i=t.entity_id.split(".")[0];if("input_datetime"!==i&&"time"!==i)return this.renderWarning("Use an input_datetime or time entity");if("input_datetime"===i&&!1===t.attributes.has_time)return this.renderWarning(`${t.entity_id} has no time. Set has_time: true on the helper.`);const r=this.time,n=!r,o=this.renderHeader(t),s=o?e.header.position:"none",a=o?e.header.style:"plain";return D`
      <ha-card class=${me({embedded:e.layout.embedded})}>
        <div
          class=${me({card:!0,[`pos-${s}`]:!0,[`hs-${a}`]:!0,compact:e.layout.compact,embedded:e.layout.embedded,unavailable:n})}
        >
          ${"top"===s||"start"===s?o:q}
          <div class="picker">${this.renderFields(r)}</div>
          ${"bottom"===s||"end"===s?o:q}
        </div>
      </ha-card>
    `}renderWarning(e){return D`<ha-card><div class="warning">${e}</div></ha-card>`}renderHeader(e){const t=this._config,i=t.header;if("hidden"===i.position)return null;const r=i.show_name?this.computeName(e):"",n="hidden"!==i.icon;if(!r&&!n)return null;const o=t.icon??e.attributes.icon??"mdi:clock-outline",s=this.hasHeaderAction;return D`<div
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
      ${n?D`<ha-icon class="header-icon" .icon=${o}></ha-icon>`:q}
      ${r?D`<span class="name">${r}</span>`:q}
    </div>`}renderFields(e){const t=this._config,i=!e,r=e??{h:0,m:0,s:0},n=t.layout.arrangement,o=be.filter(e=>"second"!==e||t.showSeconds),s=[];return o.forEach((e,o)=>{o>0&&"row"===n&&t.layout.separator&&s.push(this.renderSeparator()),s.push(this.renderUnit(e,r,i))}),12===t.hourMode&&s.push(this.renderPeriod(r,i,o)),D`<div
      class="fields arr-${n} align-${t.layout.align} labels-${t.labels.position}"
      style=${"grid"===n?`--mtp-columns: ${t.layout.columns}`:q}
    >
      ${s}
    </div>`}renderLabel(e){return"hidden"===this._config.labels.position?q:D`<span class="label">${e||" "}</span>`}renderSeparator(){return D`<div class="field separator" aria-hidden="true">
      ${this.renderLabel("")}
      <div class="control">${this._config.layout.separator}</div>
    </div>`}renderUnit(e,t,i){const r=this._config,n=r.controls.style[e],o="vertical"===r.controls.direction;return D`<div class="field unit unit-${e} style-${n}">
      ${this.renderLabel(r.labels.text[e])}
      <div class=${me({control:!0,vertical:o&&"wheel"!==n})}>
        ${"wheel"===n?this.renderWheel(e,t,i):this.renderStepper(e,t,n,i)}
      </div>
    </div>`}show(e,t,i){return i?"--":Ge(e,t,this._config.hourMode)}renderValue(e,t,i){return D`<input
      class="value"
      type="text"
      inputmode="numeric"
      autocomplete="off"
      maxlength="2"
      aria-label=${ct[e]}
      .value=${ge(this.show(t,e,i))}
      ?disabled=${i}
      @focus=${e=>e.target.select()}
      @change=${t=>this.onValueChange(e,t)}
      @keydown=${t=>this.onValueKey(e,t)}
      @wheel=${t=>this.onWheelEvent(e,t,!0)}
    />`}renderStepper(e,t,i,r){const n=this.renderValue(e,t,r);if("input"===i)return n;const o="vertical"===this._config.controls.direction,s="arrows"===i,a=this.renderStepButton(e,1,s?o?Ie:Ve:Be,i,r),l=this.renderStepButton(e,-1,s?o?We:De:qe,i,r);return o?D`${a}${n}${l}`:D`${l}${n}${a}`}renderStepButton(e,t,i,r,n){return D`<button
      class="step ${r}"
      type="button"
      aria-label="${t>0?"Increase":"Decrease"} ${ct[e]}"
      ?disabled=${n}
      @click=${()=>this.onStepClick(e,t)}
      @pointerdown=${i=>this.onStepPointerDown(i,e,t)}
      @pointerup=${this.stopRepeat}
      @pointerleave=${this.stopRepeat}
      @pointercancel=${this.stopRepeat}
      @contextmenu=${e=>e.preventDefault()}
    >
      ${(e=>V`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${e}></path></svg>`)(i)}
    </button>`}renderWheel(e,t,i){const r=this._config,n="horizontal"===r.controls.direction,o=r.steps[e],[s,a]=Je(e,r.hourMode),l=this.show(t,e,i),c=this._dragUnit===e;return D`<div
      class=${me({wheel:!0,horizontal:n,dragging:c})}
      role="spinbutton"
      tabindex=${i?-1:0}
      aria-label=${ct[e]}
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
        ${[-2,-1,0,1,2].map(n=>D`<span
              class=${me({"wheel-item":!0,current:0===n})}
              data-step=${n}
              aria-hidden=${0===n?"false":"true"}
              >${0===n?l:(n=>{let s=t;for(let t=0;t<Math.abs(n);t++)s=Xe(s,e,n>0?1:-1,o,!1);return i?"":Ge(s,e,r.hourMode)})(n)}</span
            >`)}
      </div>
    </div>`}renderPeriod(e,t,i){const r=this._config;let n=r.layout.period;if("auto"===n){const e=i.some(e=>"wheel"===r.controls.style[e]||"input"!==r.controls.style[e]&&"vertical"===r.controls.direction);n="row"===r.layout.arrangement&&e?"stacked":"inline"}const o=(e=>e.h>=12)(e),s=t=>()=>this.change(function(e,t){return{...e,h:Ke(e.h,12)+(t?12:0)}}(e,t)),a="toggle"===n?D`<button
            class="period-btn toggle active"
            type="button"
            aria-label="${o?"PM":"AM"}, switch to ${o?"AM":"PM"}"
            ?disabled=${t}
            @click=${s(!o)}
          >
            ${o?"PM":"AM"}
          </button>`:D`<div class="period-group ${n}" role="group" aria-label="AM or PM">
            <button class=${me({"period-btn":!0,active:!o})} type="button" aria-pressed=${!o} ?disabled=${t} @click=${s(!1)}>
              AM
            </button>
            <button class=${me({"period-btn":!0,active:o})} type="button" aria-pressed=${o} ?disabled=${t} @click=${s(!0)}>
              PM
            </button>
          </div>`;return D`<div class="field period">
      ${this.renderLabel(r.labels.text.period)}
      <div class="control">${a}</div>
    </div>`}}if(dt.styles=Fe,dt.properties={hass:{attribute:!1},_config:{state:!0},_pending:{state:!0},_dragOffset:{state:!0},_dragUnit:{state:!0}},!customElements.get(lt)){customElements.define(lt,dt);const e=window;e.customCards=e.customCards||[],e.customCards.push({type:lt,name:"mAI HA Time Picker",description:"Time picker for input_datetime and time entities with flexible layouts and control styles.",preview:!0}),console.info("%c MAI-HA-TIME-PICKER %c v0.1.0 ","color:#fff;background:#03a9f4;font-weight:700","color:#03a9f4;background:#fff")}export{dt as MaiHaTimePicker};
