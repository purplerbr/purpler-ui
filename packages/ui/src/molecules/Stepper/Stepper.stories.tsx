import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Stepper } from './Stepper';

const STEPS = [
  { id: 'sell', label: 'O que vender' },
  { id: 'media', label: 'Fotos e arquivos', hint: 'opcional' },
  { id: 'price', label: 'Preço' },
  { id: 'review', label: 'Revisar' },
];

const MOBILE = {
  viewport: {
    options: { m390: { name: 'iPhone 390', styles: { width: '390px', height: '844px' } } },
  },
};

const meta = {
  title: 'Molecules/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  args: { steps: STEPS, current: 'media', variant: 'bar', label: 'Passos', onSelect: fn() },
  argTypes: {
    steps: { control: 'object', description: 'Passos em ordem: id, label e hint opcional' },
    current: { control: 'text', description: 'id do passo em andamento' },
    completed: { control: 'object', description: 'ids concluídos; padrão, os anteriores ao atual' },
    variant: { control: 'inline-radio', options: ['bar', 'compact', 'responsive'] },
    label: { control: 'text', description: 'Nome da navegação para o leitor de tela' },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bar: Story = {};

export const Compact: Story = { args: { variant: 'compact' } };

export const CompactMobile: Story = {
  args: { variant: 'compact', current: 'price' },
  parameters: MOBILE,
  globals: { viewport: { value: 'm390', isRotated: false } },
};

export const BarMobile: Story = {
  parameters: MOBILE,
  globals: { viewport: { value: 'm390', isRotated: false } },
};

export const Responsive: Story = { args: { variant: 'responsive' } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-8">
      {STEPS.map((step) => (
        <Stepper key={step.id} steps={STEPS} current={step.id} onSelect={fn()} />
      ))}
      <Stepper steps={STEPS} current="review" completed={['sell', 'price']} />
      <Stepper steps={STEPS} current="price" variant="compact" />
      <Stepper steps={STEPS} current="price" variant="responsive" label="Passos da tela" />
    </div>
  ),
};
