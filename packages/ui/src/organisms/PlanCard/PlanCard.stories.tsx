import { palette } from '@purplerbr/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { PlanCard, type PlanCardPlan } from './PlanCard';

// Stand-in cover drawn from the palette; a fictional plan, since this Storybook is public.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${palette.brand[100].hex}"/><stop offset="1" stop-color="${palette.brand[400].hex}"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/></svg>`;

const PLAN: PlanCardPlan = {
  name: 'Clube das Matrizes',
  minPriceCents: 2990,
  cycle: 'monthly',
  imageSrc: `data:image/svg+xml,${encodeURIComponent(svg)}`,
  href: '#clube',
};

const meta = {
  title: 'Organisms/PlanCard',
  component: PlanCard,
  tags: ['autodocs'],
  args: { plan: PLAN },
  argTypes: {
    plan: {
      control: 'object',
      description:
        '`{ name, minPriceCents, cycle, imageSrc, imageSrcSet?, href }`; o preço em centavos, o ciclo é `monthly`, `quarterly`, `semiannual` ou `annual`',
    },
    headingLevel: { control: 'select', options: [2, 3, 4, 5, 6] },
    renderLink: { control: false, description: 'Renderiza o link “Assinar” (ex.: `Link`)' },
    cycleLabels: { control: 'object', description: 'Texto de cada ciclo, em pt-BR' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Card de plano do clube de assinaturas, na home da loja e na lista de planos: capa, nome, menor preço com o ciclo e o link “Assinar”, que leva ao detalhe do plano. O preço chega em centavos e sai com `formatMoney`; o link é descrito pelo nome do plano.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PlanCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Annual: Story = { args: { plan: { ...PLAN, minPriceCents: 29900, cycle: 'annual' } } };

export const LongName: Story = {
  args: { plan: { ...PLAN, name: 'Clube Completo de Matrizes, Cursos e Moldes Exclusivos' } },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-6">
      {(['monthly', 'quarterly', 'semiannual', 'annual'] as const).map((cycle) => (
        <PlanCard key={cycle} {...args} plan={{ ...PLAN, cycle }} />
      ))}
    </div>
  ),
};
