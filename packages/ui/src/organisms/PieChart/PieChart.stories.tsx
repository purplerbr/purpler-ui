import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardContent, CardHeader, CardTitle } from '../../molecules/Card/Card';
import { PieChart, type PieChartDatum } from './PieChart';

const SALES: PieChartDatum[] = [
  { label: 'Pix', value: 5400 },
  { label: 'Cartão de crédito', value: 3100 },
  { label: 'Boleto', value: 900 },
  { label: 'Outros', value: 250 },
];
const SINGLE: PieChartDatum[] = [{ label: 'Pix', value: 12 }];
const ALL_ZEROS: PieChartDatum[] = SALES.map((datum) => ({ ...datum, value: 0 }));
const REVENUE: PieChartDatum[] = SALES.map((datum) => ({ ...datum, value: datum.value * 100 }));
const money = (cents: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);

const meta = {
  title: 'Organisms/PieChart',
  component: PieChart,
  tags: ['autodocs'],
  args: { caption: 'Pedidos por forma de pagamento', data: SALES, valueHeader: 'Pedidos' },
  argTypes: {
    caption: { control: 'text', description: 'Nome do gráfico e da tabela para leitores de tela' },
    data: { control: false, description: '`{ label, value }[]`, até 5 fatias com cor própria' },
    formatValue: {
      control: false,
      description: 'Formata títulos, legenda e tabela, como `formatMoney`',
    },
    labelHeader: { control: 'text', description: 'Cabeçalho da coluna de rótulos na tabela' },
    valueHeader: { control: 'text', description: 'Cabeçalho da coluna de valores na tabela' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Gráfico de rosca em SVG, sem biblioteca, com legenda (cor, rótulo, valor e %) e uma tabela escondida com os mesmos dados para leitores de tela. Os dados e a formatação vêm do app.',
      },
    },
  },
} satisfies Meta<typeof PieChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SingleSlice: Story = {
  args: { caption: 'Pedidos só por Pix', data: SINGLE },
};

export const AllZeros: Story = {
  args: { caption: 'Pedidos por forma de pagamento, sem pedidos', data: ALL_ZEROS },
};

export const Money: Story = {
  args: {
    caption: 'Vendas por forma de pagamento',
    data: REVENUE,
    formatValue: money,
    valueHeader: 'Vendas',
  },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-4 md:grid-cols-2">
      {(
        [
          ['Pedidos por forma de pagamento', SALES, 'md'],
          ['Pedidos só por Pix', SINGLE, 'sm'],
          ['Sem pedidos', ALL_ZEROS, 'sm'],
        ] as const
      ).map(([title, data, size]) => (
        <Card key={title}>
          <CardHeader>
            <CardTitle level={2}>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <PieChart caption={title} data={data} size={size} valueHeader="Pedidos" />
          </CardContent>
        </Card>
      ))}
      <Card>
        <CardHeader>
          <CardTitle level={2}>Vendas por forma de pagamento</CardTitle>
        </CardHeader>
        <CardContent>
          <PieChart
            caption="Vendas por forma de pagamento"
            data={REVENUE}
            formatValue={money}
            size="lg"
            valueHeader="Vendas"
          />
        </CardContent>
      </Card>
    </div>
  ),
};
