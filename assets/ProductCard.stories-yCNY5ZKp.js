import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{f as n,p as r}from"./iframe-BD-zvGQu.js";import{n as i,t as a}from"./ProductCard-C4U8ByLZ.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),i(),o=t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${r.brand[100].hex}"/><stop offset="1" stop-color="${r.brand[400].hex}"/></linearGradient></defs><rect width="4" height="4" fill="url(#g)"/></svg>`,l={name:`Matriz Ursinho com Balões`,priceCents:1490,compareAtPriceCents:1990,imageSrc:`data:image/svg+xml,${encodeURIComponent(c)}`,href:`#ursinho`},u={title:`Organisms/ProductCard`,component:a,tags:[`autodocs`],args:{product:l,layout:`vertical`,onAddToCart:s()},argTypes:{layout:{control:`select`,options:[`vertical`,`horizontal`,`centered`],description:`Foto em cima, ao lado, ou em cima com o texto centralizado`},product:{control:`object`,description:"`{ id?, name, description?, priceCents, compareAtPriceCents?, imageSrc, imageSrcSet?, href, pricePeriod?, priceFrom?, soldOut?, hasVariants? }`, em centavos; o `id` volta no `onAddToCart`"},imageSizes:{control:`text`,description:"`sizes` da foto: a largura que ela tem no layout"},imagePriority:{control:`boolean`,description:"Foto acima da dobra (primeira linha): carrega já, sem `lazy`"},soldOutLabel:{control:`text`,description:`Texto do selo de produto esgotado`},chooseOptionLabel:{control:`text`,description:`Texto do link de produto com opções`},onAddToCart:{control:!1,description:`Mostra “Adicionar ao carrinho”`},addToCartDisabled:{control:`boolean`,description:`Mostra o botão desativado, como antes da hidratação, quando o carrinho ainda não existe`},headingLevel:{control:`select`,options:[2,3,4,5,6]},renderLink:{control:!1,description:"Renderiza o link do nome (ex.: `Link`)"}},parameters:{docs:{description:{component:"Card de produto da loja: foto, nome, preço e o botão de adicionar ao carrinho (ou o link “Escolher opção”). O nome é o link e cobre o card todo, então o card ocupa uma parada do Tab (duas, com o link de opção); o botão ou o link fica por cima e é descrito pelo nome do produto. O preço chega em centavos e sai com `formatMoney`; com `compareAtPriceCents` maior, o card mostra o selo “Oferta!” e lê “De … por …”. Com `pricePeriod` (assinatura), mostra “A partir de R$ X/mês”, sem oferta e sem botão de carrinho. Com `priceFrom` (variações com preços diferentes; `priceCents` é o menor), mostra “A partir de R$ X” sem preço riscado nem selo, mantendo o botão ou link. Com `soldOut`, mostra o selo “Esgotado” sobre a foto (que fica mais clara), sem “Oferta!” e sem botão; o link continua abrindo o produto e o nome acessível do card vira “Nome, esgotado”. Com `hasVariants` (tamanho, cor…), o botão de carrinho dá lugar ao link “Escolher opção”, que abre a página do produto com o mesmo tamanho e posição; o nome acessível dele é “Escolher opção de Nome” e ele nunca chama `onAddToCart`."}}},decorators:[e=>(0,o.jsx)(`div`,{className:`max-w-xs`,children:(0,o.jsx)(e,{})})]},d={},f={args:{imagePriority:!0}},p={args:{layout:`horizontal`}},m={args:{layout:`horizontal`,product:{...l,description:`Pão brioche, dois hambúrgueres de 90 g, cheddar, cebola caramelizada, picles e molho da casa.`}}},h={args:{product:{...l,compareAtPriceCents:1490}}},g={args:{product:{...l,priceCents:0,compareAtPriceCents:1990}}},_={decorators:[e=>(0,o.jsx)(`div`,{className:`w-28`,children:(0,o.jsx)(e,{})})]},v={args:{addToCartDisabled:!0}},y={args:{product:{...l,name:`Curso de Matriz do Zero`,pricePeriod:`mês`}}},b={args:{product:{...l,hasVariants:!0,priceFrom:!0}}},x={args:{layout:`centered`}},S={args:{product:{...l,soldOut:!0}}},C={args:{layout:`horizontal`,product:{...l,soldOut:!0}}},w={args:{layout:`centered`,product:{...l,soldOut:!0}}},T={args:{product:{...l,hasVariants:!0}}},E={args:{layout:`horizontal`,product:{...l,hasVariants:!0}}},D={args:{layout:`centered`,product:{...l,hasVariants:!0}}},O={parameters:{controls:{disable:!0}},render:e=>(0,o.jsxs)(`div`,{className:`grid gap-6`,children:[(0,o.jsx)(a,{...e,layout:`vertical`}),(0,o.jsx)(a,{...e,layout:`horizontal`}),(0,o.jsx)(a,{...e,layout:`centered`}),(0,o.jsx)(a,{...e,layout:`vertical`,product:{...l,name:`Matriz Casal de Passarinhos`,compareAtPriceCents:1490}}),(0,o.jsx)(a,{...e,product:{...l,name:`Matriz Grátis`,priceCents:0}}),(0,o.jsx)(a,{...e,product:{...l,hasVariants:!0,priceFrom:!0}}),(0,o.jsx)(a,{...e,product:{...l,name:`Curso de Matriz do Zero`,pricePeriod:`mês`}}),(0,o.jsx)(a,{...e,layout:`vertical`,product:{...l,soldOut:!0}}),(0,o.jsx)(a,{...e,layout:`horizontal`,product:{...l,soldOut:!0}}),(0,o.jsx)(a,{...e,layout:`centered`,product:{...l,soldOut:!0}}),(0,o.jsx)(a,{...e,layout:`vertical`,product:{...l,hasVariants:!0}}),(0,o.jsx)(a,{...e,layout:`horizontal`,product:{...l,hasVariants:!0}}),(0,o.jsx)(a,{...e,layout:`centered`,product:{...l,hasVariants:!0}}),(0,o.jsx)(a,{...e,product:{...l,hasVariants:!0,soldOut:!0}}),(0,o.jsx)(a,{...e,product:{...l,hasVariants:!0,pricePeriod:`mês`}})]})},k=[`Default`,`PriorityImage`,`Horizontal`,`HorizontalWithDescription`,`FullPrice`,`Free`,`Narrow`,`AddToCartDisabled`,`Subscription`,`PriceFrom`,`Centered`,`SoldOut`,`SoldOutHorizontal`,`SoldOutCentered`,`VariantProduct`,`VariantProductHorizontal`,`VariantProductCentered`,`AllVariants`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    imagePriority: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'horizontal'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'horizontal',
    product: {
      ...PRODUCT,
      description: 'Pão brioche, dois hambúrgueres de 90 g, cheddar, cebola caramelizada, picles e molho da casa.'
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    product: {
      ...PRODUCT,
      compareAtPriceCents: 1490
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    product: {
      ...PRODUCT,
      priceCents: 0,
      compareAtPriceCents: 1990
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="w-28">
        <Story />
      </div>]
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    addToCartDisabled: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    product: {
      ...PRODUCT,
      name: 'Curso de Matriz do Zero',
      pricePeriod: 'mês'
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    product: {
      ...PRODUCT,
      hasVariants: true,
      priceFrom: true
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'centered'
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    product: {
      ...PRODUCT,
      soldOut: true
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'horizontal',
    product: {
      ...PRODUCT,
      soldOut: true
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'centered',
    product: {
      ...PRODUCT,
      soldOut: true
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    product: {
      ...PRODUCT,
      hasVariants: true
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'horizontal',
    product: {
      ...PRODUCT,
      hasVariants: true
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'centered',
    product: {
      ...PRODUCT,
      hasVariants: true
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
      hasVariants: true,
      priceFrom: true
    }} />
      <ProductCard {...args} product={{
      ...PRODUCT,
      name: 'Curso de Matriz do Zero',
      pricePeriod: 'mês'
    }} />
      <ProductCard {...args} layout="vertical" product={{
      ...PRODUCT,
      soldOut: true
    }} />
      <ProductCard {...args} layout="horizontal" product={{
      ...PRODUCT,
      soldOut: true
    }} />
      <ProductCard {...args} layout="centered" product={{
      ...PRODUCT,
      soldOut: true
    }} />
      <ProductCard {...args} layout="vertical" product={{
      ...PRODUCT,
      hasVariants: true
    }} />
      <ProductCard {...args} layout="horizontal" product={{
      ...PRODUCT,
      hasVariants: true
    }} />
      <ProductCard {...args} layout="centered" product={{
      ...PRODUCT,
      hasVariants: true
    }} />
      <ProductCard {...args} product={{
      ...PRODUCT,
      hasVariants: true,
      soldOut: true
    }} />
      <ProductCard {...args} product={{
      ...PRODUCT,
      hasVariants: true,
      pricePeriod: 'mês'
    }} />
    </div>
}`,...O.parameters?.docs?.source}}}})))()}A();export{v as AddToCartDisabled,O as AllVariants,x as Centered,d as Default,g as Free,h as FullPrice,p as Horizontal,m as HorizontalWithDescription,_ as Narrow,b as PriceFrom,f as PriorityImage,S as SoldOut,w as SoldOutCentered,C as SoldOutHorizontal,y as Subscription,T as VariantProduct,D as VariantProductCentered,E as VariantProductHorizontal,k as __namedExportsOrder,u as default};