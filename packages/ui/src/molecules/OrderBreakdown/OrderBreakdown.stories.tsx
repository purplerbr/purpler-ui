import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { OrderBreakdown } from './OrderBreakdown';

const meta = {
  title: 'Molecules/OrderBreakdown',
  component: OrderBreakdown,
  tags: ['autodocs'],
  args: {
    subtotalCents: 24900,
    shippingCents: 1890,
    couponCode: null,
    couponDiscountCents: 0,
    paymentDiscountCents: 0,
    interestCents: 0,
    totalCents: 26790,
  },
  argTypes: {
    subtotalCents: { control: 'number', description: 'Produtos, em centavos inteiros' },
    itemsLabel: { control: 'text', description: 'Rótulo do subtotal; padrão "Produtos"' },
    shippingCents: {
      control: 'number',
      description:
        'Ausente oculta a linha (só digital); `null` mostra "A calcular"; `0` mostra "Grátis"',
    },
    couponCode: { control: 'text', description: 'Código do cupom aplicado, ou `null`' },
    couponDiscountCents: { control: 'number', description: 'Desconto do cupom, em centavos' },
    paymentDiscountCents: { control: 'number', description: 'Só aparece se maior que zero' },
    interestCents: { control: 'number', description: 'Só aparece se maior que zero' },
    totalCents: { control: 'number', description: '`null` mostra "A calcular"' },
    couponAction: { control: false, description: 'Ao lado do cupom, como o botão Remover' },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mostra o detalhamento do pedido que a API devolveu. Não soma nem deduz nada: o servidor é a fonte da verdade. Descontos levam o sinal “−”, então não dependem de cor.',
      },
    },
  },
} satisfies Meta<typeof OrderBreakdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FreeShipping: Story = { args: { shippingCents: 0, totalCents: 24900 } };

export const DigitalOnly: Story = { args: { shippingCents: undefined, totalCents: 24900 } };

export const ClubPlan: Story = {
  args: { itemsLabel: 'Plano', shippingCents: undefined, totalCents: 24900 },
};

export const ShippingNotQuoted: Story = { args: { shippingCents: null, totalCents: null } };

export const WithCoupon: Story = {
  args: { couponCode: 'BEMVINDO10', couponDiscountCents: 2490, totalCents: 24300 },
};

export const WithCouponAction: Story = {
  args: {
    couponCode: 'BEMVINDO10',
    couponDiscountCents: 2490,
    totalCents: 24300,
    couponAction: (
      <Button variant="link" size="sm">
        Remover
      </Button>
    ),
  },
};

export const PaymentDiscount: Story = {
  args: { paymentDiscountCents: 1245, totalCents: 25545 },
};

export const Interest: Story = { args: { interestCents: 980, totalCents: 27770 } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-sm gap-8">
      <OrderBreakdown
        subtotalCents={24900}
        shippingCents={null}
        couponCode={null}
        couponDiscountCents={0}
        paymentDiscountCents={0}
        interestCents={0}
        totalCents={null}
      />
      <OrderBreakdown
        subtotalCents={24900}
        shippingCents={0}
        couponCode="BEMVINDO10"
        couponDiscountCents={2490}
        paymentDiscountCents={1121}
        interestCents={0}
        totalCents={21289}
        couponAction={
          <Button variant="link" size="sm">
            Remover
          </Button>
        }
      />
      <OrderBreakdown
        subtotalCents={24900}
        shippingCents={1890}
        couponCode={null}
        couponDiscountCents={0}
        paymentDiscountCents={0}
        interestCents={980}
        totalCents={27770}
      />
    </div>
  ),
};
