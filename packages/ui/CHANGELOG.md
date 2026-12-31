# @purplerbr/ui

## 0.56.0

### Minor Changes

- 2e939c1: Layouts da página do produto e do clube: variantes `mosaic`, `dots`, `rail` e `grid` da `ProductGallery`, `media` no cartão do `RadioGroup`, `CategoryNav` `underline` e `index` (com contagem), `BuyBar`, blocos `SalesHero`/`SalesChecklist` (também numerado)/`SalesCtaBand`, `ProductPageLayoutThumbnail` (produto e clube) e `ClubProductList` em grade, com descrição, número de aulas e ação do assinante.

## 0.55.1

### Patch Changes

- 9d82f9c: RichTextEditor: the focus ring goes around the whole box, and inserting a table is told apart from editing one.

## 0.55.0

### Minor Changes

- 8bcb1bc: Add RichTextEditor (`@purplerbr/ui/rich-text-editor`), formatted text as HTML with no media, and RichTextContent (`@purplerbr/ui/rich-text-content`), which shows it without loading the editor.

## 0.54.1

### Patch Changes

- 149bdd8: StoreBanner: the carousel arrows hide below md, where they covered the banner art.

## 0.54.0

### Minor Changes

- 9a22076: ProductCard and ItemSheet accept `priceFrom`: "A partir de" before the lowest variant price.

## 0.53.1

### Patch Changes

- c3cff9c: TabsList no longer drags vertically on touch screens.

## 0.53.0

### Minor Changes

- 402ce96: Store theme: `titleSize` and `productTitleSize` scale the store name and the product title apart from the root font size.

### Patch Changes

- Updated dependencies [402ce96]
  - @purplerbr/tokens@0.9.0

## 0.52.0

### Minor Changes

- 710f8d7: `DashboardLayout` ganha `collapsed` e `onCollapsedChange`: a partir de `lg`, o menu lateral pode ficar só com ícones, com dica no hover e no foco. A variável CSS `--dashboard-sidebar-width` informa a largura do menu (0 abaixo de `lg`), para barras fixas da página.
  
  `Logo` ganha `symbol` (só o símbolo) e `TooltipTrigger` ganha `action`, para gatilhos com ação própria, em que o toque não pode ser cancelado.
  
  No `WizardLayout` em edição, o menu de passos passa a ter largura fixa e o conteúdo ocupa o resto.
- 710f8d7: - `StorefrontHeader` (`stitched`): `secondaryLogoSrc` e `secondaryLogoImage` mostram outro logo na faixa do celular, sem a pílula branca.
  - `StorefrontHeader`: `buttonStitching={false}` deixa sólidas as etiquetas dos atalhos (`illustrated`); `headerStitching={false}` esconde a costura (`illustrated` e `stitched`). Padrão ligado.
  - `StorefrontFooter` (`wave` em `primary-soft`): `logoOnSurface` tira a pílula branca do logo.
  - `ColorField` e `Switch`: novos componentes.
  - Tema de loja: `fontSize` (`default`, `large`, `extraLarge`) e `STORE_FONT_SIZES`.
  - Tema de loja: `colors` (cores próprias do lojista, só no claro, sem bloqueio por contraste), `STORE_COLOR_TOKENS` e `storeColorWarnings()`.
- 710f8d7: Add `solidAction` to ProductCard and ProductShowcase: a solid primary button in the `centered` layout.

### Patch Changes

- Updated dependencies [710f8d7]
  - @purplerbr/tokens@0.8.0

## 0.51.0

### Minor Changes

- a299646: Add the StarRating (read-only) and RatingInput (1 to 5) atoms.

## 0.50.0

### Minor Changes

- 8ea3935: `StorefrontHeader`: a link of a menu group (`StorefrontGroupLink`) takes `links` (subcategories), opened by an arrow button beside it, named by `subcategoriesLabel`. Standalone links of the bar take no children. `Accordion`: the chevron of a nested closed item no longer turns with its open parent.

## 0.49.0

### Minor Changes

- 1245ee8: Add the Coruja store theme. The `stitched` header turns the mascot into the cart link, and the `wave` footer takes `surface="primary-soft"` to match it.
  The wave footer shows every profile of the stitched header.

### Patch Changes

- Updated dependencies [1245ee8]
  - @purplerbr/tokens@0.7.0

## 0.48.0

### Minor Changes

- f56656f: StorefrontHeader: new `stitched` variant, with `contactEmail`, `registerHref`, `registerLabel`, `mascotImageSrc`, `facebookHref`, `youtubeHref`, `pinterestHref` and `tiktokHref`.

## 0.47.0

### Minor Changes

- 72de60b: Add `CopyField`, `ConfirmDialog` and `LoadingBlock`; `PricingCard` takes `action` and `badge`, and `cta` is optional; `List` gains the `check`, `plus` and `minus` markers; `Stepper` gains the `responsive` variant.

## 0.46.1

### Patch Changes

- a8da2ad: CartBar says "carrinho" instead of "sacola", in the default label and in the announced status.
- a8da2ad: ProductCard breaks an unbroken word in the description instead of overflowing the horizontal layout.

## 0.46.0

### Minor Changes

- 348165c: Loja regional (ADR 0051): `StoreStatus`, `CategoryNav`, `MenuSection`, `CartBar`, `ItemSheet` e
  `AddonGroupsEditor`. `ProductCard` aceita `product.description` e o `searchHref` do
  `StorefrontHeader` passa a ser opcional (sem ele o cabeçalho não tem busca).

## 0.45.0

### Minor Changes

- 148096c: A ação principal do `WizardLayout` e do `WizardActionBar` aceita `disabled` e `describedBy` (o id do texto que explica a ação).

## 0.44.0

### Minor Changes

- 045b54c: `DayHours` ganha `extra` (até 2 turnos a mais no dia, ADR 0051). `BusinessHoursEditor` adiciona e remove turnos, e ele e o `BusinessHoursList` avisam quando um turno termina no dia seguinte.

## 0.43.1

### Patch Changes

- b9e9b6c: No celular, o menu de edição do `WizardLayout` quebra em linhas e mostra todos os passos por inteiro, e o `DescriptionList` em `columns` agrupa cada nome com o seu valor.
- 2497c5c: WizardActionBar shows only its buttons, without the background strip and top border.

## 0.43.0

### Minor Changes

- 401a81c: Novos `IntegrationCard`, `WizardLayout`, `PageHeader`, `IconTile` e `DescriptionList` (ADR 0045). `List` ganha `marker="decimal"` (vira `ol`) e `FormField` o modo `group`. O mapa do `PickupDetails` permite tela cheia.

## 0.42.0

### Minor Changes

- 0be89b3: Novo `PickupDetails` (organismo, ADR 0045): endereço, CEP, horários e mapa da retirada. `WizardActionBar` ganha as variantes `position` (`sticky` ou `static`) e `stackOnMobile`.

## 0.41.0

### Minor Changes

- aa48249: Novos `BusinessHoursEditor` e `BusinessHoursList` (moléculas, ADR 0045): edição controlada e exibição do horário de funcionamento. Exporta também `WEEKDAYS`, `WEEKDAY_LABELS` e os tipos `Weekday`, `DayHours` e `BusinessHours`.

## 0.40.0

### Minor Changes

- 511ab81: Novo `Tooltip` (átomo, sobre o Radix Tooltip): dica curta que abre com o mouse, com o foco do teclado e com um toque, e fecha com Esc ou com um novo toque. O gatilho mantém o nome próprio e a dica só o descreve.

## 0.39.0

### Minor Changes

- d562606: Novo `Chip` (átomo: valor escolhido com botão de remover quando há `onRemove`, nome acessível por `removeLabel`, variantes `secondary` e `outline`). O `SheetContent` ganha `size` (`sm`, `md`, `lg`): limita a largura dos painéis laterais e centraliza `top` e `bottom` a partir de `md`; sem `size`, nada muda. Os botões do `WizardActionBar` passam ao tamanho `lg` (48px), como os demais botões do assistente.

## 0.38.0

### Minor Changes

- 27b2f9e: `RadioGroupItem` (variante `card`) ganha `icon`, `example`, `lockedLabel`, `upgradeHref` e `upgradeLabel`: o ícone vira um bloco que se enche quando a opção é escolhida, `example` é uma linha discreta e `lockedLabel` bloqueia a opção (não selecionável, lida com o selo de aviso e o cadeado) com o link de upgrade clicável dentro do cartão. Novo `WizardActionBar` (molécula: voltar, ação secundária e principal com `loading`, `status` anunciado; fixa no rodapé da tela no celular). O `Badge` ganha a story `Locked` (ícone `Lock` ao lado do texto).
- d31b3f8: Novos `Progress` (átomo, barra nativa `<progress>` nomeada, tons `default` e `warning`), `Stepper` (molécula: passos em `ol` com `aria-current="step"`, variantes `bar` e `compact` "Passo X de N", `onSelect` volta aos passos concluídos) e `QuotaMeter` (molécula: uso × limite com estados ok, aviso a partir de `warnAt` e esgotado, sem número restante no esgotado). Textos e limites entram por props.

## 0.37.0

### Minor Changes

- 16e422a: `ProductCard` ganha o produto com opções. `product.hasVariants` (opcional, `false` por padrão) troca o botão "Adicionar ao carrinho" pelo link "Escolher opção", que abre a página do produto (o mesmo `href` do nome, renderizado por `renderLink`) e nunca chama `onAddToCart`. O link é um `<a>` com o estilo `outline` do `Button` (tracejado no `centered`, como o botão dali, mas sem o fundo bege), no mesmo lugar e com o mesmo tamanho do botão de carrinho (sem deslocar os cards vizinhos), por cima do link esticado do nome; o card passa a ter duas paradas de Tab e o nome acessível do link é "Escolher opção de Nome". Esgotado (`soldOut`) e assinatura (`pricePeriod`) continuam sem ação, e sem `onAddToCart` o card não ganha ação nova. Novo `chooseOptionLabel` (padrão "Escolher opção") troca o texto. Funciona nos layouts `vertical`, `horizontal` e `centered`; `ProductShowcase` repassa `chooseOptionLabel` e o `hasVariants` de cada produto. Alvo de toque: no layout `horizontal` o botão de carrinho (e o link) passam de 32 px para 44 px de altura mínima no celular (`min-h-11`), voltando a 32 px a partir de `md`; por isso o HTML do `horizontal` muda (só essas classes). Os outros layouts, sem `hasVariants`, têm o HTML idêntico ao anterior.

## 0.36.0

### Minor Changes

- 5b326b2: `ProductCard` ganha o estado esgotado. `product.soldOut` (opcional, `false` por padrão) mostra o selo `Badge` `secondary` "Esgotado" sobre a foto (canto superior esquerdo, `aria-hidden`), esmaece só a foto, tira o selo "Oferta!" mesmo com `compareAtPriceCents` maior e não renderiza o botão "Adicionar ao carrinho" (não é desabilitado, some). O link do nome continua abrindo o produto e leva um texto oculto, então o nome acessível do card é "Nome, esgotado". Novo `soldOutLabel` (padrão "Esgotado") troca o texto do selo e a forma em minúsculas lida pelo leitor de tela. Funciona nos layouts `vertical`, `horizontal` e `centered`; `ProductShowcase` repassa `soldOutLabel` e o `soldOut` de cada produto. Sem `soldOut`, o HTML do card é idêntico ao anterior.

## 0.35.0

### Minor Changes

- b7e684e: `ProductGallery` não disputa mais a banda com a foto principal (LCP). No HTML do servidor, a foto 2 vai como `<img>` real e leve (`src` 320, `loading="lazy"`, `fetchPriority="low"`); as fotos 3+ e as miniaturas ficam dentro de `<noscript>` (sem JavaScript continuam fotos reais, com `src` e `srcset` completos) e, com JavaScript, entram no DOM depois que a primeira foto carregar (ou falhar, ou em 3 s). Entram leves (`src` 320) e a foto em vista e a seguinte sobem para o conjunto 320/640/1280, sem nunca voltar atrás. Enquanto uma foto não tem `<img>`, o link dela leva `aria-label` (nada de Tab sem nome). As miniaturas ganham `width`, `height` e fundo `bg-muted` até carregar. `labels.viewAll` agora recebe `(total, hidden)` e o nome padrão do tile "+N" começa pelo texto visível (`+3, ver todas as 7 fotos`, WCAG 2.5.3). Contrato com o app: a raiz leva `data-hydrated="true"` depois da hidratação e os links `data-gallery-link`; um link com `data-pending` (toque guardado pelo app antes da hidratação) abre o visualizador ao hidratar.
  
  Endurecimento: `href`, `src` e `srcset` vindos de dados passam por `safeUrl`, `safeImageSrc`, `safeSrcSet` e `safeSrcSetUrl` (exportados, `utils/url.ts`). `href` e `srcset` só saem com `https:` (sem usuário no host) ou caminho `/…` (sem `//`, `\`, espaço; no srcset, sem vírgula); o `src` de `<img>` aceita também as prévias `blob:` e `data:image/` do dashboard. Cobre a galeria, `ProductCard`, `PlanCard`, `StoreBanner` (inclui `href`), `ClubProductList`, logo, padrão e atalhos do `StorefrontHeader`; o que não passa é omitido (atalho sem `href` válido vira `#`). Enquanto a foto ou a miniatura não chega, a galeria mostra o `Skeleton` da lib (sem `bg-muted`), sem mudar o layout.

## 0.34.0

### Minor Changes

- f248f00: Novo `ProductGallery`: galeria do produto com faixa `scroll-snap`, contador, linha fixa de miniaturas com tile "+N" e visualizador em tela cheia (foco preso e devolvido, setas, Home/End, Esc, swipe e zoom só com resolução). Todas as fotos saem no HTML do servidor, sem `style=`, e a capa carrega com `fetchPriority="high"`.
- 42b51e1: Imagens da loja mais leves, sem mudar o layout. `StorefrontHeader` e `StorefrontFooter` aceitam `logoSrcSet`, `logoWidth`, `logoHeight` e `logoSizes` (o `sizes` sai da proporção e da altura fixa do logo, e a caixa fica reservada, sem salto de layout); o logo do rodapé carrega com `loading="lazy"` e `fetchPriority="low"`. `StorefrontShortcut` aceita `imageSrcSet`, e as fotos de atalho usam `decoding="async"` e `fetchPriority="low"`. `ProductCard` ganha `imagePriority` (eager na primeira linha) e usa `decoding="async"` e `fetchPriority="low"` nas fotos lazy; `ProductShowcase` ganha `priorityCount`. O `sizes` padrão dos cards agora desconta o padding da seção e do card (`calc(50vw - 2.875rem)` no mobile), para o navegador escolher a largura certa.

## 0.33.0

### Minor Changes

- 4b01009: Novo `BarList`: ranking horizontal para dados categóricos com nomes longos (barra proporcional, valor em coluna fixa e nome empilhado no mobile).

## 0.32.0

### Minor Changes

- bfddae4: `OrderBreakdown`: nova prop opcional `itemsLabel` para o rótulo do subtotal (padrão "Produtos"); o pedido do clube usa "Plano".

## 0.31.0

### Minor Changes

- 6cf98c6: Novos `PlanCard` (card de plano do clube com capa, menor preço, ciclo e link "Assinar") e `ClubProductList` (produtos vinculados ao plano).

## 0.30.0

### Minor Changes

- 51c40dd: `ProductCard` (e `ProductShowcase`): novo campo opcional `product.pricePeriod` (ex.: `mês`) mostra “A partir de R$ X/mês”, sem oferta e sem botão de carrinho, para venda por assinatura; no `ProductCard`, o texto muda por `fromLabel`.

## 0.29.0

### Minor Changes

- 6afae64: `OrderBreakdown`: `shippingCents` agora é opcional; sem a prop a linha "Frete" some (pedido só com produtos digitais ou cursos). `null` segue "A calcular" e `0` segue "Grátis".

## 0.28.0

### Minor Changes

- db189d9: `OrderBreakdown`: novo componente que mostra o detalhamento do pedido devolvido pela API (produtos, frete, cupom, desconto do meio de pagamento, juros e total), sem somar nada.

## 0.27.2

### Patch Changes

- 870b235: `Tabs`: o anel de foco da aba agora fica por dentro (não é mais cortado pela lista com rolagem) e a aba focada pelo teclado é rolada para a área visível.

## 0.27.1

### Patch Changes

- 8cbbefa: Tabs: the active indicator is a straight line over the list border, with tighter spacing and the Button text size.

## 0.27.0

### Minor Changes

- 7ed17e1: Novo molécula `Tabs` (Radix): abas controladas por `value`, gatilho com filho livre, `forceMount` por painel e lista com rolagem horizontal no celular. Export `@purplerbr/ui/tabs`.

## 0.26.0

### Minor Changes

- 70ee81f: Novo organismo `PieChart` (rosca em SVG, sem dependência): legenda com cor, rótulo, valor e %, tabela para leitores de tela, estado vazio e fatia única de 100%. Export `@purplerbr/ui/pie-chart`.

## 0.25.0

### Minor Changes

- 7e15454: `ProductCard`: com `priceCents` 0 mostra "Grátis" (novo prop `freeLabel`) e esconde o selo de oferta e o preço riscado. O `ProductShowcase` herda o comportamento.

## 0.24.2

### Patch Changes

- 06ce225: Adiciona uma cor de destaque exata ao tema Algodão e usa o destaque no botão dos cards de produto centralizados.
- Updated dependencies [06ce225]
  - @purplerbr/tokens@0.6.0

## 0.24.1

### Patch Changes

- 8ae687d: Adiciona Fredoka One às fontes autohospedadas de loja. O botão de adicionar ao carrinho do card centralizado usa o mesmo par de cores da faixa superior do cabeçalho ilustrado.
- Updated dependencies [8ae687d]
  - @purplerbr/tokens@0.5.0

## 0.24.0

### Minor Changes

- 9d533e8: `StorefrontHeader` `illustrated`: new `surface` prop fills the logo row (search, logo and shortcuts) with a store theme surface: `background` (default, as before), `primary-soft`, `secondary`, `accent` or `muted`, each with its AA foreground. `patternImageSrc` still tiles over the chosen fill. `STOREFRONT_HEADER_SURFACES` and `StorefrontHeaderSurface` list the names for the API and the apps; `storefrontIllustratedLogoRowVariants` holds the classes. The text store name, the logo and the shortcuts now outline their focus in the row text color, and the pill search draws its focus inside the field, since `ring` is not AA on every surface.

## 0.23.0

### Minor Changes

- a91fd04: New semantic pair `primary-soft` / `primary-soft-foreground`: the brand hue as a light surface. `buildStoreTheme()` derives it (lightness 0.8 and chroma up to 0.1 in light, 0.4 in dark) and fits its foreground to WCAG AA; the merchant's `foreground` sets its text color, as it does for `secondary`. Every token a store theme had before keeps its value; the CSS only gains the two new variables. Purpler: `brand-200` / `brand-900` in light, `brand-800` / `brand-100` in dark.
  
  `StorefrontHeader` `illustrated`: the top strip, its scalloped edge, the account icon, the phone menu button and the first shortcut label use `primary-soft`, and the strip icons outline their focus in `primary-soft-foreground`. `patternImageSrc` is now a tile repeated at 120 px through an inline SVG pattern (no `style` attribute, so it passes a `style-src` CSP without `unsafe-inline`). Breaking: `patternImageSrcSet` is removed, because an SVG `<image>` takes no `srcset`; pass a single small tile in `patternImageSrc`.

### Patch Changes

- Updated dependencies [a91fd04]
  - @purplerbr/tokens@0.4.0

## 0.22.1

### Patch Changes

- c39ba8b: `VideoPlayer`: o `<video>` sai com `controlsList="nodownload nofullscreen noremoteplayback"`, `disablePictureInPicture` e `disableRemotePlayback`, e o menu de contexto do vídeo fica bloqueado. A única tela cheia é a do contêiner, que mantém o `overlay` (marca d'água) visível. O tipo de `onProgress` e `onEnded` deixa de herdar os eventos de mídia do `<section>`, que faziam o parâmetro de `onProgress` aceitar também um `SyntheticEvent`. O hls.js roda sem Worker em `blob:`, para a CSP da página não precisar de `worker-src`.

## 0.22.0

### Minor Changes

- 53991bd: Novo `VideoPlayer` (`@purplerbr/ui/video-player`) para as aulas: HLS com o hls.js 1.7.4 carregado sob demanda (HLS nativo no Safari), início em 480p e menu de qualidade (Automático, 720p, 480p, 360p), velocidade de 0,5x a 2x, legendas .vtt, tela cheia no contêiner (janela cheia no iPhone), atalhos de teclado, `startAt`, `onProgress` (a cada 60 s tocando, na pausa, ao esconder ou sair da página e ao trocar a fonte), `onEnded` e a prop `overlay` dentro da tela cheia.

## 0.21.2

### Patch Changes

- d8658ab: `StorefrontFooter` (`wave`): no celular, logo, títulos, links com seta e botões de redes ficam alinhados à esquerda, num só eixo, em vez de centralizados com listas de larguras diferentes. O desktop não muda.

## 0.21.1

### Patch Changes

- 6f7571f: `StorefrontHeader`: o ícone do menu (sanduíche) no celular fica centralizado no botão, em vez de colado no topo.

## 0.21.0

### Minor Changes

- b908245: Novo `QuantityStepper` (− / quantidade / +, com `min`, `max`, rótulos com o nome do item e a quantidade lida em voz alta). O `ProductCard` aceita um `id` opcional no produto, devolvido no `onAddToCart`, e `addToCartDisabled` para mostrar o botão desativado antes da hidratação; o `ProductShowcase` repassa `addToCartDisabled` aos cards.
- 01d1959: `Sheet` e `AlertDialog` travam a rolagem da página sem injetar `<style>`, e o `RadioGroup` renderiza no servidor sem atributo `style`: os três funcionam sob CSP estrita (`style-src 'self'`, sem `'unsafe-inline'`), como a da loja.

## 0.20.0

### Minor Changes

- 4094afc: Novo `PasswordInput`: campo de senha com o botão de ver a senha (olho), que volta a esconder a senha ao enviar o formulário.

## 0.19.1

### Patch Changes

- 3d874a6: Centraliza a vitrine conforme a largura da seção e a quantidade de produtos. Mantém o contraste do nome da loja quando o cabeçalho tem imagem de fundo e está sem logo.

## 0.19.0

### Minor Changes

- 22648b1: The "Feito com Purpler" credit of every `StorefrontFooter` style now sits on its own full-width white band (`bg-credit-surface`) under all the footer content, with the text, focus ring and logo in the fixed credit colors, so the store theme never changes it. `Logo` gets `tone="credit"`, which keeps the light logo colors in dark mode for that band.
- 33306fe: Add the `illustrated` style to `StorefrontHeader` (appended to `STOREFRONT_HEADER_VARIANTS`; `classic`, `centered` and `minimal` are unchanged) and the `DecorativeEdge` atom (`@purplerbr/ui/decorative-edge`, `variant`: `scallop` or `wave`, painted in the text color and hidden from screen readers). `illustrated` has a primary strip with a scalloped edge, the account pill (`accountLabel`, "Faça login ou Cadastre-se" by default), `topBarText` ("Bem-vindo(a)" by default) and the Instagram and WhatsApp icons (`instagramHref`, `whatsappHref`, each shown only when given); a logo row with a pill search, the big logo and up to 3 `shortcuts` (`{ href, label, imageSrc }`, named by the label) over an optional decorative `patternImageSrc`/`patternImageSrcSet` image; and a menu bar with dotted borders, separators and the current page in a pill. All new props are optional.
- 5a0b2f9: Add the `centered` style to `ProductShowcase` (appended to `PRODUCT_SHOWCASE_VARIANTS`): a centered two-line title, with the optional new `eyebrow` prop as the smaller line above the title in capitals; 5 cards per row on wide screens, 3 on tablets and 2 on phones. `ProductCard` gets the matching `layout="centered"` (centered text, a round "Oferta!" seal poking out of the corner, the "por" price larger in the primary color and a dashed add-to-cart label). `eyebrow` also works in the other showcase styles, as a smaller line above the title. Add the `wave` style to `StorefrontFooter` (appended to `STOREFRONT_FOOTER_VARIANTS`): a wave edge on top, the secondary color, the big logo, link columns with arrows, a "Redes" column with round Instagram and WhatsApp buttons (`instagramHref`, `whatsappHref`, each shown only when given) and the `note` in an uppercase accent band. Every footer style now ends with the "Feito com Purpler" credit, linked to `https://purpler.com.br` in the same tab; it has no prop to hide or change it. The existing styles are otherwise unchanged.

### Patch Changes

- Updated dependencies [22648b1]
- Updated dependencies [2811101]
  - @purplerbr/tokens@0.3.0

## 0.18.1

### Patch Changes

- b5601e7: Fix the `DashboardLayout` sidebar stopping short of the viewport at the end of a page with a `BarChart`: the chart's screen reader table now sits inside a clipped wrapper, because a table ignores the height and overflow of `sr-only` and made the page taller than the layout. Also, the `ProductCard` add-to-cart button now wraps only between words, never inside one, even in a narrow card.

## 0.18.0

### Minor Changes

- ea7af77: Add `ProductCard` (`@purplerbr/ui/product-card`) and `ProductShowcase` (`@purplerbr/ui/product-showcase`), the featured products of the store home. `ProductShowcase` takes the merchant's `title` and `products` (`{ name, priceCents, compareAtPriceCents?, imageSrc, imageSrcSet?, href }`, in integer cents) in three styles listed in `PRODUCT_SHOWCASE_VARIANTS` (`grid`, `carousel`, `compact`; default `grid`). The carousel is a CSS scroll-snap row that works without JS. Each `ProductCard` (`layout`: `vertical` or `horizontal`) shows the photo, the name as a link that covers the card, the price formatted with `formatMoney` and, when `compareAtPriceCents` is higher, the "Oferta!" badge and the struck price, read as "De … por …". The "Adicionar ao carrinho" button shows only with `onAddToCart`, because the cart lives in the app.
- eed53d8: Add `StoreBanner` (`@purplerbr/ui/store-banner`), the banners of the store home, in three styles listed in `STORE_BANNER_VARIANTS` (`single`, `carousel`, `grid`; default `single`). Each banner is `{ desktopSrc, mobileSrc, desktopSrcSet?, mobileSrcSet?, alt, href? }`, rendered as a `<picture>` (desktop 3:1 from 48rem, mobile 4:3); the first one loads with high priority and the others lazily. The carousel scrolls with CSS scroll-snap and works without JS; its arrows and dots need JS and hide without it. Links go through `renderLink`. Also add `formatMoney(cents)`, which formats integer cents as BRL in pt-BR and throws on anything else.
- b04eac1: Add `StorefrontHeader` (`@purplerbr/ui/storefront-header`) and `StorefrontFooter` (`@purplerbr/ui/storefront-footer`), the header and footer of the store home, each with three styles listed in `STOREFRONT_HEADER_VARIANTS` (`classic`, `centered`, `minimal`; default `classic`) and `STOREFRONT_FOOTER_VARIANTS` (`columns`, `centered`, `minimal`; default `columns`). They take only data: store name and logo, the menu (links and groups such as "Loja" with the categories), the search page, account and cart links, the cart count, social links and the footer columns. Colors come from the store theme. Menus open on native `<details>`, the search is a GET form, and links go through `renderLink` (default `renderStorefrontAnchor`), so the server render works without JS; with JS, Esc closes an open group and following a link closes the menu.

## 0.17.0

### Minor Changes

- 329cfc1: Add `BarChart` (`@purplerbr/ui/bar-chart`): a simple SVG bar chart for a daily series (up to about 92 points), with no chart library. It takes `data` (`{ label, value }[]`), a `caption` that names the chart image and its table, an optional `formatValue` (such as `formatMoney`) and `size` (`sm`, `md`, `lg`; default `md`). The width follows the container; bars use `primary`, gridlines `border` and labels `muted-foreground`. The y axis has a few ticks on a 1-2-5 step (whole numbers when every value is whole), the x axis labels about six points, and an all-zero series shows only the baseline. Screen readers get the same data in a visually hidden table (`labelHeader`, `valueHeader`); each bar has a native hover title.

## 0.16.0

### Minor Changes

- 3680d07: Add `SingleImageUploader` (`@purplerbr/ui/single-image-uploader`): one image, such as the store logo or favicon, UI only (the app uploads). Without an image it shows a drop zone for one file; with one, it shows the whole image (`object-contain` on a neutral box, so wide logos are not cropped and transparent PNGs stay visible) with "Trocar" and "Remover". A file dropped anywhere on it adds or replaces the image. Only a file within `accept` and `maxSize` reaches `onFileSelected`; otherwise it shows the reason in pt-BR, also for several files at once. It has the same upload progress, "Processando…", error with "Tentar de novo" (`onRetry`) and polite announcements as `ImageUploader`, without the cover badge or reorder.

## 0.15.0

### Minor Changes

- 9aa88f4: Add `Textarea` (`@purplerbr/ui/textarea`): the multi-line text field, with the same tokens, focus outline, invalid and disabled states as `Input`, for long text such as the store's return and privacy policies. It is a native `<textarea>` (all its props pass through, `rows` defaults to 6) and works inside `FormField` like `Input`, which links the label, help text and error. It grows with the text from `rows` lines up to a maximum height and then scrolls; in browsers without `field-sizing`, `rows` sets the height and the field can be dragged taller.

## 0.14.0

### Minor Changes

- 516e2f6: `FileUploader` items take two optional props: `processingLabel` replaces "Verificando…" while the item is processing (and in its announcement), and `retryable: false` hides "Tentar de novo" on an error that only a new file fixes, keeping the remove button. Without them, nothing changes.

## 0.13.0

### Minor Changes

- be21ab5: Add `FileUploader` (`@purplerbr/ui/file-uploader`): the file list of a form (digital products, course videos), UI only (the app uploads). A drop zone takes files by drag and drop anywhere on it, by click and by keyboard, and sends to `onFilesSelected` only the files within `accept`, `maxSize` and `maxFiles`; the others are listed with the reason. Each row shows the name, the size in pt-BR, the upload progress, "Verificando…", "Enviado" or the error with "Tentar de novo" (`onRetry`). Rows are removed with `onRemove` and, when `onReorder` is given, reorder by drag and drop or with the move buttons. Status changes are announced in a polite `aria-live` region. `title`, `description` and `emptyHint` set the copy. The type, size and list helpers of `ImageUploader` now live in a shared internal util, with no change to its behavior.

## 0.12.0

### Minor Changes

- 017468d: Add `ImageUploader` (`@purplerbr/ui/image-uploader`): the image list of a form, UI only (the app uploads). A drop zone takes files by drag and drop anywhere on it, by click and by keyboard, and sends to `onFilesSelected` only the files within `accept`, `maxSize` and `maxFiles`; the others are listed with the reason. Each image shows a thumbnail, the upload progress, "Processando…" or the error with "Tentar de novo" (`onRetry`); the first one is the cover. Images reorder by drag and drop or with the move buttons (`onReorder`), are removed with `onRemove`, and every change is announced in an `aria-live` region while the focus follows the moved image.
- 2f65d0f: Add `Select` (`@purplerbr/ui/select`): one choice in a list, on Radix Select in the shadcn style, with the same box as `Input`. It takes `options` (`{ value, label, disabled? }`), `placeholder`, `value`/`defaultValue`/`onValueChange` and `disabled`, and is named, described and marked invalid by `FormField` (or `aria-label`). `allLabel` adds a first option meaning "no filter", such as "Todas as categorias", reported as `''`.

## 0.11.0

### Minor Changes

- e233975: Add `ConsentBanner` (`@purplerbr/ui/consent-banner`): the cookie notice with a choice, fixed to the bottom of the page, a region named by its title, with the description, the privacy link and two buttons with the same weight ("Aceitar" by default, or "Ok", and "Recusar"). It does not block the page and moves the focus to its title only with `focusOnMount` (reopened from the footer). While open, it publishes its height in `--consent-banner-height` on `:root` (`CONSENT_BANNER_HEIGHT`): `styles.css` turns it into `scroll-padding-bottom` and a box after the page, and `FloatingContactLink` rises above the banner, so neither the keyboard focus nor the end of the page stays hidden under it. The app decides when to show it and what the choice does. `MarketingFooter` takes `action`, rendered after the links in the same nav, such as a "Gerenciar cookies" button.

## 0.10.0

### Minor Changes

- 0516540: `AlertDialogAction` takes `loading`: it passes it to the `Button` (spinner, `aria-busy` and `aria-disabled`, focus kept) and, while loading, a click or Enter neither runs `onClick` nor closes the dialog.

## 0.9.0

### Minor Changes

- cea4ca1: Add `AlertDialog` (`@purplerbr/ui/alert-dialog`): a confirmation on Radix AlertDialog that traps the focus, starts on cancel, closes on Esc, ignores clicks outside and returns the focus to the trigger. `AlertDialogAction` and `AlertDialogCancel` take the `Button` `variant` and `size` (use `destructive` for actions that cannot be undone).

## 0.8.0

### Minor Changes

- ed4e7df: `DashboardLayout` gets `storeLabel`: the current store name in the top bar below `lg`, on one line cut with an ellipsis, with a skeleton and a status while the store loads. Nav group labels use `text-muted-foreground`, and the `account` slot takes the padding of the `store` slot. `SEMANTIC_PAIRS` now checks `sidebar` × `muted-foreground`, `sidebar` × `primary`, `sidebar` × `ring` and `sidebar-accent` × `sidebar-primary`; the light store theme also fits `primary` against `sidebar`.

### Patch Changes

- Updated dependencies [ed4e7df]
  - @purplerbr/tokens@0.2.2

## 0.7.0

### Minor Changes

- 246a367: Add `DashboardLayout` (`@purplerbr/ui/dashboard-layout`): the shell of the merchant dashboard, with a fixed sidebar from `lg`, a menu `Sheet` on small screens, a "current store" slot with a loading skeleton, grouped nav with `aria-current`, an account footer, the skip link and a `renderLink` prop for the app's router link.

## 0.6.0

### Minor Changes

- 6321e80: Form components and a URL-driven data table for the dashboard:
  
  - `Input` (`@purplerbr/ui/input`): text field with error and disabled states and an optional fixed `prefix`/`suffix` (such as `.purpler.com.br`) that stays out of the value and is read as part of the description.
  - `Label` (`@purplerbr/ui/label`): Radix label in the brand text style.
  - `FormField` (`@purplerbr/ui/form-field`): label, description and error for one control. It links them with `aria-labelledby`/`aria-describedby`, sets `aria-invalid`, and shows the error in a `role="alert"`. Works with react-hook-form through `error={errors.x?.message}`, without depending on it.
  - `RadioGroup` and `RadioGroupItem` (`@purplerbr/ui/radio-group`): Radix radio group with a `card` variant for plan choice; an item takes a `description` and a `badge` such as "Em breve", and can be disabled.
  - `Toaster` and `toast` (`@purplerbr/ui/toaster`): sonner 2.0.8 (new exact dependency), unstyled and painted with the tokens, in pt-BR. Sonner injects a `<style>` without a nonce.
  - `DataTable` (`@purplerbr/ui/data-table`): controlled table with sortable headers (`aria-sort`), pagination in a named `nav` with "Página X de Y", and loading, empty and error states. `useTableUrlState` keeps `page`, `limit`, `sort`, `order` and declared filters in the URL, validates every value against a config, pushes on change, replaces invalid params and follows Back/Forward. It takes a router adapter (React Router's `useSearchParams` fits) or falls back to `window.history`.

## 0.5.0

### Minor Changes

- 9344b78: New `FloatingContactLink` atom (`@purplerbr/ui/floating-contact-link`): a contact link fixed to the bottom-right corner, clear of the iOS safe areas, in the brand colors. Icon only with a 48 px target on phones, icon and text from `md`. It always opens in a new tab with `rel="noopener noreferrer"` and reads "(abre em nova aba)" after the label. It sits below the Sheet overlay and the skip link, and works without JavaScript. The destination, the icon and the label come from props.

### Patch Changes

- 9b2980b: Logo: tighter viewBox (no blank left margin); brand symbol optically centered

## 0.4.0

### Minor Changes

- f830ee7: New `List` atom (`@purplerbr/ui/list`) with `ListItem`: a `ul` with the brand gap and indent, `marker` `disc` or `none`, aligned to the start even inside centered blocks such as `EmptyState`. It always sets `role="list"`, so Safari and VoiceOver keep announcing it as a list without markers.

## 0.3.0

### Minor Changes

- 6caf0a5: New `Accordion` molecule (`@purplerbr/ui/accordion`) for FAQs, built on native `<details>` and `<summary>`: it opens and closes without JavaScript, so prerendered pages stay readable and every answer stays in the HTML for search engines. `open` starts an item expanded and a shared `name` keeps one item open at a time.
- a236bc6: New `Badge` atom (`@purplerbr/ui/badge`): a short static label such as "Mais popular" or "Rascunho", in the primary, secondary, accent, outline, success, warning, info and destructive variants. Every fill and text pair is a semantic pair proven AA, store themes included.
- bc0f364: New `EmptyState` molecule (`@purplerbr/ui/empty-state`): a decorative icon, a title (level 1 for a whole page such as a 404), a description and the next action.
- bd8a47e: New `Logo` atom (`@purplerbr/ui/logo`): the Purpler logo filled with the `brand-mark` and `brand-wordmark` tokens, in three sizes. `AuthLayout` now renders it instead of its inlined copy.
- bc0f364: New `MarketingFooter` organism (`@purplerbr/ui/marketing-footer`): logo, legal links, a `mailto:` contact and a closing note, all from props.
- bc0f364: New `MarketingHeader` organism (`@purplerbr/ui/marketing-header`) for the Purpler site: skip link to `#conteudo`, logo, nav links with `aria-current`, a CTA and a mobile menu in a `Sheet`. Without JavaScript the menu button hides and the links show under the bar, so prerendered pages stay navigable. Links, CTA and labels come from props.
- bc0f364: New `MarketingLayout` template (`@purplerbr/ui/marketing-layout`): header, a focusable `main` with the skip link target `id` (`conteudo` by default) and footer, for every public page of the site that is not a login page.
- bc0f364: New `PricingCard` organism (`@purplerbr/ui/pricing-card`): one plan with its name, a price already formatted by the app, its features and a CTA described by the plan name; `highlight` adds a `Badge` and a highlighted border. The lib never computes prices.
- bc0f364: New `PricingTable` organism (`@purplerbr/ui/pricing-table`): the plan comparison as a real table with column and row headers, text values as given and booleans read as "Incluído" or "Não incluído", in a scroll region that takes keyboard focus on small screens.
- bc0f364: New `Sheet` molecule (`@purplerbr/ui/sheet`): a side panel on the Radix Dialog that traps the focus, closes on Esc and returns the focus to its trigger, from the right, left, top or bottom edge.

## 0.2.2

### Patch Changes

- Updated dependencies [aba308d]
  - @purplerbr/tokens@0.2.1

## 0.2.1

### Patch Changes

- 369b503: `Button`: long labels now wrap, centered and balanced, instead of overflowing, and a single long word (a store name without spaces) breaks; the text sizes use a minimum height, so a single-line button keeps its height and icon-only buttons keep their fixed square. `variant="link"` drops the side padding, so it lines up with the text next to it.

## 0.2.0

### Minor Changes

- 81c33c7: Add the `Spinner` and `Skeleton` atoms for loading states. `Spinner` is a `role="status"` region labelled "Carregando…" by default; under reduced motion the ring stops and the label shows. `Spinner` is for lazy route chunks; data screens use `Skeleton`, an `aria-hidden` `bg-skeleton` block that stops pulsing under reduced motion; its container announces the loading.

### Patch Changes

- 416c77b: `Heading` shows no focus ring when a page moves focus to it by script (`tabIndex={-1}`); a heading is never in the tab order. `Spinner` is now named by its `label` (`aria-label`), so `getByRole('status', { name })` finds it, and props can no longer replace its `role` or name.
- Updated dependencies [b659095]
  - @purplerbr/tokens@0.2.0

## 0.1.0

### Minor Changes

- 290acaf: Novos componentes `Alert` (molécula, com `AlertTitle` e `AlertDescription`, variantes `info`, `success`, `warning` e `destructive`) e `Checkbox` (átomo sobre o Radix, com `label` opcional e estado parcial), nos subpaths `@purplerbr/ui/alert` e `@purplerbr/ui/checkbox`.
- 7f9b184: Novos componentes `Heading` (átomo, `level` de 1 a 6 e `size` independente do nível, em Bricolage) e `Card` (molécula, com `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` e `CardFooter`; o `CardTitle` aceita o nível do heading), nos subpaths `@purplerbr/ui/heading` e `@purplerbr/ui/card`.
- 8dfb458: Primeira versão: tokens da marca Balcão (paleta OKLCH, tokens semânticos claro e escuro, tipografia, raios, sombras, movimento, fontes auto-hospedadas e `buildStoreTheme()` com presets de loja) e a infraestrutura de `@purplerbr/ui` com `cn` e o átomo `Button`.
- 2e4471c: Novos componentes `Text` (átomo, `as` em `p`, `span` ou `div`, `size` da escala de texto da marca e `tone` semântico: `inherit`, `default`, `muted`, `primary` e `destructive`) e `AuthLayout` (template de página de login em coluna única, com o logo da Purpler no `header`, o conteúdo no `main` e um `footer` opcional para os links de termos e privacidade), nos subpaths `@purplerbr/ui/text` e `@purplerbr/ui/auth-layout`.

### Patch Changes

- Updated dependencies [ba8e010]
- Updated dependencies [8dfb458]
  - @purplerbr/tokens@0.1.0
