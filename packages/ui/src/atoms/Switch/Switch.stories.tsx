import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Switch } from './Switch';

const meta = {
  title: 'Atoms/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    label: 'Botões com tracejado',
    description: 'Ligado: etiqueta com borda tracejada. Desligado: botão sólido.',
    disabled: false,
    onCheckedChange: fn(),
  },
  argTypes: {
    label: { control: 'text', description: 'Texto clicável ligado ao controle pelo `id`' },
    description: { control: 'text', description: 'Ajuda abaixo do rótulo' },
    checked: { control: 'boolean', description: 'Estado controlado' },
    disabled: { control: 'boolean', description: 'Desativa e tira do foco' },
    asChild: { table: { disable: true } },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = { args: { defaultChecked: true } };

export const WithoutLabel: Story = {
  args: { label: undefined, description: undefined, 'aria-label': 'Costura pontilhada' },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-md gap-3">
      <Switch label="Desligado" description="Com texto de ajuda." />
      <Switch label="Ligado" defaultChecked />
      <Switch label="Desligado e desativado" disabled />
      <Switch label="Ligado e desativado" defaultChecked disabled />
    </div>
  ),
};
