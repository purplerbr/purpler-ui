import type { Meta, StoryObj } from '@storybook/react-vite';
import { CopyField } from './CopyField';

const LAYOUTS = ['row', 'input'] as const;

const meta = {
  title: 'Molecules/CopyField',
  component: CopyField,
  tags: ['autodocs'],
  args: {
    layout: 'row',
    label: 'Chave Pix (e-mail)',
    value: 'loja@exemplo.com.br',
    actionLabel: 'Copiar a chave Pix',
  },
  argTypes: {
    layout: { control: 'select', options: LAYOUTS, description: 'Linha ou campo de leitura' },
    label: { control: 'text', description: 'Nome do valor' },
    value: { control: 'text', description: 'Valor mostrado' },
    copyValue: { control: 'text', description: 'O que vai para a área de transferência' },
    actionLabel: { control: 'text', description: 'Nome do botão; sem ele, não há botão' },
    description: { control: 'text', description: 'Ajuda abaixo do valor' },
    buttonSize: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof CopyField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InInput: Story = { args: { layout: 'input', actionLabel: 'Copiar chave' } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid max-w-md gap-8">
      {LAYOUTS.map((layout) => (
        <CopyField key={layout} {...args} layout={layout} />
      ))}
      <CopyField label="Tipo" value="CNAME" description="Sem botão de copiar." />
    </div>
  ),
};
