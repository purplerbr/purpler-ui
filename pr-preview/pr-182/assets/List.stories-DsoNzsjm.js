import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./package-open-Bfjc1GSV.js";import{n as i,t as a}from"./Button-BLjfvPa1.js";import{n as o,t as s}from"./EmptyState-dllRoTPb.js";import{n as c,r as l,t as u}from"./List-CWkBMGcc.js";var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),o(),l(),d=t(),f=[`disc`,`decimal`,`none`,`check`,`plus`,`minus`],p=[`Cadastre o primeiro produto, com foto e preço.`,`Conecte o seu meio de pagamento.`,`Divulgue o endereço da loja para os seus clientes.`],m={title:`Atoms/List`,component:u,tags:[`autodocs`],args:{marker:`disc`,children:p.map(e=>(0,d.jsx)(c,{children:e},e))},argTypes:{marker:{control:`select`,options:f,description:"`disc` mostra o marcador; `decimal` numera (`ol`); `none` tira o marcador e o recuo; `check`, `plus` e `minus` usam ícone decorativo (o título da lista diz o sentido)"},children:{control:!1,description:"Um `ListItem` por item"}},parameters:{docs:{description:{component:"Lista de itens com marcador e recuo da marca. O texto fica alinhado ao início mesmo dentro de um bloco centralizado, como o `EmptyState`, sem classe no app. A lista continua sendo lida como lista pelo leitor de tela, também sem marcador."}}}},h={},g={args:{marker:`decimal`}},_={args:{marker:`none`}},v={args:{marker:`check`}},y={parameters:{controls:{disable:!0}},render:e=>(0,d.jsx)(s,{icon:(0,d.jsx)(r,{}),title:`Sua vitrine ainda está vazia`,description:`Três passos para receber o primeiro pedido:`,action:(0,d.jsx)(a,{children:`Cadastrar meu primeiro produto`}),children:(0,d.jsx)(u,{...e})})},b={parameters:{controls:{disable:!0}},render:()=>(0,d.jsx)(`div`,{className:`grid gap-8`,children:f.map(e=>(0,d.jsx)(u,{marker:e,children:p.map(e=>(0,d.jsx)(c,{children:e},e))},e))})},x=[`Default`,`Numbered`,`WithoutMarker`,`Checks`,`InsideEmptyState`,`AllVariants`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    marker: 'decimal'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    marker: 'none'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    marker: 'check'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <EmptyState icon={<PackageOpen />} title="Sua vitrine ainda está vazia" description="Três passos para receber o primeiro pedido:" action={<Button>Cadastrar meu primeiro produto</Button>}>
      <List {...args} />
    </EmptyState>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-8">
      {MARKERS.map(marker => <List key={marker} marker={marker}>
          {STEPS.map(step => <ListItem key={step}>{step}</ListItem>)}
        </List>)}
    </div>
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as AllVariants,v as Checks,h as Default,y as InsideEmptyState,g as Numbered,_ as WithoutMarker,x as __namedExportsOrder,m as default};