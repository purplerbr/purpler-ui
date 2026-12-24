import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,n as r,r as i,t as a}from"./dist-B_AVbWwA.js";import{n as o,t as s}from"./Skeleton-3k5iHAol.js";var c;function l(){return(l=e((()=>{r(),c=a(`flex flex-col gap-3`)})))()}function u({className:e,label:t,children:n,...r}){return(0,d.jsxs)(`div`,{"data-slot":`loading-block`,"aria-busy":`true`,className:i(c(),e),...r,children:[(0,d.jsx)(`span`,{role:`status`,className:`sr-only`,children:t}),n??(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(s,{className:`h-6 w-1/2`}),(0,d.jsx)(s,{className:`h-4 w-3/4`}),(0,d.jsx)(s,{className:`h-4 w-2/3`})]})]})}var d;function f(){return(f=e((()=>{o(),n(),l(),d=t(),u.__docgenInfo={description:"A busy section: the label for screen readers and skeletons; `children` replaces the default lines.",methods:[],displayName:`LoadingBlock`,props:{label:{required:!0,tsType:{name:`string`},description:`What is loading, read by screen readers only.`}}}})))()}var p,m,h,g,_;function v(){return(v=e((()=>{o(),f(),p=t(),m={title:`Molecules/LoadingBlock`,component:u,tags:[`autodocs`],args:{label:`Carregando os pedidos…`},argTypes:{label:{control:`text`,description:`O que está carregando; só o leitor de tela lê`},children:{control:!1,description:`Esqueletos no lugar das três linhas padrão`}}},h={},g={parameters:{controls:{disable:!0}},render:()=>(0,p.jsxs)(`div`,{className:`grid max-w-md gap-8`,children:[(0,p.jsx)(u,{label:`Carregando as linhas…`}),(0,p.jsx)(u,{label:`Carregando o bloco…`,children:(0,p.jsx)(s,{className:`h-48 w-full`})})]})},_=[`Default`,`AllVariants`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid max-w-md gap-8">
      <LoadingBlock label="Carregando as linhas…" />
      <LoadingBlock label="Carregando o bloco…">
        <Skeleton className="h-48 w-full" />
      </LoadingBlock>
    </div>
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as AllVariants,h as Default,_ as __namedExportsOrder,m as default};