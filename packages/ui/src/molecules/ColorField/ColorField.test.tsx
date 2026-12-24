import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { ColorField } from './ColorField';

const code = () => screen.getByRole('textbox', { name: 'Textos: código da cor' });

describe('ColorField', () => {
  it('reports only complete typed colors and explains an incomplete one', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ColorField label="Textos" value="#a67c52" onChange={onChange} />);

    await user.clear(code());
    await user.type(code(), '12AB3');
    expect(onChange).not.toHaveBeenCalled();
    expect(code()).toHaveAccessibleDescription('Use um código como #A67C52.');

    await user.type(code(), 'f');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('#12ab3f');
    expect(code()).toHaveAttribute('aria-invalid', 'false');

    await user.tab();
    expect(code()).toHaveValue('#A67C52');
  });

  it('reports the color of the picker', () => {
    const onChange = vi.fn();
    render(<ColorField label="Textos" value="#A67C52" onChange={onChange} />);

    fireEvent.input(screen.getByLabelText('Textos: escolher cor'), {
      target: { value: '#000000' },
    });

    expect(onChange).toHaveBeenCalledWith('#000000');
  });

  it('offers the way back to the theme only for an own color', async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();
    const { rerender } = render(<ColorField label="Textos" value="#a67c52" onChange={vi.fn()} />);
    expect(screen.getByText('Do tema')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();

    rerender(<ColorField label="Textos" value="#a67c52" onChange={vi.fn()} onReset={onReset} />);
    await user.click(screen.getByRole('button', { name: 'Voltar ao tema: Textos' }));

    expect(onReset).toHaveBeenCalledOnce();
  });

  it('announces the warning and has no accessibility violations', async () => {
    const { container } = render(
      <ColorField label="Textos" value="#ffffff" onChange={vi.fn()} warning="Difícil de ler." />
    );

    expect(screen.getByRole('status')).toHaveTextContent('Difícil de ler.');
    expect(await axe(container)).toHaveNoViolations();
  });
});
