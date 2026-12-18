import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DvvP-0SR.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./createLucideIcon-6TdcU4yl.js";import{i as a,n as o,r as s,t as c}from"./dist-B_AVbWwA.js";import{n as l,t as u}from"./Button-fKAGffZS.js";import{i as d,r as f,t as p}from"./Input.variants-2DY917Af.js";import{n as m,t as h}from"./FormField-4JKup4dH.js";var g,_;function v(){return(v=e((()=>{r(),g={name:`eye-off`,size:24,node:[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`,key:`ct8e1f`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`,key:`151rxh`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,key:`13bj9a`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]},g.node,_=i(g)})))()}var y,b;function x(){return(x=e((()=>{r(),y={name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]},y.node,b=i(y)})))()}var S,C;function w(){return(w=e((()=>{o(),S=c(`[&::-ms-reveal]:hidden`),C=c(`me-1 size-8`)})))()}function T({className:e,id:t,disabled:n,form:r,...i}){let a=(0,E.useId)(),o=t??a,[c,l]=(0,E.useState)(!1),p=(0,E.useRef)(null);return(0,E.useEffect)(()=>{let e=p.current?.form;if(!e)return;let t=()=>{l(!1)};return e.addEventListener(`submit`,t),()=>{e.removeEventListener(`submit`,t)}},[r]),(0,D.jsxs)(`div`,{"data-slot":`password-input`,className:s(d(),e),children:[(0,D.jsx)(`input`,{"data-slot":`input`,id:o,type:c?`text`:`password`,disabled:n,form:r,className:s(f(),S()),...i,spellCheck:!1,autoCapitalize:`none`,autoCorrect:`off`}),(0,D.jsx)(u,{ref:p,variant:`ghost`,size:`icon`,"aria-label":`Mostrar senha`,"aria-pressed":c,"aria-controls":o,disabled:n,form:r,className:C(),onMouseDown:O,onClick:()=>{l(e=>!e)},children:c?(0,D.jsx)(_,{"aria-hidden":`true`}):(0,D.jsx)(b,{"aria-hidden":`true`})})]})}var E,D,O;function k(){return(k=e((()=>{x(),v(),E=t(),l(),p(),a(),w(),D=n(),O=e=>{e.preventDefault()},T.__docgenInfo={description:``,methods:[],displayName:`PasswordInput`}})))()}var A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{m(),k(),A=n(),{fn:j}=__STORYBOOK_MODULE_TEST__,M={title:`Molecules/PasswordInput`,component:T,tags:[`autodocs`],args:{"aria-label":`Senha`,autoComplete:`current-password`,disabled:!1,onChange:j()},argTypes:{autoComplete:{control:`select`,options:[`current-password`,`new-password`],description:`Ajuda o gerenciador de senhas; o botão de ver a senha não muda este valor`},disabled:{control:`boolean`,description:`Desativa o campo e o botão de ver a senha`},"aria-invalid":{control:`boolean`,description:"Estado de erro; dentro de um `FormField`, vem da prop `error`"}},decorators:[e=>(0,A.jsx)(`div`,{className:`max-w-sm`,children:(0,A.jsx)(e,{})})]},N={},P={args:{"aria-invalid":!0,defaultValue:`senha123`}},F={args:{disabled:!0,defaultValue:`senha123`}},I={render:e=>(0,A.jsx)(h,{label:`Senha`,description:`Pelo menos 8 caracteres`,error:`Senha incorreta`,children:(0,A.jsx)(T,{...e,"aria-label":void 0})})},L={parameters:{controls:{disable:!0}},render:()=>(0,A.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,A.jsx)(T,{"aria-label":`Senha`,autoComplete:`current-password`}),(0,A.jsx)(T,{"aria-label":`Senha preenchida`,defaultValue:`senha123`}),(0,A.jsx)(T,{"aria-label":`Senha com erro`,"aria-invalid":!0,defaultValue:`senha123`}),(0,A.jsx)(T,{"aria-label":`Senha desativada`,disabled:!0,defaultValue:`senha123`}),(0,A.jsx)(h,{label:`Nova senha`,description:`Pelo menos 8 caracteres`,children:(0,A.jsx)(T,{autoComplete:`new-password`})})]})},R=[`Default`,`Invalid`,`Disabled`,`InFormField`,`AllVariants`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-invalid': true,
    defaultValue: 'senha123'
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: 'senha123'
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: args => <FormField label="Senha" description="Pelo menos 8 caracteres" error="Senha incorreta">
      <PasswordInput {...args} aria-label={undefined} />
    </FormField>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-4">
      <PasswordInput aria-label="Senha" autoComplete="current-password" />
      <PasswordInput aria-label="Senha preenchida" defaultValue="senha123" />
      <PasswordInput aria-label="Senha com erro" aria-invalid defaultValue="senha123" />
      <PasswordInput aria-label="Senha desativada" disabled defaultValue="senha123" />
      <FormField label="Nova senha" description="Pelo menos 8 caracteres">
        <PasswordInput autoComplete="new-password" />
      </FormField>
    </div>
}`,...L.parameters?.docs?.source}}}})))()}z();export{L as AllVariants,N as Default,F as Disabled,I as InFormField,P as Invalid,R as __namedExportsOrder,M as default};