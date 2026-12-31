import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DvvP-0SR.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./ColorField-liiry4dD.js";function a({value:e,onChange:t,...n}){let[r,a]=(0,o.useState)(e);return(0,s.jsx)(`div`,{className:`max-w-sm`,children:(0,s.jsx)(i,{...n,value:r,onChange:e=>{a(e),t(e)}})})}var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{o=t(),r(),s=n(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Molecules/ColorField`,component:i,tags:[`autodocs`],args:{label:`Botões e links`,description:`Botões, preços e links`,value:`#9a605c`,onChange:c()},argTypes:{value:{control:`color`,description:"Cor em uso (`#rrggbb`)"},warning:{control:`text`,description:`Aviso de leitura; não bloqueia`},disabled:{control:`boolean`}},render:e=>(0,s.jsx)(a,{...e},e.value)},u={},d={args:{value:`#f2c94c`,onReset:c(),warning:`Pode ficar difícil de ler: preços e links se misturam com o fundo. Você pode salvar assim mesmo.`}},f={args:{disabled:!0}},p={parameters:{controls:{disable:!0}},render:()=>(0,s.jsxs)(`div`,{className:`grid max-w-sm gap-4`,children:[(0,s.jsx)(i,{label:`Do tema`,value:`#9a605c`,onChange:c()}),(0,s.jsx)(i,{label:`Escolhida`,value:`#f2c94c`,onChange:c(),onReset:c()}),(0,s.jsx)(i,{label:`Com aviso`,value:`#ffffff`,onChange:c(),warning:`Difícil de ler.`}),(0,s.jsx)(i,{label:`Desativada`,value:`#9a605c`,onChange:c(),disabled:!0})]})},m=[`Default`,`OwnColorWithWarning`,`Disabled`,`AllVariants`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    value: '#f2c94c',
    onReset: fn(),
    warning: 'Pode ficar difícil de ler: preços e links se misturam com o fundo. Você pode salvar assim mesmo.'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid max-w-sm gap-4">
      <ColorField label="Do tema" value="#9a605c" onChange={fn()} />
      <ColorField label="Escolhida" value="#f2c94c" onChange={fn()} onReset={fn()} />
      <ColorField label="Com aviso" value="#ffffff" onChange={fn()} warning="Difícil de ler." />
      <ColorField label="Desativada" value="#9a605c" onChange={fn()} disabled />
    </div>
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as AllVariants,u as Default,f as Disabled,d as OwnColorWithWarning,m as __namedExportsOrder,l as default};