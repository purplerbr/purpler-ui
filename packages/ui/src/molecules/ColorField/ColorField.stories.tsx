import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { ColorField, type ColorFieldProps } from './ColorField';

function Controlled({ value, onChange, ...props }: ColorFieldProps) {
  const [color, setColor] = useState(value);
  return (
    <div className="max-w-sm">
      <ColorField
        {...props}
        value={color}
        onChange={(next) => {
          setColor(next);
          onChange(next);
        }}
      />
    </div>
  );
}

const meta = {
  title: 'Molecules/ColorField',
  component: ColorField,
  tags: ['autodocs'],
  args: {
    label: 'Botões e links',
    description: 'Botões, preços e links',
    value: '#9a605c',
    onChange: fn(),
  },
  argTypes: {
    value: { control: 'color', description: 'Cor em uso (`#rrggbb`)' },
    warning: { control: 'text', description: 'Aviso de leitura; não bloqueia' },
    disabled: { control: 'boolean' },
  },
  render: (args) => <Controlled key={args.value} {...args} />,
} satisfies Meta<typeof ColorField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OwnColorWithWarning: Story = {
  args: {
    value: '#f2c94c',
    onReset: fn(),
    warning:
      'Pode ficar difícil de ler: preços e links se misturam com o fundo. Você pode salvar assim mesmo.',
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-sm gap-4">
      <ColorField label="Do tema" value="#9a605c" onChange={fn()} />
      <ColorField label="Escolhida" value="#f2c94c" onChange={fn()} onReset={fn()} />
      <ColorField label="Com aviso" value="#ffffff" onChange={fn()} warning="Difícil de ler." />
      <ColorField label="Desativada" value="#9a605c" onChange={fn()} disabled />
    </div>
  ),
};
