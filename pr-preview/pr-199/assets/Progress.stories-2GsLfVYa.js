import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./Progress-DehIZ9mv.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{n(),i=t(),a={title:`Atoms/Progress`,component:r,tags:[`autodocs`],args:{value:62,max:100,label:`Interações usadas`,tone:`default`},argTypes:{value:{control:`number`,description:`Valor atual; fica entre 0 e max`},max:{control:`number`,description:`Valor que enche a barra (padrão 100)`},label:{control:`text`,description:`Nome da barra para o leitor de tela`},tone:{control:`inline-radio`,options:[`default`,`warning`]}},decorators:[e=>(0,i.jsx)(`div`,{className:`w-80 max-w-full`,children:(0,i.jsx)(e,{})})]},o={},s={args:{value:85,tone:`warning`}},c={parameters:{viewport:{options:{m390:{name:`iPhone 390`,styles:{width:`390px`,height:`844px`}}}}},globals:{viewport:{value:`m390`,isRotated:!1}}},l={parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,i.jsx)(r,{value:0,label:`Vazia`}),(0,i.jsx)(r,{value:62,label:`Em andamento`}),(0,i.jsx)(r,{value:85,tone:`warning`,label:`Perto do limite`}),(0,i.jsx)(r,{value:100,tone:`warning`,label:`Cheia`})]})},u=[`Default`,`Warning`,`Mobile`,`AllVariants`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    value: 85,
    tone: 'warning'
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    viewport: {
      options: {
        m390: {
          name: 'iPhone 390',
          styles: {
            width: '390px',
            height: '844px'
          }
        }
      }
    }
  },
  globals: {
    viewport: {
      value: 'm390',
      isRotated: false
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-4">
      <Progress value={0} label="Vazia" />
      <Progress value={62} label="Em andamento" />
      <Progress value={85} tone="warning" label="Perto do limite" />
      <Progress value={100} tone="warning" label="Cheia" />
    </div>
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as AllVariants,o as Default,c as Mobile,s as Warning,u as __namedExportsOrder,a as default};