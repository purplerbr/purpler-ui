---
'@purplerbr/ui': minor
---

Imagens da loja mais leves, sem mudar o layout. `StorefrontHeader` e `StorefrontFooter` aceitam `logoSrcSet`, `logoWidth`, `logoHeight` e `logoSizes` (o `sizes` sai da proporção e da altura fixa do logo, e a caixa fica reservada, sem salto de layout); o logo do rodapé carrega com `loading="lazy"` e `fetchPriority="low"`. `StorefrontShortcut` aceita `imageSrcSet`, e as fotos de atalho usam `decoding="async"` e `fetchPriority="low"`. `ProductCard` ganha `imagePriority` (eager na primeira linha) e usa `decoding="async"` e `fetchPriority="low"` nas fotos lazy; `ProductShowcase` ganha `priorityCount`. O `sizes` padrão dos cards agora desconta o padding da seção e do card (`calc(50vw - 2.875rem)` no mobile), para o navegador escolher a largura certa.
