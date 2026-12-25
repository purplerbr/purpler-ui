import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { ItemSheet, type ItemSheetProps } from './ItemSheet';
import type { ItemSheetOptionGroup } from './ItemSheetGroup';

const option = (id: string, priceCents = 0, soldOut = false) => ({
  id,
  name: id,
  priceCents,
  soldOut,
});
const GROUPS: ItemSheetOptionGroup[] = [
  { id: 'point', name: 'Ponto', min: 1, max: 1, options: [option('rare'), option('well')] },
  {
    id: 'extras',
    name: 'Extras',
    min: 0,
    max: 2,
    options: [option('bacon', 500), option('egg'), option('onion'), option('gone', 0, true)],
  },
  {
    id: 'side',
    name: 'Acompanhamento',
    min: 0,
    max: 1,
    options: [option('fries'), option('salad')],
  },
  { id: 'sauce', name: 'Molhos', min: 1, max: 2, options: [option('garlic')] },
];

function Harness(props: Partial<ItemSheetProps>) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Record<string, readonly string[]>>({});
  const [note, setNote] = useState('');
  const [quantity, setQuantity] = useState(1);
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
        }}
      >
        X-Bacon
      </button>
      <ItemSheet
        open={open}
        onOpenChange={setOpen}
        item={{
          name: 'X-Bacon',
          priceCents: 3290,
          description: 'Pão e carne.',
          imageSrc: '/x.webp',
        }}
        groups={GROUPS}
        selected={selected}
        onSelectedChange={setSelected}
        note={note}
        onNoteChange={setNote}
        quantity={quantity}
        onQuantityChange={setQuantity}
        maxQuantity={5}
        totalCents={3290 * quantity}
        onAdd={vi.fn()}
        {...props}
      />
    </>
  );
}

async function openSheet(props: Partial<ItemSheetProps> = {}) {
  const view = render(<Harness {...props} />);
  await userEvent.click(screen.getByRole('button', { name: 'X-Bacon' }));
  return view;
}

const box = (name: RegExp) => screen.getByRole('checkbox', { name });

describe('ItemSheet', () => {
  it('names the dialog, states each rule and has no accessibility violations', async () => {
    const { baseElement } = await openSheet();
    const dialog = screen.getByRole('dialog', { name: 'X-Bacon' });

    expect(dialog).toHaveAccessibleDescription('Pão e carne.');
    expect(within(dialog).getByRole('group', { name: 'Ponto' })).toHaveAccessibleDescription(
      'Escolha 1 Obrigatório'
    );
    expect(screen.getByRole('group', { name: 'Extras' })).toHaveAccessibleDescription(
      'Escolha até 2 Opcional'
    );
    expect(screen.getByRole('group', { name: 'Molhos' })).toHaveAccessibleDescription(
      'Escolha de 1 a 2 Obrigatório'
    );
    expect(screen.getByRole('checkbox', { name: /^bacon \(\+ R\$\s5,00\)$/ })).toBeInTheDocument();
    expect(await axe(baseElement)).toHaveNoViolations();
  });

  it('keeps the choices inside the limits of each group', async () => {
    await openSheet();

    await userEvent.click(screen.getByRole('radio', { name: 'well' }));
    expect(screen.getByRole('radio', { name: 'well' })).toBeChecked();

    await userEvent.click(box(/bacon/));
    await userEvent.click(box(/egg/));
    expect(box(/onion/)).toBeDisabled();
    expect(box(/gone \(esgotado\)/)).toBeDisabled();
    await userEvent.click(box(/bacon/));
    expect(box(/onion/)).toBeEnabled();

    await userEvent.click(box(/fries/));
    await userEvent.click(box(/salad/));
    expect(box(/fries/)).not.toBeChecked();
    expect(box(/salad/)).toBeChecked();
  });

  it('edits note and quantity and adds with the total from the app', async () => {
    const onAdd = vi.fn();
    await openSheet({ onAdd });

    await userEvent.type(screen.getByRole('textbox', { name: 'Observação' }), 'sem picles');
    expect(screen.getByRole('textbox')).toHaveValue('sem picles');
    await userEvent.click(screen.getByRole('button', { name: /Aumentar/ }));
    await userEvent.click(screen.getByRole('button', { name: /^Adicionar R\$\s65,80$/ }));

    expect(onAdd).toHaveBeenCalledOnce();
  });

  it('focuses the first invalid group and announces its message', async () => {
    const onAdd = vi.fn();
    await openSheet({ errors: { point: 'Escolha o ponto.' }, onAdd });

    expect(screen.getByRole('alert')).toHaveTextContent('Escolha o ponto.');
    await userEvent.click(screen.getByRole('button', { name: /^Adicionar R/ }));
    expect(screen.getByRole('radio', { name: 'rare' })).toHaveFocus();
  });

  it('does not move the focus while the buyer fixes the groups', async () => {
    function Validating() {
      const [selected, setSelected] = useState<Record<string, readonly string[]>>({});
      const [tried, setTried] = useState(false);
      const missing = (id: string) => (tried && !selected[id]?.length ? 'Escolha.' : undefined);
      return (
        <ItemSheet
          open
          onOpenChange={vi.fn()}
          item={{ name: 'X-Bacon', priceCents: 3290 }}
          groups={GROUPS}
          selected={selected}
          onSelectedChange={setSelected}
          errors={{ point: missing('point'), sauce: missing('sauce') }}
          totalCents={3290}
          onAdd={() => {
            setTried(true);
          }}
        />
      );
    }
    render(<Validating />);
    await userEvent.click(screen.getByRole('button', { name: /^Adicionar R/ }));
    expect(screen.getByRole('radio', { name: 'rare' })).toHaveFocus();

    await userEvent.click(screen.getByRole('radio', { name: 'well' }));

    expect(screen.getByRole('radio', { name: 'well' })).toHaveFocus();
  });

  it('turns the button off when unavailable and drops the optional parts', async () => {
    await openSheet({
      item: { name: 'Água', priceCents: 400 },
      groups: undefined,
      onNoteChange: undefined,
      onQuantityChange: undefined,
      unavailableLabel: 'Fechado agora',
    });

    expect(screen.getByRole('button', { name: 'Fechado agora' })).toBeDisabled();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Aumentar/ })).not.toBeInTheDocument();
  });

  it('writes “A partir de” before the price only with priceFrom', () => {
    const props = { open: true, onOpenChange: vi.fn(), onAdd: vi.fn(), totalCents: 400 };
    const item = { name: 'Água', priceCents: 400 };
    const { rerender } = render(<ItemSheet {...props} item={item} />);
    expect(screen.queryByText('A partir de')).not.toBeInTheDocument();

    rerender(<ItemSheet {...props} item={{ ...item, priceFrom: true }} />);
    expect(screen.getByText('A partir de')).toBeInTheDocument();
  });

  it('closes on Escape and gives the focus back to the opener', async () => {
    await openSheet();
    await userEvent.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'X-Bacon' })).toHaveFocus();
    });
  });
});
