import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { QuantityStepper, type QuantityStepperProps } from './QuantityStepper';

const ITEM = 'Matriz Ursinho com Balões';

function Controlled(props: Partial<QuantityStepperProps>) {
  const [value, setValue] = useState(props.value ?? 1);
  return <QuantityStepper itemName={ITEM} {...props} value={value} onValueChange={setValue} />;
}

const decrease = () => screen.getByRole('button', { name: `Diminuir a quantidade de ${ITEM}` });
const increase = () => screen.getByRole('button', { name: `Aumentar a quantidade de ${ITEM}` });

describe('QuantityStepper', () => {
  it('groups the buttons under the item name and reads the quantity with its unit', () => {
    render(<QuantityStepper itemName={ITEM} value={2} onValueChange={vi.fn()} />);

    const group = screen.getByRole('group', { name: `Quantidade de ${ITEM}` });
    expect(group).toHaveTextContent('2 unidades');
    expect(screen.getByText('2')).toHaveAttribute('aria-live', 'polite');
  });

  it('steps with the keyboard and reads one unit in the singular', async () => {
    const user = userEvent.setup();
    render(<Controlled value={2} />);

    await user.tab();
    expect(decrease()).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('group')).toHaveTextContent('1 unidade');
    await user.tab();
    await user.keyboard('{Enter}{Enter}');
    expect(screen.getByRole('group')).toHaveTextContent('3 unidades');
  });

  it('stops at min and max, keeping the focus on the button marked as unavailable', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <QuantityStepper itemName={ITEM} value={1} max={3} onValueChange={onValueChange} />
    );

    decrease().focus();
    await user.keyboard('{Enter}');
    expect(decrease()).toHaveAttribute('aria-disabled', 'true');
    expect(decrease()).toHaveFocus();
    expect(increase()).not.toHaveAttribute('aria-disabled');

    rerender(<QuantityStepper itemName={ITEM} value={3} max={3} onValueChange={onValueChange} />);
    await user.click(increase());
    expect(increase()).toHaveAttribute('aria-disabled', 'true');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('lets a quantity above max, such as after the stock dropped, only go down', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<QuantityStepper itemName={ITEM} value={5} max={3} onValueChange={onValueChange} />);

    expect(increase()).toHaveAttribute('aria-disabled', 'true');
    decrease().focus();
    await user.keyboard(' ');
    expect(onValueChange).toHaveBeenCalledWith(4);
  });

  it('respects a custom min', async () => {
    const user = userEvent.setup();
    render(<Controlled value={3} min={2} />);

    decrease().focus();
    await user.keyboard('{Enter}{Enter}');
    expect(screen.getByRole('group')).toHaveTextContent('2 unidades');
    expect(decrease()).toHaveAttribute('aria-disabled', 'true');
  });

  it('turns off both buttons when disabled, as before hydration', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<QuantityStepper itemName={ITEM} value={2} onValueChange={onValueChange} disabled />);

    expect(decrease()).toBeDisabled();
    expect(increase()).toBeDisabled();
    await user.click(increase());
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('renders on the server without style attributes, which the store CSP blocks', () => {
    const html = renderToString(
      <QuantityStepper itemName={ITEM} value={2} onValueChange={vi.fn()} disabled />
    );

    expect(html).toContain('2<span class="sr-only"> unidades</span>');
    expect(html).not.toContain('style=');
  });

  it('has no accessibility violations, at a limit or disabled', async () => {
    const { container } = render(
      <div>
        <Controlled value={1} />
        <QuantityStepper itemName="Monograma Floral" value={2} onValueChange={vi.fn()} disabled />
      </div>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
