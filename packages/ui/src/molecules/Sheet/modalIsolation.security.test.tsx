import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../AlertDialog/AlertDialog';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from './Sheet';

const cases = [
  {
    name: 'Sheet',
    role: 'dialog',
    tree: (
      <Sheet>
        <SheetTrigger>Abrir</SheetTrigger>
        <SheetContent>
          <SheetTitle>Painel</SheetTitle>
          <SheetDescription>Texto.</SheetDescription>
        </SheetContent>
      </Sheet>
    ),
  },
  {
    name: 'AlertDialog',
    role: 'alertdialog',
    tree: (
      <AlertDialog>
        <AlertDialogTrigger>Abrir</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Confirmar?</AlertDialogTitle>
          <AlertDialogDescription>Texto.</AlertDialogDescription>
          <AlertDialogCancel>Voltar</AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },
] as const;

describe.each(cases)('$name without the Radix overlay', ({ role, tree }) => {
  it('hides the page from assistive tech and turns off outside pointer events while open', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <>
        <a href="/checkout">Página</a>
        {tree}
      </>
    );
    await user.click(screen.getByRole('button', { name: 'Abrir' }));

    const dialog = screen.getByRole(role);
    expect(container).toHaveAttribute('aria-hidden', 'true');
    expect(dialog.closest('[aria-hidden="true"]')).toBeNull();
    expect(document.body.style.pointerEvents).toBe('none');
    expect(document.querySelector('[data-slot$="-overlay"]')).toHaveAttribute(
      'aria-hidden',
      'true'
    );

    await user.keyboard('{Escape}');
    expect(container).not.toHaveAttribute('aria-hidden');
    expect(document.body.style.pointerEvents).toBe('');
  });
});
