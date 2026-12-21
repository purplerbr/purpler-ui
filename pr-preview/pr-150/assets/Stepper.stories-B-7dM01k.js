import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./check-6ONjRutZ.js";import{i,n as a,r as o,t as s}from"./dist-B_AVbWwA.js";import{n as c,t as l}from"./Progress-DehIZ9mv.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{a(),u=s(`flex w-full gap-1`),d=s(`min-w-0 flex-1 text-center font-sans text-small`,{variants:{state:{upcoming:`text-muted-foreground`,current:`font-bold text-foreground`,completed:`text-muted-foreground`}},defaultVariants:{state:`upcoming`}}),f=s(`mb-2.5 h-1 rounded-full`,{variants:{filled:{true:`bg-primary`,false:`bg-border`}},defaultVariants:{filled:!1}}),p=s(`mx-auto mb-1.5 grid size-8 place-items-center rounded-full border-2 font-bold`,{variants:{state:{upcoming:`border-input bg-card text-muted-foreground`,current:`border-primary bg-primary text-primary-foreground ring-4 ring-secondary`,completed:`border-success bg-success text-success-foreground`}},defaultVariants:{state:`upcoming`}}),m=s(`block text-caption font-normal`),h=s(`flex w-full flex-col gap-2`),g=s(`flex items-baseline justify-between gap-2 font-sans text-small font-bold text-foreground`)})))()}function v({className:e,steps:t,current:n,completed:i,onSelect:a,variant:s=`bar`,label:c=`Passos`,..._}){let v=Math.max(t.findIndex(e=>e.id===n),0),b=(e,t)=>i?i.includes(e):t<v;if(s===`compact`){let n=t[v];return(0,y.jsxs)(`nav`,{"aria-label":c,"data-slot":`stepper`,className:o(h(),e),..._,children:[(0,y.jsxs)(`p`,{className:g(),children:[(0,y.jsx)(`span`,{children:`Passo ${v+1} de ${t.length}`}),(0,y.jsx)(`span`,{className:`font-medium text-muted-foreground`,children:n?.label})]}),(0,y.jsx)(l,{value:v+1,max:t.length,label:`Passo ${v+1} de ${t.length}`})]})}return(0,y.jsx)(`nav`,{"aria-label":c,"data-slot":`stepper`,className:e,..._,children:(0,y.jsx)(`ol`,{className:u(),children:t.map((e,t)=>{let i=b(e.id,t),o=e.id===n?`current`:i?`completed`:`upcoming`,s=(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(`span`,{"aria-hidden":`true`,className:p({state:o}),children:i&&o!==`current`?(0,y.jsx)(r,{className:`size-4`}):t+1}),e.label,e.hint?(0,y.jsx)(`span`,{className:m(),children:e.hint}):null,i?(0,y.jsx)(`span`,{className:`sr-only`,children:` (concluído)`}):null]});return(0,y.jsxs)(`li`,{"aria-current":o===`current`?`step`:void 0,className:d({state:o}),children:[(0,y.jsx)(`div`,{"aria-hidden":`true`,className:f({filled:o!==`upcoming`})}),i&&a?(0,y.jsx)(`button`,{type:`button`,onClick:()=>{a(e.id)},className:`w-full cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,children:s}):s]},e.id)})})})}var y;function b(){return(b=e((()=>{n(),c(),i(),_(),y=t(),v.__docgenInfo={description:`Steps of a flow: an ordered list with the current one marked, never by color alone.`,methods:[],displayName:`Stepper`,props:{steps:{required:!0,tsType:{name:`unknown`},description:``},current:{required:!0,tsType:{name:`string`},description:"The `id` of the step in progress."},completed:{required:!1,tsType:{name:`unknown`},description:"Ids of the finished steps; by default, the ones before `current`."},onSelect:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(id: string) => void`,signature:{arguments:[{type:{name:`string`},name:`id`}],return:{name:`void`}}},description:`Makes finished steps buttons that go back to them; the others stay plain.`},variant:{required:!1,tsType:{name:`union`,raw:`'bar' | 'compact'`,elements:[{name:`literal`,value:`'bar'`},{name:`literal`,value:`'compact'`}]},description:"`bar` shows every step; `compact` shows “Passo X de N” and a progress bar.",defaultValue:{value:`'bar'`,computed:!1}},label:{required:!1,tsType:{name:`string`},description:`Names the nav landmark.`,defaultValue:{value:`'Passos'`,computed:!1}}}}})))()}var x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{b(),x=t(),{fn:S}=__STORYBOOK_MODULE_TEST__,C=[{id:`sell`,label:`O que vender`},{id:`media`,label:`Fotos e arquivos`,hint:`opcional`},{id:`price`,label:`Preço`},{id:`review`,label:`Revisar`}],w={viewport:{options:{m390:{name:`iPhone 390`,styles:{width:`390px`,height:`844px`}}}}},T={title:`Molecules/Stepper`,component:v,tags:[`autodocs`],args:{steps:C,current:`media`,variant:`bar`,label:`Passos`,onSelect:S()},argTypes:{steps:{control:`object`,description:`Passos em ordem: id, label e hint opcional`},current:{control:`text`,description:`id do passo em andamento`},completed:{control:`object`,description:`ids concluídos; padrão, os anteriores ao atual`},variant:{control:`inline-radio`,options:[`bar`,`compact`]},label:{control:`text`,description:`Nome da navegação para o leitor de tela`}}},E={},D={args:{variant:`compact`}},O={args:{variant:`compact`,current:`price`},parameters:w,globals:{viewport:{value:`m390`,isRotated:!1}}},k={parameters:w,globals:{viewport:{value:`m390`,isRotated:!1}}},A={parameters:{controls:{disable:!0}},render:()=>(0,x.jsxs)(`div`,{className:`flex flex-col gap-8`,children:[C.map(e=>(0,x.jsx)(v,{steps:C,current:e.id,onSelect:S()},e.id)),(0,x.jsx)(v,{steps:C,current:`review`,completed:[`sell`,`price`]}),(0,x.jsx)(v,{steps:C,current:`price`,variant:`compact`})]})},j=[`Bar`,`Compact`,`CompactMobile`,`BarMobile`,`AllVariants`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'compact'
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'compact',
    current: 'price'
  },
  parameters: MOBILE,
  globals: {
    viewport: {
      value: 'm390',
      isRotated: false
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: MOBILE,
  globals: {
    viewport: {
      value: 'm390',
      isRotated: false
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-8">
      {STEPS.map(step => <Stepper key={step.id} steps={STEPS} current={step.id} onSelect={fn()} />)}
      <Stepper steps={STEPS} current="review" completed={['sell', 'price']} />
      <Stepper steps={STEPS} current="price" variant="compact" />
    </div>
}`,...A.parameters?.docs?.source}}}})))()}M();export{A as AllVariants,E as Bar,k as BarMobile,D as Compact,O as CompactMobile,j as __namedExportsOrder,T as default};