import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Chip } from './Chip';

describe('Chip', () => {
  it('is plain text without onRemove', () => {
    render(<Chip>Moda</Chip>);

    expect(screen.getByText('Moda')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('removes with the mouse and the keyboard through a named button', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(
      <Chip onRemove={onRemove} removeLabel="Remover Moda">
        Moda
      </Chip>
    );

    await user.tab();
    expect(screen.getByRole('button', { name: 'Remover Moda' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    await user.click(screen.getByRole('button', { name: 'Remover Moda' }));

    expect(onRemove).toHaveBeenCalledTimes(3);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <Chip onRemove={vi.fn()} removeLabel="Remover Moda">
          Moda
        </Chip>
        <Chip variant="outline">Casa</Chip>
      </>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
