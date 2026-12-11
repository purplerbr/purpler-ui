> Parte de [purpler-ui](../../README.md)

## Desenvolvimento

```sh
nvm use                # Node 24
yarn install           # Yarn 4.13 (a release está em .yarn/releases) e hooks do Husky
yarn storybook         # constrói os tokens e abre o Storybook em http://127.0.0.1:6006
```

Antes de abrir um PR: `yarn lint:ci`, `yarn format:check`, `yarn typecheck`, `yarn test:coverage` e `yarn build`. O hook de pre-commit roda o `gitleaks`, que precisa estar instalado (`brew install gitleaks`).

### Novo componente

1. Gere com o shadcn CLI, que fica nas devDependencies de `@purplerbr/ui`:

   ```sh
   yarn workspace @purplerbr/ui shadcn add <componente>
   ```

   O arquivo sai em `packages/ui/src/generated/` (ignorado pelo git).

2. Mova para a pasta atômica: `src/{atoms,molecules,organisms,templates}/<Nome>/` com `<Nome>.tsx`, `<Nome>.variants.ts` (cva), `<Nome>.stories.tsx`, `<Nome>.test.tsx` e `index.ts`.
3. Troque os valores por tokens: cores semânticas (`bg-primary`, `text-muted-foreground`), `rounded-*`, `shadow-*` e foco com `outline-ring`. Nada de cor, raio, sombra ou fonte literal.
4. Troque o `import { cn } from "cn"` gerado pelo `cn` da lib (`../../utils/cn`) e, se o CLI tiver adicionado o pacote `cn` às dependências, remova (`yarn workspace @purplerbr/ui remove cn`).
5. Rode `yarn workspace @purplerbr/ui exports:sync` para criar o subpath do componente no `package.json`.

### Versões e publicação

- Toda mudança em pacote precisa de changeset: `yarn changeset`. O CI confere no PR.
- Para lançar, um PR de release roda `yarn changeset version`. Depois do merge em `main`, o workflow `release` roda todos os portões (lint, typecheck, testes, build e segurança), constrói os pacotes num job sem permissão de escrita e, em outro job que não constrói nada, o `changeset publish` publica no GitHub Packages as versões que ainda não existem lá. Com o Yarn 4, o changesets publica com `yarn npm publish`, que troca o `workspace:*` pela versão exata.
- Só `dist/` vai para o pacote. O CI confere o que o `yarn pack` empacota (`yarn pack:check`): os arquivos e o `package.json`, que não pode ter `workspace:`.

## Contribuição

Toda mudança entra por pull request e passa por testes (Vitest + Testing Library + axe), revisão de segurança e revisão de UX.

## Licença

[MIT](../../LICENSE)
