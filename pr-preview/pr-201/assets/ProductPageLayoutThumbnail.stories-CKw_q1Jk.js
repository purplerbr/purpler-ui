import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,r,t as i}from"./RadioGroup-ZocC0E-l.js";import{n as a,t as o}from"./ProductPageLayoutThumbnail-CUdgRm7f.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{r(),a(),s=t(),c=[[`standard`,`Padrão`],[`showcase`,`Vitrine`],[`focused`,`Direto ao ponto`],[`sales`,`Página de vendas`],[`catalog`,`Catálogo`]],l={title:`Atoms/ProductPageLayoutThumbnail`,component:o,tags:[`autodocs`],args:{layout:`standard`,className:`max-w-40`},argTypes:{layout:{control:`select`,options:c.map(([e])=>e)},page:{control:`select`,options:[`product`,`club`]}}},u={},d={args:{page:`club`,layout:`showcase`}},f={parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(i,{"aria-label":`Página do produto`,variant:`card`,defaultValue:`sales`,className:`grid-cols-2 md:grid-cols-3`,children:c.map(([e,t])=>(0,s.jsx)(n,{value:e,label:t,media:(0,s.jsx)(o,{layout:e})},e))})},p=[`Default`,`Club`,`AllVariants`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    page: 'club',
    layout: 'showcase'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <RadioGroup aria-label="Página do produto" variant="card" defaultValue="sales" className="grid-cols-2 md:grid-cols-3">
      {LAYOUTS.map(([value, label]) => <RadioGroupItem key={value} value={value} label={label} media={<ProductPageLayoutThumbnail layout={value} />} />)}
    </RadioGroup>
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as AllVariants,d as Club,u as Default,p as __namedExportsOrder,l as default};