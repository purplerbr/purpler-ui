import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { RichTextContent } from './RichTextContent';

const table = '<table><tbody><tr><td><p>a</p></td></tr></tbody></table>';

describe('RichTextContent', () => {
  it('shows the HTML with each table in its own keyboard-scrollable region', async () => {
    const { container } = render(<RichTextContent html={`<p><u>oi</u></p>${table}${table}`} />);

    expect(screen.getByText('oi').tagName).toBe('U');
    const regions = screen.getAllByRole('region', { name: /^Tabela/ });
    expect(regions.map((region) => region.getAttribute('aria-label'))).toEqual([
      'Tabela',
      'Tabela 2',
    ]);
    for (const region of regions) {
      expect(region).toHaveAttribute('tabindex', '0');
      expect(region.firstElementChild?.tagName).toBe('TABLE');
    }
    expect(screen.getAllByRole('table')).toHaveLength(2);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('renders on the server', () => {
    expect(renderToString(<RichTextContent html="<p>oi</p>" />)).toContain('<p>oi</p>');
  });
});
