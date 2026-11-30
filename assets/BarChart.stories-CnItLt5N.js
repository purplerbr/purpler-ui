import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,n as r,r as i,t as a}from"./dist-Be47NwFh.js";import{a as o,n as s,o as c,s as l,t as u}from"./Card-DcyT_eOx.js";var d,f;function p(){return(p=e((()=>{r(),d=a(`@container relative grid w-full grid-cols-[auto_1fr] gap-x-2 gap-y-1 font-sans text-caption text-muted-foreground tabular-nums`),f=a(`w-full overflow-visible`,{variants:{size:{sm:`h-40`,md:`h-56`,lg:`h-72`}},defaultVariants:{size:`md`}})})))()}function m(e,t){if(e<=0)return[0];let n=e/_,r=10**Math.floor(Math.log10(n)),i=([1,2,5,10].find(e=>e*r>=n)??10)*r,a=t?Math.max(1,i):i,o=Math.ceil(e/a);return Array.from({length:o+1},(e,t)=>Number((t*a).toPrecision(12)))}function h({className:e,caption:t,data:n,formatValue:r=x,labelHeader:a=`Data`,valueHeader:o=`Valor`,size:s,...c}){let l=n.map(e=>Math.max(0,e.value)),u=m(Math.max(0,...l),l.every(Number.isInteger)),p=u.at(-1)||1,h=Math.max(n.length,1),_=Math.ceil(n.length/v);return(0,g.jsxs)(`div`,{"data-slot":`bar-chart`,className:i(d(),e),...c,children:[(0,g.jsx)(`div`,{"data-slot":`bar-chart-y-axis`,"aria-hidden":`true`,className:`flex flex-col-reverse justify-between text-end`,children:u.map(e=>(0,g.jsx)(`div`,{className:`flex h-0 items-center justify-end`,children:r(e)},e))}),(0,g.jsxs)(`svg`,{role:`img`,"aria-label":t,viewBox:`0 0 ${String(h)} 100`,preserveAspectRatio:`none`,className:f({size:s}),children:[u.map(e=>{let t=100-e/p*100;return(0,g.jsx)(`line`,{x1:0,x2:h,y1:t,y2:t,vectorEffect:`non-scaling-stroke`,className:e===0?`stroke-muted-foreground`:`stroke-border`},e)}),n.map((e,t)=>{let n=(l[t]??0)/p*100;return(0,g.jsx)(`rect`,{x:t+y,y:100-n,width:1-2*y,height:n,className:`fill-primary`,children:(0,g.jsx)(`title`,{children:`${e.label}: ${r(e.value)}`})},t)})]}),(0,g.jsx)(`div`,{"data-slot":`bar-chart-x-axis`,"aria-hidden":`true`,className:`col-start-2 flex`,children:n.map((e,t)=>(0,g.jsx)(`div`,{className:`flex min-w-0 flex-1 justify-center whitespace-nowrap`,children:t%_===0&&t+_/2<n.length?(0,g.jsx)(`span`,{className:i(t/_%2==1&&`@max-sm:hidden`),children:e.label}):null},t))}),(0,g.jsxs)(`table`,{className:`sr-only`,children:[(0,g.jsx)(`caption`,{children:t}),(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`th`,{scope:`col`,children:a}),(0,g.jsx)(`th`,{scope:`col`,children:o})]})}),(0,g.jsx)(`tbody`,{children:n.map((e,t)=>(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`th`,{scope:`row`,children:e.label}),(0,g.jsx)(`td`,{children:r(e.value)})]},t))})]})]})}var g,_,v,y,b,x;function S(){return(S=e((()=>{n(),p(),g=t(),_=4,v=6,y=.15,b=new Intl.NumberFormat(`pt-BR`),x=e=>b.format(e),h.__docgenInfo={description:`Simple SVG bar chart for a daily series, with an sr-only table holding the same data.`,methods:[],displayName:`BarChart`,props:{caption:{required:!0,tsType:{name:`string`},description:`Names the chart image and its data table for screen readers.`},data:{required:!0,tsType:{name:`unknown`},description:``},formatValue:{required:!1,tsType:{name:`union`,raw:`((value: number) => string) | undefined`,elements:[{name:`unknown`},{name:`undefined`}]},description:"Formats the y ticks, the bar titles and the table values, such as `formatMoney`.",defaultValue:{value:`(value: number) => NUMBER.format(value)`,computed:!1}},labelHeader:{required:!1,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:`Header of the label column in the accessible table.`,defaultValue:{value:`'Data'`,computed:!1}},valueHeader:{required:!1,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:`Header of the value column in the accessible table.`,defaultValue:{value:`'Valor'`,computed:!1}}}}})))()}function C(e,t){return Array.from({length:e},(n,r)=>({label:T.format(Date.UTC(2026,10,30-(e-1-r))),value:t(r)}))}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{l(),S(),w=t(),T=new Intl.DateTimeFormat(`pt-BR`,{day:`2-digit`,month:`2-digit`,timeZone:`UTC`}),E=e=>e*7%5==0?0:e*13%9,D=C(30,E),O=C(90,e=>Math.round(e*37%23*(1+e/45))),k=C(30,()=>0),A=C(3,e=>[2,0,5][e]??0),j=C(14,e=>e*4321%15e3+999),M=e=>new Intl.NumberFormat(`pt-BR`,{style:`currency`,currency:`BRL`}).format(e/100),N={title:`Organisms/BarChart`,component:h,tags:[`autodocs`],args:{caption:`Pedidos por dia nos últimos 30 dias`,data:D,valueHeader:`Pedidos`},argTypes:{caption:{control:`text`,description:`Nome do gráfico e da tabela para leitores de tela`},data:{control:!1,description:"`{ label, value }[]`, um ponto por dia (até ~92)"},formatValue:{control:!1,description:"Formata eixo, títulos e tabela, como `formatMoney`"},labelHeader:{control:`text`,description:`Cabeçalho da coluna de rótulos na tabela`},valueHeader:{control:`text`,description:`Cabeçalho da coluna de valores na tabela`},size:{control:`select`,options:[`sm`,`md`,`lg`]}},parameters:{docs:{description:{component:`Gráfico de barras simples em SVG, sem biblioteca: largura fluida, poucas marcas no eixo e uma tabela escondida com os mesmos dados para leitores de tela. Os dados e a formatação vêm do app.`}}}},P={},F={args:{caption:`Pedidos por dia nos últimos 90 dias`,data:O}},I={args:{caption:`Pedidos por dia nos últimos 30 dias, sem pedidos`,data:k}},L={args:{caption:`Pedidos nos últimos 3 dias`,data:A}},R={args:{caption:`Vendas por dia nas últimas 2 semanas`,data:j,formatValue:M,valueHeader:`Vendas`}},z={parameters:{controls:{disable:!0}},render:()=>(0,w.jsxs)(`div`,{className:`grid gap-4 md:grid-cols-2`,children:[[[`Pedidos nos últimos 30 dias`,D,`md`],[`Pedidos nos últimos 90 dias`,O,`md`],[`Pedidos nos últimos 3 dias`,A,`sm`],[`Sem pedidos nos últimos 30 dias`,k,`sm`]].map(([e,t,n])=>(0,w.jsxs)(u,{children:[(0,w.jsx)(o,{children:(0,w.jsx)(c,{level:2,children:e})}),(0,w.jsx)(s,{children:(0,w.jsx)(h,{caption:e,data:t,size:n,valueHeader:`Pedidos`})})]},e)),(0,w.jsxs)(u,{children:[(0,w.jsx)(o,{children:(0,w.jsx)(c,{level:2,children:`Vendas nas últimas 2 semanas`})}),(0,w.jsx)(s,{children:(0,w.jsx)(h,{caption:`Vendas nas últimas 2 semanas`,data:j,formatValue:M,size:`lg`,valueHeader:`Vendas`})})]})]})},B=[`Default`,`NinetyDays`,`AllZeros`,`FewPoints`,`Money`,`AllVariants`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Pedidos por dia nos últimos 90 dias',
    data: NINETY_DAYS
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Pedidos por dia nos últimos 30 dias, sem pedidos',
    data: ALL_ZEROS
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Pedidos nos últimos 3 dias',
    data: FEW_POINTS
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Vendas por dia nas últimas 2 semanas',
    data: REVENUE,
    formatValue: money,
    valueHeader: 'Vendas'
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}}})))()}V();export{z as AllVariants,I as AllZeros,P as Default,L as FewPoints,R as Money,F as NinetyDays,B as __namedExportsOrder,N as default};