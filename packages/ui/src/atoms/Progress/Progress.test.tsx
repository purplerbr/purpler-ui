import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { Progress } from './Progress';

describe('Progress', () => {
  it('is a named progressbar with its value and max', () => {
    render(<Progress value={62} max={100} label="Interações usadas" />);

    const bar = screen.getByRole('progressbar', { name: 'Interações usadas' });
    expect(bar).toHaveAttribute('value', '62');
    expect(bar).toHaveAttribute('max', '100');
  });

  it('keeps the value inside 0 and max', () => {
    const { rerender } = render(<Progress value={140} max={100} label="Cheia" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '100');

    rerender(<Progress value={-3} label="Vazia" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '0');
  });

  it('renders on the server without style attributes, which the store CSP blocks', () => {
    expect(renderToString(<Progress value={30} label="Barra" tone="warning" />)).not.toContain(
      'style='
    );
  });

  it('has no accessibility violations in both tones', async () => {
    const { container } = render(
      <div>
        <Progress value={30} label="Normal" />
        <Progress value={90} tone="warning" label="Aviso" />
      </div>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
