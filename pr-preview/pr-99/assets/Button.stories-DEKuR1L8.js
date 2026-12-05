import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,t as r}from"./arrow-right-C_hMDdBN.js";import{n as i,t as a}from"./plus-DPp7628F.js";import{n as o,t as s}from"./trash-DDOrqv-_.js";import{n as c,t as l}from"./Text-u5d8PBf7.js";import{n as u,t as d}from"./Button-1IBmSh2x.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),i(),o(),c(),u(),f=t(),{fn:p}=__STORYBOOK_MODULE_TEST__,m=[`primary`,`secondary`,`outline`,`ghost`,`destructive`,`link`],h=[`sm`,`md`,`lg`],g={primary:`Publicar loja`,secondary:`Ver detalhes`,outline:`Editar produto`,ghost:`Cancelar`,destructive:`Excluir produto`,link:`Ver todos os pedidos`},_={title:`Atoms/Button`,component:d,tags:[`autodocs`],args:{children:`Comprar agora`,variant:`primary`,size:`md`,disabled:!1,loading:!1,onClick:p()},argTypes:{variant:{control:`select`,options:m,description:`Estilo visual`},size:{control:`select`,options:[...h,`icon`],description:`Tamanho`},disabled:{control:`boolean`,description:`Desativa o botão e tira do foco`},loading:{control:`boolean`,description:`Mostra o indicador de carregamento e bloqueia o clique, sem perder o foco`},asChild:{table:{disable:!0}},children:{control:`text`,description:`Texto do botão: comece com um verbo`}}},v={},y={args:{variant:`secondary`,children:g.secondary}},b={args:{variant:`outline`,children:g.outline}},x={args:{variant:`ghost`,children:g.ghost}},S={args:{variant:`destructive`,children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{"aria-hidden":`true`}),g.destructive]})}},C={args:{variant:`link`,children:g.link}},w={args:{children:(0,f.jsxs)(f.Fragment,{children:[`Cadastrar meu primeiro produto`,(0,f.jsx)(r,{"aria-hidden":`true`})]})}},T={args:{size:`icon`,"aria-label":`Adicionar produto`,children:(0,f.jsx)(a,{"aria-hidden":`true`})}},E={args:{disabled:!0,children:`Publicar loja`}},D={args:{loading:!0,children:`Salvando produto`}},O={args:{variant:`outline`},render:e=>(0,f.jsx)(d,{...e,asChild:!0,children:(0,f.jsx)(`a`,{href:`#pedidos`,children:`Ver meus pedidos`})})},k={args:{variant:`outline`,size:`lg`,children:`Doceria e Confeitaria Artesanal da Vó Maria — Unidade Centro, Shopping Vila Mariana`},parameters:{viewport:{options:{phone360:{name:`360 px`,styles:{width:`360px`,height:`800px`}}}}},globals:{viewport:{value:`phone360`,isRotated:!1}}},A={...k,args:{...k.args,children:`MinhaLojaDeRoupasFemininasEAcessoriosDaVilaMariana`}},j={args:{variant:`link`,size:`sm`,children:g.link},render:e=>(0,f.jsxs)(`div`,{className:`flex flex-col items-start gap-1`,children:[(0,f.jsx)(l,{children:`Você ainda não recebeu pedidos hoje.`}),(0,f.jsx)(d,{...e})]})},M={parameters:{controls:{disable:!0}},render:()=>(0,f.jsx)(`div`,{className:`flex flex-col gap-6`,children:m.map(e=>(0,f.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[h.map(t=>(0,f.jsx)(d,{variant:e,size:t,children:g[e]},t)),(0,f.jsx)(d,{variant:e,size:`icon`,"aria-label":`Adicionar (${e})`,children:(0,f.jsx)(a,{"aria-hidden":`true`})}),(0,f.jsx)(d,{variant:e,disabled:!0,children:`Indisponível`}),(0,f.jsx)(d,{variant:e,loading:!0,children:`Salvando`})]},e))})},N=[`Default`,`Secondary`,`Outline`,`Ghost`,`Destructive`,`Link`,`WithIcon`,`IconOnly`,`Disabled`,`Loading`,`AsLink`,`LongLabel`,`LongWord`,`LinkInText`,`AllVariants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    children: VARIANT_LABELS.secondary
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    children: VARIANT_LABELS.outline
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'ghost',
    children: VARIANT_LABELS.ghost
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'destructive',
    children: <>
        <Trash aria-hidden="true" />
        {VARIANT_LABELS.destructive}
      </>
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'link',
    children: VARIANT_LABELS.link
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        Cadastrar meu primeiro produto
        <ArrowRight aria-hidden="true" />
      </>
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'icon',
    'aria-label': 'Adicionar produto',
    children: <Plus aria-hidden="true" />
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: 'Publicar loja'
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    children: 'Salvando produto'
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outline'
  },
  render: args => <Button {...args} asChild>
      <a href="#pedidos">Ver meus pedidos</a>
    </Button>
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    size: 'lg',
    children: 'Doceria e Confeitaria Artesanal da Vó Maria — Unidade Centro, Shopping Vila Mariana'
  },
  parameters: {
    viewport: {
      options: {
        phone360: {
          name: '360 px',
          styles: {
            width: '360px',
            height: '800px'
          }
        }
      }
    }
  },
  globals: {
    viewport: {
      value: 'phone360',
      isRotated: false
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...LongLabel,
  args: {
    ...LongLabel.args,
    children: 'MinhaLojaDeRoupasFemininasEAcessoriosDaVilaMariana'
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'link',
    size: 'sm',
    children: VARIANT_LABELS.link
  },
  render: args => <div className="flex flex-col items-start gap-1">
      <Text>Você ainda não recebeu pedidos hoje.</Text>
      <Button {...args} />
    </div>
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-6">
      {VARIANTS.map(variant => <div key={variant} className="flex flex-wrap items-center gap-3">
          {SIZES.map(size => <Button key={size} variant={variant} size={size}>
              {VARIANT_LABELS[variant]}
            </Button>)}
          <Button variant={variant} size="icon" aria-label={\`Adicionar (\${variant})\`}>
            <Plus aria-hidden="true" />
          </Button>
          <Button variant={variant} disabled>
            Indisponível
          </Button>
          <Button variant={variant} loading>
            Salvando
          </Button>
        </div>)}
    </div>
}`,...M.parameters?.docs?.source}}}})))()}P();export{M as AllVariants,O as AsLink,v as Default,S as Destructive,E as Disabled,x as Ghost,T as IconOnly,C as Link,j as LinkInText,D as Loading,k as LongLabel,A as LongWord,b as Outline,y as Secondary,w as WithIcon,N as __namedExportsOrder,_ as default};