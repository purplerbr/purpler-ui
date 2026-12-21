import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DvvP-0SR.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{f as r,p as i}from"./iframe-BwsBS2al.js";import{i as a,r as o}from"./StorefrontHeader-B-Yr-FAu.js";import{i as s,n as c,r as l,t as u}from"./dist-B_AVbWwA.js";import{n as d,t as f}from"./Badge-xxtB10Hi.js";import{n as p,t as m}from"./Button-BLjfvPa1.js";import{n as h,t as g}from"./Heading-SdsDRI7d.js";import{n as _,r as v,t as y}from"./url-Pxnylfey.js";import{n as b,t as x}from"./money-C-LnB45I.js";var S,C;function w(){return(w=e((()=>{c(),S=u(`flex h-full flex-col gap-3 rounded-lg border border-border bg-card p-3 font-sans text-card-foreground`),C=u(`aspect-video w-full rounded-md bg-muted object-cover`)})))()}function T({className:e,plan:t,renderLink:n=a,headingLevel:r=3,imageSizes:i=`(min-width: 48rem) 33vw, 100vw`,subscribeLabel:o=`Assinar`,fromLabel:s=`A partir de`,cycleLabels:c=O,...u}){let d=(0,E.useId)();return(0,D.jsxs)(`article`,{"data-slot":`plan-card`,"aria-labelledby":d,className:l(S(),e),...u,children:[(0,D.jsx)(`img`,{src:_(t.imageSrc),srcSet:v(t.imageSrcSet),sizes:i,alt:``,loading:`lazy`,className:C()}),(0,D.jsxs)(`div`,{className:`flex grow flex-col gap-2`,children:[(0,D.jsx)(g,{id:d,level:r,className:`font-sans text-body font-semibold text-pretty`,children:t.name}),(0,D.jsxs)(`p`,{className:`flex flex-wrap items-baseline gap-x-2`,children:[(0,D.jsx)(`span`,{className:`text-small text-muted-foreground`,children:s}),(0,D.jsx)(`span`,{className:`text-body-lg font-bold text-primary`,children:x(t.minPriceCents)}),(0,D.jsx)(f,{variant:`secondary`,children:c[t.cycle]})]}),(0,D.jsx)(m,{asChild:!0,className:`mt-auto w-full`,children:n({href:t.href,className:``,"aria-label":`${o} ${t.name}`,children:o})})]})]})}var E,D,O;function k(){return(k=e((()=>{E=t(),d(),p(),h(),s(),b(),o(),w(),y(),D=n(),O={monthly:`Mensal`,quarterly:`Trimestral`,semiannual:`Semestral`,annual:`Anual`},T.__docgenInfo={description:`A club plan: cover, name, lowest price with its cycle and the “Assinar” link, all from props.`,methods:[],displayName:`PlanCard`,props:{plan:{required:!0,tsType:{name:`PlanCardPlan`},description:``},renderLink:{required:!1,tsType:{name:`union`,raw:`StorefrontRenderLink | undefined`,elements:[{name:`signature`,type:`function`,raw:`(props: StorefrontLinkProps) => ReactElement`,signature:{arguments:[{type:{name:`StorefrontLinkProps`},name:`props`}],return:{name:`ReactElement`}}},{name:`undefined`}]},description:``,defaultValue:{value:`({ children, ...props }) => (
  <a {...props}>{children}</a>
)`,computed:!1}},headingLevel:{required:!1,tsType:{name:`union`,raw:`1 | 2 | 3 | 4 | 5 | 6`,elements:[{name:`literal`,value:`1`},{name:`literal`,value:`2`},{name:`literal`,value:`3`},{name:`literal`,value:`4`},{name:`literal`,value:`5`},{name:`literal`,value:`6`}]},description:``,defaultValue:{value:`3`,computed:!1}},imageSizes:{required:!1,tsType:{name:`string`},description:"`sizes` of the image, matching the column width where the card sits.",defaultValue:{value:`'(min-width: 48rem) 33vw, 100vw'`,computed:!1}},subscribeLabel:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Assinar'`,computed:!1}},fromLabel:{required:!1,tsType:{name:`string`},description:`Read before the price.`,defaultValue:{value:`'A partir de'`,computed:!1}},cycleLabels:{required:!1,tsType:{name:`Record`,elements:[{name:`union`,raw:`'monthly' | 'quarterly' | 'semiannual' | 'annual'`,elements:[{name:`literal`,value:`'monthly'`},{name:`literal`,value:`'quarterly'`},{name:`literal`,value:`'semiannual'`},{name:`literal`,value:`'annual'`}]},{name:`string`}],raw:`Record<PlanCardCycle, string>`},description:``,defaultValue:{value:`{
  monthly: 'Mensal',
  quarterly: 'Trimestral',
  semiannual: 'Semestral',
  annual: 'Anual',
}`,computed:!1}}}}})))()}var A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{r(),k(),A=n(),j=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${i.brand[100].hex}"/><stop offset="1" stop-color="${i.brand[400].hex}"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/></svg>`,M={name:`Clube das Matrizes`,minPriceCents:2990,cycle:`monthly`,imageSrc:`data:image/svg+xml,${encodeURIComponent(j)}`,href:`#clube`},N={title:`Organisms/PlanCard`,component:T,tags:[`autodocs`],args:{plan:M},argTypes:{plan:{control:`object`,description:"`{ name, minPriceCents, cycle, imageSrc, imageSrcSet?, href }`; o preço em centavos, o ciclo é `monthly`, `quarterly`, `semiannual` ou `annual`"},headingLevel:{control:`select`,options:[2,3,4,5,6]},renderLink:{control:!1,description:"Renderiza o link “Assinar” (ex.: `Link`)"},cycleLabels:{control:`object`,description:`Texto de cada ciclo, em pt-BR`}},parameters:{docs:{description:{component:"Card de plano do clube de assinaturas, na home da loja e na lista de planos: capa, nome, menor preço com o ciclo e o link “Assinar”, que leva ao detalhe do plano. O preço chega em centavos e sai com `formatMoney`; o link é descrito pelo nome do plano."}}},decorators:[e=>(0,A.jsx)(`div`,{className:`max-w-xs`,children:(0,A.jsx)(e,{})})]},P={},F={args:{plan:{...M,minPriceCents:29900,cycle:`annual`}}},I={args:{plan:{...M,name:`Clube Completo de Matrizes, Cursos e Moldes Exclusivos`}}},L={parameters:{controls:{disable:!0}},render:e=>(0,A.jsx)(`div`,{className:`grid gap-6`,children:[`monthly`,`quarterly`,`semiannual`,`annual`].map(t=>(0,A.jsx)(T,{...e,plan:{...M,cycle:t}},t))})},R=[`Default`,`Annual`,`LongName`,`AllVariants`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    plan: {
      ...PLAN,
      minPriceCents: 29900,
      cycle: 'annual'
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    plan: {
      ...PLAN,
      name: 'Clube Completo de Matrizes, Cursos e Moldes Exclusivos'
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div className="grid gap-6">
      {(['monthly', 'quarterly', 'semiannual', 'annual'] as const).map(cycle => <PlanCard key={cycle} {...args} plan={{
      ...PLAN,
      cycle
    }} />)}
    </div>
}`,...L.parameters?.docs?.source}}}})))()}z();export{L as AllVariants,F as Annual,P as Default,I as LongName,R as __namedExportsOrder,N as default};