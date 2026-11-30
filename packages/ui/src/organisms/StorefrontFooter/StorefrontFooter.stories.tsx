import type { Meta, StoryObj } from '@storybook/react-vite';
import { StorefrontFooter } from './StorefrontFooter';
import { STOREFRONT_FOOTER_VARIANTS } from './StorefrontFooter.variants';

// Fictional store: this Storybook is public, so no real merchant data goes here.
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
    columns: { control: 'object', description: 'Grupos de páginas, como “Páginas” e “Ajuda”' },
    socialLinks: { control: 'object', description: 'Redes, em links comuns' },
    socialTitle: { control: 'text', description: 'Título da coluna de redes no `columns`' },
    note: { control: 'text', description: 'Última linha, como o copyright' },
    renderLink: { control: false, description: 'Renderiza os links internos (ex.: `Link`)' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Rodapé da loja do comprador, com três estilos: `columns` (logo e as colunas Páginas, Ajuda e Redes), `centered` (logo e links centralizados) e `minimal` (uma linha). As cores vêm do tema da loja (use a toolbar **Marca**). Tudo vem por props e funciona sem JavaScript.',
      },
    },
  },
} satisfies Meta<typeof StorefrontFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Centered: Story = { args: { variant: 'centered' } };

export const Minimal: Story = { args: { variant: 'minimal' } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-8">
      {STOREFRONT_FOOTER_VARIANTS.map((variant) => (
        <StorefrontFooter
          key={variant}
          {...args}
          variant={variant}
          navLabel={`Rodapé (${variant})`}
        />
      ))}
    </div>
  ),
};
