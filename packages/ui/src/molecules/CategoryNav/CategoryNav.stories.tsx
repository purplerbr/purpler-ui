import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { CategoryNav, type CategoryNavProps } from './CategoryNav';

const meta = {
  title: 'Molecules/CategoryNav',
  component: CategoryNav,
  tags: ['autodocs'],
  args: {
    items: ['Todos', 'Tabacos', 'Sedas', 'Isqueiros', 'Acessórios', 'Bebidas'].map((label) => ({
      id: label,
      label,
    })),
  },
  argTypes: {
    value: { control: 'text' },
    onValueChange: { control: false, description: 'Com ele vira filtro; sem ele, âncoras' },
    label: { control: 'text' },
    variant: { control: 'select', options: ['outline', 'underline', 'index'] },
  },
} satisfies Meta<typeof CategoryNav>;

export default meta;
type Story = StoryObj<typeof meta>;

function Filter(args: CategoryNavProps) {
  const [value, setValue] = useState('Todos');
  return <CategoryNav {...args} value={value} onValueChange={setValue} />;
}

export const Links: Story = {};

export const AllVariants: Story = {
  args: { onValueChange: fn() },
  render: ({ items }) => (
    <div className="flex flex-col gap-4">
      <CategoryNav items={items} label="Seções" />
      <Filter items={items} />
      <CategoryNav items={items} label="Partes da página" variant="underline" />
      <CategoryNav
        items={items.map((item, index) => ({ ...item, count: index + 2 }))}
        label="Módulos"
        variant="index"
        className="max-w-52"
      />
    </div>
  ),
};
