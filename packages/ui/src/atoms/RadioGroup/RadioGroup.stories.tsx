import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box, FileDown, GraduationCap } from 'lucide-react';
import { fn } from 'storybook/test';
import { ProductPageLayoutThumbnail } from '../ProductPageLayoutThumbnail/ProductPageLayoutThumbnail';
import { RadioGroup, RadioGroupItem } from './RadioGroup';

// Sample copy only: the real plans come from the app (§1.3), never from the lib.
const PLANS = [
  { value: 'basic', label: 'Básico', description: 'Grátis · até 30 produtos físicos' },
  {
    value: 'professional',
    label: 'Profissional',
    description: 'R$ 79,99/mês · até 100 produtos, físicos e digitais',
  },
  {
    value: 'enterprise',
    label: 'Enterprise',
    description: 'R$ 149,99/mês · cursos em vídeo com marca d’água',
    badge: 'Em breve',
    disabled: true,
  },
];

const MOBILE = {
  viewport: {
    options: { m390: { name: 'iPhone 390', styles: { width: '390px', height: '844px' } } },
  },
};

function ProductTypes() {
  return (
    <RadioGroup
      aria-label="Tipo de produto"
      variant="card"
      defaultValue="physical"
      className="md:grid-cols-3"
    >
      <RadioGroupItem
        value="physical"
        label="Produto físico"
        description="Você embala e envia pelo correio."
        example="Ex.: camiseta, bolsa, caneca"
        icon={<Box />}
      />
      <RadioGroupItem
        value="digital"
        label="Produto digital"
        description="O cliente baixa um arquivo depois de pagar."
        example="Ex.: e-book, planilha"
        icon={<FileDown />}
        lockedLabel="Plano Profissional"
        upgradeHref="#planos"
      />
      <RadioGroupItem
        value="course"
        label="Curso"
        description="Aulas em vídeo, avulso ou assinatura."
        example="Ex.: curso de crochê"
        icon={<GraduationCap />}
        lockedLabel="Plano Enterprise"
        upgradeHref="#planos"
      />
    </RadioGroup>
  );
}

const meta = {
  title: 'Atoms/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Plano',
    variant: 'default',
    defaultValue: 'basic',
    disabled: false,
    onValueChange: fn(),
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'card'],
      description: '`card` mostra cada opção num cartão clicável, para escolhas com detalhes',
    },
    disabled: { control: 'boolean', description: 'Desativa todas as opções' },
    defaultValue: { control: 'text' },
    asChild: { table: { disable: true } },
  },
  render: (args) => (
    <RadioGroup {...args}>
      {PLANS.map((plan) => (
        <RadioGroupItem key={plan.value} {...plan} />
      ))}
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Card: Story = {
  args: { variant: 'card', className: 'max-w-md' },
};

export const IconCards: Story = { render: () => <ProductTypes /> };

export const IconCardsMobile: Story = {
  render: () => <ProductTypes />,
  parameters: MOBILE,
  globals: { viewport: { value: 'm390', isRotated: false } },
};

export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-8 md:grid-cols-2">
      <RadioGroup aria-label="Frete" defaultValue="pac">
        <RadioGroupItem value="pac" label="PAC" description="Chega em até 8 dias úteis" />
        <RadioGroupItem value="sedex" label="SEDEX" description="Chega em até 3 dias úteis" />
        <RadioGroupItem value="pickup" label="Retirar na loja" />
        <RadioGroupItem value="moto" label="Motoboy" badge="Em breve" disabled />
      </RadioGroup>
      <RadioGroup aria-label="Plano" variant="card" defaultValue="professional">
        {PLANS.map((plan) => (
          <RadioGroupItem key={plan.value} {...plan} />
        ))}
      </RadioGroup>
      <div className="md:col-span-2">
        <ProductTypes />
      </div>
    </div>
  ),
};

/** `media` is a `RadioGroupItem` prop: a decorative picture above the card. */
export const Media: Story = {
  args: { variant: 'card', defaultValue: 'sales' },
  render: (args) => (
    <RadioGroup {...args} aria-label="Página do clube" className="grid-cols-2">
      <RadioGroupItem
        value="standard"
        label="Padrão"
        media={<ProductPageLayoutThumbnail page="club" layout="standard" />}
      />
      <RadioGroupItem
        value="sales"
        label="Página de vendas"
        media={<ProductPageLayoutThumbnail page="club" layout="sales" />}
      />
    </RadioGroup>
  ),
};
