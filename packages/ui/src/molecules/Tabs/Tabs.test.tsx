import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Tabs, TabsContent, TabsList, TabsTrigger, type TabsProps } from './Tabs';

function Sections({ forceMount, ...props }: TabsProps & { forceMount?: true }) {
  return (
    <Tabs defaultValue="general" {...props}>
      <TabsList aria-label="Configurações da loja">
        <TabsTrigger value="general">Geral</TabsTrigger>
        <TabsTrigger value="payments">
          Pagamentos <span data-testid="dot" />
        </TabsTrigger>
        <TabsTrigger value="shipping">Frete</TabsTrigger>
      </TabsList>
      <TabsContent value="general" forceMount={forceMount}>
        <input aria-label="Nome da loja" />
      </TabsContent>
      <TabsContent value="payments" forceMount={forceMount}>
        Conecte o Mercado Pago.
      </TabsContent>
      <TabsContent value="shipping" forceMount={forceMount}>
        Defina os prazos.
      </TabsContent>
    </Tabs>
  );
}

describe('Tabs', () => {
  it('shows only the active panel by default', () => {
    render(<Sections />);

    expect(screen.getByRole('tab', { name: 'Geral' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Geral');
    expect(screen.queryByText('Conecte o Mercado Pago.')).not.toBeInTheDocument();
  });

  it('scrolls a focused tab into view and still calls the consumer onFocus', async () => {
    const user = userEvent.setup();
    const onFocus = vi.fn();
    const scrollIntoView = vi.fn();
    window.HTMLElement.prototype.scrollIntoView = scrollIntoView;
    render(
      <Tabs defaultValue="a">
        <TabsList aria-label="Seções">
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b" onFocus={onFocus}>
            B
          </TabsTrigger>
        </TabsList>
      </Tabs>
    );

    await user.tab();
    await user.keyboard('{ArrowRight}');

    expect(screen.getByRole('tab', { name: 'B' })).toHaveFocus();
    expect(onFocus).toHaveBeenCalledOnce();
    expect(scrollIntoView).toHaveBeenLastCalledWith({ block: 'nearest', inline: 'nearest' });
  });

  it('calls onValueChange when a tab is clicked, and follows `value` when controlled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    function Controlled() {
      const [value, setValue] = useState('general');
      return (
        <Sections
          value={value}
          onValueChange={(next) => {
            onValueChange(next);
            setValue(next);
          }}
        />
      );
    }
    render(<Controlled />);

    await user.click(screen.getByRole('tab', { name: /Pagamentos/ }));

    expect(onValueChange).toHaveBeenCalledWith('payments');
    expect(screen.getByText('Conecte o Mercado Pago.')).toBeVisible();
  });

  it('moves between tabs with the arrow keys and keeps one tab stop', async () => {
    const user = userEvent.setup();
    render(<Sections />);

    await user.tab();
    expect(screen.getByRole('tab', { name: 'Geral' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: /Pagamentos/ })).toHaveFocus();
    expect(screen.getByRole('tab', { name: /Pagamentos/ })).toHaveAttribute(
      'aria-selected',
      'true'
    );
  });

  it('renders free children inside the trigger', () => {
    render(<Sections />);

    expect(screen.getByTestId('dot')).toBeInTheDocument();
  });

  it('keeps a forced-mounted inactive panel in the DOM, hidden, with its state', async () => {
    const user = userEvent.setup();
    render(<Sections forceMount />);

    await user.type(screen.getByLabelText('Nome da loja'), 'Tami');
    await user.click(screen.getByRole('tab', { name: 'Frete' }));

    const input = screen.getByLabelText('Nome da loja', { selector: 'input' });
    expect(input).toHaveValue('Tami');
    expect(input.closest('[role="tabpanel"]')).toHaveAttribute('data-state', 'inactive');
  });

  it('has no accessibility violations, with and without forceMount', async () => {
    const { container } = render(
      <main>
        <h1>Configurações</h1>
        <Sections />
        <Sections forceMount />
      </main>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
