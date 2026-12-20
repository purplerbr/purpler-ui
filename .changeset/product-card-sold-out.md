---
'@purplerbr/ui': minor
---

`ProductCard` ganha o estado esgotado. `product.soldOut` (opcional, `false` por padrão) mostra o selo `Badge` `secondary` "Esgotado" sobre a foto (canto superior esquerdo, `aria-hidden`), esmaece só a foto, tira o selo "Oferta!" mesmo com `compareAtPriceCents` maior e não renderiza o botão "Adicionar ao carrinho" (não é desabilitado, some). O link do nome continua abrindo o produto e leva um texto oculto, então o nome acessível do card é "Nome, esgotado". Novo `soldOutLabel` (padrão "Esgotado") troca o texto do selo e a forma em minúsculas lida pelo leitor de tela. Funciona nos layouts `vertical`, `horizontal` e `centered`; `ProductShowcase` repassa `soldOutLabel` e o `soldOut` de cada produto. Sem `soldOut`, o HTML do card é idêntico ao anterior.
