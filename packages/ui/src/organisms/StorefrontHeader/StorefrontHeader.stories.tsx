import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../../atoms/Heading/Heading';
import { Text } from '../../atoms/Text/Text';
import {
  StorefrontHeader,
  type StorefrontHeaderProps,
  type StorefrontMenuItem,
} from './StorefrontHeader';
import { STOREFRONT_HEADER_VARIANTS } from './StorefrontHeader.variants';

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
    menu: { control: 'object', description: 'Links e grupos (como “Loja” com as categorias)' },
    searchHref: { control: 'text', description: 'Página de busca, que recebe `?q=`' },
    cartCount: { control: 'number', description: 'Itens no carrinho, só no navegador' },
    socialLinks: { control: 'object', description: 'Redes e contato da faixa do `classic`' },
    accountLabel: { control: 'text', description: '“Entrar” ou “Minha conta”' },
    renderLink: { control: false, description: 'Renderiza os links internos (ex.: `Link`)' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Cabeçalho da loja do comprador, com três estilos: `classic` (faixa de contato, logo, busca e ícones, e o menu embaixo), `centered` (logo no centro e menu embaixo) e `minimal` (tudo numa linha, com a busca num ícone). As cores vêm do tema da loja (use a toolbar **Marca**). O menu do celular e os grupos abrem com `<details>`, então a página do SSR funciona sem JavaScript; com JavaScript, Esc fecha o grupo aberto e seguir um link fecha o menu.',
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

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-8">
      {STOREFRONT_HEADER_VARIANTS.map((variant) => (
        <StorefrontHeader
          key={variant}
          {...args}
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
