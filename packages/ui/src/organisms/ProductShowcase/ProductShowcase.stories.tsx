import { palette } from '@purplerbr/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import type { ProductCardProduct } from '../ProductCard/ProductCard';
import { ProductShowcase } from './ProductShowcase';
import { PRODUCT_SHOWCASE_VARIANTS } from './ProductShowcase.variants';

// Stand-in photos drawn from the palette; a fictional store, since this Storybook is public.
function photo(from: string, to: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="4" height="4" fill="url(#g)"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const PRODUCTS: readonly ProductCardProduct[] = [
  {
    name: 'Matriz Ursinho com Balões',
    priceCents: 1490,
    compareAtPriceCents: 1990,
    imageSrc: photo(palette.brand[100].hex, palette.brand[400].hex),
    href: '#ursinho',
  },
  {
    name: 'Matriz Guirlanda de Natal com Laço',
    priceCents: 1990,
    compareAtPriceCents: 2490,
    imageSrc: photo(palette.success[100].hex, palette.success[500].hex),
    href: '#guirlanda',
  },
  {
    name: 'Monograma Floral de A a Z (26 letras)',
    priceCents: 4990,
    compareAtPriceCents: 6990,
    imageSrc: photo(palette.accent[100].hex, palette.accent[400].hex),
    href: '#monograma',
  },
  {
    name: 'Matriz Casal de Passarinhos',
    priceCents: 1290,
    imageSrc: photo(palette.info[100].hex, palette.info[400].hex),
    href: '#passarinhos',
  },
];

// Five cards fill the wide `centered` row.
const FIVE: readonly ProductCardProduct[] = [
  ...PRODUCTS,
  {
    name: 'Matriz Coelhinho Sonhador',
    priceCents: 2790,
    compareAtPriceCents: 3990,
    imageSrc: photo(palette.warning[100].hex, palette.warning[400].hex),
    href: '#coelhinho',
  },
];

const PHONE_360 = {
  viewport: {
    options: { phone360: { name: '360 px', styles: { width: '360px', height: '800px' } } },
  },
};

const CENTERED = {
  variant: 'centered',
  eyebrow: 'Confira nossos',
  title: 'Lançamentos ♥',
  products: FIVE,
} as const;

const meta = {
  title: 'Organisms/ProductShowcase',
  component: ProductShowcase,
  tags: ['autodocs'],
  args: {
    variant: 'grid',
    title: 'Confira nossos lançamentos ♥',
    products: PRODUCTS,
    onAddToCart: fn(),
  },
  argTypes: {
    variant: {
      control: 'select',
      options: PRODUCT_SHOWCASE_VARIANTS,
      description: 'Estilo escolhido pelo lojista',
    },
    title: { control: 'text', description: 'Título da vitrine, definido pelo lojista' },
    eyebrow: {
      control: 'text',
      description: 'Linha menor acima do título, como “Confira nossos” (opcional)',
    },
    products: {
      control: 'object',
      description:
        '`{ name, priceCents, compareAtPriceCents?, imageSrc, imageSrcSet?, href, soldOut?, hasVariants? }`, em centavos',
    },
    onAddToCart: {
      control: false,
      description:
        'Mostra “Adicionar ao carrinho” em cada card; produto com `hasVariants` mostra o link “Escolher opção”',
    },
    priorityCount: {
      control: 'number',
      description:
        'Quantas primeiras fotos carregam já (vitrine acima da dobra); as demais ficam `lazy`',
    },
    renderLink: { control: false, description: 'Renderiza os links (ex.: `Link`)' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Vitrine de produtos em destaque. `grid` usa até quatro colunas, `carousel` rola numa linha, `compact` usa cards horizontais e `centered` centraliza as colunas conforme o espaço disponível na seção e a quantidade de produtos. O título de `centered` pode ter uma linha acima do texto principal, em `eyebrow`. O preço riscado e o selo “Oferta!” aparecem quando `compareAtPriceCents` é maior que o preço. Produto com `soldOut` mostra o selo “Esgotado” no lugar da oferta e não tem botão de carrinho. Produto com `hasVariants` troca o botão de carrinho pelo link “Escolher opção”, que abre o produto.',
      },
    },
  },
} satisfies Meta<typeof ProductShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSoldOut: Story = {
  args: { products: PRODUCTS.map((p, i) => (i === 1 ? { ...p, soldOut: true } : p)) },
};

export const WithVariantProduct: Story = {
  args: { products: PRODUCTS.map((p, i) => (i === 1 ? { ...p, hasVariants: true } : p)) },
};

export const Carousel: Story = {
  args: {
    variant: 'carousel',
    products: [...PRODUCTS, ...PRODUCTS.map((p) => ({ ...p, href: `${p.href}-2` }))],
  },
};

export const Compact: Story = { args: { variant: 'compact' } };

export const Centered: Story = { args: CENTERED };

export const CenteredFour: Story = {
  args: { ...CENTERED, products: PRODUCTS },
};

export const CenteredNarrowPreview: Story = {
  args: { ...CENTERED, products: PRODUCTS },
  decorators: [(Story) => <div className="mx-auto max-w-lg">{Story()}</div>],
};

export const CenteredPhone: Story = {
  args: CENTERED,
  parameters: PHONE_360,
  globals: { viewport: { value: 'phone360', isRotated: false } },
};

export const CenteredWithoutEyebrow: Story = {
  args: { variant: 'centered', title: 'Mais vendidos! ★', products: FIVE },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-8">
      {PRODUCT_SHOWCASE_VARIANTS.map((variant) => (
        <ProductShowcase
          key={variant}
          {...args}
          variant={variant}
          title={`${args.title} (${variant})`}
        />
      ))}
    </div>
  ),
};
