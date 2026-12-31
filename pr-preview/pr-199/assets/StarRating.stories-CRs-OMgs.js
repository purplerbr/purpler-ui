import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./StarRating-BWj5NrQ_.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{n(),i=t(),a={title:`Atoms/StarRating`,component:r,tags:[`autodocs`],args:{value:4},argTypes:{value:{control:{type:`number`,min:1,max:5,step:.1},description:`Nota de 1 a 5; a média é lida com uma casa e desenhada arredondada`},size:{control:`inline-radio`,options:[`default`,`lg`],description:`Tamanho`}}},o={},s={args:{value:4.3,size:`lg`}},c={parameters:{controls:{disable:!0}},render:()=>(0,i.jsx)(`div`,{className:`grid gap-3`,children:[`default`,`lg`].map(e=>(0,i.jsx)(`div`,{className:`flex flex-wrap gap-6`,children:[1,2,3,4,5].map(t=>(0,i.jsx)(r,{value:t,size:e},t))},e))})},l=[`Default`,`Average`,`AllVariants`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    value: 4.3,
    size: 'lg'
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-3">
      {(['default', 'lg'] as const).map(size => <div key={size} className="flex flex-wrap gap-6">
          {[1, 2, 3, 4, 5].map(value => <StarRating key={value} value={value} size={size} />)}
        </div>)}
    </div>
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as AllVariants,s as Average,o as Default,l as __namedExportsOrder,a as default};