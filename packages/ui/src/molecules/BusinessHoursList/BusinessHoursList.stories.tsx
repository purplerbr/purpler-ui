import type { Meta, StoryObj } from '@storybook/react-vite';
import type { BusinessHours } from '../../utils/businessHours';
import { BusinessHoursList } from './BusinessHoursList';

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
  fri: { open: true, from: '11:00', to: '15:00', extra: [{ from: '18:00', to: '02:00' }] },
};

const meta = {
  title: 'Molecules/BusinessHoursList',
  component: BusinessHoursList,
  tags: ['autodocs'],
  args: { hours: HOURS, label: 'Horário de funcionamento' },
  argTypes: {
    hours: { control: 'object', description: 'Horários por dia' },
    label: { control: 'text', description: 'Nomeia a lista' },
  },
} satisfies Meta<typeof BusinessHoursList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const MultipleShifts: Story = { args: { hours: SHIFTS } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <BusinessHoursList hours={HOURS} />
      <BusinessHoursList label="Vários turnos" hours={SHIFTS} />
      <BusinessHoursList
        label="Fechado na segunda"
        hours={{ ...HOURS, mon: { ...day, open: false } }}
      />
    </div>
  ),
};
