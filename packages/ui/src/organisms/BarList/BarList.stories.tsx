import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardContent, CardHeader, CardTitle } from '../../molecules/Card/Card';
import { BarList } from './BarList';

const money = (cents: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);

const PRODUCTS = [
  {
    label: 'Curso completo de fotografia para iniciantes e avançados, com mentoria',
    value: 1284000,
  },
  { label: 'Kit de pincéis profissionais para aquarela, 24 peças', value: 842050 },
  { label: 'Ebook de receitas', value: 310000 },
  { label: 'Camiseta', value: 99900 },
  { label: 'Adesivo', value: 1500 },
];

const meta = {
  title: 'Organisms/BarList',
  component: BarList,
  tags: ['autodocs'],
  args: {
    caption: 'Produtos mais vendidos',
    data: PRODUCTS,
    formatValue: money,
    labelHeader: 'Produto',
    valueHeader: 'Faturamento',
  },
  argTypes: {
    caption: { control: 'text', description: 'Nome da lista para leitores de tela' },
    data: { control: false, description: '`{ label, value }[]` já ordenado, do maior ao menor' },
    formatValue: { control: false, description: 'Formata o valor e o título, como `formatMoney`' },
    labelHeader: { control: 'text', description: 'Cabeçalho da coluna de nomes (leitor de tela)' },
    valueHeader: {
      control: 'text',
      description: 'Cabeçalho da coluna de valores (leitor de tela)',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Ranking horizontal para dados categóricos com nomes longos: barra proporcional ao maior valor, coluna de valor fixa e nome empilhado (2 linhas) no mobile. É uma tabela de verdade para leitores de tela.',
      },
    },
  },
} satisfies Meta<typeof BarList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-4 md:grid-cols-2">
      {(
        [
          ['Produtos mais vendidos', PRODUCTS, money],
          [
            'Pedidos por produto',
            PRODUCTS.map((item) => ({ ...item, value: item.value / 1000 })),
            undefined,
          ],
          ['Um único item', PRODUCTS.slice(0, 1), money],
          ['Valores zerados', PRODUCTS.map((item) => ({ ...item, value: 0 })), money],
        ] as const
      ).map(([title, data, formatValue]) => (
        <Card key={title}>
          <CardHeader>
            <CardTitle level={2}>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <BarList caption={title} data={data} formatValue={formatValue} />
          </CardContent>
        </Card>
      ))}
    </div>
  ),
};
