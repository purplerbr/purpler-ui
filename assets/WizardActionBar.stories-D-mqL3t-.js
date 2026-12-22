import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,n as r,r as i,t as a}from"./dist-B_AVbWwA.js";import{n as o,t as s}from"./Button-BLjfvPa1.js";var c,l,u;function d(){return(d=e((()=>{r(),c=a([`flex flex-wrap items-center justify-between gap-3`,`border-t border-border bg-card px-4 py-3 font-sans md:px-8 md:py-3.5`],{variants:{position:{sticky:[`sticky bottom-0 z-40`,`max-md:fixed max-md:inset-x-0 max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))]`],static:``},stackOnMobile:{true:`max-md:flex-col-reverse max-md:items-stretch`,false:``}},defaultVariants:{position:`sticky`,stackOnMobile:!1}}),l=a(`text-small text-muted-foreground max-md:w-full`,{variants:{stackOnMobile:{true:`max-md:order-last`,false:`max-md:order-first`}},defaultVariants:{stackOnMobile:!1}}),u=a(`flex items-center gap-3`,{variants:{stackOnMobile:{true:`max-md:ml-0 max-md:flex-col-reverse max-md:items-stretch max-md:[&>button]:whitespace-nowrap`,false:`max-md:flex-1 max-md:[&>button]:flex-1`}},defaultVariants:{stackOnMobile:!1}})})))()}function f({className:e,onBack:t,backLabel:n=`Voltar`,primary:r,secondary:a,status:o,label:d=`Ações do passo`,position:f,stackOnMobile:m,...h}){return(0,p.jsxs)(`div`,{role:`group`,"aria-label":d,"data-slot":`wizard-action-bar`,className:i(c({position:f,stackOnMobile:m}),e),...h,children:[t?(0,p.jsx)(s,{size:`lg`,variant:`ghost`,onClick:t,className:`max-md:flex-none`,children:n}):null,o?(0,p.jsx)(`p`,{role:`status`,className:l({stackOnMobile:m}),children:o}):null,(0,p.jsxs)(`div`,{className:i(`ml-auto`,u({stackOnMobile:m})),children:[a?(0,p.jsx)(s,{size:`lg`,variant:`outline`,onClick:a.onClick,children:a.label}):null,(0,p.jsx)(s,{size:`lg`,loading:r.loading??!1,onClick:r.onClick,children:r.label})]})]})}var p;function m(){return(m=e((()=>{o(),n(),d(),p=t(),f.__docgenInfo={description:`Back, secondary and primary actions of a wizard step; the labels come from the app.`,methods:[],displayName:`WizardActionBar`,props:{onBack:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},backLabel:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Voltar'`,computed:!1}},primary:{required:!0,tsType:{name:`intersection`,raw:`WizardActionBarAction & { loading?: boolean }`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; onClick: () => void }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`onClick`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},{name:`signature`,type:`object`,raw:`{ loading?: boolean }`,signature:{properties:[{key:`loading`,value:{name:`boolean`,required:!1}}]}}]},description:``},secondary:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ label: string; onClick: () => void }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`onClick`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},description:``},status:{required:!1,tsType:{name:`ReactNode`},description:`A quiet note, such as “Rascunho salvo”; it is announced when it changes.`},label:{required:!1,tsType:{name:`string`},description:`Names the group for screen readers.`,defaultValue:{value:`'Ações do passo'`,computed:!1}}}}})))()}var h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{m(),h=t(),{fn:g}=__STORYBOOK_MODULE_TEST__,_={viewport:{options:{m390:{name:`iPhone 390`,styles:{width:`390px`,height:`844px`}}}}},v={title:`Molecules/WizardActionBar`,component:f,tags:[`autodocs`],args:{primary:{label:`Continuar`,onClick:g(),loading:!1},onBack:g(),backLabel:`Voltar`,status:`Rascunho salvo agora há pouco`,label:`Ações do passo`},argTypes:{primary:{control:`object`,description:`Ação principal: label, onClick e loading`},secondary:{control:`object`,description:`Ação secundária, como “Salvar rascunho”`},status:{control:`text`,description:`Nota discreta, anunciada quando muda`},backLabel:{control:`text`},label:{control:`text`,description:`Nome do grupo para o leitor de tela`},position:{control:`inline-radio`,options:[`sticky`,`static`]},stackOnMobile:{control:`boolean`,description:`Empilha no celular, principal no topo`},onBack:{table:{disable:!0}}},parameters:{layout:`fullscreen`}},y={},b={args:{primary:{label:`Publicar`,onClick:g(),loading:!0}}},x={args:{onBack:void 0}},S={args:{secondary:{label:`Salvar rascunho`,onClick:g()}},parameters:_,globals:{viewport:{value:`m390`,isRotated:!1}}},C={...S,args:{...S.args,position:`static`,stackOnMobile:!0}},w={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,h.jsx)(f,{primary:{label:`Continuar`,onClick:g()}}),(0,h.jsx)(f,{onBack:g(),status:`Rascunho salvo`,secondary:{label:`Salvar rascunho`,onClick:g()},primary:{label:`Continuar`,onClick:g()}}),(0,h.jsx)(f,{onBack:g(),primary:{label:`Publicar`,onClick:g(),loading:!0}}),(0,h.jsx)(f,{position:`static`,stackOnMobile:!0,onBack:g(),secondary:{label:`Salvar rascunho`,onClick:g()},primary:{label:`Continuar`,onClick:g()}})]})},T=[`Default`,`Loading`,`FirstStep`,`Mobile`,`Stacked`,`AllVariants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    primary: {
      label: 'Publicar',
      onClick: fn(),
      loading: true
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    onBack: undefined as never
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    secondary: {
      label: 'Salvar rascunho',
      onClick: fn()
    }
  },
  parameters: MOBILE,
  globals: {
    viewport: {
      value: 'm390',
      isRotated: false
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...Mobile,
  args: {
    ...Mobile.args,
    position: 'static',
    stackOnMobile: true
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-6">
      <WizardActionBar primary={{
      label: 'Continuar',
      onClick: fn()
    }} />
      <WizardActionBar onBack={fn()} status="Rascunho salvo" secondary={{
      label: 'Salvar rascunho',
      onClick: fn()
    }} primary={{
      label: 'Continuar',
      onClick: fn()
    }} />
      <WizardActionBar onBack={fn()} primary={{
      label: 'Publicar',
      onClick: fn(),
      loading: true
    }} />
      <WizardActionBar position="static" stackOnMobile onBack={fn()} secondary={{
      label: 'Salvar rascunho',
      onClick: fn()
    }} primary={{
      label: 'Continuar',
      onClick: fn()
    }} />
    </div>
}`,...w.parameters?.docs?.source}}}})))()}E();export{w as AllVariants,y as Default,x as FirstStep,b as Loading,S as Mobile,C as Stacked,T as __namedExportsOrder,v as default};