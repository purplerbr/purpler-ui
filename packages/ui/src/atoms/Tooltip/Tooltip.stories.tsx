import type { Meta, StoryObj } from '@storybook/react-vite';
import { CreditCard, QrCode } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from './Tooltip';

const meta = {
  title: 'Atoms/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: { delayDuration: 300 },
  argTypes: {
    delayDuration: { control: 'number', description: 'Milissegundos até abrir com o mouse' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Dica curta ao lado de um ícone ou termo. Abre com o mouse, com o foco do teclado e com um toque; fecha com Esc ou com um novo toque. O gatilho precisa ter nome próprio (texto ou `aria-label`): a dica só o descreve, e não deve ser o único lugar de uma informação essencial.',
      },
    },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger aria-label="Pix">
        <QrCode aria-hidden="true" className="size-5" />
      </TooltipTrigger>
      <TooltipContent>Confirmado em segundos, a qualquer hora.</TooltipContent>
    </Tooltip>
  ),
};

export const Open: Story = {
  render: () => (
    <div className="p-16">
      <Tooltip>
        <TooltipTrigger aria-label="Cartão de crédito">
          <CreditCard aria-hidden="true" className="size-5" />
        </TooltipTrigger>
        <TooltipContent forceMount>Parcelado, se a loja liberar.</TooltipContent>
      </Tooltip>
    </div>
  ),
};

const HINTS = [
  { label: 'Pix', Icon: QrCode, text: 'Confirmado em segundos, a qualquer hora.' },
  { label: 'Cartão de crédito', Icon: CreditCard, text: 'Parcelado, se a loja liberar.' },
];

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-6 p-16">
      {HINTS.map(({ label, Icon, text }) => (
        <Tooltip key={label}>
          <TooltipTrigger aria-label={label}>
            <Icon aria-hidden="true" className="size-5" />
          </TooltipTrigger>
          <TooltipContent>{text}</TooltipContent>
        </Tooltip>
      ))}
      <Tooltip>
        <TooltipTrigger className="text-small underline decoration-dotted">
          Pagamento no seu site
        </TooltipTrigger>
        <TooltipContent>O comprador paga sem sair da sua loja.</TooltipContent>
      </Tooltip>
    </div>
  ),
};
