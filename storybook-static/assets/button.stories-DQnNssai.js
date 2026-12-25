import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{B as t,C as n,E as r,F as i,G as a,I as o,L as s,N as c,P as l,R as u,T as d,W as f,b as p,f as m,g as h,h as g,k as _,nt as v,rt as y,v as b,z as x}from"./angular-platform-CN421a-i.js";import{L as S,f as C,p as w}from"./iframe-BZCTIJGL.js";var T,E,moduleMetadata;function init_chunk_THQDNKQS(){return(init_chunk_THQDNKQS=e((()=>{w(),C(),S(),{setProjectAnnotations:T,setDefaultProjectAnnotations:E}=__STORYBOOK_MODULE_PREVIEW_API__,moduleMetadata=e=>t=>{let n=t(),r=n.moduleMetadata||{};return e||={},{...n,moduleMetadata:{declarations:[...e.declarations||[],...r.declarations||[]],entryComponents:[...e.entryComponents||[],...r.entryComponents||[]],imports:[...e.imports||[],...r.imports||[]],schemas:[...e.schemas||[],...r.schemas||[]],providers:[...e.providers||[],...r.providers||[]]}}}})))()}function init_dist(){return(init_dist=e((()=>{init_chunk_THQDNKQS(),w(),C(),S()})))()}function formatFixed(e,t=3){return parseFloat(e.toFixed(t)).toString(10)}var D,O,k,A,j,LucideIconProvider,M,hasA11yProp,N,Icons,legacyIconProviderFactory,P;function init_lucide_angular(){return(init_lucide_angular=e((()=>{g(),D=[[`rect`,{width:`20`,height:`5`,x:`2`,y:`3`,rx:`1`,key:`1wp1u1`}],[`path`,{d:`M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8`,key:`1s80jp`}],[`path`,{d:`M10 12h4`,key:`a56b0p`}]],O=[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]],k=[[`path`,{d:`M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,key:`1c8476`}],[`path`,{d:`M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`,key:`1ydtos`}],[`path`,{d:`M7 3v4a1 1 0 0 0 1 1h7`,key:`t51u73`}]],A={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},j=new t(`LucideIcons`,{factory:()=>new LucideIconProvider({})}),LucideIconProvider=class{constructor(e){this.icons=e}getIcon(e){return this.hasIcon(e)?this.icons[e]:null}hasIcon(e){return typeof this.icons==`object`&&e in this.icons}},M=(()=>{class LucideIconConfig{constructor(){this.color=A.stroke,this.size=A.width,this.strokeWidth=A[`stroke-width`],this.absoluteStrokeWidth=!1}}return LucideIconConfig.ɵfac=function LucideIconConfig_Factory(e){return new(e||LucideIconConfig)},LucideIconConfig.ɵprov=f({token:LucideIconConfig,factory:LucideIconConfig.ɵfac,providedIn:`root`}),LucideIconConfig})(),hasA11yProp=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},N=(()=>{class LucideAngularComponent{constructor(e,t,n,r,i){this.elem=e,this.renderer=t,this.changeDetector=n,this.iconProviders=r,this.iconConfig=i,this.absoluteStrokeWidth=!1,this.defaultSize=A.height}get size(){return this._size??this.iconConfig.size}set size(e){e?this._size=this.parseNumber(e):delete this._size}get strokeWidth(){return this._strokeWidth??this.iconConfig.strokeWidth}set strokeWidth(e){e?this._strokeWidth=this.parseNumber(e):delete this._strokeWidth}ngOnChanges(e){if(e.name||e.img||e.color||e.size||e.absoluteStrokeWidth||e.strokeWidth||e.class){this.color=this.color??this.iconConfig.color,this.size=this.parseNumber(this.size??this.iconConfig.size),this.strokeWidth=this.parseNumber(this.strokeWidth??this.iconConfig.strokeWidth),this.absoluteStrokeWidth=this.absoluteStrokeWidth??this.iconConfig.absoluteStrokeWidth;let e=this.img??this.name,t=this.getRestAttributes();if(hasA11yProp(t)||this.renderer.setAttribute(this.elem.nativeElement,`aria-hidden`,`true`),typeof e==`string`){let t=this.getIcon(this.toPascalCase(e));if(t)this.replaceElement(t);else throw Error(`The "${e}" icon has not been provided by any available icon providers.`)}else if(Array.isArray(e))this.replaceElement(e);else throw Error(`No icon name or image has been provided.`)}this.changeDetector.markForCheck()}replaceElement(e){let t=this.elem.nativeElement.childNodes,n={...A,width:this.size,height:this.size,stroke:this.color??this.iconConfig.color,"stroke-width":this.absoluteStrokeWidth?formatFixed(this.strokeWidth/(this.size/this.defaultSize)):this.strokeWidth.toString(10)},r=this.createElement([`svg`,n,e]);r.classList.add(`lucide`),typeof this.name==`string`&&r.classList.add(`lucide-${this.name.replace(`_`,`-`)}`),this.class&&r.classList.add(...this.class.split(/ /).map(e=>e.trim()).filter(e=>e.length>0));for(let e of t)this.renderer.removeChild(this.elem.nativeElement,e);this.renderer.appendChild(this.elem.nativeElement,r)}getRestAttributes(){let e=this.elem.nativeElement.attributes;return Object.fromEntries(Array.from(e).map(e=>[e.name,e.value]))}toPascalCase(e){return e.replace(/(\w)([a-z0-9]*)(_|-|\s*)/g,(e,t,n)=>t.toUpperCase()+n.toLowerCase())}parseNumber(e){if(typeof e==`string`){let t=parseInt(e,10);if(isNaN(t))throw Error(`${e} is not numeric.`);return t}return e}getIcon(e){for(let t of Array.isArray(this.iconProviders)?this.iconProviders:[this.iconProviders])if(t.hasIcon(e))return t.getIcon(e);return null}createElement([e,t,n=[]]){let r=this.renderer.createElement(e,`http://www.w3.org/2000/svg`);return Object.keys(t).forEach(e=>{let n=typeof t[e]==`string`?t[e]:t[e].toString(10);this.renderer.setAttribute(r,e,n)}),n.length&&n.forEach(e=>{let t=this.createElement(e);this.renderer.appendChild(r,t)}),r}}return LucideAngularComponent.ɵfac=function LucideAngularComponent_Factory(e){return new(e||LucideAngularComponent)(o(p),o(_),o(m),o(j),o(M))},LucideAngularComponent.ɵcmp=(function(){return l({type:LucideAngularComponent,selectors:[[`lucide-angular`],[`lucide-icon`],[`i-lucide`],[`span-lucide`]],inputs:{class:`class`,name:`name`,img:`img`,color:`color`,absoluteStrokeWidth:`absoluteStrokeWidth`,size:`size`,strokeWidth:`strokeWidth`},standalone:!1,features:[c],ngContentSelectors:[`*`],decls:1,vars:0,template:function LucideAngularComponent_Template(e,t){e&1&&(u(),s(0))},encapsulation:2,changeDetection:1})})(),LucideAngularComponent})(),Icons=class{constructor(e){this.icons=e}},legacyIconProviderFactory=e=>new LucideIconProvider(e??{}),P=(()=>{class LucideAngularModule{static pick(e){return{ngModule:LucideAngularModule,providers:[{provide:j,multi:!0,useValue:new LucideIconProvider(e)},{provide:j,multi:!0,useFactory:legacyIconProviderFactory,deps:[[new d,Icons]]}]}}}return LucideAngularModule.ɵfac=function LucideAngularModule_Factory(e){return new(e||LucideAngularModule)},LucideAngularModule.ɵmod=i({type:LucideAngularModule,declarations:[N],exports:[N]}),LucideAngularModule.ɵinj=a({imports:[[]]}),LucideAngularModule})()})))()}var F;function init__virtual_angular_jit_style_inline_9e33dd05da65aae9(){return(init__virtual_angular_jit_style_inline_9e33dd05da65aae9=e((()=>{F=`
      :host {
        display: inline-block;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        border-radius: 0.375rem;
        border-width: 1px;
        padding: 0.5rem 1rem;
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.25rem;
        transition: all 0.2s;
        cursor: pointer;
        font-family: inherit;
      }
      button:disabled,
      button[aria-disabled='true'] {
        opacity: 0.5;
        cursor: not-allowed;
      }
      button:focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: 2px;
      }
      .button-icon {
        width: 1.25rem;
        height: 1.25rem;
        flex-shrink: 0;
      }
      .button-label {
        line-height: 1;
      }
    `})))()}var I;function init_button_component(){return(init_button_component=e((()=>{y(),init__virtual_angular_jit_style_inline_9e33dd05da65aae9(),g(),init_lucide_angular(),I=class DemoButton{label=``;variant=`primary`;disabled=!1;icon=null;click=new x;iconSize=h(()=>this.disabled?16:20);iconColor=h(()=>(this.disabled,`currentColor`));classes=h(()=>{let e={primary:`bg-primary text-primary-foreground border-primary hover:bg-primary-hover`,accent:`bg-accent text-accent-foreground border-accent hover:bg-accent-hover`,outline:`border-border-strong bg-surface text-foreground hover:bg-surface-hover`};return`rounded-md border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${e[this.variant]??e.outline}`});onClick(){this.disabled||this.click.emit()}static propDecorators={label:[{type:n}],variant:[{type:n}],disabled:[{type:n}],icon:[{type:n}],click:[{type:r}]}},I=v([b({selector:`app-demo-button`,standalone:!0,imports:[P],template:`
    <button
      type="button"
      [disabled]="disabled"
      [attr.aria-disabled]="disabled"
      [class]="classes()"
      (click)="onClick()"
    >
      @if (icon) {
        <lucide-angular
          [name]="icon"
          [size]="iconSize()"
          [color]="iconColor()"
          class="button-icon"
        />
      }
      <span class="button-label">{{ label }}</span>
    </button>
  `,host:{class:`demo-button`},styles:[F]})],I)})))()}var L,R,z,B,V,H;function init_button_stories(){return(init_button_stories=e((()=>{init_dist(),init_lucide_angular(),init_button_component(),L={title:`UI/Button`,component:I,decorators:[moduleMetadata({imports:[I,P.pick({ArrowRight:O,Save:k,Archive:D})]})],tags:[`autodocs`],argTypes:{variant:{options:[`primary`,`accent`,`outline`],control:{type:`select`}},icon:{control:{type:`text`}}}},R={args:{label:`Candidatar-se`,variant:`primary`,disabled:!1,icon:`ArrowRight`}},z={args:{label:`Salvar rascunho`,variant:`outline`,disabled:!1,icon:`Save`}},B={args:{label:`Arquivado`,variant:`primary`,disabled:!0,icon:`Archive`}},V={args:{label:`Acessar vaga`,variant:`accent`,disabled:!1,icon:null}},H=[`Primary`,`Outline`,`Disabled`,`WithoutIcon`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Candidatar-se',
    variant: 'primary',
    disabled: false,
    icon: 'ArrowRight'
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Salvar rascunho',
    variant: 'outline',
    disabled: false,
    icon: 'Save'
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Arquivado',
    variant: 'primary',
    disabled: true,
    icon: 'Archive'
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Acessar vaga',
    variant: 'accent',
    disabled: false,
    icon: null
  }
}`,...V.parameters?.docs?.source}}}})))()}init_button_stories();export{B as Disabled,z as Outline,R as Primary,V as WithoutIcon,H as __namedExportsOrder,L as default};