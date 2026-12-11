import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { PieChart, type PieChartDatum } from './PieChart';

const slices = (values: number[]): PieChartDatum[] =>
  values.map((value, index) => ({ label: `Item ${String(index + 1)}`, value }));
const legendRows = (container: HTMLElement) =>
  [...container.querySelectorAll('[data-slot="pie-chart-legend"] li')].map((row) =>
    [...row.querySelectorAll('span')].map((cell) => cell.textContent).filter(Boolean)
  );

describe('PieChart', () => {
  it('names the chart image with the caption', () => {
    render(<PieChart caption="Pagamentos" data={slices([1, 2])} />);

    expect(screen.getByRole('img', { name: 'Pagamentos' }).tagName).toBe('svg');
  });

  it('gives screen readers the same data as a table', () => {
    render(
      <PieChart
        caption="Vendas"
        data={slices([1250, 0])}
        formatValue={(cents) => `R$ ${String(cents / 100)}`}
        labelHeader="Forma"
        valueHeader="Vendas"
      />
    );

    const table = screen.getByRole('table', { name: 'Vendas' });
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent)
    ).toEqual(['Forma', 'Vendas']);
    expect(within(table).getByRole('rowheader', { name: 'Item 1' })).toBeInTheDocument();
    expect(
      within(table)
        .getAllByRole('cell')
        .map((cell) => cell.textContent)
    ).toEqual(['R$ 12.5', 'R$ 0']);
  });

  it('draws one titled slice per non-zero value', () => {
    const { container } = render(<PieChart caption="Pagamentos" data={slices([3, 0, 1])} />);

    expect([...container.querySelectorAll('circle title')].map((t) => t.textContent)).toEqual([
      'Item 1: 3',
      'Item 3: 1',
    ]);
  });

  it('sizes each slice by its share and starts it where the previous one ends', () => {
    const { container } = render(<PieChart caption="Pagamentos" data={slices([3, 1])} />);

    const [first, second] = [...container.querySelectorAll('circle[pathLength]')];
    expect(first?.getAttribute('stroke-dasharray')).toBe('75 25');
    expect(first?.getAttribute('stroke-dashoffset')).toBe('0');
    expect(second?.getAttribute('stroke-dasharray')).toBe('25 75');
    expect(second?.getAttribute('stroke-dashoffset')).toBe('-75');
  });

  it('draws a single 100% slice as a full ring', () => {
    const { container } = render(<PieChart caption="Pagamentos" data={slices([7])} />);

    expect(container.querySelector('circle[pathLength]')?.getAttribute('stroke-dasharray')).toBe(
      '100 0'
    );
    expect(legendRows(container)).toEqual([['Item 1', '7', '100%']]);
  });

  it('shows color, label, value and percentage in the legend', () => {
    const { container } = render(<PieChart caption="Pagamentos" data={slices([1, 2])} />);

    expect(legendRows(container)).toEqual([
      ['Item 1', '1', '33,3%'],
      ['Item 2', '2', '66,7%'],
    ]);
  });

  it('counts negative values as zero', () => {
    const { container } = render(<PieChart caption="Saldo" data={slices([-4, 4])} />);

    expect(container.querySelectorAll('circle[pathLength]')).toHaveLength(1);
    expect(legendRows(container)).toEqual([
      ['Item 1', '-4', '0%'],
      ['Item 2', '4', '100%'],
    ]);
  });

  it('shows only the empty ring when every value is zero', () => {
    const { container } = render(<PieChart caption="Pagamentos" data={slices([0, 0])} />);

    expect(container.querySelectorAll('circle')).toHaveLength(1);
    expect(legendRows(container)).toEqual([
      ['Item 1', '0', '0%'],
      ['Item 2', '0', '0%'],
    ]);
  });

  it('repeats the colors past the fifth slice and sizes the plot', () => {
    const { container } = render(
      <PieChart caption="Pagamentos" size="sm" data={slices([1, 1, 1, 1, 1, 1])} />
    );

    const rings = [...container.querySelectorAll('circle[pathLength]')];
    expect(rings[5]?.getAttribute('class')).toBe(rings[0]?.getAttribute('class'));
    expect(screen.getByRole('img', { name: 'Pagamentos' })).toHaveClass('size-32');
  });

  it('renders nothing broken without data', () => {
    render(<PieChart caption="Pagamentos" data={[]} />);

    expect(screen.getByRole('img', { name: 'Pagamentos' })).toBeInTheDocument();
    expect(screen.queryAllByRole('cell')).toEqual([]);
  });

  it.each([[[5, 3, 2]], [[0, 0]]])('has no accessibility violations for %j', async (values) => {
    const { container } = render(
      <main>
        <h1>Painel</h1>
        <PieChart caption="Pagamentos" data={slices(values)} />
      </main>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
