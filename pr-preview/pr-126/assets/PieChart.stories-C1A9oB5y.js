import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,n as r,r as i,t as a}from"./dist-B_AVbWwA.js";import{a as o,n as s,o as c,s as l,t as u}from"./Card-DjWC35Jf.js";var d,f;function p(){return(p=e((()=>{r(),d=a(`@container relative flex w-full flex-col items-center gap-4 font-sans text-caption text-foreground tabular-nums @sm:flex-row`),f=a(`shrink-0 -rotate-90`,{variants:{size:{sm:`size-32`,md:`size-44`,lg:`size-56`}},defaultVariants:{size:`md`}})})))()}function m({className:e,caption:t,data:n,formatValue:r=b,labelHeader:a=`Item`,valueHeader:o=`Valor`,size:s,...c}){let l=n.map(e=>Math.max(0,e.value)),u=l.reduce((e,t)=>e+t,0),p=l.map(e=>u>0?e/u:0),m=p.map((e,t)=>p.slice(0,t).reduce((e,t)=>e+t,0));return(0,h.jsxs)(`div`,{"data-slot":`pie-chart`,className:i(d(),e),...c,children:[(0,h.jsxs)(`svg`,{role:`img`,"aria-label":t,viewBox:`0 0 100 100`,className:f({size:s}),children:[(0,h.jsx)(`circle`,{cx:50,cy:50,r:_,fill:`none`,strokeWidth:20,className:`stroke-muted`}),n.map((e,t)=>{let n=p[t]??0;return n>0?(0,h.jsx)(`circle`,{cx:50,cy:50,r:_,fill:`none`,strokeWidth:20,pathLength:100,strokeDasharray:`${String(n*100)} ${String(100-n*100)}`,strokeDashoffset:-(m[t]??0)*100,className:g[t%g.length]?.stroke,children:(0,h.jsx)(`title`,{children:`${e.label}: ${r(e.value)}`})},t):null})]}),(0,h.jsx)(`ul`,{"data-slot":`pie-chart-legend`,"aria-hidden":`true`,className:`grid min-w-0 flex-1 gap-2`,children:n.map((e,t)=>(0,h.jsxs)(`li`,{className:`flex items-center gap-2`,children:[(0,h.jsx)(`span`,{className:i(`size-3 shrink-0 rounded-sm`,g[t%g.length]?.swatch)}),(0,h.jsx)(`span`,{className:`min-w-0 flex-1 truncate`,children:e.label}),(0,h.jsx)(`span`,{className:`text-muted-foreground`,children:r(e.value)}),(0,h.jsx)(`span`,{className:`w-14 text-end text-muted-foreground`,children:y.format(p[t]??0)})]},t))}),(0,h.jsx)(`div`,{className:`sr-only`,children:(0,h.jsxs)(`table`,{children:[(0,h.jsx)(`caption`,{children:t}),(0,h.jsx)(`thead`,{children:(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`th`,{scope:`col`,children:a}),(0,h.jsx)(`th`,{scope:`col`,children:o})]})}),(0,h.jsx)(`tbody`,{children:n.map((e,t)=>(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`th`,{scope:`row`,children:e.label}),(0,h.jsx)(`td`,{children:r(e.value)})]},t))})]})})]})}var h,g,_,v,y,b;function x(){return(x=e((()=>{n(),p(),h=t(),g=[{stroke:`stroke-primary`,swatch:`bg-primary`},{stroke:`stroke-chart-2`,swatch:`bg-chart-2`},{stroke:`stroke-chart-3`,swatch:`bg-chart-3`},{stroke:`stroke-chart-4`,swatch:`bg-chart-4`},{stroke:`stroke-chart-5`,swatch:`bg-chart-5`}],_=40,v=new Intl.NumberFormat(`pt-BR`),y=new Intl.NumberFormat(`pt-BR`,{style:`percent`,maximumFractionDigits:1}),b=e=>v.format(e),m.__docgenInfo={description:`Donut chart in SVG with a legend and an sr-only table holding the same data.`,methods:[],displayName:`PieChart`,props:{caption:{required:!0,tsType:{name:`string`},description:`Names the chart image and its data table for screen readers.`},data:{required:!0,tsType:{name:`unknown`},description:``},formatValue:{required:!1,tsType:{name:`union`,raw:`((value: number) => string) | undefined`,elements:[{name:`unknown`},{name:`undefined`}]},description:"Formats the slice titles, the legend and the table values, such as `formatMoney`.",defaultValue:{value:`(value: number) => NUMBER.format(value)`,computed:!1}},labelHeader:{required:!1,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:`Header of the label column in the accessible table.`,defaultValue:{value:`'Item'`,computed:!1}},valueHeader:{required:!1,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:`Header of the value column in the accessible table.`,defaultValue:{value:`'Valor'`,computed:!1}}}}})))()}var S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{l(),x(),S=t(),C=[{label:`Pix`,value:5400},{label:`Cartão de crédito`,value:3100},{label:`Boleto`,value:900},{label:`Outros`,value:250}],w=[{label:`Pix`,value:12}],T=C.map(e=>({...e,value:0})),E=C.map(e=>({...e,value:e.value*100})),D=e=>new Intl.NumberFormat(`pt-BR`,{style:`currency`,currency:`BRL`}).format(e/100),O={title:`Organisms/PieChart`,component:m,tags:[`autodocs`],args:{caption:`Pedidos por forma de pagamento`,data:C,valueHeader:`Pedidos`},argTypes:{caption:{control:`text`,description:`Nome do gráfico e da tabela para leitores de tela`},data:{control:!1,description:"`{ label, value }[]`, até 5 fatias com cor própria"},formatValue:{control:!1,description:"Formata títulos, legenda e tabela, como `formatMoney`"},labelHeader:{control:`text`,description:`Cabeçalho da coluna de rótulos na tabela`},valueHeader:{control:`text`,description:`Cabeçalho da coluna de valores na tabela`},size:{control:`select`,options:[`sm`,`md`,`lg`]}},parameters:{docs:{description:{component:`Gráfico de rosca em SVG, sem biblioteca, com legenda (cor, rótulo, valor e %) e uma tabela escondida com os mesmos dados para leitores de tela. Os dados e a formatação vêm do app.`}}}},k={},A={args:{caption:`Pedidos só por Pix`,data:w}},j={args:{caption:`Pedidos por forma de pagamento, sem pedidos`,data:T}},M={args:{caption:`Vendas por forma de pagamento`,data:E,formatValue:D,valueHeader:`Vendas`}},N={parameters:{controls:{disable:!0}},render:()=>(0,S.jsxs)(`div`,{className:`grid gap-4 md:grid-cols-2`,children:[[[`Pedidos por forma de pagamento`,C,`md`],[`Pedidos só por Pix`,w,`sm`],[`Sem pedidos`,T,`sm`]].map(([e,t,n])=>(0,S.jsxs)(u,{children:[(0,S.jsx)(o,{children:(0,S.jsx)(c,{level:2,children:e})}),(0,S.jsx)(s,{children:(0,S.jsx)(m,{caption:e,data:t,size:n,valueHeader:`Pedidos`})})]},e)),(0,S.jsxs)(u,{children:[(0,S.jsx)(o,{children:(0,S.jsx)(c,{level:2,children:`Vendas por forma de pagamento`})}),(0,S.jsx)(s,{children:(0,S.jsx)(m,{caption:`Vendas por forma de pagamento`,data:E,formatValue:D,size:`lg`,valueHeader:`Vendas`})})]})]})},P=[`Default`,`SingleSlice`,`AllZeros`,`Money`,`AllVariants`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Pedidos só por Pix',
    data: SINGLE
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Pedidos por forma de pagamento, sem pedidos',
    data: ALL_ZEROS
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Vendas por forma de pagamento',
    data: REVENUE,
    formatValue: money,
    valueHeader: 'Vendas'
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4 md:grid-cols-2">
      {([['Pedidos por forma de pagamento', SALES, 'md'], ['Pedidos só por Pix', SINGLE, 'sm'], ['Sem pedidos', ALL_ZEROS, 'sm']] as const).map(([title, data, size]) => <Card key={title}>
          <CardHeader>
            <CardTitle level={2}>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <PieChart caption={title} data={data} size={size} valueHeader="Pedidos" />
          </CardContent>
        </Card>)}
      <Card>
        <CardHeader>
          <CardTitle level={2}>Vendas por forma de pagamento</CardTitle>
        </CardHeader>
        <CardContent>
          <PieChart caption="Vendas por forma de pagamento" data={REVENUE} formatValue={money} size="lg" valueHeader="Vendas" />
        </CardContent>
      </Card>
    </div>
}`,...N.parameters?.docs?.source}}}})))()}F();export{N as AllVariants,j as AllZeros,k as Default,M as Money,A as SingleSlice,P as __namedExportsOrder,O as default};