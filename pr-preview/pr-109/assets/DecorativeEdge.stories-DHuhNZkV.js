import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./DecorativeEdge-CUrgcqIY.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{n(),i=t(),a={title:`Atoms/DecorativeEdge`,component:r,tags:[`autodocs`],args:{variant:`scallop`,className:`text-primary`},argTypes:{variant:{control:`select`,options:[`scallop`,`wave`],description:"`scallop` (meias-luas embaixo de uma faixa) ou `wave` (onda no topo de uma seção)"},className:{control:`text`,description:"A cor vem do texto, ex.: `text-primary`"}},parameters:{docs:{description:{component:"Borda decorativa para emendar faixas e seções da loja, desenhada na cor do texto (use a mesma cor de fundo da faixa, como `text-primary` embaixo de um `bg-primary`). É só enfeite: fica escondida do leitor de tela e não recebe clique."}}},render:e=>(0,i.jsx)(`div`,{children:e.variant===`wave`?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{...e}),(0,i.jsx)(`div`,{className:`bg-primary px-4 py-6 text-primary-foreground`,children:`Rodapé da loja`})]}):(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`div`,{className:`bg-primary px-4 py-3 text-primary-foreground`,children:`Bem-vindo(a)`}),(0,i.jsx)(r,{...e})]})})},o={},s={args:{variant:`wave`}},c={parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`grid gap-8`,children:[(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`div`,{className:`bg-primary px-4 py-3 text-primary-foreground`,children:`Faixa com borda festonada`}),(0,i.jsx)(r,{variant:`scallop`,className:`text-primary`})]}),(0,i.jsx)(`div`,{children:(0,i.jsx)(r,{variant:`scallop`,className:`text-accent`})}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(r,{variant:`wave`,className:`text-secondary`}),(0,i.jsx)(`div`,{className:`bg-secondary px-4 py-6 text-secondary-foreground`,children:`Seção com onda em cima`})]})]})},l=[`Default`,`Wave`,`AllVariants`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'wave'
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-8">
      <div>
        <div className="bg-primary px-4 py-3 text-primary-foreground">
          Faixa com borda festonada
        </div>
        <DecorativeEdge variant="scallop" className="text-primary" />
      </div>
      <div>
        <DecorativeEdge variant="scallop" className="text-accent" />
      </div>
      <div>
        <DecorativeEdge variant="wave" className="text-secondary" />
        <div className="bg-secondary px-4 py-6 text-secondary-foreground">
          Seção com onda em cima
        </div>
      </div>
    </div>
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as AllVariants,o as Default,s as Wave,l as __namedExportsOrder,a as default};