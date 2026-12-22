import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import type { BusinessHours } from '../../utils/businessHours';
import { BusinessHoursEditor } from './BusinessHoursEditor';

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

function Controlled({ onChange }: { onChange: (value: BusinessHours) => void }) {
  const [value, setValue] = useState(HOURS);
  return (
    <BusinessHoursEditor
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

describe('BusinessHoursEditor', () => {
  it('names the group and shows "Fechado" for a closed day', () => {
    render(<BusinessHoursEditor value={HOURS} onChange={vi.fn()} />);

    expect(screen.getByRole('group', { name: 'Horário de funcionamento' })).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Domingo' })).not.toBeChecked();
    expect(screen.getByText('Fechado')).toBeInTheDocument();
    expect(screen.queryByLabelText('Abre Domingo')).not.toBeInTheDocument();
  });

  it('opens a day and changes its times, keeping the other days', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);

    screen.getByRole('checkbox', { name: 'Domingo' }).focus();
    await user.keyboard(' ');
    fireEvent.change(screen.getByLabelText('Abre Domingo'), { target: { value: '10:00' } });
    fireEvent.change(screen.getByLabelText('Fecha Domingo'), { target: { value: '14:00' } });

    expect(onChange).toHaveBeenLastCalledWith({
      ...HOURS,
      sun: { open: true, from: '10:00', to: '14:00' },
    });
  });

  it('ties each error to the fields of its day only', () => {
    render(
      <BusinessHoursEditor
        value={HOURS}
        onChange={vi.fn()}
        errors={{ mon: 'Horário inválido.', sun: 'Abra ao menos um dia.' }}
      />
    );

    for (const name of ['Abre Segunda-feira', 'Fecha Segunda-feira']) {
      expect(screen.getByLabelText(name)).toHaveAccessibleDescription('Horário inválido.');
      expect(screen.getByLabelText(name)).toHaveAttribute('aria-invalid', 'true');
    }
    expect(screen.getByRole('checkbox', { name: 'Domingo' })).toHaveAccessibleDescription(
      'Abra ao menos um dia.'
    );
    expect(screen.getByLabelText('Abre Terça-feira')).not.toHaveAttribute('aria-invalid');
    expect(screen.getAllByRole('alert')).toHaveLength(2);
  });

  it('turns every field off when disabled', () => {
    render(<BusinessHoursEditor value={HOURS} onChange={vi.fn()} disabled label="Retirada" />);

    for (const box of screen.getAllByRole('checkbox')) expect(box).toBeDisabled();
    expect(screen.getByLabelText('Abre Segunda-feira')).toBeDisabled();
    expect(screen.getByRole('group', { name: 'Retirada' })).toBeInTheDocument();
  });

  it('has no accessibility violations, with errors', async () => {
    const { container } = render(
      <BusinessHoursEditor value={HOURS} onChange={vi.fn()} errors={{ mon: 'Inválido.' }} />
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
