import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from './Progress';

const meta = {
  title: 'Atoms/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { value: 62, max: 100, label: 'Interações usadas', tone: 'default' },
  argTypes: {
    value: { control: 'number', description: 'Valor atual; fica entre 0 e max' },
    max: { control: 'number', description: 'Valor que enche a barra (padrão 100)' },
    label: { control: 'text', description: 'Nome da barra para o leitor de tela' },
    tone: { control: 'inline-radio', options: ['default', 'warning'] },
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Warning: Story = { args: { value: 85, tone: 'warning' } };

export const Mobile: Story = {
  parameters: {
    viewport: {
      options: { m390: { name: 'iPhone 390', styles: { width: '390px', height: '844px' } } },
    },
  },
  globals: { viewport: { value: 'm390', isRotated: false } },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      <Progress value={0} label="Vazia" />
      <Progress value={62} label="Em andamento" />
      <Progress value={85} tone="warning" label="Perto do limite" />
      <Progress value={100} tone="warning" label="Cheia" />
    </div>
  ),
};
