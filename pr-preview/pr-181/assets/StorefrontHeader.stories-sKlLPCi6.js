import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{f as n,p as r}from"./iframe-DGE5sjz8.js";import{a as i,n as a,o,r as s,s as c}from"./StorefrontHeader-CKAF3RjB.js";import{n as l,t as u}from"./Text-fd5dIxbI.js";import{n as d,t as f}from"./Heading-SdsDRI7d.js";function p(e){return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(a,{...e}),(0,m.jsxs)(`main`,{id:`conteudo`,tabIndex:-1,className:`mx-auto grid max-w-6xl gap-4 px-4 py-12 outline-none md:px-6`,children:[(0,m.jsx)(f,{level:1,children:`Matrizes de bordado feitas com carinho`}),(0,m.jsx)(u,{tone:`muted`,children:`Arquivos prontos para a sua máquina, com entrega automática.`})]})]})}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{n(),d(),l(),s(),c(),m=t(),h=[{href:`#inicio`,label:`Início`,current:!0},{label:`Loja`,links:[{href:`#todos`,label:`Todas as matrizes`},{href:`#infantil`,label:`Matrizes infantis`},{href:`#florais`,label:`Florais e delicados`},{href:`#monogramas`,label:`Monogramas`},{href:`#papelaria`,label:`Papelaria bordada`}]},{href:`#contato`,label:`Contato`},{href:`#quem-sou-eu`,label:`Quem sou eu`}],g=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${t}">${e}</svg>`)}`,_=g(`<circle cx="120" cy="60" r="56" fill="none" stroke="${r.brand[700].hex}" stroke-width="4"/><text x="120" y="70" font-family="serif" font-size="30" font-style="italic" text-anchor="middle" fill="${r.brand[900].hex}">Fio de Seda</text>`,`0 0 240 120`),v=g(`<circle cx="30" cy="30" r="12" fill="${r.brand[100].hex}"/><circle cx="90" cy="90" r="10" fill="${r.accent[100].hex}"/>`,`0 0 120 120`),y=e=>g(`<rect x="8" y="8" width="84" height="84" rx="24" fill="${e}"/><circle cx="50" cy="44" r="18" fill="${r.neutral[50].hex}"/>`,`0 0 100 100`),b=[{href:`#todos`,label:`Todos os produtos`,imageSrc:y(r.brand[300].hex)},{href:`#downloads`,label:`Fazer download`,imageSrc:y(r.info[300].hex)},{href:`#carrinho`,label:`Abrir carrinho`,imageSrc:y(r.accent[300].hex)}],x={variant:`illustrated`,logoSrc:_,patternImageSrc:v,shortcuts:b,instagramHref:`#instagram`,whatsappHref:`#whatsapp`},S={variant:`stitched`,logoSrc:_,mascotImageSrc:y(r.accent[300].hex),contactEmail:`contato@fiodeseda.example`,registerHref:`#cadastro`,facebookHref:`#facebook`,instagramHref:`#instagram`,youtubeHref:`#youtube`,pinterestHref:`#pinterest`,tiktokHref:`#tiktok`},C={viewport:{options:{phone360:{name:`360 px`,styles:{width:`360px`,height:`800px`}}}}},w={title:`Organisms/StorefrontHeader`,component:a,tags:[`autodocs`],args:{variant:`classic`,storeName:`Ateliê Fio de Seda`,homeHref:`#inicio`,menu:h,searchHref:`#busca`,accountHref:`#minha-conta`,cartHref:`#carrinho`,cartCount:2,socialLinks:[{href:`#instagram`,label:`Instagram`},{href:`#whatsapp`,label:`WhatsApp`}]},argTypes:{variant:{control:`select`,options:o,description:`Estilo escolhido pelo lojista`},storeName:{control:`text`,description:`Nome da loja; vira o texto alternativo do logo`},logoSrc:{control:`text`,description:`Logo da loja; sem ele, o nome aparece em texto`},secondaryLogoSrc:{control:`text`,description:"`stitched`: logo da faixa no celular, sem a pílula branca; precisa de `logoSrc`"},secondaryLogoImage:{control:`object`,description:"`logoSrcSet`, `logoWidth`, `logoHeight` e `logoSizes` do `secondaryLogoSrc`"},logoSrcSet:{control:`text`,description:"Larguras do pipeline do logo (`…/320.webp 320w, …/640.webp 640w`); com `logoWidth` e `logoHeight`, o `sizes` sai da proporção"},logoWidth:{control:`number`,description:"Largura intrínseca do `logoSrc`; reserva a caixa, sem salto de layout"},logoHeight:{control:`number`,description:"Altura intrínseca do `logoSrc`"},logoSizes:{control:`text`,description:"Substitui o `sizes` calculado pela proporção do logo"},menu:{control:`object`,description:`Links e grupos (como “Loja” com as categorias)`},searchHref:{control:`text`,description:"Página de busca, que recebe `?q=`"},cartCount:{control:`number`,description:`Itens no carrinho, só no navegador`},socialLinks:{control:`object`,description:"Redes e contato da faixa do `classic`"},topBarText:{control:`text`,description:"`illustrated`: texto no meio da faixa de cima"},instagramHref:{control:`text`,description:"`illustrated` e `stitched`: link do perfil no Instagram"},whatsappHref:{control:`text`,description:"`illustrated` e `stitched`: link da conversa no WhatsApp"},facebookHref:{control:`text`,description:"`stitched`: link do Facebook"},youtubeHref:{control:`text`,description:"`stitched`: link do YouTube"},pinterestHref:{control:`text`,description:"`stitched`: link do Pinterest"},tiktokHref:{control:`text`,description:"`stitched`: link do TikTok"},registerHref:{control:`text`,description:"`stitched`: cadastro; omita com o comprador logado"},registerLabel:{control:`text`,description:"`stitched`: texto do cadastro"},contactEmail:{control:`text`,description:"`stitched`: e-mail da loja"},mascotImageSrc:{control:`text`,description:"`stitched`: mascote (decorativo)"},patternImageSrc:{control:`text`,description:"`illustrated`: ladrilho claro repetido atrás do logo, a 120 px (decorativo)"},surface:{control:`select`,options:i,description:"`illustrated`: cor do fundo atrás do logo, embaixo do ladrilho quando houver"},shortcuts:{control:`object`,description:"`illustrated`: até 3 botões com foto `{ href, label, imageSrc }`"},accountLabel:{control:`text`,description:`“Entrar” ou “Minha conta”`},renderLink:{control:!1,description:"Renderiza os links internos (ex.: `Link`)"}},parameters:{layout:`fullscreen`,docs:{description:{component:"Cabeçalho da loja do comprador, com cinco estilos: `classic` (faixa de contato, logo, busca e ícones, e o menu embaixo), `centered` (logo no centro e menu embaixo), `minimal` (tudo numa linha, com a busca num ícone) `stitched` (e-mail e redes no topo, logo, nome com busca e contas, mascote opcional e menu numa faixa pontilhada que, no celular, envolve menu, logo e sacola) e `illustrated` (faixa festonada com a conta, o texto de boas-vindas e as redes; busca em pílula, logo grande e até 3 botões com foto sobre um fundo decorativo; menu com borda pontilhada e o item atual em pílula). As cores vêm do tema da loja (use a toolbar **Marca**). O menu do celular e os grupos abrem com `<details>`, então a página do SSR funciona sem JavaScript; com JavaScript, Esc fecha o grupo aberto e seguir um link fecha o menu."}}},render:e=>(0,m.jsx)(p,{...e})},T={},E={args:{variant:`centered`}},D={args:{variant:`minimal`}},O={args:x},k={args:S},A={args:S,parameters:C,globals:{viewport:{value:`phone360`,isRotated:!1}}},j={args:{...S,secondaryLogoSrc:y(r.brand[500].hex)},globals:{store:`coruja`}},M={...j,parameters:C,globals:{store:`coruja`,viewport:{value:`phone360`,isRotated:!1}}},N={args:{variant:`stitched`,accountLabel:`Ana Souza`}},P={args:{...x,logoSrcSet:`${_} 320w`,logoWidth:240,logoHeight:120}},F={args:x,parameters:C,globals:{viewport:{value:`phone360`,isRotated:!1}}},I={args:{variant:`illustrated`,logoSrc:_,shortcuts:b.slice(0,1),instagramHref:`#instagram`,accountLabel:`Ana Souza`}},L={args:{variant:`illustrated`,topBarText:`Frete grátis acima de R$ 150`}},R={args:{variant:`illustrated`,patternImageSrc:g(`<rect width="120" height="120" fill="${r.neutral[950].hex}"/>`,`0 0 120 120`)}},z={args:{variant:`illustrated`},parameters:C,globals:{viewport:{value:`phone360`,isRotated:!1}}},B=e=>({args:{variant:`illustrated`,shortcuts:b,instagramHref:`#instagram`,surface:e},parameters:C,globals:{store:`algodao`,viewport:{value:`phone360`,isRotated:!1}}}),V=B(`background`),H=B(`primary-soft`),U=B(`secondary`),W=B(`accent`),G=B(`muted`),K={args:{...x,surface:`primary-soft`},globals:{store:`algodao`}},q={parameters:{controls:{disable:!0}},render:e=>(0,m.jsxs)(`div`,{className:`grid gap-8`,children:[o.map(t=>(0,m.jsx)(a,{...e,...t===`illustrated`?x:{},...t===`stitched`?S:{},variant:t,navLabel:`Principal (${t})`},t)),(0,m.jsx)(`main`,{id:`conteudo`,tabIndex:-1,className:`px-4 outline-none`,children:(0,m.jsx)(u,{tone:`muted`,children:`Conteúdo da página.`})})]})},J=[`Default`,`Centered`,`Minimal`,`Illustrated`,`Stitched`,`StitchedPhone`,`StitchedSecondaryLogo`,`StitchedSecondaryLogoPhone`,`StitchedPlain`,`IllustratedSizedLogo`,`IllustratedPhone`,`IllustratedOneShortcut`,`IllustratedPlain`,`IllustratedPatternWithoutLogo`,`IllustratedPlainPhone`,`IllustratedOnBackground`,`IllustratedOnPrimarySoft`,`IllustratedOnSecondary`,`IllustratedOnAccent`,`IllustratedOnMuted`,`IllustratedPatternOnSurface`,`AllVariants`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'centered'
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'minimal'
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: ILLUSTRATED
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: STITCHED
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: STITCHED,
  parameters: PHONE_360,
  globals: {
    viewport: {
      value: 'phone360',
      isRotated: false
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...STITCHED,
    secondaryLogoSrc: art(palette.brand[500].hex)
  },
  globals: {
    store: 'coruja'
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...StitchedSecondaryLogo,
  parameters: PHONE_360,
  globals: {
    store: 'coruja',
    viewport: {
      value: 'phone360',
      isRotated: false
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'stitched',
    accountLabel: 'Ana Souza'
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    ...ILLUSTRATED,
    logoSrcSet: \`\${LOGO} 320w\`,
    logoWidth: 240,
    logoHeight: 120
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: ILLUSTRATED,
  parameters: PHONE_360,
  globals: {
    viewport: {
      value: 'phone360',
      isRotated: false
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'illustrated',
    logoSrc: LOGO,
    shortcuts: SHORTCUTS.slice(0, 1),
    instagramHref: '#instagram',
    accountLabel: 'Ana Souza'
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'illustrated',
    topBarText: 'Frete grátis acima de R$ 150'
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'illustrated',
    patternImageSrc: svg(\`<rect width="120" height="120" fill="\${palette.neutral[950].hex}"/>\`, '0 0 120 120')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'illustrated'
  },
  parameters: PHONE_360,
  globals: {
    viewport: {
      value: 'phone360',
      isRotated: false
    }
  }
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`onSurface('background')`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`onSurface('primary-soft')`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`onSurface('secondary')`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`onSurface('accent')`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`onSurface('muted')`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...ILLUSTRATED,
    surface: 'primary-soft'
  },
  globals: {
    store: 'algodao'
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div className="grid gap-8">
      {STOREFRONT_HEADER_VARIANTS.map(variant => <StorefrontHeader key={variant} {...args} {...variant === 'illustrated' ? ILLUSTRATED : {}} {...variant === 'stitched' ? STITCHED : {}} variant={variant} navLabel={\`Principal (\${variant})\`} />)}
      <main id="conteudo" tabIndex={-1} className="px-4 outline-none">
        <Text tone="muted">Conteúdo da página.</Text>
      </main>
    </div>
}`,...q.parameters?.docs?.source}}}})))()}Y();export{q as AllVariants,E as Centered,T as Default,O as Illustrated,W as IllustratedOnAccent,V as IllustratedOnBackground,G as IllustratedOnMuted,H as IllustratedOnPrimarySoft,U as IllustratedOnSecondary,I as IllustratedOneShortcut,K as IllustratedPatternOnSurface,R as IllustratedPatternWithoutLogo,F as IllustratedPhone,L as IllustratedPlain,z as IllustratedPlainPhone,P as IllustratedSizedLogo,D as Minimal,k as Stitched,A as StitchedPhone,N as StitchedPlain,j as StitchedSecondaryLogo,M as StitchedSecondaryLogoPhone,J as __namedExportsOrder,w as default};