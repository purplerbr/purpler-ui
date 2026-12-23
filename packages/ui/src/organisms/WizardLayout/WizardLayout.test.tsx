import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { WizardLayout, type WizardLayoutProps } from './WizardLayout';

const STEPS = [
  { id: 'sell', label: 'Produto' },
  { id: 'price', label: 'Preço' },
];

function setup(props: Partial<WizardLayoutProps> = {}) {
  const onStepChange = vi.fn();
  const onPrimary = vi.fn();
  const view = render(
    <WizardLayout
      steps={STEPS}
      current="price"
      onStepChange={onStepChange}
      primary={{ onClick: onPrimary }}
      menuLabel="Passos do produto"
      stepperLabel="Etapas do cadastro"
      {...props}
    >
      <p>Corpo</p>
    </WizardLayout>
  );
  return { ...view, onStepChange, onPrimary };
}

describe('WizardLayout', () => {
  it('shows the stepper on create, goes back and finishes on the last step', async () => {
    const user = userEvent.setup();
    const { container, onStepChange, onPrimary } = setup();

    expect(screen.getAllByRole('navigation', { name: 'Etapas do cadastro' })).toHaveLength(2);
    expect(screen.queryByRole('navigation', { name: 'Passos do produto' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Voltar' }));
    expect(onStepChange).toHaveBeenLastCalledWith('sell');
    await user.click(screen.getByRole('button', { name: /Produto.*concluído/ }));
    expect(onStepChange).toHaveBeenCalledTimes(2);
    await user.click(screen.getByRole('button', { name: 'Concluir' }));
    expect(onPrimary).toHaveBeenCalledOnce();
    expect(await axe(container, { rules: { 'landmark-unique': { enabled: false } } }))
      // Only one of the two steppers is displayed at any width.
      .toHaveNoViolations();
  });

  it('has no way back on the first step and continues', () => {
    setup({ current: 'sell' });

    expect(screen.queryByRole('button', { name: 'Voltar' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Continuar' })).toBeInTheDocument();
  });

  it('opens every step from the menu on edit', async () => {
    const user = userEvent.setup();
    const { container, onStepChange } = setup({ editing: true, current: 'sell' });
    const menu = within(screen.getByRole('navigation', { name: 'Passos do produto' }));

    expect(menu.getByRole('button', { name: 'Produto' })).toHaveAttribute('aria-current', 'step');
    await user.click(menu.getByRole('button', { name: 'Preço' }));
    expect(onStepChange).toHaveBeenCalledWith('price');
    expect(screen.queryByRole('button', { name: 'Voltar' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Salvar alterações' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('passes the disabled state and its description to the primary action', () => {
    setup({ primary: { onClick: vi.fn(), disabled: true, describedBy: 'why' } });
    const button = screen.getByRole('button', { name: 'Concluir' });

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-describedby', 'why');
  });

  it('takes the labels and the secondary action of the app', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    setup({
      primary: { label: 'Publicar', onClick: vi.fn(), loading: true },
      secondary: { label: 'Salvar rascunho', onClick },
    });

    await user.click(screen.getByRole('button', { name: 'Salvar rascunho' }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: /Publicar/ })).toHaveAttribute('aria-busy', 'true');
  });
});
