---
'@purplerbr/ui': minor
---

`Sheet` e `AlertDialog` travam a rolagem da página sem injetar `<style>`, e o `RadioGroup` renderiza no servidor sem atributo `style`: os três funcionam sob CSP estrita (`style-src 'self'`, sem `'unsafe-inline'`), como a da loja.
