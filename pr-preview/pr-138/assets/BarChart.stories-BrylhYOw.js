import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,n as r,o as i,s as a,t as o}from"./Card-DjWC35Jf.js";import{n as s,t as c}from"./BarChart-DBpgcfgN.js";function l(e,t){return Array.from({length:e},(n,r)=>({label:d.format(Date.UTC(2026,10,30-(e-1-r))),value:t(r)}))}var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{a(),s(),u=t(),d=new Intl.DateTimeFormat(`pt-BR`,{day:`2-digit`,month:`2-digit`,timeZone:`UTC`}),f=e=>e*7%5==0?0:e*13%9,p=l(30,f),m=l(90,e=>Math.round(e*37%23*(1+e/45))),h=l(30,()=>0),g=l(3,e=>[2,0,5][e]??0),_=l(14,e=>e*4321%15e3+999),v=e=>new Intl.NumberFormat(`pt-BR`,{style:`currency`,currency:`BRL`}).format(e/100),y={title:`Organisms/BarChart`,component:c,tags:[`autodocs`],args:{caption:`Pedidos por dia nos últimos 30 dias`,data:p,valueHeader:`Pedidos`},argTypes:{caption:{control:`text`,description:`Nome do gráfico e da tabela para leitores de tela`},data:{control:!1,description:"`{ label, value }[]`, um ponto por dia (até ~92)"},formatValue:{control:!1,description:"Formata eixo, títulos e tabela, como `formatMoney`"},labelHeader:{control:`text`,description:`Cabeçalho da coluna de rótulos na tabela`},valueHeader:{control:`text`,description:`Cabeçalho da coluna de valores na tabela`},size:{control:`select`,options:[`sm`,`md`,`lg`]}},parameters:{docs:{description:{component:`Gráfico de barras simples em SVG, sem biblioteca: largura fluida, poucas marcas no eixo e uma tabela escondida com os mesmos dados para leitores de tela. Os dados e a formatação vêm do app.`}}}},b={},x={args:{caption:`Pedidos por dia nos últimos 90 dias`,data:m}},S={args:{caption:`Pedidos por dia nos últimos 30 dias, sem pedidos`,data:h}},C={args:{caption:`Pedidos nos últimos 3 dias`,data:g}},w={args:{caption:`Vendas por dia nas últimas 2 semanas`,data:_,formatValue:v,valueHeader:`Vendas`}},T={parameters:{controls:{disable:!0}},render:()=>(0,u.jsxs)(`div`,{className:`grid gap-4 md:grid-cols-2`,children:[[[`Pedidos nos últimos 30 dias`,p,`md`],[`Pedidos nos últimos 90 dias`,m,`md`],[`Pedidos nos últimos 3 dias`,g,`sm`],[`Sem pedidos nos últimos 30 dias`,h,`sm`]].map(([e,t,a])=>(0,u.jsxs)(o,{children:[(0,u.jsx)(n,{children:(0,u.jsx)(i,{level:2,children:e})}),(0,u.jsx)(r,{children:(0,u.jsx)(c,{caption:e,data:t,size:a,valueHeader:`Pedidos`})})]},e)),(0,u.jsxs)(o,{children:[(0,u.jsx)(n,{children:(0,u.jsx)(i,{level:2,children:`Vendas nas últimas 2 semanas`})}),(0,u.jsx)(r,{children:(0,u.jsx)(c,{caption:`Vendas nas últimas 2 semanas`,data:_,formatValue:v,size:`lg`,valueHeader:`Vendas`})})]})]})},E=[`Default`,`NinetyDays`,`AllZeros`,`FewPoints`,`Money`,`AllVariants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Pedidos por dia nos últimos 90 dias',
    data: NINETY_DAYS
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Pedidos por dia nos últimos 30 dias, sem pedidos',
    data: ALL_ZEROS
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Pedidos nos últimos 3 dias',
    data: FEW_POINTS
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Vendas por dia nas últimas 2 semanas',
    data: REVENUE,
    formatValue: money,
    valueHeader: 'Vendas'
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4 md:grid-cols-2">
      {([['Pedidos nos últimos 30 dias', THIRTY_DAYS, 'md'], ['Pedidos nos últimos 90 dias', NINETY_DAYS, 'md'], ['Pedidos nos últimos 3 dias', FEW_POINTS, 'sm'], ['Sem pedidos nos últimos 30 dias', ALL_ZEROS, 'sm']] as const).map(([title, data, size]) => <Card key={title}>
          <CardHeader>
            <CardTitle level={2}>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart caption={title} data={data} size={size} valueHeader="Pedidos" />
          </CardContent>
        </Card>)}
      <Card>
        <CardHeader>
          <CardTitle level={2}>Vendas nas últimas 2 semanas</CardTitle>
        </CardHeader>
        <CardContent>
          <BarChart caption="Vendas nas últimas 2 semanas" data={REVENUE} formatValue={money} size="lg" valueHeader="Vendas" />
        </CardContent>
      </Card>
    </div>
}`,...T.parameters?.docs?.source}}}})))()}D();export{T as AllVariants,S as AllZeros,b as Default,C as FewPoints,w as Money,x as NinetyDays,E as __namedExportsOrder,y as default};