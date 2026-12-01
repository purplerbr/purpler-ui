import { render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { DecorativeEdge } from './DecorativeEdge';

const VARIANTS = ['scallop', 'wave'] as const;

describe('DecorativeEdge', () => {
  it.each(VARIANTS)('%s is hidden from assistive technology', (variant) => {
    const { container } = render(<DecorativeEdge variant={variant} />);
    const edge = container.firstElementChild;

    expect(edge).toHaveAttribute('aria-hidden', 'true');
    expect(edge).toHaveAttribute('data-variant', variant);
  });

  it('draws the wave as an inline SVG and the scallop with no markup inside', () => {
    const { container, rerender } = render(<DecorativeEdge variant="wave" />);
    expect(container.querySelector('svg path')).toBeInTheDocument();

    rerender(<DecorativeEdge />);
    expect(container.firstElementChild).toHaveAttribute('data-variant', 'scallop');
    expect(container.firstElementChild).toBeEmptyDOMElement();
  });

  it('keeps native attributes and renders on the server', () => {
    const html = renderToString(<DecorativeEdge id="edge" variant="wave" />);

    expect(html).toContain('id="edge"');
    expect(html).toContain('aria-hidden="true"');
  });

  it.each(VARIANTS)('%s has no accessibility violations', async (variant) => {
    const { container } = render(
      <main>
        <DecorativeEdge variant={variant} />
      </main>
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
