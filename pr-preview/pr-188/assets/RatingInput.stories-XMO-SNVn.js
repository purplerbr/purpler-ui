import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DvvP-0SR.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./star-B072XphX.js";import{i as a,n as o,r as s,t as c}from"./dist-B_AVbWwA.js";import{n as l,t as u}from"./StarRating.variants-CuwjVm7U.js";var d,f,p,m;function h(){return(h=e((()=>{o(),d=c(`m-0 grid min-w-0 gap-1 border-0 p-0`),f=c(`mb-1 p-0 text-small font-semibold text-foreground`),p=c([`relative grid size-11 cursor-pointer place-content-center rounded-md [&>svg]:size-7`,`has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2`,`has-[:focus-visible]:outline-ring`,`in-data-keyboard:has-[:focus]:outline-2 in-data-keyboard:has-[:focus]:outline-offset-2`,`in-data-keyboard:has-[:focus]:outline-ring`,`has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50`]),m=c(`text-small font-semibold text-destructive`)})))()}function g({label:e,value:t,onValueChange:n,name:r,error:a,className:o,"aria-describedby":c,...u}){let h=(0,_.useId)(),g=a?`${h}-error`:void 0;return(0,v.jsxs)(`fieldset`,{"data-slot":`rating-input`,"aria-describedby":[c,g].filter(Boolean).join(` `)||void 0,className:s(d(),o),...u,children:[(0,v.jsx)(`legend`,{className:f(),children:e}),(0,v.jsx)(`div`,{role:`presentation`,className:`flex`,onKeyDown:e=>{e.currentTarget.dataset.keyboard=``},onPointerDown:e=>{delete e.currentTarget.dataset.keyboard},children:y.map(e=>(0,v.jsxs)(`label`,{className:p(),children:[(0,v.jsx)(`input`,{type:`radio`,className:`sr-only`,name:r??h,value:e,checked:t===e,onChange:()=>{n(e)}}),(0,v.jsx)(i,{"aria-hidden":`true`,className:l({filled:t!==null&&e<=t})}),(0,v.jsxs)(`span`,{className:`sr-only`,children:[e,` de 5 estrelas`]})]},e))}),g?(0,v.jsx)(`p`,{id:g,role:`alert`,className:m(),children:a}):null]})}var _,v,y;function b(){return(b=e((()=>{r(),_=t(),a(),u(),h(),v=n(),y=[1,2,3,4,5],g.__docgenInfo={description:`Native radios drawn as stars: arrow keys, forms and SSR work without extra script.`,methods:[],displayName:`RatingInput`,props:{label:{required:!0,tsType:{name:`ReactNode`},description:`Visible name of the group.`},value:{required:!0,tsType:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}]},description:"Chosen rating, from 1 to 5; `null` while nothing is chosen."},onValueChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(value: number) => void`,signature:{arguments:[{type:{name:`number`},name:`value`}],return:{name:`void`}}},description:``},name:{required:!1,tsType:{name:`string`},description:``},error:{required:!1,tsType:{name:`ReactNode`},description:``}}}})))()}function x({value:e,onValueChange:t,...n}){let[r,i]=(0,S.useState)(e);return(0,C.jsx)(g,{...n,value:r,onValueChange:e=>{i(e),t(e)}})}var S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{S=t(),b(),C=n(),{fn:w}=__STORYBOOK_MODULE_TEST__,T={title:`Atoms/RatingInput`,component:g,tags:[`autodocs`],args:{label:`Sua nota`,value:null,onValueChange:w(),disabled:!1},argTypes:{label:{control:`text`,description:`Nome visível do grupo`},value:{control:!1,description:"Nota de 1 a 5, ou `null` sem escolha"},error:{control:`text`,description:`Mensagem de erro ligada ao grupo`},disabled:{control:`boolean`,description:`Desativa as cinco estrelas`}},render:e=>(0,C.jsx)(x,{...e})},E={},D={args:{value:4}},O={args:{error:`Escolha uma nota.`}},k={args:{value:3,disabled:!0}},A={parameters:{controls:{disable:!0}},render:e=>(0,C.jsxs)(`div`,{className:`grid gap-4`,children:[(0,C.jsx)(x,{...e,label:`Sem escolha`}),(0,C.jsx)(x,{...e,label:`Escolhida`,value:4}),(0,C.jsx)(x,{...e,label:`Com erro`,error:`Escolha uma nota.`}),(0,C.jsx)(x,{...e,label:`Desativada`,value:3,disabled:!0})]})},j=[`Default`,`Chosen`,`WithError`,`Disabled`,`AllVariants`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    value: 4
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Escolha uma nota.'
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    value: 3,
    disabled: true
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div className="grid gap-4">
      <Controlled {...args} label="Sem escolha" />
      <Controlled {...args} label="Escolhida" value={4} />
      <Controlled {...args} label="Com erro" error="Escolha uma nota." />
      <Controlled {...args} label="Desativada" value={3} disabled />
    </div>
}`,...A.parameters?.docs?.source}}}})))()}M();export{A as AllVariants,D as Chosen,E as Default,k as Disabled,O as WithError,j as __namedExportsOrder,T as default};