import { palette } from '@purplerbr/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { StorefrontFooter, type StorefrontFooterProps } from './StorefrontFooter';
import { STOREFRONT_FOOTER_VARIANTS } from './StorefrontFooter.variants';

// Fictional store: this Storybook is public, so no real merchant data goes here.
// Stand-in logo drawn from the palette, so the stories need no image files and no real store.
const LOGO = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><circle cx="120" cy="60" r="56" fill="none" stroke="${palette.brand[700].hex}" stroke-width="4"/><text x="120" y="70" font-family="serif" font-size="30" font-style="italic" text-anchor="middle" fill="${palette.brand[900].hex}">Fio de Seda</text></svg>`
)}`;

const WAVE: Partial<StorefrontFooterProps> = {
  variant: 'wave',
  logoSrc: LOGO,
  socialLinks: [],
  instagramHref: '#instagram',
  whatsappHref: '#whatsapp',
  note: 'Ateliê Fio de Seda © Todos os direitos reservados',
};

const PHONE_360 = {
  viewport: {
    options: { phone360: { name: '360 px', styles: { width: '360px', height: '800px' } } },
  },
};

const meta = {
  title: 'Organisms/StorefrontFooter',
  component: StorefrontFooter,
  tags: ['autodocs'],
  args: {
    variant: 'columns',
    storeName: 'Ateliê Fio de Seda',
    homeHref: '#inicio',
    columns: [
      {
        title: 'Páginas',
        links: [
          { href: '#inicio', label: 'Início' },
          { href: '#loja', label: 'Loja' },
          { href: '#quem-sou-eu', label: 'Quem sou eu' },
        ],
      },
      {
        title: 'Ajuda',
        links: [
          { href: '#trocas', label: 'Trocas e devoluções' },
          { href: '#privacidade', label: 'Política de privacidade' },
          { href: '#contato', label: 'Contato' },
        ],
      },
    ],
    socialLinks: [
      { href: '#instagram', label: 'Instagram' },
      { href: '#whatsapp', label: 'WhatsApp' },
    ],
    note: '© 2026 Ateliê Fio de Seda. Matrizes de bordado feitas à mão.',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: STOREFRONT_FOOTER_VARIANTS,
      description: 'Estilo escolhido pelo lojista',
    },
    storeName: { control: 'text', description: 'Nome da loja; vira o texto alternativo do logo' },
    logoSrc: { control: 'text', description: 'Logo da loja; sem ele, o nome aparece em texto' },
    logoOnSurface: {
      control: 'boolean',
      description: '`wave` em `primary-soft`: logo direto na faixa, sem a pílula branca',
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
    columns: { control: 'object', description: 'Grupos de páginas, como “Páginas” e “Ajuda”' },
    socialLinks: { control: 'object', description: 'Redes, em links comuns' },
    socialTitle: { control: 'text', description: 'Título da coluna de redes no `columns`' },
    note: { control: 'text', description: 'Última linha, como o copyright' },
    instagramHref: { control: 'text', description: '`wave`: link do perfil no Instagram' },
    whatsappHref: { control: 'text', description: '`wave`: link da conversa no WhatsApp' },
    renderLink: { control: false, description: 'Renderiza os links internos (ex.: `Link`)' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Rodapé da loja do comprador, com quatro estilos: `columns` (logo e as colunas Páginas, Ajuda e Redes), `centered` (logo e links centralizados), `minimal` (uma linha) e `wave` (borda de onda em cima; logo grande, colunas com setas e a coluna Redes com botões redondos de Instagram e WhatsApp; faixa de copyright em caixa alta). Todos terminam com o crédito “Feito com Purpler”, com link fixo para purpler.com.br. As cores vêm do tema da loja (use a toolbar **Marca**). Tudo vem por props e funciona sem JavaScript.',
      },
    },
  },
} satisfies Meta<typeof StorefrontFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// Logo with srcset, ratio and sizes: lazy, low priority and a reserved box.
export const SizedLogo: Story = {
  args: { logoSrcSet: `${LOGO} 320w`, logoWidth: 240, logoHeight: 120 },
};

export const Centered: Story = { args: { variant: 'centered' } };

export const Minimal: Story = { args: { variant: 'minimal' } };

export const Wave: Story = { args: WAVE };

export const WavePhone: Story = {
  args: WAVE,
  parameters: PHONE_360,
  globals: { viewport: { value: 'phone360', isRotated: false } },
};

export const WaveLogoOnSurface: Story = {
  args: { ...WAVE, surface: 'primary-soft', logoOnSurface: true },
  globals: { store: 'coruja' },
};

export const WaveWithoutSocial: Story = {
  args: { variant: 'wave', socialLinks: [], note: '© 2026 Ateliê Fio de Seda' },
};

export const WaveWithoutSocialPhone: Story = {
  args: { variant: 'wave', socialLinks: [] },
  parameters: PHONE_360,
  globals: { viewport: { value: 'phone360', isRotated: false } },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-8">
      {STOREFRONT_FOOTER_VARIANTS.map((variant) => (
        <StorefrontFooter
          key={variant}
          {...args}
          {...(variant === 'wave' ? WAVE : {})}
          variant={variant}
          navLabel={`Rodapé (${variant})`}
        />
      ))}
    </div>
  ),
};
