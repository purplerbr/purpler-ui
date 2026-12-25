import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./star-B072XphX.js";import{i,r as a}from"./dist-B_AVbWwA.js";import{n as o,r as s,t as c}from"./StarRating.variants-CuwjVm7U.js";function l({value:e,size:t,className:n,...i}){let c=e.toLocaleString(`pt-BR`,{maximumFractionDigits:1});return(0,u.jsx)(`span`,{"data-slot":`star-rating`,role:`img`,"aria-label":`${c} de 5 estrelas`,className:a(s({size:t}),n),...i,children:d.map(t=>(0,u.jsx)(r,{"aria-hidden":`true`,"data-filled":t<=Math.round(e),className:o({filled:t<=Math.round(e)})},t))})}var u,d;function f(){return(f=e((()=>{n(),i(),c(),u=t(),d=[1,2,3,4,5],l.__docgenInfo={description:`Read-only stars, announced as one image.`,methods:[],displayName:`StarRating`,props:{value:{required:!0,tsType:{name:`number`},description:`Rating from 1 to 5; an average is read with one decimal and drawn rounded.`}}}})))()}var p,m,h,g,_,v;function y(){return(y=e((()=>{f(),p=t(),m={title:`Atoms/StarRating`,component:l,tags:[`autodocs`],args:{value:4},argTypes:{value:{control:{type:`number`,min:1,max:5,step:.1},description:`Nota de 1 a 5; a média é lida com uma casa e desenhada arredondada`},size:{control:`inline-radio`,options:[`default`,`lg`],description:`Tamanho`}}},h={},g={args:{value:4.3,size:`lg`}},_={parameters:{controls:{disable:!0}},render:()=>(0,p.jsx)(`div`,{className:`grid gap-3`,children:[`default`,`lg`].map(e=>(0,p.jsx)(`div`,{className:`flex flex-wrap gap-6`,children:[1,2,3,4,5].map(t=>(0,p.jsx)(l,{value:t,size:e},t))},e))})},v=[`Default`,`Average`,`AllVariants`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    value: 4.3,
    size: 'lg'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as AllVariants,g as Average,h as Default,v as __namedExportsOrder,m as default};