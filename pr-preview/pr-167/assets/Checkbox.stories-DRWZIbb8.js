import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./Checkbox-B6VQ94lU.js";var i,a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i=t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o=[{label:`Desmarcado`,checked:!1},{label:`Marcado`,checked:!0},{label:`Parcial`,checked:`indeterminate`}],s={title:`Atoms/Checkbox`,component:r,tags:[`autodocs`],args:{label:`Li e aceito os termos de uso`,disabled:!1,onCheckedChange:a()},argTypes:{label:{control:`text`,description:"Texto clicável ligado à caixa pelo `id`"},checked:{control:`select`,options:[!1,!0,`indeterminate`],description:'Estado controlado; `indeterminate` aparece como parcial (`aria-checked="mixed"`)'},defaultChecked:{control:!1},disabled:{control:`boolean`,description:`Desativa a caixa e tira do foco`},asChild:{table:{disable:!0}}}},c={},l={args:{defaultChecked:!0}},u={args:{label:`Selecionar todos os pedidos`,defaultChecked:`indeterminate`}},d={args:{disabled:!0}},f={args:{disabled:!0,defaultChecked:!0}},p={args:{label:void 0,"aria-label":`Selecionar pedido #1001`}},m={parameters:{controls:{disable:!0}},render:()=>(0,i.jsx)(`div`,{className:`grid gap-4 sm:grid-cols-2`,children:[!1,!0].map(e=>(0,i.jsx)(`div`,{className:`flex flex-col gap-3`,children:o.map(({label:t,checked:n})=>(0,i.jsx)(r,{label:e?`${t} (desativado)`:t,defaultChecked:n,disabled:e},t))},String(e)))})},h=[`Default`,`Checked`,`Indeterminate`,`Disabled`,`DisabledChecked`,`WithoutLabel`,`AllVariants`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: true
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Selecionar todos os pedidos',
    defaultChecked: 'indeterminate'
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultChecked: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: undefined,
    'aria-label': 'Selecionar pedido #1001'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4 sm:grid-cols-2">
      {[false, true].map(disabled => <div key={String(disabled)} className="flex flex-col gap-3">
          {STATES.map(({
        label,
        checked
      }) => <Checkbox key={label} label={disabled ? \`\${label} (desativado)\` : label} defaultChecked={checked} disabled={disabled} />)}
        </div>)}
    </div>
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as AllVariants,l as Checked,c as Default,d as Disabled,f as DisabledChecked,u as Indeterminate,p as WithoutLabel,h as __namedExportsOrder,s as default};