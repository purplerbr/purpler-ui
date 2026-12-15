import { palette } from '@purplerbr/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ClubProductList, type ClubProductListItem } from './ClubProductList';

// Stand-in photo drawn from the palette; fictional products, since this Storybook is public.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${palette.brand[100].hex}"/><stop offset="1" stop-color="${palette.brand[400].hex}"/></linearGradient></defs><rect width="4" height="4" fill="url(#g)"/></svg>`;
const imageSrc = `data:image/svg+xml,${encodeURIComponent(svg)}`;

const PRODUCTS: ClubProductListItem[] = [
  { id: '1', name: 'Matriz Ursinho com Balões', typeLabel: 'Digital', imageSrc },
  { id: '2', name: 'Curso de Matriz do Zero', typeLabel: 'Curso', imageSrc },
  { id: '3', name: 'Kit de Moldes Exclusivos da Estação', typeLabel: 'Digital', imageSrc },
];

const meta = {
  title: 'Molecules/ClubProductList',
  component: ClubProductList,
  tags: ['autodocs'],
  args: { products: PRODUCTS },
  argTypes: {
    products: {
      control: 'object',
      description: '`{ id, name, typeLabel, imageSrc, imageSrcSet? }`; o tipo já vem em pt-BR',
    },
    label: { control: 'text', description: 'Nome da lista para leitores de tela' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Produtos vinculados a um plano do clube, na página de detalhe do plano: miniatura, nome e tipo, sem galeria.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ClubProductList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Single: Story = { args: { products: PRODUCTS.slice(0, 1) } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-6">
      <ClubProductList {...args} />
      <ClubProductList {...args} products={PRODUCTS.slice(0, 1)} label="Um produto" />
    </div>
  ),
};
