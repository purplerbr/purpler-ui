import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bike, Store } from 'lucide-react';
import { IconTile } from './IconTile';

const meta = {
  title: 'Atoms/IconTile',
  component: IconTile,
  tags: ['autodocs'],
  args: { size: 'md', children: <Bike /> },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    children: { control: false, description: 'Um ícone' },
  },
} satisfies Meta<typeof IconTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-3">
      <IconTile size="sm">
        <Store />
      </IconTile>
      <IconTile>
        <Bike />
      </IconTile>
    </div>
  ),
};
