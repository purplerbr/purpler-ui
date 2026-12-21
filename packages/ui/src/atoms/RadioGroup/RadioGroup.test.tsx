import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Box } from 'lucide-react';
import { RadioGroup, RadioGroupItem, type RadioGroupProps } from './RadioGroup';

// Radix measures its hidden native input inside a form; jsdom has no ResizeObserver.
beforeAll(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    }
  );
});

// Radix moves the focus in a timeout and checks only while the arrow is still down, as a real press.
async function pressArrowDown(user: ReturnType<typeof userEvent.setup>): Promise<void> {
  await user.keyboard('{ArrowDown>}');
  await user.keyboard('{/ArrowDown}');
}

function Types(props: RadioGroupProps) {
  return (
    <RadioGroup aria-label="Tipo" variant="card" defaultValue="physical" {...props}>
      <RadioGroupItem
        value="physical"
        label="Produto físico"
        description="Você envia pelo correio."
        example="Ex.: camiseta"
        icon={<Box />}
      />
      <RadioGroupItem
        value="digital"
        label="Produto digital"
        description="O cliente baixa um arquivo."
        example="Ex.: e-book"
        icon={<Box />}
        lockedLabel="Plano Profissional"
        upgradeHref="/planos"
      />
    </RadioGroup>
  );
}

function Plans(props: RadioGroupProps) {
  return (
    <RadioGroup aria-label="Plano" {...props}>
      <RadioGroupItem value="basic" label="Básico" description="Grátis · até 30 produtos" />
      <RadioGroupItem
        value="professional"
        label="Profissional"
        description="R$ 79,99/mês · até 100 produtos"
      />
      <RadioGroupItem
        value="enterprise"
        label="Enterprise"
        description="R$ 149,99/mês · até 150 produtos"
        badge="Em breve"
        disabled
      />
    </RadioGroup>
  );
}

describe('RadioGroup', () => {
  it('takes one Tab stop on the checked item and moves the choice with the arrows', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Plans defaultValue="basic" onValueChange={onValueChange} />);

    await user.tab();
    expect(screen.getByRole('radio', { name: 'Básico' })).toHaveFocus();

    await pressArrowDown(user);
    expect(screen.getByRole('radio', { name: 'Profissional' })).toHaveFocus();
    expect(screen.getByRole('radio', { name: 'Profissional' })).toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith('professional');

    // The disabled Enterprise item is skipped, so the arrow wraps to the first one.
    await pressArrowDown(user);
    expect(screen.getByRole('radio', { name: 'Básico' })).toBeChecked();
  });

  // A click on the rest of the card reaches the label's overlay; that needs layout (Playwright).
  it('selects when the label of a card is clicked', async () => {
    const user = userEvent.setup();
    render(<Plans variant="card" />);

    await user.click(screen.getByText('Profissional'));
    expect(screen.getByRole('radio', { name: 'Profissional' })).toBeChecked();

    await user.click(screen.getByText('Básico'));
    expect(screen.getByRole('radio', { name: 'Básico' })).toBeChecked();
  });

  it('reads the badge and the description of a disabled item and never selects it', async () => {
    const user = userEvent.setup();
    render(<Plans variant="card" />);
    const enterprise = screen.getByRole('radio', { name: 'Enterprise' });

    await user.click(screen.getByText('Enterprise'));

    expect(enterprise).toBeDisabled();
    expect(enterprise).not.toBeChecked();
    expect(enterprise).toHaveAccessibleDescription('Em breve R$ 149,99/mês · até 150 produtos');
  });

  it('describes a card by its description and example, with the icon hidden from readers', () => {
    render(<Types />);
    const physical = screen.getByRole('radio', { name: 'Produto físico' });

    expect(physical).toHaveAccessibleDescription('Você envia pelo correio. Ex.: camiseta');
    expect(physical).toBeChecked();
    expect(document.querySelector('svg')?.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('locks an item with lockedLabel: unselectable, read with its badge, upgrade link open', async () => {
    const user = userEvent.setup();
    render(<Types />);
    const digital = screen.getByRole('radio', { name: 'Produto digital' });

    await user.click(screen.getByText('Produto digital'));

    expect(digital).toBeDisabled();
    expect(digital).not.toBeChecked();
    expect(digital).toHaveAccessibleDescription(
      'Plano Profissional O cliente baixa um arquivo. Ex.: e-book'
    );
    expect(screen.getByRole('link', { name: 'Conhecer o plano' })).toHaveAttribute(
      'href',
      '/planos'
    );
  });

  it('skips the locked item with the arrows and reaches the upgrade link by Tab', async () => {
    const user = userEvent.setup();
    render(<Types />);

    await user.tab();
    expect(screen.getByRole('radio', { name: 'Produto físico' })).toHaveFocus();
    await pressArrowDown(user);
    expect(screen.getByRole('radio', { name: 'Produto físico' })).toBeChecked();
    await user.tab();
    expect(screen.getByRole('link', { name: 'Conhecer o plano' })).toHaveFocus();
  });

  it('ignores the card props, and the lock, outside the card variant', () => {
    render(
      <RadioGroup aria-label="Tipo">
        <RadioGroupItem value="a" label="A" example="Ex." icon={<Box />} lockedLabel="Plano X" />
      </RadioGroup>
    );

    expect(screen.getByRole('radio', { name: 'A' })).toBeEnabled();
    expect(screen.queryByText('Plano X')).not.toBeInTheDocument();
    expect(screen.queryByText('Ex.')).not.toBeInTheDocument();
  });

  it('follows the value prop when controlled', () => {
    const { rerender } = render(<Plans value="basic" />);
    expect(screen.getByRole('radio', { name: 'Básico' })).toBeChecked();

    rerender(<Plans value="professional" />);
    expect(screen.getByRole('radio', { name: 'Profissional' })).toBeChecked();
  });

  it('sends the chosen value with the form', async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="Criar loja">
        <Plans name="plan" />
      </form>
    );

    await user.click(screen.getByText('Profissional'));

    const form = screen.getByRole('form', { name: 'Criar loja' });
    expect(new FormData(form as HTMLFormElement).get('plan')).toBe('professional');
  });

  it('renders on the server without style attributes, which the store CSP blocks', () => {
    const html = renderToString(
      <form aria-label="Criar loja">
        <Plans name="plan" defaultValue="basic" />
      </form>
    );

    expect(html).toContain('role="radiogroup"');
    expect(html).toContain('aria-checked="true"');
    expect(html).not.toContain('style=');
  });

  it('hydrates the server markup and adds the form input only after mounting', async () => {
    const tree = (
      <form aria-label="Criar loja">
        <Plans name="plan" defaultValue="basic" />
      </form>
    );
    const container = document.createElement('div');
    container.innerHTML = renderToString(tree);
    document.body.append(container);
    const onRecoverableError = vi.fn();

    const root = await act(() => hydrateRoot(container, tree, { onRecoverableError }));

    expect(onRecoverableError).not.toHaveBeenCalled();
    const form = screen.getByRole('form', { name: 'Criar loja' });
    expect(new FormData(form as HTMLFormElement).get('plan')).toBe('basic');
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('adds no hidden input outside a form, unless the group names one by id', () => {
    const { container, rerender } = render(<Plans name="plan" />);
    expect(container.querySelector('input')).toBeNull();

    rerender(<Plans name="plan" form="checkout" />);
    expect(container.querySelectorAll('input[form="checkout"]')).toHaveLength(3);
  });

  it('keeps a given item id', () => {
    render(
      <RadioGroup aria-label="Frete">
        <RadioGroupItem id="pickup" value="pickup" label="Retirar na loja" />
      </RadioGroup>
    );

    expect(screen.getByRole('radio', { name: 'Retirar na loja' })).toHaveAttribute('id', 'pickup');
  });

  it('has no accessibility violations in either variant', async () => {
    const { container } = render(
      <div>
        <Plans defaultValue="basic" />
        <Plans variant="card" defaultValue="professional" aria-label="Plano em cartões" />
        <Types />
      </div>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
