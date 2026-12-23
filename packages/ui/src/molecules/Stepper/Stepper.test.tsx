import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Stepper } from './Stepper';

const STEPS = [
  { id: 'sell', label: 'O que vender' },
  { id: 'media', label: 'Fotos', hint: 'opcional' },
  { id: 'price', label: 'Preço' },
];

describe('Stepper', () => {
  it('lists the steps in order and marks only the current one', () => {
    render(<Stepper steps={STEPS} current="media" />);

    const items = within(screen.getByRole('navigation', { name: 'Passos' })).getAllByRole(
      'listitem'
    );
    expect(items).toHaveLength(3);
    expect(items[1]).toHaveAttribute('aria-current', 'step');
    expect(items[0]).not.toHaveAttribute('aria-current');
    expect(items[1]).toHaveTextContent('Fotos');
    expect(items[1]).toHaveTextContent('opcional');
  });

  it('announces finished steps, the ones before current by default', () => {
    render(<Stepper steps={STEPS} current="price" />);

    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('(concluído)');
    expect(items[1]).toHaveTextContent('(concluído)');
    expect(items[2]).not.toHaveTextContent('(concluído)');
  });

  it('takes the finished steps from completed when given', () => {
    render(<Stepper steps={STEPS} current="sell" completed={['price']} />);

    const items = screen.getAllByRole('listitem');
    expect(items[2]).toHaveTextContent('(concluído)');
    expect(items[1]).not.toHaveTextContent('(concluído)');
  });

  it('goes back to a finished step with the keyboard, and keeps the others plain', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Stepper steps={STEPS} current="price" onSelect={onSelect} />);

    expect(screen.getAllByRole('button')).toHaveLength(2);
    await user.tab();
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledWith('sell');
    await user.tab();
    await user.keyboard(' ');
    expect(onSelect).toHaveBeenLastCalledWith('media');
  });

  it('has no buttons without onSelect', () => {
    render(<Stepper steps={STEPS} current="price" />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('shows “Passo X de N” and a named progress bar when compact', () => {
    render(<Stepper steps={STEPS} current="media" variant="compact" />);

    expect(screen.getAllByText('Passo 2 de 3').length).toBeGreaterThan(0);
    expect(screen.getByText('Fotos')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: 'Passo 2 de 3' })).toHaveAttribute('value', '2');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('has no accessibility violations in both variants', async () => {
    const { container } = render(
      <div>
        <Stepper steps={STEPS} current="price" onSelect={vi.fn()} />
        <Stepper steps={STEPS} current="media" variant="compact" label="Passos compactos" />
      </div>
    );

    expect(await axe(container)).toHaveNoViolations();
  });

  it('keeps one landmark with both layouts in `responsive`', () => {
    render(
      <Stepper
        variant="responsive"
        current="b"
        steps={[
          { id: 'a', label: 'Loja' },
          { id: 'b', label: 'Plano' },
        ]}
      />
    );

    expect(screen.getAllByRole('navigation')).toHaveLength(1);
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: 'Passo 2 de 2' })).toBeInTheDocument();
  });
});
