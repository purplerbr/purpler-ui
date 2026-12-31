import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { CategoryNav } from './CategoryNav';

const ITEMS = [
  { id: 'burgers', label: 'Hambúrgueres' },
  { id: 'drinks', label: 'Bebidas' },
];

describe('CategoryNav', () => {
  it('links to the sections without a filter', async () => {
    const { container } = render(<CategoryNav items={ITEMS} />);

    expect(screen.getByRole('navigation', { name: 'Categorias' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Bebidas' })).toHaveAttribute('href', '#drinks');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('presses the chosen filter and reports another one', async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <CategoryNav items={ITEMS} value="burgers" onValueChange={onValueChange} />
    );

    expect(screen.getByRole('button', { name: 'Hambúrgueres', pressed: true })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Bebidas', pressed: false }));

    expect(onValueChange).toHaveBeenCalledWith('drinks');
    expect(screen.getByRole('group', { name: 'Categorias' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('keeps the anchor links in the underline variant', () => {
    render(<CategoryNav variant="underline" items={[{ id: 'desc', label: 'Descrição' }]} />);

    expect(screen.getByRole('link', { name: 'Descrição' })).toHaveAttribute('href', '#desc');
  });

  it('shows how many things each section holds in the index variant', async () => {
    const { container } = render(
      <CategoryNav
        variant="index"
        items={[
          { id: 'courses', label: 'Cursos', count: 3 },
          { id: 'files', label: 'Arquivos' },
        ]}
      />
    );

    expect(screen.getByRole('link', { name: /^Cursos\s*3$/ })).toHaveAttribute('href', '#courses');
    expect(screen.getByRole('link', { name: 'Arquivos' })).toHaveAttribute('href', '#files');
    expect(await axe(container)).toHaveNoViolations();
  });
});
