import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '../../atoms/Text/Text';
import type { BusinessHours } from '../../utils/businessHours';
import { PickupDetails } from './PickupDetails';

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
const ADDRESS = 'Avenida Paulista, 1000 · Bela Vista, São Paulo/SP';

const meta = {
  title: 'Organisms/PickupDetails',
  component: PickupDetails,
  tags: ['autodocs'],
  args: {
    address: ADDRESS,
    zipCode: '01310-100',
    hours: HOURS,
    mapQuery: 'Avenida Paulista, 1000, São Paulo - SP',
    children: <Text size="small">Pronto para retirar em 1 a 2 dias úteis.</Text>,
  },
  argTypes: {
    address: { control: 'text', description: 'Endereço já formatado' },
    zipCode: { control: 'text', description: 'CEP já formatado' },
    hours: { control: 'object', description: 'Horários por dia' },
    mapQuery: { control: 'text', description: 'Busca do mapa; sem ela não há mapa' },
    children: { table: { disable: true } },
  },
} satisfies Meta<typeof PickupDetails>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-10">
      <PickupDetails
        address={ADDRESS}
        zipCode="01310-100"
        hours={HOURS}
        mapQuery="Avenida Paulista, 1000, São Paulo - SP"
      />
      <PickupDetails address={ADDRESS} zipCode="01310-100" />
      <PickupDetails address="Cadastre o endereço da loja" hours={HOURS} />
    </div>
  ),
};
