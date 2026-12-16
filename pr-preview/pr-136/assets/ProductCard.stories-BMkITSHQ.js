import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{f as n,p as r}from"./iframe-e47i4IjM.js";import{n as i,t as a}from"./ProductCard-BJi72i59.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),o=t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${r.brand[100].hex}"/><stop offset="1" stop-color="${r.brand[400].hex}"/></linearGradient></defs><rect width="4" height="4" fill="url(#g)"/></svg>`,l={name:`Matriz Ursinho com Balões`,priceCents:1490,compareAtPriceCents:1990,imageSrc:`data:image/svg+xml,${encodeURIComponent(c)}`,href:`#ursinho`},u={title:`Organisms/ProductCard`,component:a,tags:[`autodocs`],args:{product:l,layout:`vertical`,onAddToCart:s()},argTypes:{layout:{control:`select`,options:[`vertical`,`horizontal`,`centered`],description:`Foto em cima, ao lado, ou em cima com o texto centralizado`},product:{control:`object`,description:"`{ id?, name, priceCents, compareAtPriceCents?, imageSrc, imageSrcSet?, href, pricePeriod? }`, em centavos; o `id` volta no `onAddToCart`"},onAddToCart:{control:!1,description:`Mostra “Adicionar ao carrinho”`},addToCartDisabled:{control:`boolean`,description:`Mostra o botão desativado, como antes da hidratação, quando o carrinho ainda não existe`},headingLevel:{control:`select`,options:[2,3,4,5,6]},renderLink:{control:!1,description:"Renderiza o link do nome (ex.: `Link`)"}},parameters:{docs:{description:{component:"Card de produto da loja: foto, nome, preço e o botão de adicionar ao carrinho. O nome é o link e cobre o card todo, então o card ocupa uma parada do Tab; o botão fica por cima e é descrito pelo nome do produto. O preço chega em centavos e sai com `formatMoney`; com `compareAtPriceCents` maior, o card mostra o selo “Oferta!” e lê “De … por …”. Com `pricePeriod` (assinatura), mostra “A partir de R$ X/mês”, sem oferta e sem botão de carrinho."}}},decorators:[e=>(0,o.jsx)(`div`,{className:`max-w-xs`,children:(0,o.jsx)(e,{})})]},d={},f={args:{layout:`horizontal`}},p={args:{product:{...l,compareAtPriceCents:1490}}},m={args:{product:{...l,priceCents:0,compareAtPriceCents:1990}}},h={decorators:[e=>(0,o.jsx)(`div`,{className:`w-28`,children:(0,o.jsx)(e,{})})]},g={args:{addToCartDisabled:!0}},_={args:{product:{...l,name:`Curso de Matriz do Zero`,pricePeriod:`mês`}}},v={args:{layout:`centered`}},y={parameters:{controls:{disable:!0}},render:e=>(0,o.jsxs)(`div`,{className:`grid gap-6`,children:[(0,o.jsx)(a,{...e,layout:`vertical`}),(0,o.jsx)(a,{...e,layout:`horizontal`}),(0,o.jsx)(a,{...e,layout:`centered`}),(0,o.jsx)(a,{...e,layout:`vertical`,product:{...l,name:`Matriz Casal de Passarinhos`,compareAtPriceCents:1490}}),(0,o.jsx)(a,{...e,product:{...l,name:`Matriz Grátis`,priceCents:0}}),(0,o.jsx)(a,{...e,product:{...l,name:`Curso de Matriz do Zero`,pricePeriod:`mês`}})]})},b=[`Default`,`Horizontal`,`FullPrice`,`Free`,`Narrow`,`AddToCartDisabled`,`Subscription`,`Centered`,`AllVariants`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'horizontal'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    product: {
      ...PRODUCT,
      compareAtPriceCents: 1490
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    product: {
      ...PRODUCT,
      priceCents: 0,
      compareAtPriceCents: 1990
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="w-28">
        <Story />
      </div>]
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    addToCartDisabled: true
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    product: {
      ...PRODUCT,
      name: 'Curso de Matriz do Zero',
      pricePeriod: 'mês'
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'centered'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div className="grid gap-6">
      <ProductCard {...args} layout="vertical" />
      <ProductCard {...args} layout="horizontal" />
      <ProductCard {...args} layout="centered" />
      <ProductCard {...args} layout="vertical" product={{
      ...PRODUCT,
      name: 'Matriz Casal de Passarinhos',
      compareAtPriceCents: 1490
    }} />
      <ProductCard {...args} product={{
      ...PRODUCT,
      name: 'Matriz Grátis',
      priceCents: 0
    }} />
      <ProductCard {...args} product={{
      ...PRODUCT,
      name: 'Curso de Matriz do Zero',
      pricePeriod: 'mês'
    }} />
    </div>
}`,...y.parameters?.docs?.source}}}})))()}x();export{g as AddToCartDisabled,y as AllVariants,v as Centered,d as Default,m as Free,p as FullPrice,f as Horizontal,h as Narrow,_ as Subscription,b as __namedExportsOrder,u as default};