import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '../../atoms/Text/Text';
import { MenuSection } from './MenuSection';

const meta = {
  title: 'Molecules/MenuSection',
  component: MenuSection,
  tags: ['autodocs'],
  args: {
    id: 'bebidas',
    title: 'Bebidas',
    children: [<Text key="a">Refrigerante lata</Text>, <Text key="b">Suco de laranja</Text>],
  },
  argTypes: { title: { control: 'text' }, headingLevel: { control: 'select', options: [2, 3] } },
} satisfies Meta<typeof MenuSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6">
      <MenuSection {...args} />
      <MenuSection {...args} id="porcoes" title="Porções" headingLevel={3} />
    </div>
  ),
};
