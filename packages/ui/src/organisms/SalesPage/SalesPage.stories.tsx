import { palette } from '@purplerbr/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { StarRating } from '../../atoms/StarRating/StarRating';
import { SalesChecklist, SalesCtaBand, SalesHero } from './SalesPage';

const PHOTO = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><rect width="1" height="1" fill="${palette.brand[200].hex}"/></svg>`
)}`;

const meta = {
  title: 'Organisms/SalesPage',
  component: SalesHero,
  tags: ['autodocs'],
  args: {
    eyebrow: 'Curso em vídeo',
    title: 'Curso de ponto cruz do zero',
    lead: 'Do primeiro ponto ao quadro emoldurado, no seu ritmo.',
    meta: <StarRating value={5} />,
    action: (
      <Button size="lg" variant="outline">
        Assinar
      </Button>
    ),
    media: <img src={PHOTO} alt="Foto do curso" className="aspect-square w-full rounded-lg" />,
  },
  argTypes: {
    eyebrow: { control: 'text' },
    title: { control: 'text' },
    lead: { control: 'text' },
    meta: { control: false },
    action: { control: false },
    media: { control: false },
  },
} satisfies Meta<typeof SalesHero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Hero: Story = {};

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-8">
      <SalesHero {...args} />
      <SalesChecklist
        items={[
          { title: '3 módulos', text: '9 aulas em vídeo' },
          { title: 'Acesso em Minha conta' },
        ]}
      />
      <SalesChecklist
        numbered
        title="Como funciona"
        items={[{ title: 'Escolha o período' }, { title: 'Pague no cartão' }]}
      />
      <SalesCtaBand title="Comece quando quiser" action={<Button size="lg">Assinar</Button>} />
      <SalesCtaBand
        tone="primary"
        title="Curso de ponto cruz do zero"
        price="R$ 29,90 por mês"
        action={
          <Button size="lg" variant="outline">
            Assinar
          </Button>
        }
      />
    </div>
  ),
};
