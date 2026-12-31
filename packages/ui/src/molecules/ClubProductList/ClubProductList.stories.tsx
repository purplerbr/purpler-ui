import { palette } from '@purplerbr/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { ClubProductList, type ClubProductListItem } from './ClubProductList';

// Stand-in photo drawn from the palette; fictional products, since this Storybook is public.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${palette.brand[100].hex}"/><stop offset="1" stop-color="${palette.brand[400].hex}"/></linearGradient></defs><rect width="4" height="4" fill="url(#g)"/></svg>`;
const imageSrc = `data:image/svg+xml,${encodeURIComponent(svg)}`;

const PRODUCTS: ClubProductListItem[] = [
  {
    id: '1',
    name: 'Matriz Ursinho com Balões',
    typeLabel: 'Digital',
    description: 'Três tamanhos, nos formatos mais usados.',
    imageSrc,
  },
  {
    id: '2',
    name: 'Curso de Matriz do Zero',
    typeLabel: 'Curso',
    description: 'Do primeiro traço à peça bordada.',
    detail: '12 aulas',
    imageSrc,
  },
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
      description:
        '`{ id, name, typeLabel, description?, detail?, imageSrc, imageSrcSet?, action? }`; textos em pt-BR',
    },
    label: { control: 'text', description: 'Nome da lista para leitores de tela' },
    variant: { control: 'select', options: ['list', 'grid'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Produtos vinculados a um plano do clube, na página de detalhe do plano: miniatura, nome, tipo, descrição curta e número de aulas, sem galeria.',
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
      <ClubProductList
        {...args}
        variant="grid"
        label="Seu conteúdo"
        products={PRODUCTS.map((product) => ({
          ...product,
          action: <Button variant="outline">Baixar PDF</Button>,
        }))}
      />
    </div>
  ),
};
