---
'@purplerbr/ui': minor
---

`DashboardLayout` ganha `collapsed` e `onCollapsedChange`: a partir de `lg`, o menu lateral pode ficar só com ícones, com dica no hover e no foco. A variável CSS `--dashboard-sidebar-width` informa a largura do menu (0 abaixo de `lg`), para barras fixas da página.

`Logo` ganha `symbol` (só o símbolo) e `TooltipTrigger` ganha `action`, para gatilhos com ação própria, em que o toque não pode ser cancelado.

No `WizardLayout` em edição, o menu de passos passa a ter largura fixa e o conteúdo ocupa o resto.
