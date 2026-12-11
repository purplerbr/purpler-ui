# @purplerbr/tokens

Paleta, tokens e temas da Purpler (marca Balcão), em CSS e TypeScript. Zero dependências e sem React: roda no navegador, em Workers e em Node.

## Instalação

O pacote fica no GitHub Packages. Veja o [README do repositório](https://github.com/purplerbr/purpler-ui#consumo) para configurar o `.yarnrc.yml`.

```sh
yarn add @purplerbr/tokens@0.1.0
```

## CSS (Tailwind v4)

```css
@import 'tailwindcss';
@import '@purplerbr/tokens/fonts.css';
@import '@purplerbr/tokens/tokens.css';
@import '@purplerbr/tokens/theme.css';
```

| Arquivo      | O que tem                                                                                                                                                |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tokens.css` | variáveis em `:root` (claro) e em `.dark` / `[data-theme='dark']`                                                                                        |
| `theme.css`  | `@theme inline` que liga as variáveis aos utilitários (`bg-primary`, `rounded-lg`, `shadow-md`, `text-title-1`, `font-display`) e `@custom-variant dark` |
| `fonts.css`  | `@font-face` das fontes auto-hospedadas, servidas de `dist/fonts`                                                                                        |

O `theme.css` remove as escalas literais do Tailwind: cores, famílias e pesos de fonte, tamanhos de texto, raios, sombras (inclusive `inset-shadow`, `drop-shadow` e `text-shadow`) e curvas de aceleração. `bg-red-500`, `text-sm` e `font-serif` deixam de existir; só sobram os utilitários dos tokens (`bg-primary`, `text-small`, `font-display`, `font-semibold`).

## Partes (abra só a que precisa)

- [01](docs/01-typescript.md): TypeScript; Fontes; Licença
