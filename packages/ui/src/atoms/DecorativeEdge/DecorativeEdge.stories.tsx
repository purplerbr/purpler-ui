import type { Meta, StoryObj } from '@storybook/react-vite';
import { DecorativeEdge } from './DecorativeEdge';

const VARIANTS = ['scallop', 'wave'] as const;

const meta = {
  title: 'Atoms/DecorativeEdge',
  component: DecorativeEdge,
  tags: ['autodocs'],
  args: { variant: 'scallop', className: 'text-primary' },
  argTypes: {
    variant: {
      control: 'select',
      options: VARIANTS,
      description:
        '`scallop` (meias-luas embaixo de uma faixa) ou `wave` (onda no topo de uma seção)',
    },
    className: { control: 'text', description: 'A cor vem do texto, ex.: `text-primary`' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Borda decorativa para emendar faixas e seções da loja, desenhada na cor do texto (use a mesma cor de fundo da faixa, como `text-primary` embaixo de um `bg-primary`). É só enfeite: fica escondida do leitor de tela e não recebe clique.',
      },
    },
  },
  render: (args) => (
    <div>
      {args.variant === 'wave' ? (
        <>
          <DecorativeEdge {...args} />
          <div className="bg-primary px-4 py-6 text-primary-foreground">Rodapé da loja</div>
        </>
      ) : (
        <>
          <div className="bg-primary px-4 py-3 text-primary-foreground">Bem-vindo(a)</div>
          <DecorativeEdge {...args} />
        </>
      )}
    </div>
  ),
} satisfies Meta<typeof DecorativeEdge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Wave: Story = { args: { variant: 'wave' } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-8">
      <div>
        <div className="bg-primary px-4 py-3 text-primary-foreground">
          Faixa com borda festonada
        </div>
        <DecorativeEdge variant="scallop" className="text-primary" />
      </div>
      <div>
        <DecorativeEdge variant="scallop" className="text-accent" />
      </div>
      <div>
        <DecorativeEdge variant="wave" className="text-secondary" />
        <div className="bg-secondary px-4 py-6 text-secondary-foreground">
          Seção com onda em cima
        </div>
      </div>
    </div>
  ),
};
