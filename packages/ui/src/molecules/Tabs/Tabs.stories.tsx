import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Badge } from '../../atoms/Badge/Badge';
import { Tabs, TabsContent, TabsList, TabsTrigger, type TabsProps } from './Tabs';

const SECTIONS = [
  { value: 'general', label: 'Geral', text: 'Nome, descrição e contato da loja.' },
  {
    value: 'payments',
    label: 'Pagamentos',
    text: 'Conecte o Mercado Pago, o PayPal ou o Pagar.me.',
  },
  { value: 'shipping', label: 'Frete', text: 'Defina os prazos e as regras de entrega.' },
  { value: 'domain', label: 'Domínio', text: 'Use o endereço da sua marca na loja.' },
  { value: 'team', label: 'Equipe', text: 'Convide colaboradores para ajudar na loja.' },
] as const;

function Sections({ forceMount, ...props }: TabsProps & { forceMount?: true }) {
  return (
    <Tabs defaultValue="general" {...props}>
      <TabsList aria-label="Configurações da loja">
        {SECTIONS.map(({ value, label }) => (
          <TabsTrigger key={value} value={value}>
            {label}
            {value === 'payments' && <Badge variant="accent">Novo</Badge>}
          </TabsTrigger>
        ))}
      </TabsList>
      {SECTIONS.map(({ value, text }) => (
        <TabsContent key={value} value={value} forceMount={forceMount}>
          {text}
        </TabsContent>
      ))}
    </Tabs>
  );
}

const meta = {
  title: 'Molecules/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: { className: 'max-w-2xl', onValueChange: fn() },
  argTypes: {
    className: { control: 'text', description: 'Só layout (largura, margem)' },
    value: { control: false, description: 'Aba ativa, quando controlada' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Abas para trocar de seção na mesma tela. A lista rola na horizontal quando as abas não cabem (cabem 5 em 360 px com rolagem). O gatilho aceita filhos livres, como um ponto ou um `Badge`. `forceMount` no painel mantém o conteúdo inativo montado e escondido, para não perder o que foi digitado.',
      },
    },
  },
  render: (args) => <Sections {...args} />,
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState('payments');
    return <Sections {...args} value={value} onValueChange={setValue} />;
  },
};

export const ForceMount: Story = {
  render: (args) => <Sections {...args} forceMount />,
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-2xl gap-10">
      <Sections />
      <Sections defaultValue="domain" forceMount />
      <div className="w-[360px] max-w-full">
        <Sections defaultValue="team" />
      </div>
    </div>
  ),
};
