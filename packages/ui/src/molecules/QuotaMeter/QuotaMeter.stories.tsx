import type { Meta, StoryObj } from '@storybook/react-vite';
import { QuotaMeter } from './QuotaMeter';

const MOBILE = {
  viewport: {
    options: { m390: { name: 'iPhone 390', styles: { width: '390px', height: '844px' } } },
  },
};

const meta = {
  title: 'Molecules/QuotaMeter',
  component: QuotaMeter,
  tags: ['autodocs'],
  args: {
    used: 62,
    limit: 100,
    label: 'Você usou 62 de 100 interações com a IA este mês',
    warnAt: 0.8,
    warningMessage: 'Atenção: restam só 15. Depois disso, a IA descansa até o mês que vem.',
    exhaustedMessage: 'Suas interações deste mês acabaram. Elas voltam no dia 1º.',
    upgradeHref: '#planos',
    upgradeLabel: 'Ver planos com mais interações',
  },
  argTypes: {
    used: { control: 'number', description: 'Quanto já foi usado; o app calcula' },
    limit: { control: 'number', description: 'Limite do período; o app informa' },
    label: { control: 'text', description: 'Texto de uso, também o nome da barra' },
    warnAt: { control: { type: 'number', min: 0, max: 1, step: 0.05 } },
    warningMessage: { control: 'text' },
    exhaustedMessage: { control: 'text', description: 'Não deve repetir o número restante' },
    upgradeHref: {
      control: 'text',
      description: 'Link de upgrade, nos estados de aviso e esgotado',
    },
    upgradeLabel: { control: 'text' },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof QuotaMeter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ok: Story = {};

export const Warning: Story = {
  args: { used: 85, label: 'Você usou 85 de 100 interações com a IA este mês' },
};

export const Exhausted: Story = {
  args: { used: 100, label: 'Você usou as 100 interações com a IA deste mês' },
};

export const WarningMobile: Story = {
  ...Warning,
  parameters: MOBILE,
  globals: { viewport: { value: 'm390', isRotated: false } },
};

export const ExhaustedMobile: Story = {
  ...Exhausted,
  parameters: MOBILE,
  globals: { viewport: { value: 'm390', isRotated: false } },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-8">
      <QuotaMeter {...args} used={62} />
      <QuotaMeter {...args} used={85} label="Você usou 85 de 100 interações com a IA este mês" />
      <QuotaMeter {...args} used={100} label="Você usou as 100 interações com a IA deste mês" />
    </div>
  ),
};
