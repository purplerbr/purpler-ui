import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./Logo-DniCc4QV.js";var i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i=t(),a=[`sm`,`md`,`lg`],o={title:`Atoms/Logo`,component:r,tags:[`autodocs`],args:{size:`md`,tone:`brand`},argTypes:{size:{control:`select`,options:a,description:`Altura do logo (24, 32 ou 40 px)`},tone:{control:`select`,options:[`brand`,`credit`],description:"Cores do logo. `credit` mantém o logo claro também no modo escuro, para a faixa branca do “Feito com Purpler”"},symbol:{control:`boolean`,description:`Só o símbolo, sem o nome`},"aria-label":{control:`text`,description:`Nome lido pelo leitor de tela. O padrão é “Purpler”; dentro de um link para a home, o link já leva esse nome`}},parameters:{docs:{description:{component:"Logo da Purpler (símbolo + nome) nas superfícies da marca: site, painel e login. Usa os tokens `brand-mark` e `brand-wordmark`, que o tema da loja não altera. Não use na loja, que mostra o logo do lojista."}}}},s={},c={args:{size:`sm`}},l={args:{size:`lg`}},u={args:{symbol:!0}},d={args:{tone:`credit`},decorators:[e=>(0,i.jsx)(`div`,{className:`bg-credit-surface p-4`,children:(0,i.jsx)(e,{})})]},f={parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-wrap items-end gap-8`,children:[a.map(e=>(0,i.jsx)(r,{size:e},e)),(0,i.jsx)(r,{symbol:!0}),(0,i.jsx)(`div`,{className:`bg-credit-surface p-4`,children:(0,i.jsx)(r,{tone:`credit`})})]})},p=[`Default`,`Small`,`Large`,`SymbolOnly`,`Credit`,`AllVariants`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg'
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    symbol: true
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'credit'
  },
  decorators: [Story => <div className="bg-credit-surface p-4">
        <Story />
      </div>]
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-end gap-8">
      {SIZES.map(size => <Logo key={size} size={size} />)}
      <Logo symbol />
      <div className="bg-credit-surface p-4">
        <Logo tone="credit" />
      </div>
    </div>
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as AllVariants,d as Credit,s as Default,l as Large,c as Small,u as SymbolOnly,p as __namedExportsOrder,o as default};