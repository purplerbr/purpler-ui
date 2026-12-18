import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { BarList } from './BarList';

const DATA = [
  { label: 'Curso completo de fotografia para iniciantes e avançados', value: 5000 },
  { label: 'Ebook', value: 2500 },
  { label: 'Brinde', value: 0 },
];
const money = (cents: number) => `R$ ${String(cents / 100)}`;
const widths = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>('[data-slot="bar-list-bar"]')].map(
    (bar) => bar.style.width
  );

describe('BarList', () => {
  it('is a named table with sr-only headers and row headers', () => {
    render(
      <BarList caption="Mais vendidos" data={DATA} labelHeader="Produto" valueHeader="Receita" />
    );

    const table = screen.getByRole('table', { name: 'Mais vendidos' });
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent)
    ).toEqual(['Produto', 'Receita']);
    expect(within(table).getAllByRole('rowheader')).toHaveLength(3);
  });

  it('formats the value and puts name and value in the title', () => {
    render(<BarList caption="Mais vendidos" data={DATA} formatValue={money} />);

    expect(screen.getByText('R$ 25')).toBeInTheDocument();
    expect(screen.getByTitle('Ebook — R$ 25')).toHaveTextContent('Ebook');
  });

  it('sizes bars against the largest, with a 2% minimum', () => {
    const { container } = render(<BarList caption="Mais vendidos" data={DATA} />);

    expect(widths(container)).toEqual(['100%', '50%', '2%']);
  });

  it('draws all-zero, negative and single-item lists without NaN widths', () => {
    const zeros = render(
      <BarList
        caption="Zeros"
        data={[
          { label: 'A', value: 0 },
          { label: 'B', value: 0 },
        ]}
      />
    );
    expect(widths(zeros.container)).toEqual(['2%', '2%']);
    zeros.unmount();

    const negative = render(
      <BarList
        caption="Negativo"
        data={[
          { label: 'A', value: -5 },
          { label: 'B', value: 10 },
        ]}
      />
    );
    expect(widths(negative.container)).toEqual(['2%', '100%']);
    negative.unmount();

    const single = render(<BarList caption="Um" data={[{ label: 'A', value: 7 }]} />);
    expect(widths(single.container)).toEqual(['100%']);
  });

  it('keeps a long name whole in the row header and title', () => {
    const label = 'N'.repeat(300);
    render(<BarList caption="Longo" data={[{ label, value: 1 }]} />);

    expect(screen.getByRole('rowheader')).toHaveTextContent(label);
    expect(screen.getByTitle(`${label} — 1`)).toBeInTheDocument();
  });

  it('keeps the table and headers when data is empty', () => {
    render(<BarList caption="Vazio" data={[]} />);

    expect(screen.getByRole('table', { name: 'Vazio' })).toBeInTheDocument();
    expect(screen.queryAllByRole('rowheader')).toEqual([]);
  });

  it('formats values in pt-BR by default and renders no rows without data', () => {
    const { rerender } = render(
      <BarList caption="Lista" data={[{ label: 'A', value: 1234567 }]} />
    );
    expect(screen.getByText('1.234.567')).toBeInTheDocument();

    rerender(<BarList caption="Lista" data={[]} />);
    expect(screen.queryAllByRole('cell')).toEqual([]);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <main>
        <h1>Painel</h1>
        <BarList caption="Mais vendidos" data={DATA} />
      </main>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
