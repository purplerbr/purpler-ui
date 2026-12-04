import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { QuantityStepper, type QuantityStepperProps } from './QuantityStepper';

// Keeps the story interactive: the count lives in the app, as the cart does.
function Stateful(props: QuantityStepperProps) {
  const [value, setValue] = useState(props.value);
  return (
    <QuantityStepper
      {...props}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        props.onValueChange(next);
      }}
    />
  );
}

const meta = {
  title: 'Molecules/QuantityStepper',
  component: QuantityStepper,
  tags: ['autodocs'],
  args: {
    itemName: 'Matriz Ursinho com Balões',
    value: 1,
    min: 1,
    max: 10,
    disabled: false,
    onValueChange: fn(),
  },
  argTypes: {
    itemName: { control: 'text', description: 'Nomeia o grupo e os botões para o leitor de tela' },
    value: { control: 'number', description: 'Quantidade atual; o app guarda e atualiza' },
    min: { control: 'number', description: 'Abaixo dele, o “−” fica indisponível (padrão 1)' },
    max: { control: 'number', description: 'Acima dele, o “+” fica indisponível' },
    disabled: {
      control: 'boolean',
      description: 'Desativa os dois botões, como antes da hidratação',
    },
  },
  render: (args) => <Stateful key={args.value} {...args} />,
} satisfies Meta<typeof QuantityStepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AtMax: Story = { args: { value: 10 } };

export const Disabled: Story = { args: { value: 2, disabled: true } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <QuantityStepper itemName="Matriz Ursinho" value={1} onValueChange={fn()} />
      <QuantityStepper itemName="Matriz Guirlanda" value={3} max={10} onValueChange={fn()} />
      <QuantityStepper itemName="Monograma Floral" value={10} max={10} onValueChange={fn()} />
      <QuantityStepper itemName="Casal de Passarinhos" value={2} onValueChange={fn()} disabled />
    </div>
  ),
};
