import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bike, Store } from 'lucide-react';
import { IconTile } from '../../atoms/IconTile/IconTile';
import { Text } from '../../atoms/Text/Text';
import { IntegrationCard } from './IntegrationCard';

const meta = {
  title: 'Molecules/IntegrationCard',
  component: IntegrationCard,
  tags: ['autodocs'],
  args: {
    media: (
      <IconTile>
        <Bike />
      </IconTile>
    ),
    title: 'Entrega própria',
    status: { label: 'Não configurada', variant: 'secondary' },
    meta: <Text size="small">Você leva o pedido até o comprador.</Text>,
    action: { label: 'Configurar', href: '#entrega' },
  },
  argTypes: {
    media: { control: false, description: 'Logo decorativo ou `IconTile`' },
    title: { control: 'text' },
    status: { control: 'object', description: '`label` e `variant` do `Badge`' },
    meta: { control: false },
    action: { control: 'object', description: '`label`, `href` e `variant` do `Button`' },
    renderLink: { table: { disable: true } },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof IntegrationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-4">
      <IntegrationCard {...args} />
      <IntegrationCard
        media={
          <IconTile>
            <Store />
          </IconTile>
        }
        title="Retirada na loja"
        status={{ label: 'Ativa', variant: 'success' }}
        action={{ label: 'Gerenciar', href: '#retirada', variant: 'outline' }}
      />
    </div>
  ),
};
