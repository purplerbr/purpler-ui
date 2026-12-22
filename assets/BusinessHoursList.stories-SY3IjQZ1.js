import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./BusinessHoursList-CjrPUfya.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{n(),i=t(),a={open:!0,from:`09:00`,to:`18:00`},o={mon:a,tue:a,wed:a,thu:a,fri:a,sat:{open:!0,from:`09:00`,to:`13:00`},sun:{...a,open:!1}},s={title:`Molecules/BusinessHoursList`,component:r,tags:[`autodocs`],args:{hours:o,label:`Horário de funcionamento`},argTypes:{hours:{control:`object`,description:`Horários por dia`},label:{control:`text`,description:`Nomeia a lista`}}},c={},l={parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,i.jsx)(r,{hours:o}),(0,i.jsx)(r,{label:`Fechado na segunda`,hours:{...o,mon:{...a,open:!1}}})]})},u=[`Default`,`AllVariants`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-6">
      <BusinessHoursList hours={HOURS} />
      <BusinessHoursList label="Fechado na segunda" hours={{
      ...HOURS,
      mon: {
        ...day,
        open: false
      }
    }} />
    </div>
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as AllVariants,c as Default,u as __namedExportsOrder,s as default};