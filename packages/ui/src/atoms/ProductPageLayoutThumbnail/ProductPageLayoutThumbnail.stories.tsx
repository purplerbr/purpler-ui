import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup, RadioGroupItem } from '../RadioGroup/RadioGroup';
import { ProductPageLayoutThumbnail } from './ProductPageLayoutThumbnail';

const LAYOUTS = [
  ['standard', 'Padrão'],
  ['showcase', 'Vitrine'],
  ['focused', 'Direto ao ponto'],
  ['sales', 'Página de vendas'],
  ['catalog', 'Catálogo'],
] as const;

const meta = {
  title: 'Atoms/ProductPageLayoutThumbnail',
  component: ProductPageLayoutThumbnail,
  tags: ['autodocs'],
  args: { layout: 'standard', className: 'max-w-40' },
  argTypes: {
    layout: { control: 'select', options: LAYOUTS.map(([value]) => value) },
    page: { control: 'select', options: ['product', 'club'] },
  },
} satisfies Meta<typeof ProductPageLayoutThumbnail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Club: Story = { args: { page: 'club', layout: 'showcase' } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <RadioGroup
      aria-label="Página do produto"
      variant="card"
      defaultValue="sales"
      className="grid-cols-2 md:grid-cols-3"
    >
      {LAYOUTS.map(([value, label]) => (
        <RadioGroupItem
          key={value}
          value={value}
          label={label}
          media={<ProductPageLayoutThumbnail layout={value} />}
        />
      ))}
    </RadioGroup>
  ),
};
