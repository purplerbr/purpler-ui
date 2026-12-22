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

  it('adds up to three shifts and removes any of them, keeping the focus', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const add = screen.getByRole('button', { name: 'Adicionar turno: Segunda-feira' });

    await user.click(add);
    await user.click(add);
    expect(add).toHaveAttribute('aria-disabled', 'true');
    add.focus();
    await user.keyboard('{Enter}');
    fireEvent.change(screen.getByLabelText('Abre Segunda-feira, turno 2'), {
      target: { value: '19:00' },
    });
    fireEvent.change(screen.getByLabelText('Fecha Segunda-feira, turno 2'), {
      target: { value: '23:00' },
    });
    expect(onChange).toHaveBeenLastCalledWith({
      ...HOURS,
      mon: {
        ...day,
        extra: [
          { from: '19:00', to: '23:00' },
          { from: '', to: '' },
        ],
      },
    });

    await user.click(screen.getByRole('button', { name: 'Remover turno 1 de Segunda-feira' }));
    expect(add).toHaveFocus();
    await user.click(screen.getByRole('button', { name: 'Remover turno 2 de Segunda-feira' }));
    expect(onChange).toHaveBeenLastCalledWith({
      ...HOURS,
      mon: { open: true, from: '19:00', to: '23:00' },
    });
    expect(screen.queryByRole('button', { name: /^Remover/ })).not.toBeInTheDocument();
  });

  it('says when a shift ends the next day', () => {
    const late = { ...day, extra: [{ from: '18:00', to: '02:00' }] };
    render(<BusinessHoursEditor value={{ ...HOURS, mon: late }} onChange={vi.fn()} />);

    expect(screen.getByLabelText('Fecha Segunda-feira, turno 2')).toHaveAccessibleDescription(
      'Termina no dia seguinte'
    );
    expect(screen.getByLabelText('Fecha Segunda-feira')).not.toHaveAccessibleDescription();
    expect(screen.getAllByText('Termina no dia seguinte')).toHaveLength(1);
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
    expect(screen.getByRole('button', { name: 'Adicionar turno: Segunda-feira' })).toBeDisabled();
    expect(screen.getByRole('group', { name: 'Retirada' })).toBeInTheDocument();
  });

  it('has no accessibility violations, with errors', async () => {
    const { container } = render(
      <BusinessHoursEditor
        value={{ ...HOURS, mon: { ...day, extra: [{ from: '18:00', to: '02:00' }] } }}
        onChange={vi.fn()}
        errors={{ mon: 'Inválido.' }}
      />
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
