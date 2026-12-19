import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,n as r,r as i,t as a}from"./dist-B_AVbWwA.js";import{n as o,t as s}from"./Button-fKAGffZS.js";import{n as c,t as l}from"./money-C-LnB45I.js";var u,d;function f(){return(f=e((()=>{r(),u=a(`grid gap-2 font-sans text-body text-foreground`),d=a(`flex items-baseline justify-between gap-4`,{variants:{emphasis:{normal:``,total:`border-t border-border pt-3 text-title-3 font-bold`}},defaultVariants:{emphasis:`normal`}})})))()}function p({label:e,value:t,emphasis:n,action:r}){return(0,h.jsxs)(`div`,{"data-slot":`order-breakdown-row`,className:d({emphasis:n}),children:[(0,h.jsxs)(`dt`,{className:`flex flex-wrap items-center gap-2`,children:[e,r]}),(0,h.jsx)(`dd`,{className:`tabular-nums`,children:t})]})}function m({className:e,subtotalCents:t,itemsLabel:n=`Produtos`,shippingCents:r,couponCode:a,couponDiscountCents:o,paymentDiscountCents:s,interestCents:c,totalCents:d,couponAction:f,...m}){let g=`A calcular`;return r!=null&&(g=r===0?`Grátis`:l(r)),(0,h.jsxs)(`dl`,{"data-slot":`order-breakdown`,className:i(u(),e),...m,children:[(0,h.jsx)(p,{label:n,value:l(t)}),r===void 0?null:(0,h.jsx)(p,{label:`Frete`,value:g}),a||o>0?(0,h.jsx)(p,{label:a?`Cupom ${a}`:`Cupom`,value:_(o),action:f}):null,s>0?(0,h.jsx)(p,{label:`Desconto do meio de pagamento`,value:_(s)}):null,c>0?(0,h.jsx)(p,{label:`Juros do parcelamento`,value:l(c)}):null,(0,h.jsx)(p,{emphasis:`total`,label:`Total`,value:d===null?`A calcular`:l(d)})]})}var h,g,_;function v(){return(v=e((()=>{n(),c(),f(),h=t(),g=`−`,_=e=>`${e>0?g:``}${l(e)}`,m.__docgenInfo={description:`Shows the order totals the API returned; it never adds or deduces anything.`,methods:[],displayName:`OrderBreakdown`,props:{subtotalCents:{required:!0,tsType:{name:`number`},description:``},itemsLabel:{required:!1,tsType:{name:`string`},description:`Label of the subtotal line, such as "Plano" for a club order.`,defaultValue:{value:`'Produtos'`,computed:!1}},shippingCents:{required:!1,tsType:{name:`union`,raw:`number | null | undefined`,elements:[{name:`number`},{name:`null`},{name:`undefined`}]},description:"Omit to hide the line (digital-only); `null` is not quoted yet; `0` reads as free."},couponCode:{required:!0,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:``},couponDiscountCents:{required:!0,tsType:{name:`number`},description:``},paymentDiscountCents:{required:!0,tsType:{name:`number`},description:``},interestCents:{required:!0,tsType:{name:`number`},description:``},totalCents:{required:!0,tsType:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}]},description:"`null` while there is no total yet."},couponAction:{required:!1,tsType:{name:`ReactNode`},description:`Next to the coupon line, such as the checkout "Remover" button.`}}}})))()}var y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{o(),v(),y=t(),b={title:`Molecules/OrderBreakdown`,component:m,tags:[`autodocs`],args:{subtotalCents:24900,shippingCents:1890,couponCode:null,couponDiscountCents:0,paymentDiscountCents:0,interestCents:0,totalCents:26790},argTypes:{subtotalCents:{control:`number`,description:`Produtos, em centavos inteiros`},itemsLabel:{control:`text`,description:`Rótulo do subtotal; padrão "Produtos"`},shippingCents:{control:`number`,description:'Ausente oculta a linha (só digital); `null` mostra "A calcular"; `0` mostra "Grátis"'},couponCode:{control:`text`,description:"Código do cupom aplicado, ou `null`"},couponDiscountCents:{control:`number`,description:`Desconto do cupom, em centavos`},paymentDiscountCents:{control:`number`,description:`Só aparece se maior que zero`},interestCents:{control:`number`,description:`Só aparece se maior que zero`},totalCents:{control:`number`,description:'`null` mostra "A calcular"'},couponAction:{control:!1,description:`Ao lado do cupom, como o botão Remover`}},decorators:[e=>(0,y.jsx)(`div`,{className:`max-w-sm`,children:(0,y.jsx)(e,{})})],parameters:{docs:{description:{component:`Mostra o detalhamento do pedido que a API devolveu. Não soma nem deduz nada: o servidor é a fonte da verdade. Descontos levam o sinal “−”, então não dependem de cor.`}}}},x={},S={args:{shippingCents:0,totalCents:24900}},C={args:{shippingCents:void 0,totalCents:24900}},w={args:{itemsLabel:`Plano`,shippingCents:void 0,totalCents:24900}},T={args:{shippingCents:null,totalCents:null}},E={args:{couponCode:`BEMVINDO10`,couponDiscountCents:2490,totalCents:24300}},D={args:{couponCode:`BEMVINDO10`,couponDiscountCents:2490,totalCents:24300,couponAction:(0,y.jsx)(s,{variant:`link`,size:`sm`,children:`Remover`})}},O={args:{paymentDiscountCents:1245,totalCents:25545}},k={args:{interestCents:980,totalCents:27770}},A={parameters:{controls:{disable:!0}},render:()=>(0,y.jsxs)(`div`,{className:`grid max-w-sm gap-8`,children:[(0,y.jsx)(m,{subtotalCents:24900,shippingCents:null,couponCode:null,couponDiscountCents:0,paymentDiscountCents:0,interestCents:0,totalCents:null}),(0,y.jsx)(m,{subtotalCents:24900,shippingCents:0,couponCode:`BEMVINDO10`,couponDiscountCents:2490,paymentDiscountCents:1121,interestCents:0,totalCents:21289,couponAction:(0,y.jsx)(s,{variant:`link`,size:`sm`,children:`Remover`})}),(0,y.jsx)(m,{subtotalCents:24900,shippingCents:1890,couponCode:null,couponDiscountCents:0,paymentDiscountCents:0,interestCents:980,totalCents:27770})]})},j=[`Default`,`FreeShipping`,`DigitalOnly`,`ClubPlan`,`ShippingNotQuoted`,`WithCoupon`,`WithCouponAction`,`PaymentDiscount`,`Interest`,`AllVariants`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    shippingCents: 0,
    totalCents: 24900
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    shippingCents: undefined,
    totalCents: 24900
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    itemsLabel: 'Plano',
    shippingCents: undefined,
    totalCents: 24900
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    shippingCents: null,
    totalCents: null
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    couponCode: 'BEMVINDO10',
    couponDiscountCents: 2490,
    totalCents: 24300
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    couponCode: 'BEMVINDO10',
    couponDiscountCents: 2490,
    totalCents: 24300,
    couponAction: <Button variant="link" size="sm">
        Remover
      </Button>
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    paymentDiscountCents: 1245,
    totalCents: 25545
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    interestCents: 980,
    totalCents: 27770
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid max-w-sm gap-8">
      <OrderBreakdown subtotalCents={24900} shippingCents={null} couponCode={null} couponDiscountCents={0} paymentDiscountCents={0} interestCents={0} totalCents={null} />
      <OrderBreakdown subtotalCents={24900} shippingCents={0} couponCode="BEMVINDO10" couponDiscountCents={2490} paymentDiscountCents={1121} interestCents={0} totalCents={21289} couponAction={<Button variant="link" size="sm">
            Remover
          </Button>} />
      <OrderBreakdown subtotalCents={24900} shippingCents={1890} couponCode={null} couponDiscountCents={0} paymentDiscountCents={0} interestCents={980} totalCents={27770} />
    </div>
}`,...A.parameters?.docs?.source}}}})))()}M();export{A as AllVariants,w as ClubPlan,x as Default,C as DigitalOnly,S as FreeShipping,k as Interest,O as PaymentDiscount,T as ShippingNotQuoted,E as WithCoupon,D as WithCouponAction,j as __namedExportsOrder,b as default};