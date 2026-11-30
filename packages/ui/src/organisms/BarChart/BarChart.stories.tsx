import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardContent, CardHeader, CardTitle } from '../../molecules/Card/Card';
import { BarChart, type BarChartDatum } from './BarChart';

const DAY = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'UTC' });

// Deterministic series ending on 30/11, so screenshots stay stable.
function daily(days: number, value: (index: number) => number): BarChartDatum[] {
  return Array.from({ length: days }, (_, index) => ({
    label: DAY.format(Date.UTC(2026, 10, 30 - (days - 1 - index))),
    value: value(index),
  }));
}

const orders = (index: number) => ((index * 7) % 5 === 0 ? 0 : (index * 13) % 9);
const THIRTY_DAYS = daily(30, orders);
const NINETY_DAYS = daily(90, (index) => Math.round(((index * 37) % 23) * (1 + index / 45)));
const ALL_ZEROS = daily(30, () => 0);
const FEW_POINTS = daily(3, (index) => [2, 0, 5][index] ?? 0);
const REVENUE = daily(14, (index) => ((index * 4321) % 15000) + 999);
const money = (cents: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);

const meta = {
  title: 'Organisms/BarChart',
  component: BarChart,
  tags: ['autodocs'],
  args: {
    caption: 'Pedidos por dia nos últimos 30 dias',
    data: THIRTY_DAYS,
    valueHeader: 'Pedidos',
  },
  argTypes: {
    caption: { control: 'text', description: 'Nome do gráfico e da tabela para leitores de tela' },
    data: { control: false, description: '`{ label, value }[]`, um ponto por dia (até ~92)' },
    formatValue: {
      control: false,
      description: 'Formata eixo, títulos e tabela, como `formatMoney`',
    },
    labelHeader: { control: 'text', description: 'Cabeçalho da coluna de rótulos na tabela' },
    valueHeader: { control: 'text', description: 'Cabeçalho da coluna de valores na tabela' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Gráfico de barras simples em SVG, sem biblioteca: largura fluida, poucas marcas no eixo e uma tabela escondida com os mesmos dados para leitores de tela. Os dados e a formatação vêm do app.',
      },
    },
  },
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NinetyDays: Story = {
  args: { caption: 'Pedidos por dia nos últimos 90 dias', data: NINETY_DAYS },
};

export const AllZeros: Story = {
  args: { caption: 'Pedidos por dia nos últimos 30 dias, sem pedidos', data: ALL_ZEROS },
};

export const FewPoints: Story = {
  args: { caption: 'Pedidos nos últimos 3 dias', data: FEW_POINTS },
};

export const Money: Story = {
  args: {
    caption: 'Vendas por dia nas últimas 2 semanas',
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
          ['Pedidos nos últimos 30 dias', THIRTY_DAYS, 'md'],
          ['Pedidos nos últimos 90 dias', NINETY_DAYS, 'md'],
          ['Pedidos nos últimos 3 dias', FEW_POINTS, 'sm'],
          ['Sem pedidos nos últimos 30 dias', ALL_ZEROS, 'sm'],
        ] as const
      ).map(([title, data, size]) => (
        <Card key={title}>
          <CardHeader>
            <CardTitle level={2}>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart caption={title} data={data} size={size} valueHeader="Pedidos" />
          </CardContent>
        </Card>
      ))}
      <Card>
        <CardHeader>
          <CardTitle level={2}>Vendas nas últimas 2 semanas</CardTitle>
        </CardHeader>
        <CardContent>
          <BarChart
            caption="Vendas nas últimas 2 semanas"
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
