import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoreStatus } from './StoreStatus';

const meta = {
  title: 'Molecules/StoreStatus',
  component: StoreStatus,
  tags: ['autodocs'],
  args: { open: true, detail: 'Fecha às 22:00', info: 'Entrega até 4 km ou retirada.' },
  argTypes: {
    open: { control: 'boolean' },
    detail: { control: 'text' },
    info: { control: 'text' },
    closedTitle: { control: 'text' },
    closedDescription: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Aberta ou fechada, sem o nome da loja: o cabeçalho já o mostra, então o `h1` da página fica `sr-only`.',
      },
    },
  },
} satisfies Meta<typeof StoreStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6">
      <StoreStatus {...args} />
      <StoreStatus
        open={false}
        closedTitle="Fechado. Abre amanhã às 18:00"
        closedDescription="Você pode ver o cardápio. Os pedidos voltam na abertura."
      />
    </div>
  ),
};
