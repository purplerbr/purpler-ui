import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./credit-card-rlLw0P6D.js";import{n as i,t as a}from"./qr-code-CUIxK_y8.js";import{i as o,n as s,r as c,t as l}from"./Tooltip-DidJ4Vx4.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o(),u=t(),d={title:`Atoms/Tooltip`,component:l,tags:[`autodocs`],args:{delayDuration:300},argTypes:{delayDuration:{control:`number`,description:`Milissegundos até abrir com o mouse`}},parameters:{docs:{description:{component:"Dica curta ao lado de um ícone ou termo. Abre com o mouse, com o foco do teclado e com um toque; fecha com Esc ou com um novo toque. O gatilho precisa ter nome próprio (texto ou `aria-label`): a dica só o descreve, e não deve ser o único lugar de uma informação essencial."}}}},f={render:e=>(0,u.jsxs)(l,{...e,children:[(0,u.jsx)(c,{"aria-label":`Pix`,children:(0,u.jsx)(a,{"aria-hidden":`true`,className:`size-5`})}),(0,u.jsx)(s,{children:`Confirmado em segundos, a qualquer hora.`})]})},p={render:()=>(0,u.jsx)(`div`,{className:`p-16`,children:(0,u.jsxs)(l,{children:[(0,u.jsx)(c,{"aria-label":`Cartão de crédito`,children:(0,u.jsx)(r,{"aria-hidden":`true`,className:`size-5`})}),(0,u.jsx)(s,{forceMount:!0,children:`Parcelado, se a loja liberar.`})]})})},m=[{label:`Pix`,Icon:a,text:`Confirmado em segundos, a qualquer hora.`},{label:`Cartão de crédito`,Icon:r,text:`Parcelado, se a loja liberar.`}],h={render:()=>(0,u.jsxs)(`div`,{className:`flex items-center gap-6 p-16`,children:[m.map(({label:e,Icon:t,text:n})=>(0,u.jsxs)(l,{children:[(0,u.jsx)(c,{"aria-label":e,children:(0,u.jsx)(t,{"aria-hidden":`true`,className:`size-5`})}),(0,u.jsx)(s,{children:n})]},e)),(0,u.jsxs)(l,{children:[(0,u.jsx)(c,{className:`text-small underline decoration-dotted`,children:`Pagamento no seu site`}),(0,u.jsx)(s,{children:`O comprador paga sem sair da sua loja.`})]})]})},g=[`Default`,`Open`,`AllVariants`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <Tooltip {...args}>
      <TooltipTrigger aria-label="Pix">
        <QrCode aria-hidden="true" className="size-5" />
      </TooltipTrigger>
      <TooltipContent>Confirmado em segundos, a qualquer hora.</TooltipContent>
    </Tooltip>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div className="p-16">
      <Tooltip>
        <TooltipTrigger aria-label="Cartão de crédito">
          <CreditCard aria-hidden="true" className="size-5" />
        </TooltipTrigger>
        <TooltipContent forceMount>Parcelado, se a loja liberar.</TooltipContent>
      </Tooltip>
    </div>
}`,...p.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-6 p-16">
      {HINTS.map(({
      label,
      Icon,
      text
    }) => <Tooltip key={label}>
          <TooltipTrigger aria-label={label}>
            <Icon aria-hidden="true" className="size-5" />
          </TooltipTrigger>
          <TooltipContent>{text}</TooltipContent>
        </Tooltip>)}
      <Tooltip>
        <TooltipTrigger className="text-small underline decoration-dotted">
          Pagamento no seu site
        </TooltipTrigger>
        <TooltipContent>O comprador paga sem sair da sua loja.</TooltipContent>
      </Tooltip>
    </div>
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as AllVariants,f as Default,p as Open,g as __namedExportsOrder,d as default};