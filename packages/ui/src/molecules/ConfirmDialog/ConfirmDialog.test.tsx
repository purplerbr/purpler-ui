import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Button } from '../../atoms/Button/Button';
import { ConfirmDialog, type ConfirmDialogProps } from './ConfirmDialog';

function Example(props: Partial<ConfirmDialogProps>) {
  const [open, setOpen] = useState(false);
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>Remover</Button>}
      title="Remover o token?"
      description="A loja deixa de cobrar frete."
      confirmLabel="Remover token"
      onConfirm={() => undefined}
      {...props}
    />
  );
}

const openDialog = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByRole('button', { name: 'Remover' }));
  return screen.getByRole('alertdialog', { name: 'Remover o token?' });
};

describe('ConfirmDialog', () => {
  it('stays open after confirming and closes on cancel', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(<Example onConfirm={onConfirm} />);
    const dialog = await openDialog(user);

    await user.click(screen.getByRole('button', { name: 'Remover token' }));
    expect(onConfirm).toHaveBeenCalledOnce();
    expect(dialog).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Voltar' }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  it('cannot be left or confirmed again while pending', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(<Example open pending onConfirm={onConfirm} onOpenChange={onOpenChange} />);

    await user.keyboard('{Escape}');
    await user.click(screen.getByRole('button', { name: 'Remover token' }));

    expect(screen.getByRole('button', { name: 'Voltar' })).toBeDisabled();
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('shows the error and the children, without violations', async () => {
    render(
      <Example
        open
        destructive
        disabled
        error={{ title: 'Não deu certo', description: 'Tente de novo.' }}
      >
        <p>Confirme a sua senha.</p>
      </Example>
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Não deu certo');
    expect(screen.getByText('Confirme a sua senha.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Remover token' })).toBeDisabled();
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it('focuses cancel on open and returns the focus to the trigger on Escape', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await openDialog(user);

    expect(screen.getByRole('button', { name: 'Voltar' })).toHaveFocus();
    await user.keyboard('{Escape}');

    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Remover' })).toHaveFocus();
  });

  it('keeps the focus through pending and stays open with the failure', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Example />);
    const dialog = await openDialog(user);
    const confirm = screen.getByRole('button', { name: 'Remover token' });
    await user.click(confirm);

    rerender(<Example pending />);
    await user.keyboard('{Escape}');
    expect(confirm).toHaveFocus();
    expect(confirm).toHaveAttribute('aria-busy', 'true');

    rerender(<Example error={{ title: 'Não deu certo', description: 'Tente de novo.' }} />);
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Não deu certo');
    expect(confirm).toHaveFocus();
  });
});
