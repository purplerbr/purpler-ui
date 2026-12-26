import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DvvP-0SR.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{f as r,p as i}from"./iframe-BD-zvGQu.js";import{a,i as o,o as s,r as c,s as l,t as u}from"./ImageUploader-DpRf3OW6.js";import{n as d,t as f}from"./trash-DDOrqv-_.js";import{i as p,n as m,r as h,t as g}from"./dist-B_AVbWwA.js";import{i as _,n as v,r as y,t as b}from"./files-BhNgAlVP.js";import{n as x,t as S}from"./Button-BLjfvPa1.js";import{n as C,t as w}from"./url-Pxnylfey.js";var T,E,D;function O(){return(O=e((()=>{m(),T=g(`flex w-full flex-col gap-4 font-sans text-foreground`),E=g([`flex min-w-0 flex-col gap-3 rounded-lg border border-border bg-card p-3 text-card-foreground`,`group-data-[dragging=true]:border-primary`]),D=g(`h-32 w-full rounded-md bg-muted object-contain p-2`)})))()}function k({className:e,image:t,onFileSelected:n,onRemove:r,onRetry:i,accept:a,maxSize:c,...l}){let d=(0,A.useId)(),p=(0,A.useRef)(null),m=(0,A.useRef)(null),g=(0,A.useRef)(!1),[y,x]=(0,A.useState)(!1),[w,O]=(0,A.useState)(``),[k,M]=(0,A.useState)(``),N=v(a),P=b(c);(0,A.useEffect)(()=>{g.current&&(g.current=!1,m.current?.focus())},[t]);function F(e){let[r]=e;if(r===void 0)return;let i=``;e.length>1?i=`Envie só uma imagem.`:_(r,a)?r.size>c&&(i=`${r.name}: maior que ${P}.`):i=`${r.name}: tipo não aceito. Envie ${N}.`,O(i),i||(M(t===void 0?`1 imagem adicionada.`:`Imagem trocada.`),n(r))}function I(){g.current=!0,M(`Imagem removida.`),r()}function L(e){F([...e.target.files??[]]),e.target.value=``}function R(e){e.dataTransfer.types.includes(`Files`)&&(e.preventDefault(),x(!0))}function z(e){let t=e.relatedTarget;t instanceof Node&&e.currentTarget.contains(t)||x(!1)}function B(e){e.dataTransfer.types.includes(`Files`)&&(e.preventDefault(),x(!1),F([...e.dataTransfer.files]))}let V=()=>p.current?.click();return(0,j.jsxs)(`div`,{role:`group`,"data-slot":`single-image-uploader`,"data-dragging":y,className:h(`group`,T(),e),onDragOver:R,onDragLeave:z,onDrop:B,...l,children:[t===void 0?(0,j.jsxs)(`button`,{ref:m,type:`button`,"data-slot":`single-image-uploader-dropzone`,"aria-describedby":d,className:o(),onClick:V,children:[(0,j.jsx)(s,{"aria-hidden":`true`,className:`size-8 text-muted-foreground`}),(0,j.jsx)(`span`,{className:`text-body font-semibold`,children:`Adicionar imagem`}),` `,(0,j.jsx)(`span`,{className:`text-small text-muted-foreground`,children:`Arraste para cá ou clique para escolher`})]}):(0,j.jsxs)(`div`,{"data-slot":`single-image-uploader-preview`,className:E(),children:[(0,j.jsx)(`img`,{src:C(t.src),alt:t.alt||`Imagem atual`,className:D()}),(0,j.jsx)(u,{image:t,name:`imagem`,onRetry:()=>{i()}}),(0,j.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,j.jsxs)(S,{variant:`outline`,"aria-describedby":d,onClick:V,children:[(0,j.jsx)(s,{"aria-hidden":`true`}),`Trocar`]}),(0,j.jsxs)(S,{variant:`ghost`,onClick:I,children:[(0,j.jsx)(f,{"aria-hidden":`true`}),`Remover`]})]})]}),(0,j.jsx)(`p`,{id:d,className:`-mt-2 text-small text-muted-foreground`,children:`${N}, até ${P}.`}),(0,j.jsx)(`input`,{ref:p,"data-slot":`single-image-uploader-input`,type:`file`,accept:a,hidden:!0,tabIndex:-1,onChange:L}),w&&(0,j.jsx)(`p`,{role:`alert`,className:`text-small font-semibold text-destructive`,children:w}),(0,j.jsx)(`p`,{"aria-live":`polite`,className:`sr-only`,children:k})]})}var A,j;function M(){return(M=e((()=>{l(),d(),A=t(),x(),p(),y(),c(),a(),O(),w(),j=n(),k.__docgenInfo={description:`One image (a logo, a favicon) with replace, remove, progress and retry; the app does the upload.`,methods:[],displayName:`SingleImageUploader`,props:{image:{required:!1,tsType:{name:`union`,raw:`ImageUploaderImage | undefined`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  src: string;
  alt?: string | undefined;
  status: ImageUploaderStatus;
  /** Upload progress from 0 to 100; without it the bar is indeterminate. */
  progress?: number | undefined;
  error?: string | undefined;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}],required:!1}},{key:`status`,value:{name:`union`,raw:`'uploading' | 'processing' | 'ready' | 'error'`,elements:[{name:`literal`,value:`'uploading'`},{name:`literal`,value:`'processing'`},{name:`literal`,value:`'ready'`},{name:`literal`,value:`'error'`}],required:!0}},{key:`progress`,value:{name:`union`,raw:`number | undefined`,elements:[{name:`number`},{name:`undefined`}],required:!1},description:`Upload progress from 0 to 100; without it the bar is indeterminate.`},{key:`error`,value:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}],required:!1}}]}},{name:`undefined`}]},description:`The current image; without it the drop zone shows.`},onFileSelected:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(file: File) => void`,signature:{arguments:[{type:{name:`File`},name:`file`}],return:{name:`void`}}},description:"One file that passed `accept` and `maxSize`; with an image present it replaces it."},onRemove:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onRetry:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},accept:{required:!0,tsType:{name:`string`},description:"Same syntax as the input: `image/png,image/webp`, `image/*` or `.jpg`."},maxSize:{required:!0,tsType:{name:`number`},description:`Largest file in bytes.`}}}})))()}function N(e){let[t,n]=(0,P.useState)(void 0),r=(0,P.useRef)([]);return(0,P.useEffect)(()=>{let e=setInterval(()=>{n(e=>{if(e?.status===`processing`)return{...e,status:`ready`};if(e?.status!==`uploading`)return e;let t=(e.progress??0)+20;return t<100?{...e,progress:t}:e.file?.name.includes(`erro`)?{...e,status:`error`,error:`Não conseguimos enviar. Tente de novo.`}:{...e,status:`processing`}})},300),t=r.current;return()=>{clearInterval(e),t.forEach(e=>{URL.revokeObjectURL(e)})}},[]),(0,F.jsx)(k,{...e,image:t,onFileSelected:t=>{e.onFileSelected(t);let i=URL.createObjectURL(t);r.current.push(i),n({id:i,src:i,file:t,status:`uploading`,progress:0})},onRemove:()=>{e.onRemove(),n(void 0)},onRetry:()=>{e.onRetry(),n(e=>e&&{...e,status:`uploading`,progress:0,file:void 0})}})}var P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{r(),P=t(),M(),F=n(),{fn:I}=__STORYBOOK_MODULE_TEST__,L=1048576,R=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40"><circle cx="20" cy="20" r="16" fill="${i.brand[600].hex}"/><rect x="44" y="12" width="68" height="16" rx="8" fill="${i.accent[500].hex}"/></svg>`,z={id:`logo`,src:`data:image/svg+xml,${encodeURIComponent(R)}`,alt:`Logo da Doces da Ana`,status:`ready`},B={title:`Organisms/SingleImageUploader`,component:k,tags:[`autodocs`],args:{"aria-label":`Logo da loja`,image:z,accept:`image/jpeg,image/png,image/webp`,maxSize:2*L,onFileSelected:I(),onRemove:I(),onRetry:I()},argTypes:{image:{control:`object`,description:`A imagem atual; sem ela, aparece a área de envio`},accept:{control:`text`,description:"Tipos aceitos, na sintaxe do `<input accept>`"},maxSize:{control:`number`,description:`Tamanho máximo do arquivo, em bytes`},onFileSelected:{description:`Recebe o arquivo que passou nas regras; com imagem, é a troca`},onRemove:{description:`Remove a imagem atual`},onRetry:{description:`Tenta de novo o envio que falhou`}},decorators:[e=>(0,F.jsx)(`div`,{className:`max-w-sm`,children:(0,F.jsx)(e,{})})]},V={},H={args:{image:void 0}},U={args:{image:{...z,status:`uploading`,progress:60}}},W={args:{image:{...z,status:`error`,error:`A conexão caiu durante o envio.`}}},G={args:{image:void 0},render:e=>(0,F.jsx)(N,{...e})},K={parameters:{controls:{disable:!0}},render:e=>(0,F.jsxs)(`div`,{className:`grid gap-8`,children:[(0,F.jsx)(k,{...e,"aria-label":`Sem logo`,image:void 0}),(0,F.jsx)(k,{...e,"aria-label":`Logo pronto`,image:z}),(0,F.jsx)(k,{...e,"aria-label":`Logo enviando`,image:{...z,status:`uploading`,progress:45}}),(0,F.jsx)(k,{...e,"aria-label":`Logo processando`,image:{...z,status:`processing`}}),(0,F.jsx)(k,{...e,"aria-label":`Logo com erro`,image:{...z,status:`error`,error:`A conexão caiu durante o envio.`}})]})},q=[`Default`,`Empty`,`Uploading`,`WithError`,`SimulatedUpload`,`AllVariants`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    image: undefined
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    image: {
      ...READY,
      status: 'uploading',
      progress: 60
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    image: {
      ...READY,
      status: 'error',
      error: 'A conexão caiu durante o envio.'
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    image: undefined
  },
  render: args => <SimulatedUploader {...args} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div className="grid gap-8">
      <SingleImageUploader {...args} aria-label="Sem logo" image={undefined} />
      <SingleImageUploader {...args} aria-label="Logo pronto" image={READY} />
      <SingleImageUploader {...args} aria-label="Logo enviando" image={{
      ...READY,
      status: 'uploading',
      progress: 45
    }} />
      <SingleImageUploader {...args} aria-label="Logo processando" image={{
      ...READY,
      status: 'processing'
    }} />
      <SingleImageUploader {...args} aria-label="Logo com erro" image={{
      ...READY,
      status: 'error',
      error: 'A conexão caiu durante o envio.'
    }} />
    </div>
}`,...K.parameters?.docs?.source}}}})))()}J();export{K as AllVariants,V as Default,H as Empty,G as SimulatedUpload,U as Uploading,W as WithError,q as __namedExportsOrder,B as default};