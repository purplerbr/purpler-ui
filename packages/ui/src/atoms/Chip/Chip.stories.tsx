import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Chip } from './Chip';

const meta = {
  title: 'Atoms/Chip',
  component: Chip,
  tags: ['autodocs'],
  args: { children: 'Moda', onRemove: fn(), removeLabel: 'Remover Moda' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['secondary', 'outline'] },
    removeLabel: { control: 'text', description: 'Nome acessível do botão de remover' },
    onRemove: { table: { disable: true } },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Static: Story = { args: { onRemove: undefined as never } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Chip onRemove={fn()} removeLabel="Remover Moda">
        Moda
      </Chip>
      <Chip variant="outline" onRemove={fn()} removeLabel="Remover Casa e jardim">
        Casa e jardim
      </Chip>
      <Chip>Somente leitura</Chip>
      <Chip variant="outline">Somente leitura</Chip>
    </div>
  ),
};
