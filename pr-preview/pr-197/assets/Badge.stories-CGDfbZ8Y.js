import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./lock-Cn5W1RJ3.js";import{n as i,t as a}from"./sparkles-D17mksxl.js";import{n as o,t as s}from"./Badge-xxtB10Hi.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),o(),c=t(),l=[`primary`,`secondary`,`accent`,`outline`,`success`,`warning`,`info`,`destructive`],u={primary:`Mais popular`,secondary:`Novo`,accent:`Oferta`,outline:`Rascunho`,success:`Pago`,warning:`Aguardando pagamento`,info:`Em separação`,destructive:`Cancelado`},d={title:`Atoms/Badge`,component:s,tags:[`autodocs`],args:{children:`Mais popular`,variant:`primary`},argTypes:{variant:{control:`select`,options:l,description:`Cor do selo`},children:{control:`text`,description:`Texto curto, em até três palavras`}},parameters:{docs:{description:{component:`Selo estático para destacar um item: o plano mais escolhido, um rascunho, o status de um pedido. Não é clicável. O texto diz o que o selo significa, sem depender da cor. Escreva com inicial maiúscula (“Rascunho”), não em caixa alta: alguns leitores de tela soletram palavras curtas em maiúsculas.`}}}},f={},p={args:{variant:`outline`,children:`Rascunho`}},m={args:{variant:`accent`,children:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{"aria-hidden":`true`}),`Mais popular`]})}},h={args:{variant:`warning`,children:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{"aria-hidden":`true`}),`Plano Profissional`]})}},g={parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(`div`,{className:`flex flex-wrap items-center gap-3`,children:l.map(e=>(0,c.jsx)(s,{variant:e,children:u[e]},e))})},_=[`Default`,`Draft`,`WithIcon`,`Locked`,`AllVariants`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    children: 'Rascunho'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'accent',
    children: <>
        <Sparkles aria-hidden="true" />
        Mais popular
      </>
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'warning',
    children: <>
        <Lock aria-hidden="true" />
        Plano Profissional
      </>
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-center gap-3">
      {VARIANTS.map(variant => <Badge key={variant} variant={variant}>
          {EXAMPLES[variant]}
        </Badge>)}
    </div>
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as AllVariants,f as Default,p as Draft,h as Locked,m as WithIcon,_ as __namedExportsOrder,d as default};