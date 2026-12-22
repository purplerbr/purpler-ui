import type { Meta, StoryObj } from '@storybook/react-vite';
import { DescriptionList } from './DescriptionList';

const ITEMS = [
  { label: 'Modo', value: 'Por distância (km)' },
  { label: '0 a 3 km', value: 'R$ 8,00 · de 1 a 2 dias' },
  { label: '3 a 10 km', value: 'R$ 15,00 · de 2 a 3 dias' },
];

const meta = {
  title: 'Atoms/DescriptionList',
  component: DescriptionList,
  tags: ['autodocs'],
  args: { layout: 'columns', items: ITEMS },
  argTypes: {
    layout: {
      control: 'inline-radio',
      options: ['columns', 'rows'],
      description: '`columns` alinha nomes e valores; `rows` separa cada par com uma linha',
    },
    items: { control: 'object', description: 'Pares `label` e `value`; o nome não se repete' },
  },
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Rows: Story = { args: { layout: 'rows' } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex max-w-md flex-col gap-8">
      <DescriptionList items={ITEMS} />
      <DescriptionList layout="rows" items={ITEMS} />
    </div>
  ),
};
