import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { DescriptionList } from './DescriptionList';

const ITEMS = [
  { label: 'Peso', value: '1 kg' },
  { label: 'Altura', value: '10 cm' },
];

describe('DescriptionList', () => {
  it.each(['columns', 'rows'] as const)('pairs each term with its value in %s', async (layout) => {
    const { container } = render(<DescriptionList layout={layout} items={ITEMS} />);

    expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual(['Peso', 'Altura']);
    expect(screen.getAllByRole('definition').map((value) => value.textContent)).toEqual([
      '1 kg',
      '10 cm',
    ]);
    expect(await axe(container)).toHaveNoViolations();
  });
});
