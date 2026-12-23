import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from '../../atoms/Skeleton/Skeleton';
import { LoadingBlock } from './LoadingBlock';

const meta = {
  title: 'Molecules/LoadingBlock',
  component: LoadingBlock,
  tags: ['autodocs'],
  args: { label: 'Carregando os pedidos…' },
  argTypes: {
    label: { control: 'text', description: 'O que está carregando; só o leitor de tela lê' },
    children: { control: false, description: 'Esqueletos no lugar das três linhas padrão' },
  },
} satisfies Meta<typeof LoadingBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-md gap-8">
      <LoadingBlock label="Carregando as linhas…" />
      <LoadingBlock label="Carregando o bloco…">
        <Skeleton className="h-48 w-full" />
      </LoadingBlock>
    </div>
  ),
};
