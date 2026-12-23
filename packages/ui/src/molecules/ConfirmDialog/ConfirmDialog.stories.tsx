import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../../atoms/Button/Button';
import { ConfirmDialog, type ConfirmDialogProps } from './ConfirmDialog';

function Example(args: ConfirmDialogProps) {
  const [open, setOpen] = useState(args.open);
  return (
    <ConfirmDialog
      {...args}
      open={open}
      onOpenChange={setOpen}
      trigger={<Button variant="outline">{args.confirmLabel}</Button>}
    />
  );
}

const meta = {
  title: 'Molecules/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  args: {
    open: false,
    onOpenChange: () => undefined,
    onConfirm: () => undefined,
    title: 'Remover o SMTP da loja?',
    description: 'Os e-mails voltam a sair pela Purpler.',
    confirmLabel: 'Remover',
    destructive: true,
  },
  argTypes: {
    pending: { control: 'boolean', description: 'Trava o diálogo até a API responder' },
    disabled: { control: 'boolean', description: 'Trava só a confirmação' },
    destructive: { control: 'boolean' },
    error: { control: 'object', description: '`{ title, description }` da última falha' },
  },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Failed: Story = {
  args: { error: { title: 'Não conseguimos remover', description: 'Tente de novo.' } },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex gap-4">
      <Example {...args} />
      <Example {...args} destructive={false} confirmLabel="Confirmar" />
    </div>
  ),
};
