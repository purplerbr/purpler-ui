import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DvvP-0SR.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./check-6ONjRutZ.js";import{i as a,n as o,r as s,t as c}from"./dist-B_AVbWwA.js";import{n as l,t as u}from"./Text-fd5dIxbI.js";import{n as d,t as f}from"./Button-BLjfvPa1.js";import{n as p,t as m}from"./Stepper-DTcBRuDS.js";import{n as h,t as g}from"./WizardActionBar-uuBJkVkg.js";var _,v,y,b;function x(){return(x=e((()=>{o(),_=c(`flex flex-col gap-6 pb-24`),v=c(``,{variants:{editing:{true:`grid gap-6 md:grid-cols-[--spacing(56)_minmax(0,1fr)]`,false:`contents`}},defaultVariants:{editing:!1}}),y=c(`flex flex-wrap gap-1 md:flex-col`),b=c(``,{variants:{editing:{true:`min-w-0`,false:``}},defaultVariants:{editing:!1}})})))()}function S(e,t){return e?`Salvar alterações`:t?`Concluir`:`Continuar`}function C({className:e,steps:t,current:n,onStepChange:r,editing:a=!1,primary:o,secondary:c,menuLabel:l,stepperLabel:u,actionBarClassName:d,children:p,...h}){let x=t.findIndex(e=>e.id===n),C=a?void 0:t[x-1],T={steps:t,current:n,onSelect:e=>{let n=t.find(t=>t.id===e);n&&r(n.id)},label:u};return(0,w.jsxs)(`div`,{"data-slot":`wizard-layout`,className:s(_(),e),...h,children:[a?null:(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(m,{...T,className:`hidden md:block`}),(0,w.jsx)(m,{...T,variant:`compact`,className:`md:hidden`})]}),(0,w.jsxs)(`div`,{className:v({editing:a}),children:[a?(0,w.jsx)(`nav`,{"aria-label":l,className:y(),children:t.map(({id:e,label:t})=>(0,w.jsxs)(f,{type:`button`,variant:e===n?`secondary`:`ghost`,size:`lg`,className:`max-w-full justify-start text-left`,"aria-current":e===n?`step`:void 0,onClick:()=>{r(e)},children:[e===n?null:(0,w.jsx)(i,{"aria-hidden":`true`}),t]},e))}):null,(0,w.jsx)(`div`,{className:b({editing:a}),children:p})]}),(0,w.jsx)(g,{position:`static`,stackOnMobile:!!c,className:d,...C?{onBack:()=>{r(C.id)}}:{},primary:{...o,label:o.label??S(a,x===t.length-1)},...c?{secondary:c}:{}})]})}var w;function T(){return(T=e((()=>{r(),d(),p(),h(),a(),x(),w=n(),C.__docgenInfo={description:`A wizard step between its navigation (stepper on create, menu on edit) and the action bar.`,methods:[],displayName:`WizardLayout`,props:{steps:{required:!0,tsType:{name:`unknown`},description:`Labels already resolved for the mode (create or edit).`},current:{required:!0,tsType:{name:`T`},description:``},onStepChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(step: T) => void`,signature:{arguments:[{type:{name:`T`},name:`step`}],return:{name:`void`}}},description:``},editing:{required:!1,tsType:{name:`boolean`},description:`Swaps the stepper for a menu with every step open.`,defaultValue:{value:`false`,computed:!1}},primary:{required:!0,tsType:{name:`intersection`,raw:`Omit<WizardActionBarProps['primary'], 'label'> & { label?: string | undefined }`,elements:[{name:`Omit`,elements:[{name:`intersection['primary']`,raw:`WizardActionBarProps['primary']`},{name:`literal`,value:`'label'`}],raw:`Omit<WizardActionBarProps['primary'], 'label'>`},{name:`signature`,type:`object`,raw:`{ label?: string | undefined }`,signature:{properties:[{key:`label`,value:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}],required:!1}}]}}]},description:"Without `label`: “Salvar alterações” on edit, “Concluir” on the last step, else “Continuar”."},secondary:{required:!1,tsType:{name:`union`,raw:`WizardActionBarAction | undefined`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; onClick: () => void }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`onClick`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},{name:`undefined`}]},description:``},menuLabel:{required:!0,tsType:{name:`string`},description:`Names the edit menu, such as “Passos do produto”.`},stepperLabel:{required:!0,tsType:{name:`string`},description:`Names the stepper, such as “Etapas do cadastro”.`},actionBarClassName:{required:!1,tsType:{name:`string`},description:`Spacing of the app on the bar, such as clearing a floating button.`}}}})))()}function E({current:e,...t}){let[n,r]=(0,D.useState)(e);return(0,O.jsx)(C,{...t,current:n,onStepChange:r,children:(0,O.jsxs)(u,{children:[`Conteúdo do passo `,n,`.`]})})}var D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{D=t(),l(),T(),O=n(),{fn:k}=__STORYBOOK_MODULE_TEST__,A=[{id:`sell`,label:`O que você vende`},{id:`media`,label:`Fotos, arquivos e o que o cliente recebe`},{id:`price`,label:`Preço`}],j={title:`Organisms/WizardLayout`,component:C,tags:[`autodocs`],args:{steps:A,current:`media`,onStepChange:k(),editing:!1,primary:{onClick:k()},menuLabel:`Passos do produto`,stepperLabel:`Etapas do cadastro`},argTypes:{steps:{control:`object`,description:"`id`, `label` e `hint` de cada passo"},current:{control:`select`,options:A.map(e=>e.id)},editing:{control:`boolean`,description:`Menu com todos os passos abertos`},primary:{control:`object`,description:"`label`, `onClick`, `loading`, `disabled` e `describedBy`"},secondary:{control:`object`},menuLabel:{control:`text`},stepperLabel:{control:`text`},actionBarClassName:{control:`text`},onStepChange:{table:{disable:!0}}},render:e=>(0,O.jsx)(E,{...e})},M={},N={args:{editing:!0}},P={args:{editing:!0,current:`price`}},F={args:{current:`price`,primary:{label:`Publicar produto`,onClick:k()},secondary:{label:`Salvar como rascunho`,onClick:k()}}},I={args:{current:`price`,primary:{label:`Publicar produto`,onClick:k(),disabled:!0}}},L={parameters:{controls:{disable:!0}},render:e=>(0,O.jsxs)(`div`,{className:`flex flex-col gap-10`,children:[(0,O.jsx)(E,{...e}),(0,O.jsx)(E,{...e,editing:!0,menuLabel:`Passos da edição`})]})},R=[`Default`,`Editing`,`EditingLastStep`,`WithSecondary`,`Disabled`,`AllVariants`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    editing: true
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    editing: true,
    current: 'price'
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    current: 'price',
    primary: {
      label: 'Publicar produto',
      onClick: fn()
    },
    secondary: {
      label: 'Salvar como rascunho',
      onClick: fn()
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    current: 'price',
    primary: {
      label: 'Publicar produto',
      onClick: fn(),
      disabled: true
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div className="flex flex-col gap-10">
      <Demo {...args} />
      <Demo {...args} editing menuLabel="Passos da edição" />
    </div>
}`,...L.parameters?.docs?.source}}}})))()}z();export{L as AllVariants,M as Default,I as Disabled,N as Editing,P as EditingLastStep,F as WithSecondary,R as __namedExportsOrder,j as default};