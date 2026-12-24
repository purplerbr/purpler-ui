import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./x-CcCUhy2x.js";import{i,n as a,r as o,t as s}from"./dist-B_AVbWwA.js";var c,l;function u(){return(u=e((()=>{a(),c=s([`inline-flex max-w-full items-center gap-1 rounded-button border font-sans text-small font-semibold`,`min-h-10 pl-3`],{variants:{variant:{secondary:`border-transparent bg-secondary text-secondary-foreground`,outline:`border-border bg-background text-foreground`},removable:{true:`pr-1`,false:`pr-3`}},defaultVariants:{variant:`secondary`,removable:!1}}),l=s([`inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-button`,`transition-colors hover:bg-accent hover:text-accent-foreground`,`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,`[&_svg]:pointer-events-none [&_svg]:size-4`])})))()}function d({className:e,variant:t,onRemove:n,removeLabel:i=`Remover`,children:a,...s}){return(0,f.jsxs)(`span`,{"data-slot":`chip`,className:o(c({variant:t,removable:!!n}),e),...s,children:[(0,f.jsx)(`span`,{className:`min-w-0 wrap-anywhere`,children:a}),n?(0,f.jsx)(`button`,{type:`button`,"data-slot":`chip-remove`,"aria-label":i,onClick:n,className:l(),children:(0,f.jsx)(r,{"aria-hidden":`true`})}):null]})}var f;function p(){return(p=e((()=>{n(),i(),u(),f=t(),d.__docgenInfo={description:`A selected value that the user can take away, such as a chosen category.`,methods:[],displayName:`Chip`,props:{onRemove:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Shows the remove button; reaching it by keyboard removes with Enter or Space.`},removeLabel:{required:!1,tsType:{name:`string`},description:`Accessible name of the remove button, such as “Remover Moda”; the app owns the copy.`,defaultValue:{value:`'Remover'`,computed:!1}}}}})))()}var m,h,g,_,v,y,b;function x(){return(x=e((()=>{p(),m=t(),{fn:h}=__STORYBOOK_MODULE_TEST__,g={title:`Atoms/Chip`,component:d,tags:[`autodocs`],args:{children:`Moda`,onRemove:h(),removeLabel:`Remover Moda`},argTypes:{variant:{control:`inline-radio`,options:[`secondary`,`outline`]},removeLabel:{control:`text`,description:`Nome acessível do botão de remover`},onRemove:{table:{disable:!0}}}},_={},v={args:{onRemove:void 0}},y={parameters:{controls:{disable:!0}},render:()=>(0,m.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,m.jsx)(d,{onRemove:h(),removeLabel:`Remover Moda`,children:`Moda`}),(0,m.jsx)(d,{variant:`outline`,onRemove:h(),removeLabel:`Remover Casa e jardim`,children:`Casa e jardim`}),(0,m.jsx)(d,{children:`Somente leitura`}),(0,m.jsx)(d,{variant:`outline`,children:`Somente leitura`})]})},b=[`Default`,`Static`,`AllVariants`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    onRemove: undefined as never
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap gap-2">
      <Chip onRemove={fn()} removeLabel="Remover Moda">
        Moda
      </Chip>
      <Chip variant="outline" onRemove={fn()} removeLabel="Remover Casa e jardim">
        Casa e jardim
      </Chip>
      <Chip>Somente leitura</Chip>
      <Chip variant="outline">Somente leitura</Chip>
    </div>
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as AllVariants,_ as Default,v as Static,b as __namedExportsOrder,g as default};