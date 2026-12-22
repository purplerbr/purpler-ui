import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,n as r,r as i,t as a}from"./dist-B_AVbWwA.js";import{n as o,r as s,t as c}from"./businessHours-oRp-296P.js";var l;function u(){return(u=e((()=>{r(),l=a(`grid grid-cols-[auto_1fr] gap-x-4 text-small`)})))()}function d({className:e,hours:t,label:n=`Horário de funcionamento`,...r}){return(0,f.jsx)(`dl`,{"aria-label":n,"data-slot":`business-hours-list`,className:i(l(),e),...r,children:c.map(e=>(0,f.jsxs)(`div`,{className:`contents`,children:[(0,f.jsx)(`dt`,{children:o[e]}),(0,f.jsx)(`dd`,{className:`text-muted-foreground`,children:t[e].open?`${t[e].from} às ${t[e].to}`:`Fechado`})]},e))})}var f;function p(){return(p=e((()=>{s(),n(),u(),f=t(),d.__docgenInfo={description:`The week's opening hours, read only.`,methods:[],displayName:`BusinessHoursList`,props:{hours:{required:!0,tsType:{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof WEEKDAYS)[number]`},{name:`signature`,type:`object`,raw:`{ open: boolean; from: string; to: string }`,signature:{properties:[{key:`open`,value:{name:`boolean`,required:!0}},{key:`from`,value:{name:`string`,required:!0}},{key:`to`,value:{name:`string`,required:!0}}]}}],raw:`Record<Weekday, DayHours>`},description:``},label:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Horário de funcionamento'`,computed:!1}}}}})))()}var m,h,g,_,v,y,b;function x(){return(x=e((()=>{p(),m=t(),h={open:!0,from:`09:00`,to:`18:00`},g={mon:h,tue:h,wed:h,thu:h,fri:h,sat:{open:!0,from:`09:00`,to:`13:00`},sun:{...h,open:!1}},_={title:`Molecules/BusinessHoursList`,component:d,tags:[`autodocs`],args:{hours:g,label:`Horário de funcionamento`},argTypes:{hours:{control:`object`,description:`Horários por dia`},label:{control:`text`,description:`Nomeia a lista`}}},v={},y={parameters:{controls:{disable:!0}},render:()=>(0,m.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,m.jsx)(d,{hours:g}),(0,m.jsx)(d,{label:`Fechado na segunda`,hours:{...g,mon:{...h,open:!1}}})]})},b=[`Default`,`AllVariants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as AllVariants,v as Default,b as __namedExportsOrder,_ as default};