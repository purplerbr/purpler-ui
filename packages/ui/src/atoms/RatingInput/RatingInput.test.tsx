import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { RatingInput } from './RatingInput';

function Controlled({ onValueChange }: { onValueChange: (value: number) => void }) {
  const [value, setValue] = useState<number | null>(null);
  return (
    <RatingInput
      label="Sua nota"
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange(next);
      }}
    />
  );
}

const option = (stars: number) =>
  screen.getByRole('radio', { name: `${String(stars)} de 5 estrelas` });

describe('RatingInput', () => {
  it('offers the ratings from 1 to 5 in a named group, none chosen', () => {
    render(<Controlled onValueChange={vi.fn()} />);

    expect(screen.getByRole('group', { name: 'Sua nota' })).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(5);
    expect(screen.queryByRole('radio', { checked: true })).not.toBeInTheDocument();
  });

  it('chooses a rating on click', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Controlled onValueChange={onValueChange} />);

    await user.click(option(4));

    expect(option(4)).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith(4);
  });

  it('is reachable with Tab and moves with the arrows', async () => {
    const user = userEvent.setup();
    render(<Controlled onValueChange={vi.fn()} />);

    await user.tab();
    expect(option(1)).toHaveFocus();

    await user.keyboard('{ArrowRight}{ArrowRight}');
    expect(option(3)).toBeChecked();
  });

  it('describes the group with the error', () => {
    render(
      <RatingInput
        label="Sua nota"
        value={null}
        onValueChange={vi.fn()}
        error="Escolha uma nota."
      />
    );

    expect(screen.getByRole('group', { name: 'Sua nota' })).toHaveAccessibleDescription(
      'Escolha uma nota.'
    );
  });

  it('keeps the error in the description when the caller adds its own', () => {
    render(
      <>
        <p id="hint">Dica.</p>
        <RatingInput
          label="Sua nota"
          value={null}
          onValueChange={vi.fn()}
          error="Erro."
          aria-describedby="hint"
        />
      </>
    );

    expect(screen.getByRole('group', { name: 'Sua nota' })).toHaveAccessibleDescription(
      'Dica. Erro.'
    );
  });

  it('cannot be changed when disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<RatingInput label="Sua nota" value={2} onValueChange={onValueChange} disabled />);

    await user.click(option(5));

    expect(option(2)).toBeChecked();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <RatingInput label="Nota" value={null} onValueChange={vi.fn()} />
        <RatingInput label="Nota com erro" value={2} onValueChange={vi.fn()} error="Erro" />
      </div>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
