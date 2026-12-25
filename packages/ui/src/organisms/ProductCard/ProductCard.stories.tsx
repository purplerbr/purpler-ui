import { palette } from '@purplerbr/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ProductCard, type ProductCardProduct } from './ProductCard';

// Stand-in photo drawn from the palette; a fictional product, since this Storybook is public.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${palette.brand[100].hex}"/><stop offset="1" stop-color="${palette.brand[400].hex}"/></linearGradient></defs><rect width="4" height="4" fill="url(#g)"/></svg>`;

const PRODUCT: ProductCardProduct = {
  name: 'Matriz Ursinho com Balões',
  priceCents: 1490,
  compareAtPriceCents: 1990,
  imageSrc: `data:image/svg+xml,${encodeURIComponent(svg)}`,
  href: '#ursinho',
};

const meta = {
  title: 'Organisms/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  args: { product: PRODUCT, layout: 'vertical', onAddToCart: fn() },
  argTypes: {
    layout: {
      control: 'select',
      options: ['vertical', 'horizontal', 'centered'],
      description: 'Foto em cima, ao lado, ou em cima com o texto centralizado',
    },
    product: {
      control: 'object',
      description:
        '`{ id?, name, description?, priceCents, compareAtPriceCents?, imageSrc, imageSrcSet?, href, pricePeriod?, priceFrom?, soldOut?, hasVariants? }`, em centavos; o `id` volta no `onAddToCart`',
    },
    imageSizes: {
      control: 'text',
      description: '`sizes` da foto: a largura que ela tem no layout',
    },
    imagePriority: {
      control: 'boolean',
      description: 'Foto acima da dobra (primeira linha): carrega já, sem `lazy`',
    },
    soldOutLabel: { control: 'text', description: 'Texto do selo de produto esgotado' },
    chooseOptionLabel: {
      control: 'text',
      description: 'Texto do link de produto com opções',
    },
    onAddToCart: { control: false, description: 'Mostra “Adicionar ao carrinho”' },
    addToCartDisabled: {
      control: 'boolean',
      description:
        'Mostra o botão desativado, como antes da hidratação, quando o carrinho ainda não existe',
    },
    headingLevel: { control: 'select', options: [2, 3, 4, 5, 6] },
    renderLink: { control: false, description: 'Renderiza o link do nome (ex.: `Link`)' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Card de produto da loja: foto, nome, preço e o botão de adicionar ao carrinho (ou o link “Escolher opção”). O nome é o link e cobre o card todo, então o card ocupa uma parada do Tab (duas, com o link de opção); o botão ou o link fica por cima e é descrito pelo nome do produto. O preço chega em centavos e sai com `formatMoney`; com `compareAtPriceCents` maior, o card mostra o selo “Oferta!” e lê “De … por …”. Com `pricePeriod` (assinatura), mostra “A partir de R$ X/mês”, sem oferta e sem botão de carrinho. Com `priceFrom` (variações com preços diferentes; `priceCents` é o menor), mostra “A partir de R$ X” sem preço riscado nem selo, mantendo o botão ou link. Com `soldOut`, mostra o selo “Esgotado” sobre a foto (que fica mais clara), sem “Oferta!” e sem botão; o link continua abrindo o produto e o nome acessível do card vira “Nome, esgotado”. Com `hasVariants` (tamanho, cor…), o botão de carrinho dá lugar ao link “Escolher opção”, que abre a página do produto com o mesmo tamanho e posição; o nome acessível dele é “Escolher opção de Nome” e ele nunca chama `onAddToCart`.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PriorityImage: Story = { args: { imagePriority: true } };

export const Horizontal: Story = { args: { layout: 'horizontal' } };

export const HorizontalWithDescription: Story = {
  args: {
    layout: 'horizontal',
    product: {
      ...PRODUCT,
      description:
        'Pão brioche, dois hambúrgueres de 90 g, cheddar, cebola caramelizada, picles e molho da casa.',
    },
  },
};

export const FullPrice: Story = {
  args: { product: { ...PRODUCT, compareAtPriceCents: 1490 } },
};

export const Free: Story = {
  args: { product: { ...PRODUCT, priceCents: 0, compareAtPriceCents: 1990 } },
};

// A very narrow card, as in a small preview in the dashboard: the button still breaks only between words.
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div className="w-28">
        <Story />
      </div>
    ),
  ],
};

export const AddToCartDisabled: Story = { args: { addToCartDisabled: true } };

export const Subscription: Story = {
  args: { product: { ...PRODUCT, name: 'Curso de Matriz do Zero', pricePeriod: 'mês' } },
};

export const PriceFrom: Story = {
  args: { product: { ...PRODUCT, hasVariants: true, priceFrom: true } },
};

export const Centered: Story = {
  args: { layout: 'centered' },
};

export const SoldOut: Story = { args: { product: { ...PRODUCT, soldOut: true } } };

export const SoldOutHorizontal: Story = {
  args: { layout: 'horizontal', product: { ...PRODUCT, soldOut: true } },
};

export const SoldOutCentered: Story = {
  args: { layout: 'centered', product: { ...PRODUCT, soldOut: true } },
};

export const VariantProduct: Story = { args: { product: { ...PRODUCT, hasVariants: true } } };

export const VariantProductHorizontal: Story = {
  args: { layout: 'horizontal', product: { ...PRODUCT, hasVariants: true } },
};

export const VariantProductCentered: Story = {
  args: { layout: 'centered', product: { ...PRODUCT, hasVariants: true } },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-6">
      <ProductCard {...args} layout="vertical" />
      <ProductCard {...args} layout="horizontal" />
      <ProductCard {...args} layout="centered" />
      <ProductCard
        {...args}
        layout="vertical"
        product={{ ...PRODUCT, name: 'Matriz Casal de Passarinhos', compareAtPriceCents: 1490 }}
      />
      <ProductCard {...args} product={{ ...PRODUCT, name: 'Matriz Grátis', priceCents: 0 }} />
      <ProductCard {...args} product={{ ...PRODUCT, hasVariants: true, priceFrom: true }} />
      <ProductCard
        {...args}
        product={{ ...PRODUCT, name: 'Curso de Matriz do Zero', pricePeriod: 'mês' }}
      />
      <ProductCard {...args} layout="vertical" product={{ ...PRODUCT, soldOut: true }} />
      <ProductCard {...args} layout="horizontal" product={{ ...PRODUCT, soldOut: true }} />
      <ProductCard {...args} layout="centered" product={{ ...PRODUCT, soldOut: true }} />
      <ProductCard {...args} layout="vertical" product={{ ...PRODUCT, hasVariants: true }} />
      <ProductCard {...args} layout="horizontal" product={{ ...PRODUCT, hasVariants: true }} />
      <ProductCard {...args} layout="centered" product={{ ...PRODUCT, hasVariants: true }} />
      <ProductCard {...args} product={{ ...PRODUCT, hasVariants: true, soldOut: true }} />
      <ProductCard {...args} product={{ ...PRODUCT, hasVariants: true, pricePeriod: 'mês' }} />
    </div>
  ),
};
