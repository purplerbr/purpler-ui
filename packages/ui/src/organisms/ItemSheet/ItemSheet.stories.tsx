import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Button } from '../../atoms/Button/Button';
import { ItemSheet, type ItemSheetProps } from './ItemSheet';

const meta = {
  title: 'Organisms/ItemSheet',
  component: ItemSheet,
  tags: ['autodocs'],
  args: {
    open: false,
    onOpenChange: fn(),
    onAdd: fn(),
    item: { name: 'X-Bacon da Casa', priceCents: 3290, description: 'Pão brioche e bacon.' },
    totalCents: 3290,
    groups: [
      {
        id: 'point',
        name: 'Ponto da carne',
        min: 1,
        max: 1,
        options: [
          { id: 'medium', name: 'Ao ponto', priceCents: 0 },
          { id: 'well', name: 'Bem passado', priceCents: 0 },
        ],
      },
      {
        id: 'extras',
        name: 'Adicionais',
        min: 0,
        max: 3,
        options: [
          { id: 'bacon', name: 'Bacon extra', priceCents: 500 },
          { id: 'egg', name: 'Ovo', priceCents: 300 },
        ],
      },
    ],
  },
  argTypes: {
    totalCents: { control: 'number', description: 'Calculado pelo app' },
    unavailableLabel: { control: 'text' },
    addLabel: { control: 'text' },
    noteMaxLength: { control: 'number' },
  },
} satisfies Meta<typeof ItemSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ trigger, ...args }: ItemSheetProps & { trigger: string }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Record<string, readonly string[]>>({});
  const [note, setNote] = useState('');
  const [quantity, setQuantity] = useState(1);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        {trigger}
      </Button>
      <ItemSheet
        {...args}
        open={open}
        onOpenChange={setOpen}
        selected={selected}
        onSelectedChange={setSelected}
        note={note}
        onNoteChange={setNote}
        quantity={quantity}
        onQuantityChange={setQuantity}
      />
    </>
  );
}

export const Default: Story = { render: (args) => <Demo {...args} trigger="Abrir item" /> };

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      <Demo {...args} trigger="Com grupos" />
      <Demo {...args} trigger="A partir de" item={{ ...args.item, priceFrom: true }} />
      <Demo {...args} trigger="Loja fechada" unavailableLabel="Fechado agora" />
      <Demo {...args} trigger="Com erro" errors={{ point: 'Escolha o ponto da carne.' }} />
    </div>
  ),
};
