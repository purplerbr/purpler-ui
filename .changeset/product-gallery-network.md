---
'@purplerbr/ui': minor
---

`ProductGallery` não disputa mais a banda com a foto principal (LCP). No HTML do servidor, as fotos depois da primeira e as miniaturas ficam dentro de `<noscript>` (sem JavaScript continuam fotos reais, com `src` e `srcset` completos); com JavaScript, entram no DOM só depois que a primeira foto carregar (ou falhar, ou em 3 s). Entram leves (`src` 320, `fetchPriority="low"`) e a foto em vista e a seguinte sobem para o conjunto 320/640/1280, sem nunca voltar atrás. As miniaturas ganham `width` e `height` (caixa reservada, sem `unsized-images`) e um fundo `bg-muted` até carregar. `labels.viewAll` agora recebe `(total, hidden)` e o nome padrão do tile "+N" começa pelo texto visível (`+3, ver todas as 7 fotos`), como pede o rótulo-no-nome (WCAG 2.5.3).
