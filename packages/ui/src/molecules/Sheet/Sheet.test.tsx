import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../AlertDialog/AlertDialog';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './Sheet';

function Example({ closeLabel = 'Fechar' }: { closeLabel?: string }) {
  return (
    <Sheet>
      <SheetTrigger>Ver resumo</SheetTrigger>
      <SheetContent closeLabel={closeLabel}>
        <SheetHeader>
          <SheetTitle>Resumo do pedido</SheetTitle>
          <SheetDescription>Confira os itens.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose>Continuar comprando</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

describe('Sheet size', () => {
  function Sized({ side, size }: { side: 'right' | 'bottom'; size: 'sm' | 'lg' }) {
    return (
      <Sheet defaultOpen>
        <SheetContent side={side} size={size} aria-describedby={undefined}>
          <SheetTitle>Painel</SheetTitle>
        </SheetContent>
      </Sheet>
    );
  }

  it('widens a side panel past the default cap', () => {
    render(<Sized side="right" size="lg" />);
    const dialog = screen.getByRole('dialog');

    expect(dialog).toHaveClass('max-w-2xl');
    expect(dialog).not.toHaveClass('max-w-sm');
  });

  it('centers and caps a bottom sheet from md up', () => {
    render(<Sized side="bottom" size="sm" />);

    expect(screen.getByRole('dialog')).toHaveClass('md:mx-auto', 'md:max-w-sm');
  });
});

describe('Sheet', () => {
  it('opens a modal dialog named by its title and described by its description', async () => {
    const user = userEvent.setup();
    render(<Example />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ver resumo' }));

    const dialog = screen.getByRole('dialog', { name: 'Resumo do pedido' });
    expect(dialog).toHaveAccessibleDescription('Confira os itens.');
    // The modal hides the rest of the page from assistive technology, trigger included.
    expect(screen.getByRole('button', { name: 'Ver resumo', hidden: true })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });

  it('closes on Esc and gives the focus back to the trigger', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Ver resumo' });

    trigger.focus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('keeps Tab inside the panel while it is open', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Ver resumo' }));
    const dialog = screen.getByRole('dialog');
    for (let step = 0; step < 4; step += 1) {
      await user.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
  });

  it('closes from the close button, named in pt-BR by default or by closeLabel', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Ver resumo' }));
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Fechar' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    rerender(<Example closeLabel="Fechar resumo" />);
    await user.click(screen.getByRole('button', { name: 'Ver resumo' }));
    await user.click(screen.getByRole('button', { name: 'Fechar resumo' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes from a SheetClose inside the content', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Ver resumo' }));
    await user.click(screen.getByRole('button', { name: 'Continuar comprando' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('locks the page scroll without injecting a <style>, which the store CSP blocks', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const styleTags = document.querySelectorAll('style').length;

    await user.click(screen.getByRole('button', { name: 'Ver resumo' }));
    expect(document.documentElement.style.overflow).toBe('hidden');
    expect(document.querySelectorAll('style')).toHaveLength(styleTags);

    await user.keyboard('{Escape}');
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('closes on a click outside the panel', async () => {
    // Radix turns off pointer events behind the modal; skip the check to click there anyway.
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Ver resumo' }));
    const overlay = document.querySelector('[data-slot="sheet-overlay"]');
    if (!(overlay instanceof HTMLElement)) throw new Error('overlay not rendered');
    await user.click(overlay);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('has no accessibility violations while open', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Ver resumo' }));

    expect(await axe(document.body)).toHaveNoViolations();
  });
});

// A cart sheet whose "clear cart" confirmation also closes the sheet, in the same update.
function CartSheet() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>Ver carrinho</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Carrinho</SheetTitle>
          <SheetDescription>Seus itens.</SheetDescription>
        </SheetHeader>
        <AlertDialog>
          <AlertDialogTrigger>Esvaziar carrinho</AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Esvaziar o carrinho?</AlertDialogTitle>
              <AlertDialogDescription>Os itens saem do carrinho.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Manter</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  setOpen(false);
                }}
              >
                Esvaziar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </SheetContent>
    </Sheet>
  );
}

describe('Sheet with an alert dialog inside', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('style');
  });

  it('keeps the page locked while the alert dialog is open and releases it on the last Esc', async () => {
    const user = userEvent.setup();
    render(<CartSheet />);

    await user.click(screen.getByRole('button', { name: 'Ver carrinho' }));
    await user.click(screen.getByRole('button', { name: 'Esvaziar carrinho' }));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Carrinho' })).toBeInTheDocument();
    expect(document.documentElement.style.overflow).toBe('hidden');

    await user.keyboard('{Escape}');
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('restores the page scroll when the confirmation closes the sheet along with itself', async () => {
    const user = userEvent.setup();
    render(<CartSheet />);

    await user.click(screen.getByRole('button', { name: 'Ver carrinho' }));
    await user.click(screen.getByRole('button', { name: 'Esvaziar carrinho' }));
    await user.click(screen.getByRole('button', { name: 'Esvaziar' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('restores the page scroll when the page unmounts with both open', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<CartSheet />);

    await user.click(screen.getByRole('button', { name: 'Ver carrinho' }));
    await user.click(screen.getByRole('button', { name: 'Esvaziar carrinho' }));
    act(() => {
      unmount();
    });

    expect(document.documentElement.style.overflow).toBe('');
  });

  it('renders open on the server without style attributes or style tags', () => {
    const html = renderToString(
      <Sheet defaultOpen>
        <SheetTrigger>Ver carrinho</SheetTrigger>
        <SheetContent>
          <SheetTitle>Carrinho</SheetTitle>
          <SheetDescription>Seus itens.</SheetDescription>
        </SheetContent>
      </Sheet>
    );

    expect(html).toContain('Ver carrinho');
    expect(html).not.toContain('style=');
    expect(html).not.toContain('<style');
  });
});
