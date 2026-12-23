import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,c as r,i,l as a,n as o,o as s,r as c,s as l,t as u,u as d}from"./AlertDialog-DbvoK1A-.js";import{n as f,t as p}from"./Button-BLjfvPa1.js";function m({variant:e=`destructive`,loading:t=!1,defaultOpen:d=!1}){let f=e===`primary`?_.primary:_.destructive;return(0,h.jsxs)(u,{defaultOpen:d,children:[(0,h.jsx)(a,{asChild:!0,children:(0,h.jsx)(p,{variant:`outline`,children:f.trigger})}),(0,h.jsxs)(i,{children:[(0,h.jsxs)(l,{children:[(0,h.jsx)(r,{children:f.title}),(0,h.jsx)(n,{children:f.description})]}),(0,h.jsxs)(s,{children:[(0,h.jsx)(c,{children:f.cancel}),(0,h.jsx)(o,{variant:e,loading:t,children:f.action})]})]})]})}var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{f(),d(),h=t(),g=[`primary`,`destructive`],_={primary:{trigger:`Trocar de plano`,title:`Trocar para o plano Profissional?`,description:`A nova cobrança começa no próximo ciclo da assinatura.`,cancel:`Voltar`,action:`Trocar de plano`},destructive:{trigger:`Cancelar assinatura`,title:`Cancelar a assinatura?`,description:`A loja volta ao plano Básico no fim do ciclo atual.`,cancel:`Manter assinatura`,action:`Cancelar assinatura`}},v={title:`Molecules/AlertDialog`,component:o,tags:[`autodocs`],args:{variant:`destructive`,loading:!1},argTypes:{variant:{control:`select`,options:g,description:"Variante do Button na ação; `destructive` quando não dá para desfazer"},loading:{control:`boolean`,description:`Enquanto a ação roda: mostra o indicador, mantém o foco e não fecha nem dispara`}},parameters:{docs:{description:{component:"Confirmação sobre o AlertDialog do Radix: prende o foco, começa no botão de cancelar, fecha com Esc e devolve o foco a quem o abriu. Clicar fora não fecha. Todo diálogo precisa de `AlertDialogTitle` e `AlertDialogDescription`. A ação fecha o diálogo no clique; para esperar uma requisição, chame `event.preventDefault()` no `onClick`, controle o diálogo por `open` e `onOpenChange` e passe `loading` à ação enquanto a requisição roda: o botão mantém o foco, mostra o indicador e ignora novos cliques."}}},render:({variant:e,loading:t})=>(0,h.jsx)(m,{variant:e,loading:t})},y={},b={render:({variant:e,loading:t})=>(0,h.jsx)(m,{variant:e,loading:t,defaultOpen:!0})},x={...b,args:{loading:!0}},S={args:{variant:`primary`}},C={parameters:{controls:{disable:!0}},render:()=>(0,h.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:g.map(e=>(0,h.jsx)(m,{variant:e},e))})},w=[`Default`,`Open`,`Loading`,`Primary`,`AllVariants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: ({
    variant,
    loading
  }) => <Example variant={variant} loading={loading} defaultOpen />
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...Open,
  args: {
    loading: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary'
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap gap-3">
      {ACTION_VARIANTS.map(variant => <Example key={variant} variant={variant} />)}
    </div>
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as AllVariants,y as Default,x as Loading,b as Open,S as Primary,w as __namedExportsOrder,v as default};