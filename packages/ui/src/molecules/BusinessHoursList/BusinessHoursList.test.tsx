import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import type { BusinessHours } from '../../utils/businessHours';
import { BusinessHoursList } from './BusinessHoursList';

const day = { open: true, from: '09:00', to: '18:00' };
const HOURS: BusinessHours = {
  mon: day,
  tue: day,
  wed: day,
  thu: day,
  fri: day,
  sat: day,
  sun: { ...day, open: false },
};

describe('BusinessHoursList', () => {
  it('lists the week in order, with the range or "Fechado"', () => {
    render(<BusinessHoursList hours={HOURS} />);

    const days = screen.getAllByRole('term').map((term) => term.textContent);
    expect(days).toEqual([
      'Segunda-feira',
      'Terça-feira',
      'Quarta-feira',
      'Quinta-feira',
      'Sexta-feira',
      'Sábado',
      'Domingo',
    ]);
    const values = screen.getAllByRole('definition').map((value) => value.textContent);
    expect(values).toEqual([...Array<string>(6).fill('09:00 às 18:00'), 'Fechado']);
  });

  it('lists every shift of a day, marking the one that ends the next day', () => {
    const late = { ...day, extra: [{ from: '19:00', to: '02:00' }] };
    render(<BusinessHoursList hours={{ ...HOURS, mon: late }} />);

    const [monday] = screen.getAllByRole('definition');
    const shifts = Array.from(monday?.children ?? [], (shift) => shift.textContent);
    expect(shifts).toEqual(['09:00 às 18:00', '19:00 às 02:00 (dia seguinte)']);
  });

  it('is named, and has no accessibility violations', async () => {
    const { container } = render(<BusinessHoursList hours={HOURS} label="Retirada" />);

    expect(screen.getByLabelText('Retirada').tagName).toBe('DL');
    expect(await axe(container)).toHaveNoViolations();
  });
});
