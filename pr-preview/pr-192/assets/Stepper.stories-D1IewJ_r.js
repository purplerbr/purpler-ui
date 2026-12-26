import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./Stepper-DTcBRuDS.js";var i,a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i=t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o=[{id:`sell`,label:`O que vender`},{id:`media`,label:`Fotos e arquivos`,hint:`opcional`},{id:`price`,label:`Preço`},{id:`review`,label:`Revisar`}],s={viewport:{options:{m390:{name:`iPhone 390`,styles:{width:`390px`,height:`844px`}}}}},c={title:`Molecules/Stepper`,component:r,tags:[`autodocs`],args:{steps:o,current:`media`,variant:`bar`,label:`Passos`,onSelect:a()},argTypes:{steps:{control:`object`,description:`Passos em ordem: id, label e hint opcional`},current:{control:`text`,description:`id do passo em andamento`},completed:{control:`object`,description:`ids concluídos; padrão, os anteriores ao atual`},variant:{control:`inline-radio`,options:[`bar`,`compact`,`responsive`]},label:{control:`text`,description:`Nome da navegação para o leitor de tela`}}},l={},u={args:{variant:`compact`}},d={args:{variant:`compact`,current:`price`},parameters:s,globals:{viewport:{value:`m390`,isRotated:!1}}},f={parameters:s,globals:{viewport:{value:`m390`,isRotated:!1}}},p={args:{variant:`responsive`}},m={parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-8`,children:[o.map(e=>(0,i.jsx)(r,{steps:o,current:e.id,onSelect:a()},e.id)),(0,i.jsx)(r,{steps:o,current:`review`,completed:[`sell`,`price`]}),(0,i.jsx)(r,{steps:o,current:`price`,variant:`compact`}),(0,i.jsx)(r,{steps:o,current:`price`,variant:`responsive`,label:`Passos da tela`})]})},h=[`Bar`,`Compact`,`CompactMobile`,`BarMobile`,`Responsive`,`AllVariants`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'compact'
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'compact',
    current: 'price'
  },
  parameters: MOBILE,
  globals: {
    viewport: {
      value: 'm390',
      isRotated: false
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: MOBILE,
  globals: {
    viewport: {
      value: 'm390',
      isRotated: false
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'responsive'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-8">
      {STEPS.map(step => <Stepper key={step.id} steps={STEPS} current={step.id} onSelect={fn()} />)}
      <Stepper steps={STEPS} current="review" completed={['sell', 'price']} />
      <Stepper steps={STEPS} current="price" variant="compact" />
      <Stepper steps={STEPS} current="price" variant="responsive" label="Passos da tela" />
    </div>
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as AllVariants,l as Bar,f as BarMobile,u as Compact,d as CompactMobile,p as Responsive,h as __namedExportsOrder,c as default};