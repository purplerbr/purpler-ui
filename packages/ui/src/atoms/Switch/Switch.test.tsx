import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Switch } from './Switch';

describe('Switch', () => {
  it('is named by its label, described by the help and toggles by click and keyboard', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Switch label="Tracejado" description="Ligado por padrão" onCheckedChange={onCheckedChange} />
    );
    const control = screen.getByRole('switch', { name: 'Tracejado' });
    expect(control).toHaveAccessibleDescription('Ligado por padrão');

    await user.click(screen.getByText('Tracejado'));
    expect(control).toBeChecked();

    await user.keyboard(' ');
    expect(control).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it('has no accessibility violations, with and without a label', async () => {
    const { container } = render(
      <>
        <Switch label="Tracejado" />
        <Switch aria-label="Costura" />
      </>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
