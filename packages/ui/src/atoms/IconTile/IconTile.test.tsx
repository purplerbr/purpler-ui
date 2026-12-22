import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { IconTile } from './IconTile';

describe('IconTile', () => {
  it('hides the decorative icon from screen readers and has no violations', async () => {
    const { container } = render(
      <IconTile size="sm">
        <svg />
      </IconTile>
    );

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(await axe(container)).toHaveNoViolations();
  });
});
