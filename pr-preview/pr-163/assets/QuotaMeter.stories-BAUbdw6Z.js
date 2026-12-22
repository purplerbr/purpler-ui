import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,n as r,r as i,t as a}from"./dist-B_AVbWwA.js";import{n as o,t as s}from"./Progress-DehIZ9mv.js";var c,l,u;function d(){return(d=e((()=>{r(),c=a(`flex w-full flex-col gap-1.5 font-sans text-small`),l=a(`text-small text-foreground`),u=a([`rounded-sm font-semibold text-primary underline underline-offset-2`,`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`])})))()}function f({className:e,used:t,limit:n,label:r,warnAt:a=.8,warningMessage:o,exhaustedMessage:d,upgradeHref:f,upgradeLabel:m=`Ver planos`,...h}){let g=n<=0||t>=n,_=!g&&t/n>=a,v=g?d:o;return(0,p.jsxs)(`div`,{"data-slot":`quota-meter`,className:i(c(),e),...h,children:[(0,p.jsx)(`p`,{className:`text-foreground`,children:r}),(0,p.jsx)(s,{value:t,max:Math.max(n,1),label:r,tone:g||_?`warning`:`default`}),g||_?(0,p.jsxs)(`p`,{role:`status`,className:l(),children:[v,f?(0,p.jsxs)(p.Fragment,{children:[` `,(0,p.jsx)(`a`,{href:f,className:u(),children:m})]}):null]}):null]})}var p;function m(){return(m=e((()=>{o(),n(),d(),p=t(),f.__docgenInfo={description:`Usage against a limit, as ok, warning or exhausted; the limits come from the app.`,methods:[],displayName:`QuotaMeter`,props:{used:{required:!0,tsType:{name:`number`},description:``},limit:{required:!0,tsType:{name:`number`},description:``},label:{required:!0,tsType:{name:`string`},description:`What was used, such as “Você usou 62 de 100 interações este mês”; also names the bar.`},warnAt:{required:!1,tsType:{name:`number`},description:`Share of the limit (0 to 1) where the warning starts.`,defaultValue:{value:`0.8`,computed:!1}},warningMessage:{required:!1,tsType:{name:`ReactNode`},description:`Shown in the warning state, such as “Restam só 15”.`},exhaustedMessage:{required:!0,tsType:{name:`ReactNode`},description:`Shown when the limit is reached; it must not repeat the remaining count.`},upgradeHref:{required:!1,tsType:{name:`string`},description:``},upgradeLabel:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Ver planos'`,computed:!1}}}}})))()}var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{m(),h=t(),g={viewport:{options:{m390:{name:`iPhone 390`,styles:{width:`390px`,height:`844px`}}}}},_={title:`Molecules/QuotaMeter`,component:f,tags:[`autodocs`],args:{used:62,limit:100,label:`Você usou 62 de 100 interações com a IA este mês`,warnAt:.8,warningMessage:`Atenção: restam só 15. Depois disso, a IA descansa até o mês que vem.`,exhaustedMessage:`Suas interações deste mês acabaram. Elas voltam no dia 1º.`,upgradeHref:`#planos`,upgradeLabel:`Ver planos com mais interações`},argTypes:{used:{control:`number`,description:`Quanto já foi usado; o app calcula`},limit:{control:`number`,description:`Limite do período; o app informa`},label:{control:`text`,description:`Texto de uso, também o nome da barra`},warnAt:{control:{type:`number`,min:0,max:1,step:.05}},warningMessage:{control:`text`},exhaustedMessage:{control:`text`,description:`Não deve repetir o número restante`},upgradeHref:{control:`text`,description:`Link de upgrade, nos estados de aviso e esgotado`},upgradeLabel:{control:`text`}},decorators:[e=>(0,h.jsx)(`div`,{className:`max-w-xl`,children:(0,h.jsx)(e,{})})]},v={},y={args:{used:85,label:`Você usou 85 de 100 interações com a IA este mês`}},b={args:{used:100,label:`Você usou as 100 interações com a IA deste mês`}},x={...y,parameters:g,globals:{viewport:{value:`m390`,isRotated:!1}}},S={...b,parameters:g,globals:{viewport:{value:`m390`,isRotated:!1}}},C={parameters:{controls:{disable:!0}},render:e=>(0,h.jsxs)(`div`,{className:`flex flex-col gap-8`,children:[(0,h.jsx)(f,{...e,used:62}),(0,h.jsx)(f,{...e,used:85,label:`Você usou 85 de 100 interações com a IA este mês`}),(0,h.jsx)(f,{...e,used:100,label:`Você usou as 100 interações com a IA deste mês`})]})},w=[`Ok`,`Warning`,`Exhausted`,`WarningMobile`,`ExhaustedMobile`,`AllVariants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    used: 85,
    label: 'Você usou 85 de 100 interações com a IA este mês'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    used: 100,
    label: 'Você usou as 100 interações com a IA deste mês'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...Warning,
  parameters: MOBILE,
  globals: {
    viewport: {
      value: 'm390',
      isRotated: false
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...Exhausted,
  parameters: MOBILE,
  globals: {
    viewport: {
      value: 'm390',
      isRotated: false
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div className="flex flex-col gap-8">
      <QuotaMeter {...args} used={62} />
      <QuotaMeter {...args} used={85} label="Você usou 85 de 100 interações com a IA este mês" />
      <QuotaMeter {...args} used={100} label="Você usou as 100 interações com a IA deste mês" />
    </div>
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as AllVariants,b as Exhausted,S as ExhaustedMobile,v as Ok,y as Warning,x as WarningMobile,w as __namedExportsOrder,_ as default};