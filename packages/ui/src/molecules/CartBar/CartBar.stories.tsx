import type { Meta, StoryObj } from '@storybook/react-vite';
import { CartBar } from './CartBar';

const meta = {
  title: 'Molecules/CartBar',
  component: CartBar,
  tags: ['autodocs'],
  args: { count: 2, totalCents: 4390, href: '#carrinho' },
  argTypes: {
    count: { control: 'number', description: 'Com zero a barra não aparece' },
    totalCents: { control: 'number' },
    label: { control: 'text' },
    notice: { control: 'text' },
    renderLink: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Atalho para o carrinho, grudado no pé da tela (`sticky`): coloque como último filho do conteúdo da página, assim não cobre o rodapé.',
      },
    },
  },
} satisfies Meta<typeof CartBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <CartBar {...args} />
      <CartBar {...args} count={1} totalCents={700} notice="Faltam R$ 18,00 para o mínimo." />
    </div>
  ),
};
