import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import type { BusinessHours } from '../../utils/businessHours';
import { PickupDetails } from './PickupDetails';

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

describe('PickupDetails', () => {
  it('shows the address, CEP, hours and the app notes', () => {
    render(
      <PickupDetails address="Rua A, 1" zipCode="01310-100" hours={HOURS}>
        <p>Toque a campainha.</p>
      </PickupDetails>
    );

    expect(screen.getByText('Rua A, 1')).toBeInTheDocument();
    expect(screen.getByText('CEP 01310-100')).toBeInTheDocument();
    expect(screen.getByLabelText('Horário de funcionamento')).toHaveTextContent('Fechado');
    expect(screen.getByText('Toque a campainha.')).toBeInTheDocument();
  });

  it('embeds a titled map with the query encoded', () => {
    render(<PickupDetails mapQuery="Rua A, 1 & B - SP" />);

    const map = screen.getByTitle('Mapa com a localização da loja');
    expect(map).toHaveAttribute(
      'src',
      'https://www.google.com/maps?q=Rua%20A%2C%201%20%26%20B%20-%20SP&output=embed'
    );
    expect(map).toHaveAttribute('allowfullscreen');
    expect(map).toHaveAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  });

  it('leaves out what it was not given', () => {
    render(<PickupDetails zipCode="01310-100" />);

    expect(screen.queryByText(/CEP/)).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Horário de funcionamento')).not.toBeInTheDocument();
    expect(screen.queryByTitle('Mapa com a localização da loja')).not.toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <PickupDetails address="Rua A, 1" zipCode="01310-100" hours={HOURS} mapQuery="Rua A, 1" />
    );

    // axe cannot reach inside the Google frame in jsdom.
    expect(await axe(container, { iframes: false })).toHaveNoViolations();
  });
});
