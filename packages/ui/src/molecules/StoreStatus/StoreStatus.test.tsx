import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { StoreStatus } from './StoreStatus';

describe('StoreStatus', () => {
  it('shows the open badge, the detail and the info line, with no heading', async () => {
    const { container } = render(
      <StoreStatus open detail="Fecha às 22:00" info="Entrega até 4 km." />
    );

    expect(screen.getByText('Aberto agora')).toBeInTheDocument();
    expect(screen.getByText('Fecha às 22:00')).toBeInTheDocument();
    expect(screen.getByText('Entrega até 4 km.')).toBeInTheDocument();
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('announces the closed store politely', async () => {
    const { container } = render(
      <StoreStatus
        open={false}
        closedTitle="Fechado. Abre às 18:00"
        closedDescription="Volte já."
      />
    );

    expect(screen.getByRole('status')).toHaveTextContent('Fechado. Abre às 18:00Volte já.');
    expect(screen.queryByText('Aberto agora')).not.toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('works with only the state', () => {
    const { rerender } = render(<StoreStatus open />);
    expect(screen.getByText('Aberto agora')).toBeInTheDocument();

    rerender(<StoreStatus open={false} />);
    expect(screen.getByText('Fechado')).toBeInTheDocument();
  });
});
