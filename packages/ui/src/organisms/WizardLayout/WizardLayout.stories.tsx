import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Text } from '../../atoms/Text/Text';
import { WizardLayout, type WizardLayoutProps } from './WizardLayout';

const STEPS = [
  { id: 'sell', label: 'O que você vende' },
  { id: 'media', label: 'Fotos, arquivos e o que o cliente recebe' },
  { id: 'price', label: 'Preço' },
];

function Demo({ current: initial, ...props }: WizardLayoutProps) {
  const [current, setCurrent] = useState(initial);
  return (
    <WizardLayout {...props} current={current} onStepChange={setCurrent}>
      <Text>Conteúdo do passo {current}.</Text>
    </WizardLayout>
  );
}

const meta = {
  title: 'Organisms/WizardLayout',
  component: WizardLayout,
  tags: ['autodocs'],
  args: {
    steps: STEPS,
    current: 'media',
    onStepChange: fn(),
    editing: false,
    primary: { onClick: fn() },
    menuLabel: 'Passos do produto',
    stepperLabel: 'Etapas do cadastro',
  },
  argTypes: {
    steps: { control: 'object', description: '`id`, `label` e `hint` de cada passo' },
    current: { control: 'select', options: STEPS.map((step) => step.id) },
    editing: { control: 'boolean', description: 'Menu com todos os passos abertos' },
    primary: {
      control: 'object',
      description: '`label`, `onClick`, `loading`, `disabled` e `describedBy`',
    },
    secondary: { control: 'object' },
    menuLabel: { control: 'text' },
    stepperLabel: { control: 'text' },
    actionBarClassName: { control: 'text' },
    onStepChange: { table: { disable: true } },
  },
  render: (args) => <Demo {...args} />,
} satisfies Meta<typeof WizardLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Editing: Story = { args: { editing: true } };

export const EditingLastStep: Story = { args: { editing: true, current: 'price' } };

export const WithSecondary: Story = {
  args: {
    current: 'price',
    primary: { label: 'Publicar produto', onClick: fn() },
    secondary: { label: 'Salvar como rascunho', onClick: fn() },
  },
};

export const Disabled: Story = {
  args: {
    current: 'price',
    primary: { label: 'Publicar produto', onClick: fn(), disabled: true },
  },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-10">
      <Demo {...args} />
      <Demo {...args} editing menuLabel="Passos da edição" />
    </div>
  ),
};
