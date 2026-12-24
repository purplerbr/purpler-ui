import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DvvP-0SR.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{f as r,p as i}from"./iframe-CiPLVU0d.js";import{i as a,n as o,r as s,t as c}from"./dist-B_AVbWwA.js";import{n as l,t as u}from"./Heading-SdsDRI7d.js";import{n as d,t as f}from"./ProductCard-k2djp39G.js";var p,m,h,g;function _(){return(_=e((()=>{o(),p=[`grid`,`carousel`,`compact`,`centered`],m=c(`mx-auto grid w-full max-w-6xl gap-6 px-4 py-10 font-sans text-foreground md:px-6`),h=c(``,{variants:{variant:{grid:`grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6`,carousel:[`flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-3 md:gap-6`,`scroll-smooth motion-reduce:scroll-auto *:w-44 *:shrink-0 *:snap-start md:*:w-60`,`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`],compact:`grid gap-3 md:grid-cols-2 md:gap-6`,centered:`mx-auto grid w-full grid-cols-2 gap-3 @2xl:gap-6`}},defaultVariants:{variant:`grid`}}),g=[`max-w-68 grid-cols-1`,`max-w-140`,`max-w-140 @2xl:max-w-216 @2xl:grid-cols-3`,`max-w-140 @4xl:max-w-6xl @4xl:grid-cols-4`,`max-w-140 @2xl:max-w-216 @2xl:grid-cols-3 @4xl:max-w-364 @4xl:grid-cols-5`]})))()}function v({className:e,variant:t=`grid`,title:n,eyebrow:r,products:i,onAddToCart:a,addToCartDisabled:o,renderLink:c,headingLevel:l=2,saleLabel:d,soldOutLabel:p,addToCartLabel:_,chooseOptionLabel:v,solidAction:w,priorityCount:T=0,...E}){let D=(0,y.useId)();if(i.length===0)return null;let O=t===`centered`,k=g[Math.min(i.length,5)-1];return(0,b.jsxs)(`section`,{"data-slot":`product-showcase`,"data-variant":t,"aria-labelledby":D,className:s(m(),O&&`@container`,e),...E,children:[(0,b.jsxs)(u,{id:D,level:l,size:`title-2`,className:O?`text-center`:void 0,children:[r?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(`span`,{className:s(`block font-sans font-normal`,O?`text-title-3`:`text-body-lg`),children:r}),` `]}):null,O?(0,b.jsx)(`span`,{className:`block uppercase`,children:n}):n]}),(0,b.jsx)(`ul`,{tabIndex:t===`carousel`?0:void 0,"aria-labelledby":D,className:s(h({variant:t}),O&&k),children:i.map((e,n)=>(0,b.jsx)(`li`,{children:(0,b.jsx)(f,{product:e,layout:S[t],imageSizes:x[t],imagePriority:n<T,headingLevel:C[l],onAddToCart:a,addToCartDisabled:o,renderLink:c,saleLabel:d,soldOutLabel:p,addToCartLabel:_,chooseOptionLabel:v,solidAction:w})},e.href))})]})}var y,b,x,S,C;function w(){return(w=e((()=>{y=t(),l(),a(),d(),_(),b=n(),x={grid:`(min-width: 48rem) min(25vw, 15rem), calc(50vw - 2.875rem)`,carousel:`(min-width: 48rem) 13.5rem, 9.5rem`,compact:`(min-width: 48rem) 7rem, 6rem`,centered:`(min-width: 48rem) 15.5rem, calc(50vw - 2.875rem)`},S={grid:`vertical`,carousel:`vertical`,compact:`horizontal`,centered:`centered`},C={1:2,2:3,3:4,4:5,5:6,6:6},v.__docgenInfo={description:`Featured products under the merchant's title, as a grid, a scrolling row, compact cards or a
centered grid with a two-line title.`,methods:[],displayName:`ProductShowcase`,props:{variant:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof PRODUCT_SHOWCASE_VARIANTS)[number]`},description:``,defaultValue:{value:`'grid'`,computed:!1}},title:{required:!0,tsType:{name:`string`},description:"Set by the merchant, such as “Confira nossos lançamentos”; `centered` shows it in capitals."},eyebrow:{required:!1,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:`Smaller line above the title, such as “Confira nossos” over “Lançamentos ♥”.`},products:{required:!0,tsType:{name:`unknown`},description:``},onAddToCart:{required:!1,tsType:{name:`intersection['onAddToCart']`,raw:`ProductCardProps['onAddToCart']`},description:``},addToCartDisabled:{required:!1,tsType:{name:`intersection['addToCartDisabled']`,raw:`ProductCardProps['addToCartDisabled']`},description:``},renderLink:{required:!1,tsType:{name:`union`,raw:`StorefrontRenderLink | undefined`,elements:[{name:`signature`,type:`function`,raw:`(props: StorefrontLinkProps) => ReactElement`,signature:{arguments:[{type:{name:`StorefrontLinkProps`},name:`props`}],return:{name:`ReactElement`}}},{name:`undefined`}]},description:``},headingLevel:{required:!1,tsType:{name:`union`,raw:`1 | 2 | 3 | 4 | 5 | 6`,elements:[{name:`literal`,value:`1`},{name:`literal`,value:`2`},{name:`literal`,value:`3`},{name:`literal`,value:`4`},{name:`literal`,value:`5`},{name:`literal`,value:`6`}]},description:``,defaultValue:{value:`2`,computed:!1}},saleLabel:{required:!1,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:``},soldOutLabel:{required:!1,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:``},addToCartLabel:{required:!1,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:``},chooseOptionLabel:{required:!1,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:``},solidAction:{required:!1,tsType:{name:`union`,raw:`boolean | undefined`,elements:[{name:`boolean`},{name:`undefined`}]},description:"`centered` only: a solid primary button instead of the dashed label."},priorityCount:{required:!1,tsType:{name:`number`},description:`First N photos load at once; use it when the showcase is above the fold. The rest stay lazy.`,defaultValue:{value:`0`,computed:!1}}}}})))()}function T(e,t){let n=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${e}"/><stop offset="1" stop-color="${t}"/></linearGradient></defs><rect width="4" height="4" fill="url(#g)"/></svg>`;return`data:image/svg+xml,${encodeURIComponent(n)}`}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{r(),w(),_(),E=n(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=[{name:`Matriz Ursinho com Balões`,priceCents:1490,compareAtPriceCents:1990,imageSrc:T(i.brand[100].hex,i.brand[400].hex),href:`#ursinho`},{name:`Matriz Guirlanda de Natal com Laço`,priceCents:1990,compareAtPriceCents:2490,imageSrc:T(i.success[100].hex,i.success[500].hex),href:`#guirlanda`},{name:`Monograma Floral de A a Z (26 letras)`,priceCents:4990,compareAtPriceCents:6990,imageSrc:T(i.accent[100].hex,i.accent[400].hex),href:`#monograma`},{name:`Matriz Casal de Passarinhos`,priceCents:1290,imageSrc:T(i.info[100].hex,i.info[400].hex),href:`#passarinhos`}],k=[...O,{name:`Matriz Coelhinho Sonhador`,priceCents:2790,compareAtPriceCents:3990,imageSrc:T(i.warning[100].hex,i.warning[400].hex),href:`#coelhinho`}],A={viewport:{options:{phone360:{name:`360 px`,styles:{width:`360px`,height:`800px`}}}}},j={variant:`centered`,eyebrow:`Confira nossos`,title:`Lançamentos ♥`,products:k},M={title:`Organisms/ProductShowcase`,component:v,tags:[`autodocs`],args:{variant:`grid`,title:`Confira nossos lançamentos ♥`,products:O,onAddToCart:D()},argTypes:{variant:{control:`select`,options:p,description:`Estilo escolhido pelo lojista`},title:{control:`text`,description:`Título da vitrine, definido pelo lojista`},eyebrow:{control:`text`,description:`Linha menor acima do título, como “Confira nossos” (opcional)`},products:{control:`object`,description:"`{ name, priceCents, compareAtPriceCents?, imageSrc, imageSrcSet?, href, soldOut?, hasVariants? }`, em centavos"},onAddToCart:{control:!1,description:"Mostra “Adicionar ao carrinho” em cada card; produto com `hasVariants` mostra o link “Escolher opção”"},priorityCount:{control:`number`,description:"Quantas primeiras fotos carregam já (vitrine acima da dobra); as demais ficam `lazy`"},renderLink:{control:!1,description:"Renderiza os links (ex.: `Link`)"}},parameters:{layout:`fullscreen`,docs:{description:{component:"Vitrine de produtos em destaque. `grid` usa até quatro colunas, `carousel` rola numa linha, `compact` usa cards horizontais e `centered` centraliza as colunas conforme o espaço disponível na seção e a quantidade de produtos. O título de `centered` pode ter uma linha acima do texto principal, em `eyebrow`. O preço riscado e o selo “Oferta!” aparecem quando `compareAtPriceCents` é maior que o preço. Produto com `soldOut` mostra o selo “Esgotado” no lugar da oferta e não tem botão de carrinho. Produto com `hasVariants` troca o botão de carrinho pelo link “Escolher opção”, que abre o produto."}}}},N={},P={args:{products:O.map((e,t)=>t===1?{...e,soldOut:!0}:e)}},F={args:{products:O.map((e,t)=>t===1?{...e,hasVariants:!0}:e)}},I={args:{variant:`carousel`,products:[...O,...O.map(e=>({...e,href:`${e.href}-2`}))]}},L={args:{variant:`compact`}},R={args:j},z={args:{...j,products:O}},B={args:{...j,products:O},decorators:[e=>(0,E.jsx)(`div`,{className:`mx-auto max-w-lg`,children:e()})]},V={args:j,parameters:A,globals:{viewport:{value:`phone360`,isRotated:!1}}},H={args:{variant:`centered`,title:`Mais vendidos! ★`,products:k}},U={parameters:{controls:{disable:!0}},render:e=>(0,E.jsx)(`div`,{className:`grid gap-8`,children:p.map(t=>(0,E.jsx)(v,{...e,variant:t,title:`${e.title} (${t})`},t))})},W=[`Default`,`WithSoldOut`,`WithVariantProduct`,`Carousel`,`Compact`,`Centered`,`CenteredFour`,`CenteredNarrowPreview`,`CenteredPhone`,`CenteredWithoutEyebrow`,`AllVariants`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    products: PRODUCTS.map((p, i) => i === 1 ? {
      ...p,
      soldOut: true
    } : p)
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    products: PRODUCTS.map((p, i) => i === 1 ? {
      ...p,
      hasVariants: true
    } : p)
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'carousel',
    products: [...PRODUCTS, ...PRODUCTS.map(p => ({
      ...p,
      href: \`\${p.href}-2\`
    }))]
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'compact'
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: CENTERED
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ...CENTERED,
    products: PRODUCTS
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...CENTERED,
    products: PRODUCTS
  },
  decorators: [Story => <div className="mx-auto max-w-lg">{Story()}</div>]
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: CENTERED,
  parameters: PHONE_360,
  globals: {
    viewport: {
      value: 'phone360',
      isRotated: false
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'centered',
    title: 'Mais vendidos! ★',
    products: FIVE
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div className="grid gap-8">
      {PRODUCT_SHOWCASE_VARIANTS.map(variant => <ProductShowcase key={variant} {...args} variant={variant} title={\`\${args.title} (\${variant})\`} />)}
    </div>
}`,...U.parameters?.docs?.source}}}})))()}G();export{U as AllVariants,I as Carousel,R as Centered,z as CenteredFour,B as CenteredNarrowPreview,V as CenteredPhone,H as CenteredWithoutEyebrow,L as Compact,N as Default,P as WithSoldOut,F as WithVariantProduct,W as __namedExportsOrder,M as default};