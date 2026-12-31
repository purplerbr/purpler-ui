import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { BuyBar } from './BuyBar';

const meta = {
  title: 'Molecules/BuyBar',
  component: BuyBar,
  tags: ['autodocs'],
  args: { caption: 'Preço', price: 'R$ 129,90', action: <Button size="lg">Adicionar</Button> },
  argTypes: {
    caption: { control: 'text' },
    price: { control: 'text' },
    action: { control: false, description: 'Botão de compra' },
  },
  globals: { viewport: { value: 'm390', isRotated: false } },
  parameters: {
    viewport: {
      options: { m390: { name: 'iPhone 390', styles: { width: '390px', height: '844px' } } },
    },
  },
} satisfies Meta<typeof BuyBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <BuyBar {...args} />
      <BuyBar
        {...args}
        caption="Plano mensal"
        price="R$ 29,90/mês"
        action={<Button size="lg">Assinar</Button>}
      />
    </div>
  ),
};
