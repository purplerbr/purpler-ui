import type { Meta, StoryObj } from '@storybook/react-vite';
import { StarRating } from './StarRating';

const meta = {
  title: 'Atoms/StarRating',
  component: StarRating,
  tags: ['autodocs'],
  args: { value: 4 },
  argTypes: {
    value: {
      control: { type: 'number', min: 1, max: 5, step: 0.1 },
      description: 'Nota de 1 a 5; a média é lida com uma casa e desenhada arredondada',
    },
    size: { control: 'inline-radio', options: ['default', 'lg'], description: 'Tamanho' },
  },
} satisfies Meta<typeof StarRating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Average: Story = { args: { value: 4.3, size: 'lg' } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-3">
      {(['default', 'lg'] as const).map((size) => (
        <div key={size} className="flex flex-wrap gap-6">
          {[1, 2, 3, 4, 5].map((value) => (
            <StarRating key={value} value={value} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};
