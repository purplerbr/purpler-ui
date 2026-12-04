import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { FormField } from '../FormField/FormField';
import { PasswordInput } from './PasswordInput';

const meta = {
  title: 'Molecules/PasswordInput',
  component: PasswordInput,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Senha',
    autoComplete: 'current-password',
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    autoComplete: {
      control: 'select',
      options: ['current-password', 'new-password'],
      description: 'Ajuda o gerenciador de senhas; o botão de ver a senha não muda este valor',
    },
    disabled: { control: 'boolean', description: 'Desativa o campo e o botão de ver a senha' },
    'aria-invalid': {
      control: 'boolean',
      description: 'Estado de erro; dentro de um `FormField`, vem da prop `error`',
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PasswordInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: 'senha123' } };

export const Disabled: Story = { args: { disabled: true, defaultValue: 'senha123' } };

export const InFormField: Story = {
  render: (args) => (
    <FormField label="Senha" description="Pelo menos 8 caracteres" error="Senha incorreta">
      <PasswordInput {...args} aria-label={undefined} />
    </FormField>
  ),
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      <PasswordInput aria-label="Senha" autoComplete="current-password" />
      <PasswordInput aria-label="Senha preenchida" defaultValue="senha123" />
      <PasswordInput aria-label="Senha com erro" aria-invalid defaultValue="senha123" />
      <PasswordInput aria-label="Senha desativada" disabled defaultValue="senha123" />
      <FormField label="Nova senha" description="Pelo menos 8 caracteres">
        <PasswordInput autoComplete="new-password" />
      </FormField>
    </div>
  ),
};
