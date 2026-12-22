import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import type { BusinessHours } from '../../utils/businessHours';
import { BusinessHoursEditor, type BusinessHoursEditorProps } from './BusinessHoursEditor';

const day = { open: true, from: '09:00', to: '18:00' };
const HOURS: BusinessHours = {
  mon: day,
  tue: day,
  wed: day,
  thu: day,
  fri: day,
  sat: { open: true, from: '09:00', to: '13:00' },
  sun: { ...day, open: false },
};
const SHIFTS: BusinessHours = {
  ...HOURS,
  mon: { open: true, from: '11:00', to: '15:00', extra: [{ from: '18:00', to: '23:00' }] },
  fri: {
    open: true,
    from: '07:00',
    to: '10:00',
    extra: [
      { from: '11:00', to: '15:00' },
      { from: '18:00', to: '02:00' },
    ],
  },
};
const ERRORS = { mon: 'Os turnos do mesmo dia não podem se sobrepor.' };

// Keeps the story interactive: the hours live in the app.
function Stateful(props: BusinessHoursEditorProps) {
  const [value, setValue] = useState(props.value);
  return (
    <BusinessHoursEditor
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        props.onChange(next);
      }}
    />
  );
}

const meta = {
  title: 'Molecules/BusinessHoursEditor',
  component: BusinessHoursEditor,
  tags: ['autodocs'],
  args: { value: HOURS, onChange: fn(), label: 'Horário de funcionamento', disabled: false },
  argTypes: {
    value: { control: 'object', description: 'Horários por dia; o app guarda e atualiza' },
    errors: { control: 'object', description: 'Mensagem por dia; a validação é do app' },
    label: { control: 'text', description: 'Nomeia o grupo para o leitor de tela' },
    disabled: { control: 'boolean', description: 'Desativa todos os campos' },
  },
  render: (args) => <Stateful {...args} />,
} satisfies Meta<typeof BusinessHoursEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const MultipleShifts: Story = { args: { value: SHIFTS } };

export const WithError: Story = { args: { errors: ERRORS } };

export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex max-w-2xl flex-col gap-6">
      <BusinessHoursEditor label="Padrão" value={HOURS} onChange={fn()} />
      <BusinessHoursEditor label="Vários turnos" value={SHIFTS} onChange={fn()} />
      <BusinessHoursEditor label="Com erro" value={HOURS} onChange={fn()} errors={ERRORS} />
      <BusinessHoursEditor label="Desativado" value={HOURS} onChange={fn()} disabled />
    </div>
  ),
};
