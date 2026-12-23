import { palette } from '@purplerbr/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../../atoms/Heading/Heading';
import { Text } from '../../atoms/Text/Text';
import {
  StorefrontHeader,
  type StorefrontHeaderProps,
  type StorefrontMenuItem,
  type StorefrontShortcut,
} from './StorefrontHeader';
import {
  STOREFRONT_HEADER_SURFACES,
  STOREFRONT_HEADER_VARIANTS,
  type StorefrontHeaderSurface,
} from './StorefrontHeader.variants';

// Fictional store: this Storybook is public, so no real merchant data goes here.
const MENU: readonly StorefrontMenuItem[] = [
  { href: '#inicio', label: 'Início', current: true },
  {
    label: 'Loja',
    links: [
      { href: '#todos', label: 'Todas as matrizes' },
      { href: '#infantil', label: 'Matrizes infantis' },
      { href: '#florais', label: 'Florais e delicados' },
      { href: '#monogramas', label: 'Monogramas' },
      { href: '#papelaria', label: 'Papelaria bordada' },
    ],
  },
  { href: '#contato', label: 'Contato' },
  { href: '#quem-sou-eu', label: 'Quem sou eu' },
];

const svg = (body: string, viewBox: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>`)}`;

// Stand-in art drawn from the palette, so the stories need no image files and no real store.
const LOGO = svg(
  `<circle cx="120" cy="60" r="56" fill="none" stroke="${palette.brand[700].hex}" stroke-width="4"/><text x="120" y="70" font-family="serif" font-size="30" font-style="italic" text-anchor="middle" fill="${palette.brand[900].hex}">Fio de Seda</text>`,
  '0 0 240 120'
);
// One tile; the header repeats it at 120 px.
const PATTERN = svg(
  `<circle cx="30" cy="30" r="12" fill="${palette.brand[100].hex}"/><circle cx="90" cy="90" r="10" fill="${palette.accent[100].hex}"/>`,
  '0 0 120 120'
);
const art = (color: string) =>
  svg(
    `<rect x="8" y="8" width="84" height="84" rx="24" fill="${color}"/><circle cx="50" cy="44" r="18" fill="${palette.neutral[50].hex}"/>`,
    '0 0 100 100'
  );

const SHORTCUTS: readonly StorefrontShortcut[] = [
  { href: '#todos', label: 'Todos os produtos', imageSrc: art(palette.brand[300].hex) },
  { href: '#downloads', label: 'Fazer download', imageSrc: art(palette.info[300].hex) },
  { href: '#carrinho', label: 'Abrir carrinho', imageSrc: art(palette.accent[300].hex) },
];

const ILLUSTRATED: Partial<StorefrontHeaderProps> = {
  variant: 'illustrated',
  logoSrc: LOGO,
  patternImageSrc: PATTERN,
  shortcuts: SHORTCUTS,
  instagramHref: '#instagram',
  whatsappHref: '#whatsapp',
};

const STITCHED: Partial<StorefrontHeaderProps> = {
  variant: 'stitched',
  logoSrc: LOGO,
  mascotImageSrc: art(palette.accent[300].hex),
  contactEmail: 'contato@fiodeseda.example',
  registerHref: '#cadastro',
  facebookHref: '#facebook',
  instagramHref: '#instagram',
  youtubeHref: '#youtube',
  pinterestHref: '#pinterest',
  tiktokHref: '#tiktok',
};

const PHONE_360 = {
  viewport: {
    options: { phone360: { name: '360 px', styles: { width: '360px', height: '800px' } } },
  },
};

function Page(props: StorefrontHeaderProps) {
  return (
    <>
      <StorefrontHeader {...props} />
      <main
        id="conteudo"
        tabIndex={-1}
        className="mx-auto grid max-w-6xl gap-4 px-4 py-12 outline-none md:px-6"
      >
        <Heading level={1}>Matrizes de bordado feitas com carinho</Heading>
        <Text tone="muted">Arquivos prontos para a sua máquina, com entrega automática.</Text>
      </main>
    </>
  );
}

const meta = {
  title: 'Organisms/StorefrontHeader',
  component: StorefrontHeader,
  tags: ['autodocs'],
  args: {
    variant: 'classic',
    storeName: 'Ateliê Fio de Seda',
    homeHref: '#inicio',
    menu: MENU,
    searchHref: '#busca',
    accountHref: '#minha-conta',
    cartHref: '#carrinho',
    cartCount: 2,
    socialLinks: [
      { href: '#instagram', label: 'Instagram' },
      { href: '#whatsapp', label: 'WhatsApp' },
    ],
  },
  argTypes: {
    variant: {
      control: 'select',
      options: STOREFRONT_HEADER_VARIANTS,
      description: 'Estilo escolhido pelo lojista',
    },
    storeName: { control: 'text', description: 'Nome da loja; vira o texto alternativo do logo' },
    logoSrc: { control: 'text', description: 'Logo da loja; sem ele, o nome aparece em texto' },
    secondaryLogoSrc: {
      control: 'text',
      description:
        '`stitched`: logo da faixa no celular, sem a pílula branca; precisa de `logoSrc`',
    },
    secondaryLogoImage: {
      control: 'object',
      description: '`logoSrcSet`, `logoWidth`, `logoHeight` e `logoSizes` do `secondaryLogoSrc`',
    },
    logoSrcSet: {
      control: 'text',
      description:
        'Larguras do pipeline do logo (`…/320.webp 320w, …/640.webp 640w`); com `logoWidth` e `logoHeight`, o `sizes` sai da proporção',
    },
    logoWidth: {
      control: 'number',
      description: 'Largura intrínseca do `logoSrc`; reserva a caixa, sem salto de layout',
    },
    logoHeight: { control: 'number', description: 'Altura intrínseca do `logoSrc`' },
    logoSizes: {
      control: 'text',
      description: 'Substitui o `sizes` calculado pela proporção do logo',
    },
    menu: { control: 'object', description: 'Links e grupos (como “Loja” com as categorias)' },
    searchHref: { control: 'text', description: 'Página de busca, que recebe `?q=`' },
    cartCount: { control: 'number', description: 'Itens no carrinho, só no navegador' },
    socialLinks: { control: 'object', description: 'Redes e contato da faixa do `classic`' },
    topBarText: { control: 'text', description: '`illustrated`: texto no meio da faixa de cima' },
    instagramHref: {
      control: 'text',
      description: '`illustrated` e `stitched`: link do perfil no Instagram',
    },
    whatsappHref: {
      control: 'text',
      description: '`illustrated` e `stitched`: link da conversa no WhatsApp',
    },
    facebookHref: { control: 'text', description: '`stitched`: link do Facebook' },
    youtubeHref: { control: 'text', description: '`stitched`: link do YouTube' },
    pinterestHref: { control: 'text', description: '`stitched`: link do Pinterest' },
    tiktokHref: { control: 'text', description: '`stitched`: link do TikTok' },
    registerHref: {
      control: 'text',
      description: '`stitched`: cadastro; omita com o comprador logado',
    },
    registerLabel: { control: 'text', description: '`stitched`: texto do cadastro' },
    contactEmail: { control: 'text', description: '`stitched`: e-mail da loja' },
    mascotImageSrc: { control: 'text', description: '`stitched`: mascote (decorativo)' },
    patternImageSrc: {
      control: 'text',
      description: '`illustrated`: ladrilho claro repetido atrás do logo, a 120 px (decorativo)',
    },
    surface: {
      control: 'select',
      options: STOREFRONT_HEADER_SURFACES,
      description: '`illustrated`: cor do fundo atrás do logo, embaixo do ladrilho quando houver',
    },
    buttonStitching: {
      control: 'boolean',
      description: 'Ilustrado: etiquetas dos atalhos com tracejado (padrão) ou sólidas',
    },
    headerStitching: {
      control: 'boolean',
      description: 'Ilustrado e costurado: linha pontilhada da faixa do menu',
    },
    shortcuts: {
      control: 'object',
      description: '`illustrated`: até 3 botões com foto `{ href, label, imageSrc }`',
    },
    accountLabel: { control: 'text', description: '“Entrar” ou “Minha conta”' },
    renderLink: { control: false, description: 'Renderiza os links internos (ex.: `Link`)' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Cabeçalho da loja do comprador, com cinco estilos: `classic` (faixa de contato, logo, busca e ícones, e o menu embaixo), `centered` (logo no centro e menu embaixo), `minimal` (tudo numa linha, com a busca num ícone) `stitched` (e-mail e redes no topo, logo, nome com busca e contas, mascote opcional e menu numa faixa pontilhada que, no celular, envolve menu, logo e sacola) e `illustrated` (faixa festonada com a conta, o texto de boas-vindas e as redes; busca em pílula, logo grande e até 3 botões com foto sobre um fundo decorativo; menu com borda pontilhada e o item atual em pílula). As cores vêm do tema da loja (use a toolbar **Marca**). O menu do celular e os grupos abrem com `<details>`, então a página do SSR funciona sem JavaScript; com JavaScript, Esc fecha o grupo aberto e seguir um link fecha o menu.',
      },
    },
  },
  render: (args) => <Page {...args} />,
} satisfies Meta<typeof StorefrontHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Centered: Story = { args: { variant: 'centered' } };

export const Minimal: Story = { args: { variant: 'minimal' } };

export const Illustrated: Story = { args: ILLUSTRATED };

export const Stitched: Story = { args: STITCHED };

export const StitchedPhone: Story = {
  args: STITCHED,
  parameters: PHONE_360,
  globals: { viewport: { value: 'phone360', isRotated: false } },
};

// A light logo for the phone band; `md` and up keep the main one on the page background.
export const StitchedSecondaryLogo: Story = {
  args: { ...STITCHED, secondaryLogoSrc: art(palette.brand[500].hex) },
  globals: { store: 'coruja' },
};

export const StitchedSecondaryLogoPhone: Story = {
  ...StitchedSecondaryLogo,
  parameters: PHONE_360,
  globals: { store: 'coruja', viewport: { value: 'phone360', isRotated: false } },
};

// No mascot, e-mail, profiles, sign-up or logo, and a signed-in buyer.
export const StitchedWithoutStitching: Story = {
  args: { ...STITCHED, headerStitching: false },
};

export const IllustratedWithoutStitching: Story = {
  args: { ...ILLUSTRATED, headerStitching: false, buttonStitching: false },
};

export const StitchedPlain: Story = { args: { variant: 'stitched', accountLabel: 'Ana Souza' } };

// Logo with srcset, ratio and sizes: the 240x120 art stands in for a pipeline file.
export const IllustratedSizedLogo: Story = {
  args: { ...ILLUSTRATED, logoSrcSet: `${LOGO} 320w`, logoWidth: 240, logoHeight: 120 },
};

export const IllustratedPhone: Story = {
  args: ILLUSTRATED,
  parameters: PHONE_360,
  globals: { viewport: { value: 'phone360', isRotated: false } },
};

export const IllustratedOneShortcut: Story = {
  args: {
    variant: 'illustrated',
    logoSrc: LOGO,
    shortcuts: SHORTCUTS.slice(0, 1),
    instagramHref: '#instagram',
    accountLabel: 'Ana Souza',
  },
};

export const IllustratedPlain: Story = {
  args: { variant: 'illustrated', topBarText: 'Frete grátis acima de R$ 150' },
};

export const IllustratedPatternWithoutLogo: Story = {
  args: {
    variant: 'illustrated',
    patternImageSrc: svg(
      `<rect width="120" height="120" fill="${palette.neutral[950].hex}"/>`,
      '0 0 120 120'
    ),
  },
};

export const IllustratedPlainPhone: Story = {
  args: { variant: 'illustrated' },
  parameters: PHONE_360,
  globals: { viewport: { value: 'phone360', isRotated: false } },
};

// Solid fill in the store colors, with the store name in text, as a merchant without a pattern sees it.
const onSurface = (surface: StorefrontHeaderSurface): Story => ({
  args: { variant: 'illustrated', shortcuts: SHORTCUTS, instagramHref: '#instagram', surface },
  parameters: PHONE_360,
  globals: { store: 'algodao', viewport: { value: 'phone360', isRotated: false } },
});

export const IllustratedOnBackground = onSurface('background');
export const IllustratedOnPrimarySoft = onSurface('primary-soft');
export const IllustratedOnSecondary = onSurface('secondary');
export const IllustratedOnAccent = onSurface('accent');
export const IllustratedOnMuted = onSurface('muted');

export const IllustratedPatternOnSurface: Story = {
  args: { ...ILLUSTRATED, surface: 'primary-soft' },
  globals: { store: 'algodao' },
};

const SUBCATEGORIES: readonly StorefrontMenuItem[] = [
  { href: '#inicio', label: 'Início', current: true },
  {
    label: 'Categorias',
    links: [
      {
        href: '#infantil',
        label: 'Matrizes infantis',
        links: [
          { href: '#bichinhos', label: 'Bichinhos' },
          { href: '#princesas', label: 'Princesas' },
        ],
      },
      { href: '#florais', label: 'Florais e delicados' },
    ],
  },
  { href: '#contato', label: 'Contato' },
];

export const Subcategories: Story = {
  args: { ...STITCHED, menu: SUBCATEGORIES },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-8">
      {STOREFRONT_HEADER_VARIANTS.map((variant) => (
        <StorefrontHeader
          key={variant}
          {...args}
          {...(variant === 'illustrated' ? ILLUSTRATED : {})}
          {...(variant === 'stitched' ? STITCHED : {})}
          variant={variant}
          navLabel={`Principal (${variant})`}
        />
      ))}
      <main id="conteudo" tabIndex={-1} className="px-4 outline-none">
        <Text tone="muted">Conteúdo da página.</Text>
      </main>
    </div>
  ),
};
