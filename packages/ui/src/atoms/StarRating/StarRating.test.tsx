import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { StarRating } from './StarRating';

const filled = () => screen.getByRole('img').querySelectorAll('[data-filled="true"]').length;

describe('StarRating', () => {
  it('is announced as one image with the rating', () => {
    render(<StarRating value={4} />);

    expect(screen.getByRole('img', { name: '4 de 5 estrelas' })).toBeInTheDocument();
    expect(filled()).toBe(4);
  });

  it('reads an average in pt-BR and draws it rounded', () => {
    render(<StarRating value={4.54} />);

    expect(screen.getByRole('img', { name: '4,5 de 5 estrelas' })).toBeInTheDocument();
    expect(filled()).toBe(5);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<StarRating value={3} size="lg" />);

    expect(await axe(container)).toHaveNoViolations();
  });
});
