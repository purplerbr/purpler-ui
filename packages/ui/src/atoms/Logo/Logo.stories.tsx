import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';

const SIZES = ['sm', 'md', 'lg'] as const;
const TONES = ['brand', 'credit'] as const;

const meta = {
  title: 'Atoms/Logo',
  component: Logo,
  tags: ['autodocs'],
  args: { size: 'md', tone: 'brand' },
  argTypes: {
    size: { control: 'select', options: SIZES, description: 'Altura do logo (24, 32 ou 40 px)' },
    tone: {
      control: 'select',
      options: TONES,
      description:
        'Cores do logo. `credit` mantém o logo claro também no modo escuro, para a faixa branca do “Feito com Purpler”',
    },
    symbol: { control: 'boolean', description: 'Só o símbolo, sem o nome' },
    'aria-label': {
      control: 'text',
      description:
        'Nome lido pelo leitor de tela. O padrão é “Purpler”; dentro de um link para a home, o link já leva esse nome',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Logo da Purpler (símbolo + nome) nas superfícies da marca: site, painel e login. Usa os tokens `brand-mark` e `brand-wordmark`, que o tema da loja não altera. Não use na loja, que mostra o logo do lojista.',
      },
    },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = { args: { size: 'sm' } };

export const Large: Story = { args: { size: 'lg' } };

export const SymbolOnly: Story = { args: { symbol: true } };

export const Credit: Story = {
  args: { tone: 'credit' },
  decorators: [
    (Story) => (
      <div className="bg-credit-surface p-4">
        <Story />
      </div>
    ),
  ],
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-end gap-8">
      {SIZES.map((size) => (
        <Logo key={size} size={size} />
      ))}
      <Logo symbol />
      <div className="bg-credit-surface p-4">
        <Logo tone="credit" />
      </div>
    </div>
  ),
};
