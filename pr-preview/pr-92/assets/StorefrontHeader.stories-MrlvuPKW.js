import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{f as n,p as r}from"./iframe-Beiculjt.js";import{a as i,n as a,o,r as s}from"./StorefrontHeader-BqXEWqNe.js";import{n as c,t as l}from"./Text-u5d8PBf7.js";import{n as u,t as d}from"./Heading-Bc7OvTrG.js";function f(e){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{...e}),(0,p.jsxs)(`main`,{id:`conteudo`,tabIndex:-1,className:`mx-auto grid max-w-6xl gap-4 px-4 py-12 outline-none md:px-6`,children:[(0,p.jsx)(d,{level:1,children:`Matrizes de bordado feitas com carinho`}),(0,p.jsx)(l,{tone:`muted`,children:`Arquivos prontos para a sua máquina, com entrega automática.`})]})]})}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),u(),c(),s(),o(),p=t(),m=[{href:`#inicio`,label:`Início`,current:!0},{label:`Loja`,links:[{href:`#todos`,label:`Todas as matrizes`},{href:`#infantil`,label:`Matrizes infantis`},{href:`#florais`,label:`Florais e delicados`},{href:`#monogramas`,label:`Monogramas`},{href:`#papelaria`,label:`Papelaria bordada`}]},{href:`#contato`,label:`Contato`},{href:`#quem-sou-eu`,label:`Quem sou eu`}],h=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${t}">${e}</svg>`)}`,g=h(`<circle cx="120" cy="60" r="56" fill="none" stroke="${r.brand[700].hex}" stroke-width="4"/><text x="120" y="70" font-family="serif" font-size="30" font-style="italic" text-anchor="middle" fill="${r.brand[900].hex}">Fio de Seda</text>`,`0 0 240 120`),_=h(`<defs><pattern id="p" width="48" height="48" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="5" fill="${r.brand[100].hex}"/><circle cx="36" cy="36" r="4" fill="${r.accent[100].hex}"/></pattern></defs><rect width="1280" height="320" fill="url(#p)"/>`,`0 0 1280 320`),v=e=>h(`<rect x="8" y="8" width="84" height="84" rx="24" fill="${e}"/><circle cx="50" cy="44" r="18" fill="${r.neutral[50].hex}"/>`,`0 0 100 100`),y=[{href:`#todos`,label:`Todos os produtos`,imageSrc:v(r.brand[300].hex)},{href:`#downloads`,label:`Fazer download`,imageSrc:v(r.info[300].hex)},{href:`#carrinho`,label:`Abrir carrinho`,imageSrc:v(r.accent[300].hex)}],b={variant:`illustrated`,logoSrc:g,patternImageSrc:_,shortcuts:y,instagramHref:`#instagram`,whatsappHref:`#whatsapp`},x={viewport:{options:{phone360:{name:`360 px`,styles:{width:`360px`,height:`800px`}}}}},S={title:`Organisms/StorefrontHeader`,component:a,tags:[`autodocs`],args:{variant:`classic`,storeName:`Ateliê Fio de Seda`,homeHref:`#inicio`,menu:m,searchHref:`#busca`,accountHref:`#minha-conta`,cartHref:`#carrinho`,cartCount:2,socialLinks:[{href:`#instagram`,label:`Instagram`},{href:`#whatsapp`,label:`WhatsApp`}]},argTypes:{variant:{control:`select`,options:i,description:`Estilo escolhido pelo lojista`},storeName:{control:`text`,description:`Nome da loja; vira o texto alternativo do logo`},logoSrc:{control:`text`,description:`Logo da loja; sem ele, o nome aparece em texto`},menu:{control:`object`,description:`Links e grupos (como “Loja” com as categorias)`},searchHref:{control:`text`,description:"Página de busca, que recebe `?q=`"},cartCount:{control:`number`,description:`Itens no carrinho, só no navegador`},socialLinks:{control:`object`,description:"Redes e contato da faixa do `classic`"},topBarText:{control:`text`,description:"`illustrated`: texto no meio da faixa de cima"},instagramHref:{control:`text`,description:"`illustrated`: link do perfil no Instagram"},whatsappHref:{control:`text`,description:"`illustrated`: link da conversa no WhatsApp"},patternImageSrc:{control:`text`,description:"`illustrated`: imagem clara de fundo atrás do logo (decorativa)"},shortcuts:{control:`object`,description:"`illustrated`: até 3 botões com foto `{ href, label, imageSrc }`"},accountLabel:{control:`text`,description:`“Entrar” ou “Minha conta”`},renderLink:{control:!1,description:"Renderiza os links internos (ex.: `Link`)"}},parameters:{layout:`fullscreen`,docs:{description:{component:"Cabeçalho da loja do comprador, com quatro estilos: `classic` (faixa de contato, logo, busca e ícones, e o menu embaixo), `centered` (logo no centro e menu embaixo), `minimal` (tudo numa linha, com a busca num ícone) e `illustrated` (faixa festonada com a conta, o texto de boas-vindas e as redes; busca em pílula, logo grande e até 3 botões com foto sobre um fundo decorativo; menu com borda pontilhada e o item atual em pílula). As cores vêm do tema da loja (use a toolbar **Marca**). O menu do celular e os grupos abrem com `<details>`, então a página do SSR funciona sem JavaScript; com JavaScript, Esc fecha o grupo aberto e seguir um link fecha o menu."}}},render:e=>(0,p.jsx)(f,{...e})},C={},w={args:{variant:`centered`}},T={args:{variant:`minimal`}},E={args:b},D={args:b,parameters:x,globals:{viewport:{value:`phone360`,isRotated:!1}}},O={args:{variant:`illustrated`,logoSrc:g,shortcuts:y.slice(0,1),instagramHref:`#instagram`,accountLabel:`Ana Souza`}},k={args:{variant:`illustrated`,topBarText:`Frete grátis acima de R$ 150`}},A={args:{variant:`illustrated`,patternImageSrc:h(`<rect width="1280" height="320" fill="${r.neutral[950].hex}"/>`,`0 0 1280 320`)}},j={args:{variant:`illustrated`},parameters:x,globals:{viewport:{value:`phone360`,isRotated:!1}}},M={parameters:{controls:{disable:!0}},render:e=>(0,p.jsxs)(`div`,{className:`grid gap-8`,children:[i.map(t=>(0,p.jsx)(a,{...e,...t===`illustrated`?b:{},variant:t,navLabel:`Principal (${t})`},t)),(0,p.jsx)(`main`,{id:`conteudo`,tabIndex:-1,className:`px-4 outline-none`,children:(0,p.jsx)(l,{tone:`muted`,children:`Conteúdo da página.`})})]})},N=[`Default`,`Centered`,`Minimal`,`Illustrated`,`IllustratedPhone`,`IllustratedOneShortcut`,`IllustratedPlain`,`IllustratedPatternWithoutLogo`,`IllustratedPlainPhone`,`AllVariants`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'centered'
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'minimal'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: ILLUSTRATED
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: ILLUSTRATED,
  parameters: PHONE_360,
  globals: {
    viewport: {
      value: 'phone360',
      isRotated: false
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'illustrated',
    logoSrc: LOGO,
    shortcuts: SHORTCUTS.slice(0, 1),
    instagramHref: '#instagram',
    accountLabel: 'Ana Souza'
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'illustrated',
    topBarText: 'Frete grátis acima de R$ 150'
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'illustrated',
    patternImageSrc: svg(\`<rect width="1280" height="320" fill="\${palette.neutral[950].hex}"/>\`, '0 0 1280 320')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div className="grid gap-8">
      {STOREFRONT_HEADER_VARIANTS.map(variant => <StorefrontHeader key={variant} {...args} {...variant === 'illustrated' ? ILLUSTRATED : {}} variant={variant} navLabel={\`Principal (\${variant})\`} />)}
      <main id="conteudo" tabIndex={-1} className="px-4 outline-none">
        <Text tone="muted">Conteúdo da página.</Text>
      </main>
    </div>
}`,...M.parameters?.docs?.source}}}})))()}P();export{M as AllVariants,w as Centered,C as Default,E as Illustrated,O as IllustratedOneShortcut,A as IllustratedPatternWithoutLogo,D as IllustratedPhone,k as IllustratedPlain,j as IllustratedPlainPhone,T as Minimal,N as __namedExportsOrder,S as default};