import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { RatingInput, type RatingInputProps } from './RatingInput';

function Controlled({ value, onValueChange, ...props }: RatingInputProps) {
  const [rating, setRating] = useState(value);
  return (
    <RatingInput
      {...props}
      value={rating}
      onValueChange={(next) => {
        setRating(next);
        onValueChange(next);
      }}
    />
  );
}

const meta = {
  title: 'Atoms/RatingInput',
  component: RatingInput,
  tags: ['autodocs'],
  args: { label: 'Sua nota', value: null, onValueChange: fn(), disabled: false },
  argTypes: {
    label: { control: 'text', description: 'Nome visível do grupo' },
    value: { control: false, description: 'Nota de 1 a 5, ou `null` sem escolha' },
    error: { control: 'text', description: 'Mensagem de erro ligada ao grupo' },
    disabled: { control: 'boolean', description: 'Desativa as cinco estrelas' },
  },
  render: (args) => <Controlled {...args} />,
} satisfies Meta<typeof RatingInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Chosen: Story = { args: { value: 4 } };

export const WithError: Story = { args: { error: 'Escolha uma nota.' } };

export const Disabled: Story = { args: { value: 3, disabled: true } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-4">
      <Controlled {...args} label="Sem escolha" />
      <Controlled {...args} label="Escolhida" value={4} />
      <Controlled {...args} label="Com erro" error="Escolha uma nota." />
      <Controlled {...args} label="Desativada" value={3} disabled />
    </div>
  ),
};
