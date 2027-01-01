import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./BusinessHoursList-NnzJUhLv.js";var i,a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i=t(),a={open:!0,from:`09:00`,to:`18:00`},o={mon:a,tue:a,wed:a,thu:a,fri:a,sat:{open:!0,from:`09:00`,to:`13:00`},sun:{...a,open:!1}},s={...o,fri:{open:!0,from:`11:00`,to:`15:00`,extra:[{from:`18:00`,to:`02:00`}]}},c={title:`Molecules/BusinessHoursList`,component:r,tags:[`autodocs`],args:{hours:o,label:`Horário de funcionamento`},argTypes:{hours:{control:`object`,description:`Horários por dia`},label:{control:`text`,description:`Nomeia a lista`}}},l={},u={args:{hours:s}},d={parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,i.jsx)(r,{hours:o}),(0,i.jsx)(r,{label:`Vários turnos`,hours:s}),(0,i.jsx)(r,{label:`Fechado na segunda`,hours:{...o,mon:{...a,open:!1}}})]})},f=[`Default`,`MultipleShifts`,`AllVariants`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    hours: SHIFTS
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-6">
      <BusinessHoursList hours={HOURS} />
      <BusinessHoursList label="Vários turnos" hours={SHIFTS} />
      <BusinessHoursList label="Fechado na segunda" hours={{
      ...HOURS,
      mon: {
        ...day,
        open: false
      }
    }} />
    </div>
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as AllVariants,l as Default,u as MultipleShifts,f as __namedExportsOrder,c as default};