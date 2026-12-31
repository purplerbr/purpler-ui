import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./FormField-OCRu59fy.js";import{n as i,t as a}from"./Textarea-BJbb6_z8.js";var o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),o=t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=`Você pode devolver o produto em até 7 dias corridos depois de receber o pedido, sem precisar explicar o motivo. O produto precisa voltar sem sinais de uso, com a etiqueta e na embalagem original. Para pedir a devolução, fale com a gente pelo e-mail da loja informando o número do pedido. Assim que o produto chegar e for conferido, devolvemos o valor pago, inclusive o frete, pelo mesmo meio de pagamento.`,l=Array.from({length:6},()=>c).join(`

`),u={title:`Atoms/Textarea`,component:a,tags:[`autodocs`],args:{"aria-label":`Política de trocas e devoluções`,placeholder:`Explique como o cliente pode trocar ou devolver um produto.`,rows:6,maxLength:2e4,disabled:!1,onChange:s()},argTypes:{rows:{control:`number`,description:`Altura mínima, em linhas; o campo cresce com o texto`},maxLength:{control:`number`,description:`Limite de caracteres do navegador`},placeholder:{control:`text`},disabled:{control:`boolean`,description:`Desativa o campo e tira do foco`},"aria-invalid":{control:`boolean`,description:"Estado de erro; dentro de um `FormField`, vem da prop `error`"}},decorators:[e=>(0,o.jsx)(`div`,{className:`max-w-md`,children:(0,o.jsx)(e,{})})]},d={},f={args:{defaultValue:l}},p={args:{"aria-invalid":!0,defaultValue:c}},m={args:{disabled:!0,defaultValue:c}},h={render:e=>(0,o.jsx)(r,{label:`Política de privacidade`,description:`Aparece no rodapé da loja. Até 20.000 caracteres.`,error:`Conte como a loja usa os dados dos clientes.`,children:(0,o.jsx)(a,{...e,"aria-label":void 0,placeholder:`Como a loja usa os dados.`})})},g={parameters:{controls:{disable:!0}},render:()=>(0,o.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,o.jsx)(a,{"aria-label":`Política de trocas`,placeholder:`Como o cliente devolve um produto.`}),(0,o.jsx)(a,{"aria-label":`Política de trocas com 3 linhas`,rows:3,defaultValue:c}),(0,o.jsx)(a,{"aria-label":`Política de trocas longa`,defaultValue:l}),(0,o.jsx)(a,{"aria-label":`Política com erro`,"aria-invalid":!0,defaultValue:c}),(0,o.jsx)(a,{"aria-label":`Política desativada`,disabled:!0,defaultValue:c}),(0,o.jsx)(r,{label:`Política de privacidade`,description:`Aparece no rodapé da loja. Até 20.000 caracteres.`,children:(0,o.jsx)(a,{maxLength:2e4})}),(0,o.jsx)(r,{label:`Política de privacidade com erro`,error:`Conte como a loja usa os dados dos clientes.`,children:(0,o.jsx)(a,{})})]})},_=[`Default`,`LongText`,`Invalid`,`Disabled`,`InFormField`,`AllVariants`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: LONG_POLICY
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-invalid': true,
    defaultValue: POLICY
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: POLICY
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <FormField label="Política de privacidade" description="Aparece no rodapé da loja. Até 20.000 caracteres." error="Conte como a loja usa os dados dos clientes.">
      <Textarea {...args} aria-label={undefined} placeholder="Como a loja usa os dados." />
    </FormField>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-4">
      <Textarea aria-label="Política de trocas" placeholder="Como o cliente devolve um produto." />
      <Textarea aria-label="Política de trocas com 3 linhas" rows={3} defaultValue={POLICY} />
      <Textarea aria-label="Política de trocas longa" defaultValue={LONG_POLICY} />
      <Textarea aria-label="Política com erro" aria-invalid defaultValue={POLICY} />
      <Textarea aria-label="Política desativada" disabled defaultValue={POLICY} />
      <FormField label="Política de privacidade" description="Aparece no rodapé da loja. Até 20.000 caracteres.">
        <Textarea maxLength={20000} />
      </FormField>
      <FormField label="Política de privacidade com erro" error="Conte como a loja usa os dados dos clientes.">
        <Textarea />
      </FormField>
    </div>
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as AllVariants,d as Default,m as Disabled,h as InFormField,p as Invalid,f as LongText,_ as __namedExportsOrder,u as default};