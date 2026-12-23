import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { WizardActionBar } from './WizardActionBar';

const MOBILE = {
  viewport: {
    options: { m390: { name: 'iPhone 390', styles: { width: '390px', height: '844px' } } },
  },
};

const meta = {
  title: 'Molecules/WizardActionBar',
  component: WizardActionBar,
  tags: ['autodocs'],
  args: {
    primary: { label: 'Continuar', onClick: fn(), loading: false },
    onBack: fn(),
    backLabel: 'Voltar',
    status: 'Rascunho salvo agora há pouco',
    label: 'Ações do passo',
  },
  argTypes: {
    primary: {
      control: 'object',
      description: 'Ação principal: label, onClick, loading, disabled e describedBy',
    },
    secondary: { control: 'object', description: 'Ação secundária, como “Salvar rascunho”' },
    status: { control: 'text', description: 'Nota discreta, anunciada quando muda' },
    backLabel: { control: 'text' },
    label: { control: 'text', description: 'Nome do grupo para o leitor de tela' },
    position: { control: 'inline-radio', options: ['sticky', 'static'] },
    stackOnMobile: { control: 'boolean', description: 'Empilha no celular, principal no topo' },
    onBack: { table: { disable: true } },
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof WizardActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = {
  args: { primary: { label: 'Publicar', onClick: fn(), loading: true } },
};

export const Disabled: Story = {
  args: { primary: { label: 'Confirmar', onClick: fn(), disabled: true } },
};

export const FirstStep: Story = { args: { onBack: undefined as never } };

export const Mobile: Story = {
  args: { secondary: { label: 'Salvar rascunho', onClick: fn() } },
  parameters: MOBILE,
  globals: { viewport: { value: 'm390', isRotated: false } },
};

export const Stacked: Story = {
  ...Mobile,
  args: { ...Mobile.args, position: 'static', stackOnMobile: true },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <WizardActionBar primary={{ label: 'Continuar', onClick: fn() }} />
      <WizardActionBar
        onBack={fn()}
        status="Rascunho salvo"
        secondary={{ label: 'Salvar rascunho', onClick: fn() }}
        primary={{ label: 'Continuar', onClick: fn() }}
      />
      <WizardActionBar
        onBack={fn()}
        primary={{ label: 'Publicar', onClick: fn(), loading: true }}
      />
      <WizardActionBar
        onBack={fn()}
        primary={{ label: 'Confirmar', onClick: fn(), disabled: true }}
      />
      <WizardActionBar
        position="static"
        stackOnMobile
        onBack={fn()}
        secondary={{ label: 'Salvar rascunho', onClick: fn() }}
        primary={{ label: 'Continuar', onClick: fn() }}
      />
    </div>
  ),
};
