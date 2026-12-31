import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./Select-D9iP3H7H.js";import{n as i,t as a}from"./FormField-OCRu59fy.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{i(),n(),o=t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=[{value:`bolos`,label:`Bolos`},{value:`doces`,label:`Doces`},{value:`salgados`,label:`Salgados`},{value:`bebidas`,label:`Bebidas`,disabled:!0}],l={title:`Molecules/Select`,component:r,tags:[`autodocs`],args:{"aria-label":`Categoria`,options:c,placeholder:`Escolha uma categoria`,disabled:!1,onValueChange:s()},argTypes:{options:{control:`object`,description:"Opções `{ value, label, disabled? }`"},placeholder:{control:`text`,description:`Texto enquanto nada foi escolhido`},allLabel:{control:`text`,description:'Primeira opção que significa “sem filtro”; quando escolhida, informa `""`'},value:{control:`text`,description:`Valor controlado`},defaultValue:{control:!1},disabled:{control:`boolean`,description:`Desativa o campo e tira do foco`},asChild:{table:{disable:!0}}},decorators:[e=>(0,o.jsx)(`div`,{className:`max-w-sm`,children:(0,o.jsx)(e,{})})]},u={},d={render:e=>(0,o.jsx)(a,{label:`Categoria`,description:`Onde o produto aparece na loja.`,children:(0,o.jsx)(r,{...e,"aria-label":void 0})})},f={render:e=>(0,o.jsx)(a,{label:`Categoria`,error:`Escolha a categoria do produto.`,children:(0,o.jsx)(r,{...e,"aria-label":void 0})})},p={args:{disabled:!0,defaultValue:`bolos`}},m={args:{"aria-label":`Filtrar por categoria`,allLabel:`Todas as categorias`,defaultValue:``}},h={parameters:{controls:{disable:!0}},render:()=>(0,o.jsxs)(`div`,{className:`grid gap-6`,children:[(0,o.jsx)(a,{label:`Vazio`,children:(0,o.jsx)(r,{options:c,placeholder:`Escolha uma categoria`})}),(0,o.jsx)(a,{label:`Escolhido`,children:(0,o.jsx)(r,{options:c,defaultValue:`doces`})}),(0,o.jsx)(a,{label:`Todas`,description:`Filtro da lista de produtos.`,children:(0,o.jsx)(r,{options:c,allLabel:`Todas as categorias`,defaultValue:``})}),(0,o.jsx)(a,{label:`Com erro`,error:`Escolha a categoria do produto.`,children:(0,o.jsx)(r,{options:c,placeholder:`Escolha uma categoria`})}),(0,o.jsx)(a,{label:`Desativado`,children:(0,o.jsx)(r,{options:c,defaultValue:`bolos`,disabled:!0})})]})},g=[`Default`,`WithFormField`,`WithError`,`Disabled`,`AllOption`,`AllVariants`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <FormField label="Categoria" description="Onde o produto aparece na loja.">
      <Select {...args} aria-label={undefined} />
    </FormField>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <FormField label="Categoria" error="Escolha a categoria do produto.">
      <Select {...args} aria-label={undefined} />
    </FormField>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: 'bolos'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Filtrar por categoria',
    allLabel: 'Todas as categorias',
    defaultValue: ''
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-6">
      <FormField label="Vazio">
        <Select options={CATEGORIES} placeholder="Escolha uma categoria" />
      </FormField>
      <FormField label="Escolhido">
        <Select options={CATEGORIES} defaultValue="doces" />
      </FormField>
      <FormField label="Todas" description="Filtro da lista de produtos.">
        <Select options={CATEGORIES} allLabel="Todas as categorias" defaultValue="" />
      </FormField>
      <FormField label="Com erro" error="Escolha a categoria do produto.">
        <Select options={CATEGORIES} placeholder="Escolha uma categoria" />
      </FormField>
      <FormField label="Desativado">
        <Select options={CATEGORIES} defaultValue="bolos" disabled />
      </FormField>
    </div>
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as AllOption,h as AllVariants,u as Default,p as Disabled,f as WithError,d as WithFormField,g as __namedExportsOrder,l as default};