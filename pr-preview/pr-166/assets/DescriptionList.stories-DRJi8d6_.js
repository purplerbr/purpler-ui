import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,n as r,r as i,t as a}from"./dist-B_AVbWwA.js";var o,s,c;function l(){return(l=e((()=>{r(),o=a(`font-sans text-foreground`,{variants:{layout:{columns:`grid gap-4 text-small sm:grid-cols-[auto_1fr] sm:gap-x-6 sm:gap-y-2`,rows:`flex w-full flex-col text-body`}},defaultVariants:{layout:`columns`}}),s=a(``,{variants:{layout:{columns:`sm:contents`,rows:`flex justify-between gap-4 border-b border-border py-2 last:border-b-0`}},defaultVariants:{layout:`columns`}}),c=a(`wrap-anywhere`,{variants:{layout:{columns:``,rows:`text-right font-medium`}},defaultVariants:{layout:`columns`}})})))()}function u({className:e,items:t,layout:n,...r}){return(0,d.jsx)(`dl`,{"data-slot":`description-list`,className:i(o({layout:n}),e),...r,children:t.map(({label:e,value:t})=>(0,d.jsxs)(`div`,{className:s({layout:n}),children:[(0,d.jsx)(`dt`,{className:`text-muted-foreground`,children:e}),(0,d.jsx)(`dd`,{className:c({layout:n}),children:t})]},e))})}var d;function f(){return(f=e((()=>{n(),l(),d=t(),u.__docgenInfo={description:`Read-only pairs of name and value.`,methods:[],displayName:`DescriptionList`,props:{items:{required:!0,tsType:{name:`unknown`},description:``}}}})))()}var p,m,h,g,_,v,y;function b(){return(b=e((()=>{f(),p=t(),m=[{label:`Modo`,value:`Por distância (km)`},{label:`0 a 3 km`,value:`R$ 8,00 · de 1 a 2 dias`},{label:`3 a 10 km`,value:`R$ 15,00 · de 2 a 3 dias`}],h={title:`Atoms/DescriptionList`,component:u,tags:[`autodocs`],args:{layout:`columns`,items:m},argTypes:{layout:{control:`inline-radio`,options:[`columns`,`rows`],description:"`columns` alinha nomes e valores; `rows` separa cada par com uma linha"},items:{control:`object`,description:"Pares `label` e `value`; o nome não se repete"}}},g={},_={args:{layout:`rows`}},v={parameters:{controls:{disable:!0}},render:()=>(0,p.jsxs)(`div`,{className:`flex max-w-md flex-col gap-8`,children:[(0,p.jsx)(u,{items:m}),(0,p.jsx)(u,{layout:`rows`,items:m})]})},y=[`Default`,`Rows`,`AllVariants`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'rows'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex max-w-md flex-col gap-8">
      <DescriptionList items={ITEMS} />
      <DescriptionList layout="rows" items={ITEMS} />
    </div>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as AllVariants,g as Default,_ as Rows,y as __namedExportsOrder,h as default};