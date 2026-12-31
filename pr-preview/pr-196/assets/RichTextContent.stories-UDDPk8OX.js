import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./dist-B_AVbWwA.js";import{n as i,r as a,t as o}from"./RichTextContent.variants-DJ8mZVPl.js";function s(e){let t=0;return e.replace(/<table\b[^>]*>/g,e=>{t+=1;let n=t===1?`Tabela`:`Tabela ${String(t)}`;return`<div class="${i()}" role="region" aria-label="${n}" tabindex="0">${e}`}).replaceAll(`</table>`,`</table></div>`)}function c({html:e,className:t,...n}){return(0,l.jsx)(`div`,{"data-slot":`rich-text-content`,className:r(a(),t),...n,dangerouslySetInnerHTML:{__html:s(e)}})}var l;function u(){return(u=e((()=>{n(),o(),l=t(),c.__docgenInfo={description:"Shows the HTML of `RichTextEditor`, without loading the editor.",methods:[],displayName:`RichTextContent`,props:{html:{required:!0,tsType:{name:`string`},description:`Trusted HTML: it is not sanitized here, so pass only what the server has sanitized.`}}}})))()}var d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{u(),d=t(),f=`<p><strong>Caneca de cerâmica</strong> feita à mão, com <span style="color: #c62828">acabamento esmaltado</span>.</p><p><span style="font-size: 1.25em">Cuidados</span></p><ul><li><p>Pode ir ao micro-ondas</p></li><li><p>Lavar sem palha de aço</p></li></ul><p><a href="https://example.com">Ver o guia completo</a></p>`,p=(e,t)=>`<tr>${t.map(t=>`<${e}><p>${t}</p></${e}>`).join(``)}</tr>`,m=`<table><tbody>${p(`th`,[`Modelo`,`Capacidade`,`Altura`,`Diâmetro`,`Peso`,`Acabamento`])}${p(`td`,[`Clássica`,`300 ml`,`9 cm`,`8 cm`,`320 g`,`Esmaltado brilhante`])}${p(`td`,[`Grande`,`450 ml`,`11 cm`,`9 cm`,`410 g`,`Esmaltado fosco`])}</tbody></table>`,h={title:`Atoms/RichTextContent`,component:c,tags:[`autodocs`],args:{html:f,className:`max-w-2xl`},argTypes:{html:{control:`text`,description:`HTML já sanitizado pelo servidor`}}},g={},_={args:{html:m}},v={parameters:{controls:{disable:!0}},render:()=>(0,d.jsxs)(`div`,{className:`grid max-w-2xl gap-6`,children:[(0,d.jsx)(c,{html:f}),(0,d.jsx)(c,{html:m})]})},y=[`Default`,`WideTable`,`AllVariants`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    html: WIDE_TABLE
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid max-w-2xl gap-6">
      <RichTextContent html={TEXT} />
      <RichTextContent html={WIDE_TABLE} />
    </div>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as AllVariants,g as Default,_ as WideTable,y as __namedExportsOrder,h as default};