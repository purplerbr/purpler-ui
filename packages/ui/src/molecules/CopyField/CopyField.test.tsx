import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { CopyField } from './CopyField';

describe('CopyField', () => {
  it('copies `copyValue` from a row and says so once', async () => {
    const user = userEvent.setup();
    render(<CopyField label="CPF" value="123.456" copyValue="123456" actionLabel="Copiar o CPF" />);

    await user.click(screen.getByRole('button', { name: 'Copiar o CPF' }));

    expect(await navigator.clipboard.readText()).toBe('123456');
    expect(screen.getByRole('status')).toHaveTextContent('Copiado.');
  });

  it('copies from a read-only input that selects itself on focus', async () => {
    const user = userEvent.setup();
    render(<CopyField layout="input" label="Pix" value="abc" actionLabel="Copiar código Pix" />);
    const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Pix' });

    await user.click(input);
    expect(input.selectionEnd).toBe(3);
    await user.click(screen.getByRole('button', { name: 'Copiar código Pix' }));

    expect(await navigator.clipboard.readText()).toBe('abc');
    expect(screen.getByRole('status')).toHaveTextContent('Copiado.');
  });

  it('says when the clipboard refuses', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('denied'));
    render(<CopyField label="Chave" value="k" actionLabel="Copiar a chave" />);

    await user.click(screen.getByRole('button'));

    expect(screen.getByRole('status')).toHaveTextContent('Não foi possível copiar.');
  });

  it('says it failed where there is no clipboard at all', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator, 'clipboard', 'get').mockReturnValueOnce(undefined as never);
    render(<CopyField label="Chave" value="k" actionLabel="Copiar a chave" />);

    await user.click(screen.getByRole('button'));

    expect(screen.getByRole('status')).toHaveTextContent('Não foi possível copiar.');
  });

  it('has no button without `actionLabel`, and no violations', async () => {
    const { container } = render(
      <main>
        <CopyField label="Tipo" value="CNAME" description="Registro DNS" />
        <CopyField layout="input" label="Linha" value="1" actionLabel="Copiar linha" />
      </main>
    );

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(await axe(container)).toHaveNoViolations();
  });
});
