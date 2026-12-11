# purpler-ui

Design system da Purpler: tokens e componentes React (Tailwind v4 + shadcn/ui), com Storybook.

Monorepo com dois pacotes, publicados no GitHub Packages:

- [`@purplerbr/tokens`](packages/tokens): paleta, tokens, temas e utilitários de cor (CSS e TypeScript, sem dependências).
- [`@purplerbr/ui`](packages/ui): componentes React em design atômico (atoms, molecules, organisms, templates), com base em shadcn/ui.

A lib tem só componentes de interface. Regra de negócio não entra aqui: os dados chegam por props.

## Consumo

O GitHub Packages exige um token para instalar, mesmo com o pacote público. No app, o `.yarnrc.yml` mapeia o escopo `@purplerbr` para o GitHub Packages:

```yaml
npmScopes:
  purplerbr:
    npmRegistryServer: 'https://npm.pkg.github.com'
    npmAuthToken: '${GITHUB_PACKAGES_TOKEN}'
```

- **Na sua máquina:** crie um token clássico do GitHub **só com `read:packages`** e com expiração (no máximo 90 dias) e exporte como `GITHUB_PACKAGES_TOKEN`. Nunca commite o token.
- **No CI:** use o `GITHUB_TOKEN` do job, com `permissions: packages: read`, na variável `GITHUB_PACKAGES_TOKEN`.
- O mapeamento explícito do escopo evita _dependency confusion_: `@purplerbr/*` nunca vem do registro público do npm.
- Instale com versão exata (sem `^`): `yarn add @purplerbr/ui@0.1.0 @purplerbr/tokens@0.1.0`.

A configuração do CSS e os exemplos de uso estão nos READMEs de [`@purplerbr/tokens`](packages/tokens/README.md) e de [`@purplerbr/ui`](packages/ui/README.md).

## Partes (abra só a que precisa)

- [01](docs/leia-me/01-desenvolvimento.md): Desenvolvimento; Novo componente; Versões e publicação; Contribuição; Licença
