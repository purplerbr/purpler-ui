import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { Skeleton } from '../../atoms/Skeleton/Skeleton';
import { LoadingBlock } from './LoadingBlock';

describe('LoadingBlock', () => {
  it('is busy and announces the label, with the default lines', async () => {
    const { container } = render(<LoadingBlock label="Carregando o saldo…" />);

    expect(screen.getByRole('status')).toHaveTextContent('Carregando o saldo…');
    expect(container.firstChild).toHaveAttribute('aria-busy', 'true');
    expect(container.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(3);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('draws the skeletons it receives instead', () => {
    const { container } = render(
      <LoadingBlock label="Carregando…">
        <Skeleton className="h-48 w-full" />
      </LoadingBlock>
    );

    expect(container.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(1);
  });
});
