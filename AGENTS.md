# AGENTS.md — purpler-ui

Repo público do design system da Purpler. Em um workspace de desenvolvimento da Purpler, leia também o `AGENTS.md` do diretório pai e as seções de design system e testes do guia apontado por ele. Mantenha infra, segredos, URLs internas e links para repos privados fora dos arquivos versionados.

- **Agente dono:** `ux-designer`. Validadores: `tester` ‖ `security`.
- Dois pacotes: `packages/tokens` (`@purplerbr/tokens`) e `packages/ui` (`@purplerbr/ui`), publicados no GitHub Packages.
- **Só frontend:** sem regra de negócio, sem chamada de API, sem store de domínio. Tudo entra por props.
- **Design atômico:** `atoms/`, `molecules/`, `organisms/`, `templates/`. Uma pasta por componente: `X.tsx`, `X.variants.ts` (cva), `X.stories.tsx`, `X.test.tsx`, `index.ts`.
- **Base shadcn/ui** (Radix + cva + `cn`). Nenhuma cor, raio, sombra ou fonte literal fora de `@purplerbr/tokens`.
- **Acessibilidade WCAG 2.2 AA:** o teste de contraste dos temas é obrigatório.
- Comentários de código: no máximo 2 linhas cada.

## `@purplerbr/tokens`

- **Fonte dos valores:** a marca Balcão. `test/fixtures/paleta.json` é a cópia aprovada da paleta; `palette.test.ts` falha se `palette` ou `semantic` divergirem dela. Mudou a marca → atualize a fixture e os tokens no mesmo PR.
- **CSS gerado do TypeScript:** `tokens.css`, `theme.css` e `fonts.css` saem de `src/css.ts` no `onSuccess` do tsup, direto em `dist/`. Não existe CSS escrito à mão.
- **`theme.css`** usa `@theme inline` e zera as escalas literais do Tailwind (`--color-*`, `--font-*`, `--font-weight-*`, `--text-*`, `--radius-*`, `--shadow-*`, `--inset-shadow-*`, `--drop-shadow-*`, `--text-shadow-*` e `--ease-*`): só os tokens viram utilitários. Use `text-small`/`text-body`/`text-title-*`, nunca `text-sm`. Os pesos são os da marca (`font-normal` a `font-extrabold`). Os raios derivam de `--radius`, e os botões usam `rounded-button` (`--button-radius`). `packages/ui/test/tailwindTheme.test.ts` compila o `theme.css` com o Tailwind e confere o que existe e o que não existe.
- **Tema de loja:** `buildStoreTheme()` deriva todos os tokens da cor do lojista e ajusta a luminosidade até cada par de `SEMANTIC_PAIRS` passar no AA (claro e escuro). Entrada fora do contrato (inclusive número malformado como `oklch(1.2.3 0 0)` ou valor que não é string) lança `TypeError`. `renderStoreThemeCss()` recusa valores que o builder não produziria e qualquer par abaixo do AA.
- **Fontes:** WOFF2 do Fontsource 5.3.0 em `packages/tokens/fonts/`, com as licenças OFL. Família nova entra em `FONT_FAMILIES` (`src/fonts.ts`) e o teste confere arquivo × `@font-face` × licença.
- Código de `src/` não importa APIs do Node (regra do ESLint); só os testes e a config do tsup usam `node:*`.

## `@purplerbr/ui`

- **Build:** tsup com entradas por glob (`src/index.ts` + `src/{atoms,molecules,organisms,templates}/*/index.ts`), ESM e `dts`. O `styles.css` é copiado para `dist/`.
- **Exports:** um subpath kebab-case por pasta de componente. `scripts/exports.ts` gera o mapa (`yarn workspace @purplerbr/ui exports:sync`); o CI e `tests/repo/packages.test.ts` falham se o `package.json` estiver desatualizado.
- **`cn`:** `src/utils/cn.ts` (clsx + tailwind-merge configurado com os utilitários dos tokens). O shadcn CLI 4 gera `import { cn } from "cn"` e adiciona o pacote `cn`: troque pelo nosso e remova o pacote (o teste de manifesto falha se ele estiver nas dependências).
- **Storybook 10** (`.storybook/`): builder Vite com `@tailwindcss/vite`, addons docs e a11y, telemetria desligada. A toolbar tem **Tema** (claro/escuro, classe `.dark` no `<html>`) e **Marca** (Purpler ou um preset de loja, aplicado com `renderStoreThemeCss()`). Os tokens TS vêm do código-fonte (alias); o CSS vem do pacote construído, como nos apps, por isso o script `storybook` constrói os tokens antes.
- **Fundamentos** (`src/foundations/`, fora do build e da cobertura; tabela larga fica num `DataTable` com `role="region"`, rótulo e `tabIndex={0}`, para rolar pelo teclado a 360 px): Marca, Cores, Tipografia, Espaçamento, Raios e elevação, Movimento, Ícones e Voz. Os logos ficam em `src/assets/brand/`, cópia de `docs/marca` do repo de coordenação.

## Partes (abra só a que precisa)

- [01](docs/regras/01-comandos.md): Comandos; Testes; Git e CI; Storybook no Pages
