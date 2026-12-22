import type { Meta, StoryObj } from '@storybook/react-vite';
import { Store } from 'lucide-react';
import { IconTile } from '../../atoms/IconTile/IconTile';
import { PageHeader } from './PageHeader';

const meta = {
  title: 'Molecules/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
  args: {
    back: { label: 'Voltar para Frete', href: '#frete' },
    media: (
      <IconTile size="sm">
        <Store />
      </IconTile>
    ),
    title: 'Retirada na loja',
    status: { label: 'Ativa', variant: 'success' },
  },
  argTypes: {
    back: { control: 'object', description: '`label` e `href` da volta' },
    media: { control: false, description: 'Logo decorativo ou `IconTile`' },
    title: { control: 'text' },
    status: { control: 'object', description: '`label` e `variant` do `Badge`' },
    headingRef: { table: { disable: true } },
    renderLink: { table: { disable: true } },
  },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-10">
      <PageHeader {...args} />
      <PageHeader
        back={{ label: 'Voltar para Produtos', href: '#produtos' }}
        title="Novo produto"
      />
    </div>
  ),
};
