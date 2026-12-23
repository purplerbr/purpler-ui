import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./Badge-xxtB10Hi.js";import{n as i,t as a}from"./Button-BLjfvPa1.js";import{n as o,t as s}from"./PricingCard-DIOnGbMe.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),o(),c=t(),l={name:`Básico`,price:`Grátis`,description:`Para abrir a primeira loja e fazer as primeiras vendas.`,features:[`Até 30 produtos`,`Produtos físicos`,`100 interações com IA por mês`],cta:{href:`#construindo?plano=basic`,label:`Começar grátis`}},u={name:`Profissional`,price:`R$ 79,99`,period:`/mês`,description:`Para quem vende também produtos digitais.`,features:[`Tudo do Básico`,`Até 100 produtos`,`Produtos físicos e digitais`,`Entrega automática de produtos digitais`,`250 interações com IA por mês`],cta:{href:`#construindo?plano=professional`,label:`Assinar o Profissional`},highlight:`Mais popular`},d=[l,u,{name:`Enterprise`,price:`R$ 149,99`,period:`/mês`,description:`Para quem vende cursos em vídeo.`,features:[`Tudo do Profissional`,`Até 150 produtos`,`Produtos físicos, digitais e cursos`,`Hospedagem de vídeo integrada`,`Marca d’água dinâmica`,`500 interações com IA por mês`],cta:{href:`#construindo?plano=enterprise`,label:`Assinar o Enterprise`}}],f={title:`Organisms/PricingCard`,component:s,tags:[`autodocs`],args:l,argTypes:{name:{control:`text`,description:`Nome do plano`},price:{control:`text`,description:`Preço já formatado pelo app, como “R$ 79,99”`},period:{control:`text`,description:`Depois do preço, como “/mês”`},description:{control:`text`,description:`Para quem é o plano, em uma frase`},features:{control:`object`,description:`O que o plano inclui`},cta:{control:`object`,description:`Destino e texto do botão`},action:{control:!1,description:"Substitui o botão do `cta`"},badge:{control:!1,description:`Selos que não destacam o cartão`},highlight:{control:`text`,description:`Texto do selo; também destaca o cartão`},headingLevel:{control:`select`,options:[2,3,4],description:`Nível do título`}},parameters:{docs:{description:{component:"Um plano: nome, preço, o que inclui e o botão. A lib não calcula nem conhece preços: o app passa tudo pronto, a partir da fonte única dos planos. `highlight` mostra o selo (“Mais popular”) e destaca a borda; o selo diz o destaque em texto, sem depender da cor. O botão leva o nome do plano como descrição, para os três “Assinar” não soarem iguais no leitor de tela."}}},render:e=>(0,c.jsx)(`div`,{className:`max-w-sm`,children:(0,c.jsx)(s,{...e})})},p={},m={args:u},h={args:{badge:(0,c.jsx)(r,{variant:`primary`,children:`Plano atual`}),action:(0,c.jsx)(a,{variant:`outline`,className:`w-full`,children:`Mudar para este`})}},g={parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(`ul`,{className:`grid gap-6 md:grid-cols-3`,children:d.map(e=>(0,c.jsx)(`li`,{children:(0,c.jsx)(s,{...e})},e.name))})},_=[`Default`,`Highlighted`,`CurrentPlan`,`AllVariants`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: PROFESSIONAL
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    badge: <Badge variant="primary">Plano atual</Badge>,
    action: <Button variant="outline" className="w-full">
        Mudar para este
      </Button>
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ul className="grid gap-6 md:grid-cols-3">
      {PLANS.map(plan => <li key={plan.name}>
          <PricingCard {...plan} />
        </li>)}
    </ul>
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as AllVariants,h as CurrentPlan,p as Default,m as Highlighted,_ as __namedExportsOrder,f as default};