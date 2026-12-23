import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./WizardActionBar-uuBJkVkg.js";var i,a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i=t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={viewport:{options:{m390:{name:`iPhone 390`,styles:{width:`390px`,height:`844px`}}}}},s={title:`Molecules/WizardActionBar`,component:r,tags:[`autodocs`],args:{primary:{label:`Continuar`,onClick:a(),loading:!1},onBack:a(),backLabel:`Voltar`,status:`Rascunho salvo agora há pouco`,label:`Ações do passo`},argTypes:{primary:{control:`object`,description:`Ação principal: label, onClick, loading, disabled e describedBy`},secondary:{control:`object`,description:`Ação secundária, como “Salvar rascunho”`},status:{control:`text`,description:`Nota discreta, anunciada quando muda`},backLabel:{control:`text`},label:{control:`text`,description:`Nome do grupo para o leitor de tela`},position:{control:`inline-radio`,options:[`sticky`,`static`]},stackOnMobile:{control:`boolean`,description:`Empilha no celular, principal no topo`},onBack:{table:{disable:!0}}},parameters:{layout:`fullscreen`}},c={},l={args:{primary:{label:`Publicar`,onClick:a(),loading:!0}}},u={args:{primary:{label:`Confirmar`,onClick:a(),disabled:!0}}},d={args:{onBack:void 0}},f={args:{secondary:{label:`Salvar rascunho`,onClick:a()}},parameters:o,globals:{viewport:{value:`m390`,isRotated:!1}}},p={...f,args:{...f.args,position:`static`,stackOnMobile:!0}},m={parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,i.jsx)(r,{primary:{label:`Continuar`,onClick:a()}}),(0,i.jsx)(r,{onBack:a(),status:`Rascunho salvo`,secondary:{label:`Salvar rascunho`,onClick:a()},primary:{label:`Continuar`,onClick:a()}}),(0,i.jsx)(r,{onBack:a(),primary:{label:`Publicar`,onClick:a(),loading:!0}}),(0,i.jsx)(r,{onBack:a(),primary:{label:`Confirmar`,onClick:a(),disabled:!0}}),(0,i.jsx)(r,{position:`static`,stackOnMobile:!0,onBack:a(),secondary:{label:`Salvar rascunho`,onClick:a()},primary:{label:`Continuar`,onClick:a()}})]})},h=[`Default`,`Loading`,`Disabled`,`FirstStep`,`Mobile`,`Stacked`,`AllVariants`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    primary: {
      label: 'Publicar',
      onClick: fn(),
      loading: true
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    primary: {
      label: 'Confirmar',
      onClick: fn(),
      disabled: true
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    onBack: undefined as never
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...Mobile,
  args: {
    ...Mobile.args,
    position: 'static',
    stackOnMobile: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
      <WizardActionBar onBack={fn()} primary={{
      label: 'Confirmar',
      onClick: fn(),
      disabled: true
    }} />
      <WizardActionBar position="static" stackOnMobile onBack={fn()} secondary={{
      label: 'Salvar rascunho',
      onClick: fn()
    }} primary={{
      label: 'Continuar',
      onClick: fn()
    }} />
    </div>
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as AllVariants,c as Default,u as Disabled,d as FirstStep,l as Loading,f as Mobile,p as Stacked,h as __namedExportsOrder,s as default};