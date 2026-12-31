import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DvvP-0SR.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./QuantityStepper-ID07wiqC.js";function a(e){let[t,n]=(0,o.useState)(e.value);return(0,s.jsx)(i,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange(t)}})}var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{o=t(),r(),s=n(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Molecules/QuantityStepper`,component:i,tags:[`autodocs`],args:{itemName:`Matriz Ursinho com Balões`,value:1,min:1,max:10,disabled:!1,onValueChange:c()},argTypes:{itemName:{control:`text`,description:`Nomeia o grupo e os botões para o leitor de tela`},value:{control:`number`,description:`Quantidade atual; o app guarda e atualiza`},min:{control:`number`,description:`Abaixo dele, o “−” fica indisponível (padrão 1)`},max:{control:`number`,description:`Acima dele, o “+” fica indisponível`},disabled:{control:`boolean`,description:`Desativa os dois botões, como antes da hidratação`}},render:e=>(0,s.jsx)(a,{...e},e.value)},u={},d={args:{value:10}},f={args:{value:2,disabled:!0}},p={parameters:{controls:{disable:!0}},render:()=>(0,s.jsxs)(`div`,{className:`flex flex-col items-start gap-4`,children:[(0,s.jsx)(i,{itemName:`Matriz Ursinho`,value:1,onValueChange:c()}),(0,s.jsx)(i,{itemName:`Matriz Guirlanda`,value:3,max:10,onValueChange:c()}),(0,s.jsx)(i,{itemName:`Monograma Floral`,value:10,max:10,onValueChange:c()}),(0,s.jsx)(i,{itemName:`Casal de Passarinhos`,value:2,onValueChange:c(),disabled:!0})]})},m=[`Default`,`AtMax`,`Disabled`,`AllVariants`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    value: 10
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    value: 2,
    disabled: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col items-start gap-4">
      <QuantityStepper itemName="Matriz Ursinho" value={1} onValueChange={fn()} />
      <QuantityStepper itemName="Matriz Guirlanda" value={3} max={10} onValueChange={fn()} />
      <QuantityStepper itemName="Monograma Floral" value={10} max={10} onValueChange={fn()} />
      <QuantityStepper itemName="Casal de Passarinhos" value={2} onValueChange={fn()} disabled />
    </div>
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as AllVariants,d as AtMax,u as Default,f as Disabled,m as __namedExportsOrder,l as default};