import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Tooltip, TooltipContent, TooltipTrigger } from './Tooltip';

function Example() {
  return (
    <Tooltip delayDuration={0}>
      <TooltipTrigger aria-label="Pix">Pix</TooltipTrigger>
      <TooltipContent>Confirmado em segundos.</TooltipContent>
    </Tooltip>
  );
}

const hint = () => screen.queryByRole('tooltip');

describe('Tooltip', () => {
  it('opens when the trigger gets the keyboard focus and describes it', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.tab();

    expect(await screen.findByRole('tooltip')).toHaveTextContent('Confirmado em segundos.');
    expect(screen.getByRole('button', { name: 'Pix' })).toHaveAccessibleDescription(
      'Confirmado em segundos.'
    );
  });

  it('closes on Escape and when the focus leaves', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.tab();
    await screen.findByRole('tooltip');
    await user.keyboard('{Escape}');
    expect(hint()).toBeNull();

    await user.tab({ shift: true });
    await user.tab();
    await screen.findByRole('tooltip');
    await user.tab();
    expect(hint()).toBeNull();
  });

  it('opens on hover', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.hover(screen.getByRole('button', { name: 'Pix' }));

    expect(await screen.findByRole('tooltip')).toBeInTheDocument();
  });

  it('opens on a tap and closes on the next one', async () => {
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Pix' });
    const tap = () => {
      fireEvent.pointerDown(trigger, { pointerType: 'touch' });
      fireEvent.click(trigger);
    };

    tap();
    expect(await screen.findByRole('tooltip')).toBeInTheDocument();

    tap();
    expect(hint()).toBeNull();
  });

  it('with `action`, a tap runs the child and adds no trigger style', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn<(prevented: boolean) => void>();
    render(
      <Tooltip>
        <TooltipTrigger action asChild>
          <button
            type="button"
            onClick={(event) => {
              onClick(event.defaultPrevented);
            }}
          >
            Sair
          </button>
        </TooltipTrigger>
        <TooltipContent>Sair</TooltipContent>
      </Tooltip>
    );
    const button = screen.getByRole('button', { name: 'Sair' });

    await user.pointer({ keys: '[TouchA]', target: button });

    expect(onClick).toHaveBeenCalledWith(false);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(button).not.toHaveClass('cursor-help');
  });

  it('keeps the trigger name when the hint is closed', () => {
    render(<Example />);

    expect(screen.getByRole('button', { name: 'Pix' })).toBeInTheDocument();
    expect(hint()).toBeNull();
  });

  it('has no axe violations open', async () => {
    const user = userEvent.setup();
    const { container } = render(<Example />);

    await user.tab();
    await screen.findByRole('tooltip');

    expect(await axe(container)).toHaveNoViolations();
  });
});
