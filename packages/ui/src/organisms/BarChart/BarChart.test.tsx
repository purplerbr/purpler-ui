import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { BarChart, type BarChartDatum } from './BarChart';

const days = (values: number[]): BarChartDatum[] =>
  values.map((value, index) => ({ label: `${String(index + 1).padStart(2, '0')}/11`, value }));

// The axes are aria-hidden (the table carries the data), so they are read by data-slot.
const axisText = (container: HTMLElement, axis: 'x' | 'y') =>
  [...(container.querySelector(`[data-slot="bar-chart-${axis}-axis"]`)?.children ?? [])]
    .map((item) => item.textContent)
    .filter(Boolean);
const yTicks = (container: HTMLElement) => axisText(container, 'y');
const xLabels = (container: HTMLElement) => axisText(container, 'x');

describe('BarChart', () => {
  it('names the chart image with the caption', () => {
    render(<BarChart caption="Pedidos por dia" data={days([1, 2, 3])} />);

    expect(screen.getByRole('img', { name: 'Pedidos por dia' }).tagName).toBe('svg');
  });

  it('gives screen readers the same data as a table', () => {
    render(
      <BarChart
        caption="Vendas por dia"
        data={days([1250, 0])}
        formatValue={(cents) => `R$ ${String(cents / 100)}`}
        labelHeader="Dia"
        valueHeader="Vendas"
      />
    );

    const table = screen.getByRole('table', { name: 'Vendas por dia' });
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent)
    ).toEqual(['Dia', 'Vendas']);
    expect(within(table).getByRole('rowheader', { name: '01/11' })).toBeInTheDocument();
    expect(
      within(table)
        .getAllByRole('cell')
        .map((cell) => cell.textContent)
    ).toEqual(['R$ 12.5', 'R$ 0']);
  });

  it('draws one bar per point, with a title for hover', () => {
    const { container } = render(<BarChart caption="Pedidos" data={days([3, 0, 8])} />);

    expect([...container.querySelectorAll('rect title')].map((title) => title.textContent)).toEqual(
      ['01/11: 3', '02/11: 0', '03/11: 8']
    );
  });

  it('rounds the y ticks to a 1-2-5 step from zero', () => {
    const { container } = render(<BarChart caption="Pedidos" data={days([3, 17, 9])} />);

    expect(yTicks(container)).toEqual(['0', '5', '10', '15', '20']);
  });

  it('keeps whole-number ticks when every value is a whole number', () => {
    const { container } = render(<BarChart caption="Pedidos" data={days([1, 0])} />);

    expect(yTicks(container)).toEqual(['0', '1']);
  });

  it('formats the ticks with formatValue', () => {
    const { container } = render(
      <BarChart caption="Ticket" data={days([0.4, 0.75])} formatValue={(v) => `${String(v)}x`} />
    );

    expect(yTicks(container)).toEqual(['0x', '0.2x', '0.4x', '0.6x', '0.8x']);
  });

  it('shows only the baseline, with no bar height, when every value is zero', () => {
    const { container } = render(<BarChart caption="Pedidos" data={days([0, 0, 0])} />);

    expect(yTicks(container)).toEqual(['0']);
    expect(container.querySelectorAll('line')).toHaveLength(1);
    for (const rect of container.querySelectorAll('rect')) {
      expect(rect.getAttribute('height')).toBe('0');
      expect(rect.getAttribute('y')).toBe('100');
    }
  });

  it('draws negative values as zero', () => {
    const { container } = render(<BarChart caption="Saldo" data={days([-4, 4])} />);

    expect(container.querySelector('rect')?.getAttribute('height')).toBe('0');
  });

  it('labels every point when there are few', () => {
    const { container } = render(<BarChart caption="Pedidos" data={days([1, 2, 3])} />);

    expect(xLabels(container)).toEqual(['01/11', '02/11', '03/11']);
  });

  it('labels about six points when there are many, none at the very edge', () => {
    const { container } = render(
      <BarChart caption="Pedidos" data={days(Array.from({ length: 30 }, () => 1))} />
    );

    expect(xLabels(container)).toEqual(['01/11', '06/11', '11/11', '16/11', '21/11', '26/11']);
  });

  it('scales a single point to the tick above it', () => {
    const { container } = render(<BarChart caption="Pedidos" data={days([7])} />);

    expect(yTicks(container)).toEqual(['0', '2', '4', '6', '8']);
    expect(xLabels(container)).toEqual(['01/11']);
    expect(container.querySelector('rect')?.getAttribute('height')).toBe('87.5');
  });

  it('formats large values in pt-BR on a 5 step', () => {
    const { container } = render(<BarChart caption="Vendas" data={days([1_234_567, 0])} />);

    expect(yTicks(container)).toEqual(['0', '500.000', '1.000.000', '1.500.000']);
  });

  it('keeps a step of one for small whole numbers and drops float noise from fractions', () => {
    const whole = render(<BarChart caption="Pedidos" data={days([2])} />);
    expect(yTicks(whole.container)).toEqual(['0', '1', '2']);
    whole.unmount();

    const { container } = render(<BarChart caption="Taxa" data={days([0.3])} />);
    expect(yTicks(container)).toEqual(['0', '0,1', '0,2', '0,3']);
  });

  it('hides every other x label on a narrow container and sizes the plot', () => {
    const { container } = render(
      <BarChart caption="Pedidos" size="sm" data={days(Array.from({ length: 30 }, () => 1))} />
    );

    const hidden = [...container.querySelectorAll('[data-slot="bar-chart-x-axis"] span')]
      .filter((label) => label.classList.contains('@max-sm:hidden'))
      .map((label) => label.textContent);
    expect(hidden).toEqual(['06/11', '16/11', '26/11']);
    expect(screen.getByRole('img', { name: 'Pedidos' })).toHaveClass('h-40');
  });

  it('renders nothing broken without data', () => {
    render(<BarChart caption="Pedidos" data={[]} />);

    expect(screen.getByRole('img', { name: 'Pedidos' })).toHaveAttribute('viewBox', '0 0 1 100');
    expect(screen.queryAllByRole('cell')).toEqual([]);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <main>
        <h1>Painel</h1>
        <BarChart caption="Pedidos por dia" data={days([0, 4, 2, 0, 7])} />
      </main>
    );

    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no accessibility violations when every value is zero', async () => {
    const { container } = render(
      <main>
        <h1>Painel</h1>
        <BarChart caption="Pedidos por dia" data={days([0, 0, 0])} />
      </main>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
